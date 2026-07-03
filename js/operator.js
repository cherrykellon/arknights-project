// ==========================================
// Arknights 同人站 - 干员查询页脚本
// ==========================================

var opGrid = document.getElementById("operatorGrid");
var opModal = document.getElementById("operatorModal");
var totalCount = document.getElementById("totalCount");
var filteredCount = document.getElementById("filteredCount");
var loadMoreWrap = document.getElementById("loadMoreWrap");
var loadMoreBtn = document.getElementById("loadMoreBtn");
var collapseBtn = document.getElementById("collapseBtn");

var currentFilter = {
  job: "全部",
  star: "全部",
  camp: "全部",
  keyword: ""
};
var operatorData = [];
var filteredData = [];
var displayCount = 30;
var PAGE_SIZE = 30;

// ========== 精英干员轮播（中间大，右边小+透明） ==========
var eliteCarouselIndex = 0;

function renderEliteSwiper() {
  var eliteTrack = document.getElementById("eliteCarouselTrack");
  if (!eliteTrack) return;

  // 精英轮播指定干员（排除维伊，展示望）
  var eliteNames = ["焰狐龙梓兰", "凯尔希·思衡托", "望", "可露希尔"];
  var eliteList = [];
  for (var n = 0; n < eliteNames.length; n++) {
    var found = operatorData.filter(function(op) { return op.id === eliteNames[n]; })[0];
    if (found) eliteList.push(found);
  }
  if (eliteList.length === 0) {
    eliteList = operatorData.slice(0, 4);
  }
  if (eliteList.length === 0) return;

  eliteTrack.innerHTML = "";

  eliteList.forEach(function(op, index) {
    var item = document.createElement("div");
    item.className = "elite-carousel-item";
    item.innerHTML =
      '<img src="' + op.e2Img + '" alt="' + op.id + '" loading="lazy"' +
      ' onerror="this.src=\'../operator_portrait_placeholder.img\'">' +
      '<div class="elite-carousel-name">' + op.id + '</div>';

    item.addEventListener("click", function() {
      window.location.href = "operator-detail.html?id=" + encodeURIComponent(op.id);
    });
    eliteTrack.appendChild(item);
  });

  updateEliteCarousel();
}

function updateEliteCarousel() {
  var track = document.getElementById("eliteCarouselTrack");
  if (!track) return;
  var items = track.querySelectorAll(".elite-carousel-item");
  if (!items.length) return;

  for (var i = 0; i < items.length; i++) {
    items[i].classList.remove("active", "prev", "next", "next2");
  }

  var len = items.length;
  var activeIdx = ((eliteCarouselIndex % len) + len) % len;
  var nextIdx = (activeIdx + 1) % len;
  var next2Idx = (activeIdx + 2) % len;
  var prevIdx = (activeIdx - 1 + len) % len;

  items[activeIdx].classList.add("active");
  items[nextIdx].classList.add("next");
  if (len > 3 && next2Idx !== activeIdx && next2Idx !== nextIdx) {
    items[next2Idx].classList.add("next2");
  }
  if (len > 1 && prevIdx !== activeIdx && prevIdx !== nextIdx && prevIdx !== next2Idx) {
    items[prevIdx].classList.add("prev");
  }

  if (activeIdx > 0) {
    track.style.transform = "translateX(" + (-activeIdx * 280) + "px)";
  } else {
    track.style.transform = "translateX(0)";
  }
}

var eliteCarouselPrev = document.getElementById("eliteCarouselPrev");
var eliteCarouselNext = document.getElementById("eliteCarouselNext");

if (eliteCarouselPrev) {
  eliteCarouselPrev.addEventListener("click", function() {
    var track = document.getElementById("eliteCarouselTrack");
    var items = track ? track.querySelectorAll(".elite-carousel-item") : [];
    eliteCarouselIndex = (eliteCarouselIndex - 1 + items.length) % items.length;
    updateEliteCarousel();
  });
}

if (eliteCarouselNext) {
  eliteCarouselNext.addEventListener("click", function() {
    var track = document.getElementById("eliteCarouselTrack");
    var items = track ? track.querySelectorAll(".elite-carousel-item") : [];
    eliteCarouselIndex = (eliteCarouselIndex + 1) % items.length;
    updateEliteCarousel();
  });
}

