// ==========================================
// Arknights 同人站 - 收藏页脚本
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

  // ========== 元素引用 ==========
  var tabs = document.querySelectorAll(".col-tab");
  var operatorPanel = document.getElementById("operatorPanel");
  var skinPanel = document.getElementById("skinPanel");
  var operatorGrid = document.getElementById("operatorColGrid");
  var skinGrid = document.getElementById("skinColGrid");
  var operatorEmpty = document.getElementById("operatorEmpty");
  var skinEmpty = document.getElementById("skinEmpty");
  var colOpCount = document.getElementById("colOpCount");
  var colSkinCount = document.getElementById("colSkinCount");

  // 检查登录状态
  if (!LoginState.isLogin()) {
    operatorGrid.innerHTML = "";
    skinGrid.innerHTML = "";
    operatorEmpty.style.display = "flex";
    operatorEmpty.querySelector("p").textContent = "请先登录后再查看收藏";
    operatorEmpty.querySelector(".go-link").textContent = "去登录 >";
    operatorEmpty.querySelector(".go-link").href = "login.html";
    skinPanel.classList.remove("active");
    operatorPanel.classList.add("active");
    tabs.forEach(function (t) { t.style.display = "none"; });
    colOpCount.textContent = "--";
    colSkinCount.textContent = "--";
    return;
  }

  // ========== 收集收藏数据 ==========
  var collectedOps = CollectUtil.getCollectList("op");   // array of operator names
  var collectedSkins = CollectUtil.getCollectList("skin"); // array of skin IDs

  colOpCount.textContent = collectedOps.length;
  colSkinCount.textContent = collectedSkins.length;

  // ========== 构建干员快速查找表 ==========
  var opMap = {};
  if (typeof OPERATOR_RAW_DATA !== "undefined") {
    OPERATOR_RAW_DATA.forEach(function (op) {
      opMap[op.id] = op;
    });
  }

  // ========== 构建皮肤快速查找表 ==========
  var skinMap = {};
  if (typeof brandAllData !== "undefined") {
    Object.keys(brandAllData).forEach(function (key) {
      var brand = brandAllData[key];
      if (brand.skinList && brand.skinList.length) {
        brand.skinList.forEach(function (skin) {
          skinMap[skin.id] = {
            name: skin.name,
            img: skin.img,
            tag: skin.tag,
            brandName: brand.brandName,
            brandKey: brand.brandKey
          };
        });
      }
    });
  }

  // ========== 渲染干员收藏 ==========
  function renderOperators() {
    operatorGrid.innerHTML = "";

    if (collectedOps.length === 0) {
      operatorEmpty.style.display = "flex";
      return;
    }
    operatorEmpty.style.display = "none";

    collectedOps.forEach(function (opName) {
      var op = opMap[opName];
      var card = document.createElement("div");
      card.className = "col-op-card";

      // 立绘图片：优先用半身像，其次是立绘
      var imgPath = op
        ? ("../半身像_" + opName + "_1.png")
        : "";

      var starStr = op ? starString(op.star) : "";
      var jobStr = op ? op.job : "未知";

      card.innerHTML =
        '<img class="card-img" src="' + imgPath + '" alt="' + opName + '" loading="lazy" onerror="this.style.opacity=0.3">' +
        '<button class="remove-btn" title="取消收藏" data-op="' + opName + '">&times;</button>' +
        '<div class="card-body">' +
        '  <div class="card-name">' + opName + '</div>' +
        '  <div class="card-meta">' +
        '    <span class="card-star">' + starStr + '</span>' +
        '    <span class="card-job">' + jobStr + '</span>' +
        '  </div>' +
        '</div>';

      operatorGrid.appendChild(card);
    });

    // 绑定取消收藏
    operatorGrid.querySelectorAll(".remove-btn").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        var opName = this.getAttribute("data-op");
        CollectUtil.removeCollect("op", opName);
        // 从本地数组中移除
        collectedOps = collectedOps.filter(function (n) { return n !== opName; });
        colOpCount.textContent = collectedOps.length;
        updateNavBadge();
        renderOperators();
        showTip("已取消收藏：" + opName);
      });
    });

    // 点击卡片打开干员详情弹窗（复用 operator.html 的弹窗逻辑）
    operatorGrid.querySelectorAll(".col-op-card").forEach(function (card) {
      card.addEventListener("click", function (e) {
        if (e.target.closest(".remove-btn")) return;
        var opName = this.querySelector(".remove-btn").getAttribute("data-op");
        openOperatorModal(opName);
      });
    });
  }

  // ========== 渲染皮肤收藏 ==========
  function renderSkins() {
    skinGrid.innerHTML = "";

    if (collectedSkins.length === 0) {
      skinEmpty.style.display = "flex";
      return;
    }
    skinEmpty.style.display = "none";

    collectedSkins.forEach(function (skinId) {
      var skin = skinMap[skinId];
      var card = document.createElement("div");
      card.className = "col-skin-card";

      var imgPath = skin ? skin.img : "";
      var skinName = skin ? skin.name : skinId;
      var brandName = skin ? skin.brandName : "";
      var tag = skin ? skin.tag : "";

      card.innerHTML =
        '<img class="card-img" src="' + imgPath + '" alt="' + skinName + '" loading="lazy" onerror="this.style.opacity=0.3">' +
        '<button class="remove-btn" title="取消收藏" data-skin="' + skinId + '">&times;</button>' +
        '<div class="card-body">' +
        '  <div class="card-name">' + skinName + '</div>' +
        '  <div class="card-brand">' + brandName + '</div>' +
        (tag ? '<span class="card-tag">' + tag + '</span>' : '') +
        '</div>';

      skinGrid.appendChild(card);
    });

    // 绑定取消收藏
    skinGrid.querySelectorAll(".remove-btn").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        var skinId = this.getAttribute("data-skin");
        CollectUtil.removeCollect("skin", skinId);
        collectedSkins = collectedSkins.filter(function (n) { return n !== skinId; });
        colSkinCount.textContent = collectedSkins.length;
        updateNavBadge();
        renderSkins();
        showTip("已取消收藏：" + (skinMap[skinId] ? skinMap[skinId].name : skinId));
      });
    });
  }

  // ========== 干员详情弹窗（简化版） ==========
  function openOperatorModal(opName) {
    var op = opMap[opName];
    if (!op) {
      showTip("未找到该干员数据");
      return;
    }

    // 查找或创建弹窗
    var modal = document.getElementById("opDetailModal");
    if (!modal) {
      modal = document.createElement("div");
      modal.className = "global-modal";
      modal.id = "opDetailModal";
      modal.innerHTML =
        '<div class="modal-content">' +
        '  <span class="close-modal">&times;</span>' +
        '  <div class="modal-body">' +
        '    <div class="operator-detail">' +
        '      <div class="art-box">' +
        '        <img src="" alt="干员立绘" id="detailArt">' +
        '      </div>' +
        '      <div class="info-box">' +
        '        <h2>干员代号：<span id="detailOpName"></span></h2>' +
        '        <div class="info-tags">' +
        '          <span class="info-tag star-tag" id="detailStar"></span>' +
        '          <span class="info-tag job-tag" id="detailJob"></span>' +
        '          <span class="info-tag camp-tag" id="detailCamp"></span>' +
        '        </div>' +
        '        <div class="info-row"><span>性别：</span><span id="detailGender"></span></div>' +
        '        <div class="info-row"><span>种族：</span><span id="detailRace"></span></div>' +
        '        <div class="info-row"><span>出身地：</span><span id="detailOrigin"></span></div>' +
        '        <div class="info-row"><span>身高：</span><span id="detailHeight"></span></div>' +
        '        <div class="info-row"><span>矿石病：</span><span id="detailIll"></span></div>' +
        '      </div>' +
        '    </div>' +
        '  </div>' +
        '</div>';
      document.body.appendChild(modal);
    }

    // 填充数据
    document.getElementById("detailArt").src = "../立绘_" + opName + "_1.png";
    document.getElementById("detailOpName").textContent = opName;
    document.getElementById("detailStar").textContent = starString(op.star);
    document.getElementById("detailJob").textContent = op.job;
    document.getElementById("detailCamp").textContent = op.camp || "";
    document.getElementById("detailGender").textContent = op.gender || "";
    document.getElementById("detailRace").textContent = op.race || "";
    document.getElementById("detailOrigin").textContent = op.origin || "";
    document.getElementById("detailHeight").textContent = op.height || "";
    document.getElementById("detailIll").textContent = op.illStatus || "";

    modal.classList.add("show");
  }

  // ========== 更新导航栏收藏徽标 ==========
  function updateNavBadge() {
    var badge = document.querySelector(".collect-badge");
    if (badge) {
      var opCount = CollectUtil.getCount("op");
      var skinCount = CollectUtil.getCount("skin");
      badge.innerHTML = "干员" + opCount + " 皮肤" + skinCount;
    }
  }

  // ========== 标签切换 ==========
  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      var target = this.getAttribute("data-tab");
      tabs.forEach(function (t) { t.classList.remove("active"); });
      this.classList.add("active");

      operatorPanel.classList.remove("active");
      skinPanel.classList.remove("active");

      if (target === "operator") {
        operatorPanel.classList.add("active");
      } else {
        skinPanel.classList.add("active");
      }
    });
  });

  // ========== 初始渲染 ==========
  renderOperators();
  renderSkins();
});