// ========== 加载干员数据 ==========
function loadOperatorData() {
  var raw;
  try {
    if (typeof OPERATOR_RAW_DATA !== "undefined") {
      raw = OPERATOR_RAW_DATA;
    } else {
      throw new Error("数据变量 OPERATOR_RAW_DATA 未定义，请确认 operator-data.js 已加载");
    }
  } catch (e) {
    opGrid.innerHTML = '<div class="empty-state"><p>档案加载失败：' + e.message + '</p></div>';
    console.error(e);
    return;
  }

  operatorData = raw.map(function(item) {
    return {
      id: item.id,
      name: item.id,
      star: Number(item.star),
      job: item.job,
      camp: item.camp,
      avatar: "../image/头像/头像_" + item.id + ".png",
      e2Img: "../立绘_" + item.id + "_2.png",
      gender: item.gender || "未公开",
      exp: item.exp || "未公开",
      origin: item.origin || "未公开",
      birthday: item.birthday || "未公开",
      race: item.race || "未公开",
      height: item.height || "未公开",
      illStatus: item.illStatus || "未公开",
      phyPower: item.phyPower || "未公开",
      mobility: item.mobility || "未公开",
      tolerance: item.tolerance || "未公开",
      tactic: item.tactic || "未公开",
      skillMaster: item.skillMaster || "未公开",
      artAdapt: item.artAdapt || "未公开",
      fusionRate: item.fusionRate != null ? item.fusionRate : "未公开",
      crystalDensity: item.crystalDensity || "未公开"
    };
  });

  if (totalCount) totalCount.textContent = operatorData.length;
  generateCampTags();
  renderEliteSwiper();
  applyFilter();

  var urlParams = new URLSearchParams(window.location.search);
  var queryOp = urlParams.get("q");
  if (queryOp) {
    var searchInput = document.getElementById("searchOperator");
    if (searchInput) {
      searchInput.value = queryOp;
      currentFilter.keyword = queryOp;
      applyFilter();
    }
  }
}

// ========== 动态生成阵营标签 ==========
function generateCampTags() {
  var campContainer = document.getElementById("campTags");
  if (!campContainer) return;

  var camps = [];
  operatorData.forEach(function(op) {
    if (op.camp && camps.indexOf(op.camp) === -1) camps.push(op.camp);
  });
  camps.sort();

  campContainer.innerHTML = '<button class="active">全部</button>';

  camps.forEach(function(camp) {
    var btn = document.createElement("button");
    btn.textContent = camp;
    campContainer.appendChild(btn);
  });

  bindTag(document.querySelectorAll(".camp-tags button"), "camp");
}

// ========== 筛选与渲染 ==========
function applyFilter() {
  filteredData = operatorData.slice();

  if (currentFilter.job !== "全部") {
    filteredData = filteredData.filter(function(i) { return i.job === currentFilter.job; });
  }
  if (currentFilter.star !== "全部") {
    filteredData = filteredData.filter(function(i) { return i.star === Number(currentFilter.star); });
  }
  if (currentFilter.camp !== "全部") {
    filteredData = filteredData.filter(function(i) { return i.camp === currentFilter.camp; });
  }
  if (currentFilter.keyword) {
    var kw = currentFilter.keyword.toLowerCase();
    filteredData = filteredData.filter(function(i) {
      return i.id.toLowerCase().indexOf(kw) !== -1 ||
             i.job.toLowerCase().indexOf(kw) !== -1 ||
             i.camp.toLowerCase().indexOf(kw) !== -1;
    });
  }

  if (filteredCount) filteredCount.textContent = filteredData.length;
  displayCount = PAGE_SIZE;
  renderOpList();

  if (filteredData.length > PAGE_SIZE) {
    loadMoreWrap.style.display = "block";
  } else {
    loadMoreWrap.style.display = "none";
  }
}

function renderOpList() {
  opGrid.innerHTML = "";

  var showList = filteredData.slice(0, displayCount);

  if (showList.length === 0) {
    opGrid.innerHTML = '<div class="empty-state"><p>暂无匹配干员</p><p style="font-size:0.85rem;color:#5a6e60;">请尝试其他筛选条件</p></div>';
    return;
  }

  showList.forEach(function(op) {
    var row = document.createElement("div");
    row.className = "op-row";
    row.dataset.id = op.id;
    var starsHtml = "";
    for (var s = 0; s < op.star; s++) { starsHtml += "★"; }

    row.innerHTML =
      '<img src="' + op.avatar + '" alt="' + op.id + '" loading="lazy"' +
        ' onerror="this.src=\'../operator_avatar_placeholder.img\'">' +
      '<div class="row-info">' +
        '<h3>' + op.id + '</h3>' +
        '<span class="star-text">' + starsHtml + '</span>' +
        '<span class="tag-text">' + op.job + '</span>' +
        '<span class="tag-text">' + op.camp + '</span>' +
      '</div>' +
      '<span class="row-arrow">&gt;</span>';

    row.addEventListener("click", function() {
      window.location.href = "operator-detail.html?id=" + encodeURIComponent(op.id);
    });
    opGrid.appendChild(row);
  });

  if (displayCount >= filteredData.length) {
    loadMoreWrap.style.display = "none";
  } else {
    loadMoreWrap.style.display = "block";
    loadMoreBtn.style.display = "";
  }

  // 控制收起按钮显隐：已展示超过一页时才显示
  if (collapseBtn) {
    collapseBtn.style.display = displayCount > PAGE_SIZE ? "" : "none";
  }
}

if (loadMoreBtn) {
  loadMoreBtn.addEventListener("click", function() {
    displayCount += PAGE_SIZE;
    renderOpList();
  });
}

if (collapseBtn) {
  collapseBtn.addEventListener("click", function() {
    displayCount = PAGE_SIZE;
    renderOpList();
    // 滚动到列表顶部，方便用户查看
    var listHeader = document.querySelector(".list-header");
    if (listHeader) {
      listHeader.scrollIntoView({ behavior: "smooth" });
    }
  });
}

// ========== 详情弹窗 ==========
function renderDetail(op) {
  var modalBody = opModal.querySelector(".modal-body");
  var isCol = CollectUtil.isCollected("op", op.id);

  modalBody.querySelector(".op-id").textContent = op.id;
  modalBody.querySelector(".star-tag").textContent = op.star + "星";
  modalBody.querySelector(".job-tag").textContent = op.job;
  modalBody.querySelector(".camp-tag").textContent = op.camp;
  modalBody.querySelector(".op-gender").textContent = op.gender;
  modalBody.querySelector(".op-race").textContent = op.race;
  modalBody.querySelector(".op-origin").textContent = op.origin;
  modalBody.querySelector(".op-birth").textContent = op.birthday;
  modalBody.querySelector(".op-height").textContent = op.height;
  modalBody.querySelector(".op-ill").textContent = op.illStatus;
  modalBody.querySelector(".op-exp").textContent = op.exp;
  modalBody.querySelector(".op-phy").textContent = op.phyPower;
  modalBody.querySelector(".op-mob").textContent = op.mobility;
  modalBody.querySelector(".op-tol").textContent = op.tolerance;
  modalBody.querySelector(".op-tac").textContent = op.tactic;
  modalBody.querySelector(".op-skill").textContent = op.skillMaster;
  modalBody.querySelector(".op-art").textContent = op.artAdapt;
  modalBody.querySelector(".op-fuse").textContent = op.fusionRate;
  modalBody.querySelector(".op-crys").textContent = op.crystalDensity;
  modalBody.querySelector("#detailArt").src = op.e2Img;
  modalBody.querySelector("#detailArt").onerror = function() {
    this.src = "../operator_portrait_placeholder.img";
  };

  var collectBtn = modalBody.querySelector(".collect-op-btn");
  collectBtn.textContent = isCol ? "取消收藏" : "收藏干员";
  collectBtn.dataset.id = op.id;
  if (isCol) collectBtn.classList.add("collected");
  else collectBtn.classList.remove("collected");

  collectBtn.onclick = function() {
    if (!LoginState.isLogin()) return showTip("请先登录后收藏");
    if (CollectUtil.isCollected("op", op.id)) {
      CollectUtil.removeCollect("op", op.id);
      collectBtn.textContent = "收藏干员";
      collectBtn.classList.remove("collected");
      showTip("已取消收藏");
    } else {
      CollectUtil.addCollect("op", op.id);
      collectBtn.textContent = "取消收藏";
      collectBtn.classList.add("collected");
      showTip("收藏成功！");
    }
  };

  var saveBtn = modalBody.querySelector(".save-art-btn");
  saveBtn.onclick = function() {
    saveImage(op.e2Img, op.id + "_精二立绘");
    showTip("立绘保存中...");
  };

  opModal.classList.add("show");
}

// ========== 筛选标签绑定 ==========
function bindTag(list, key) {
  list.forEach(function(btn) {
    btn.addEventListener("click", function() {
      list.forEach(function(b) { b.classList.remove("active"); });
      btn.classList.add("active");
      currentFilter[key] = btn.textContent;
      applyFilter();
    });
  });
}

var jobTags = document.querySelectorAll(".job-tags button");
var starTags = document.querySelectorAll(".star-tags button");
bindTag(jobTags, "job");
bindTag(starTags, "star");

var searchInput = document.getElementById("searchOperator");
var searchTimer;
if (searchInput) {
  searchInput.addEventListener("input", function(e) {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(function() {
      currentFilter.keyword = e.target.value.trim();
      applyFilter();
    }, 300);
  });
}

// ========== 页面加载 ==========
loadOperatorData();
