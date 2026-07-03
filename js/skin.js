
var newSkinList = [
  { name: "新皮肤1", img: "../半身像_蕾缪安_skin1.png" },
  { name: "新皮肤2", img: "../半身像_妮芙_skin2.png" },
  { name: "新皮肤3", img: "../半身像_年_skin2.png" },
  { name: "新皮肤4", img: "../半身像_森蚺_skin1.png" },
  { name: "新皮肤5", img: "../半身像_史尔特尔_skin3.png" },
  { name: "新皮肤6", img: "../半身像_隐德来希_skin1.png" },
  { name: "新皮肤7", img: "../半身像_折桠_skin1.png" },
  { name: "新皮肤8", img: "../半身像_露托_skin1.png" }
];

var brandGalleryView = document.getElementById("brandGalleryView");
var brandDetailView = document.getElementById("brandDetailView");
var backGalleryBtn = document.getElementById("backGalleryBtn");
var brandGallery = document.getElementById("brandGallery");
var seriesBannerImg = document.getElementById("seriesBannerImg");
var seriesLogoImg = document.getElementById("seriesLogoImg");
var seriesNameText = document.getElementById("seriesNameText");
var seriesDescText = document.getElementById("seriesDescText");
var seriesSkinGrid = document.getElementById("seriesSkinGrid");
var newSkinTrack = document.getElementById("newSkinTrack");
var swiperPrev = document.querySelector(".swiper-prev");
var swiperNext = document.querySelector(".swiper-next");
var swiperOffset = 0;
var swiperStep = 151;
var skinModal = document.getElementById("skinModal");
var bigImg = document.querySelector(".big-img");
var imgInfoTitle = document.querySelector(".img-info h3");
var imgInfoDesc = document.querySelector(".img-info p");
var saveBtn = document.querySelector(".save-btn");
var skinSearchInput = document.getElementById("skinSearchInput");
var brandSearchInput = document.getElementById("brandSearchInput");
var searchResults = document.getElementById("searchResults");
var searchResultsGrid = document.getElementById("searchResultsGrid");

function renderBrandGallery(filterKeyword) {
  filterKeyword = filterKeyword || "";
  brandGallery.innerHTML = "";
  var brands = [];
  for (var key in brandAllData) { brands.push(brandAllData[key]); }

  var filtered = filterKeyword
    ? brands.filter(function(b) { return b.brandName.toLowerCase().indexOf(filterKeyword.toLowerCase()) !== -1; })
    : brands;

  if (filtered.length === 0) {
    brandGallery.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:#94a89a;padding:2rem;">未找到匹配品牌</p>';
    return;
  }

  filtered.forEach(function(brand) {
    var card = document.createElement("div");
    card.className = "brand-card";
    card.dataset.brand = brand.brandKey;
    card.innerHTML =
      '<div class="brand-logo-box"><img src="' + brand.logoImg + '" alt="' + brand.brandName + '" loading="lazy" onerror="this.style.opacity=\'0.3\'"></div>' +
      '<div class="brand-name">' + brand.brandName + '</div>';
    card.addEventListener("click", function() {
      window.location.href = "skin-detail.html?brand=" + encodeURIComponent(brand.brandKey);
    });
    brandGallery.appendChild(card);
  });

  var totalBrands = document.getElementById("totalBrands");
  if (totalBrands) totalBrands.textContent = brands.length;
}

if (brandSearchInput) {
  brandSearchInput.addEventListener("input", function(e) {
    renderBrandGallery(e.target.value.trim());
  });
}

function initNewSkinSwiper() {
  if (!newSkinTrack) return;
  newSkinTrack.innerHTML = "";
  newSkinList.forEach(function(item) {
    var card = document.createElement("div");
    card.className = "new-skin-card";
    card.innerHTML = '<img src="' + item.img + '" alt="' + item.name + '" loading="lazy" onerror="this.src=\'../skin_placeholder.img\'"><div class="skin-name">' + item.name + '</div>';
    newSkinTrack.appendChild(card);
  });
}

if (swiperNext) {
  swiperNext.addEventListener("click", function() {
    var maxOffset = -(newSkinList.length - 4) * swiperStep;
    if (swiperOffset > maxOffset) {
      swiperOffset = Math.max(maxOffset, swiperOffset - swiperStep);
      newSkinTrack.style.transform = 'translateX(' + swiperOffset + 'px)';
    }
  });
}

if (swiperPrev) {
  swiperPrev.addEventListener("click", function() {
    if (swiperOffset < 0) {
      swiperOffset = Math.min(0, swiperOffset + swiperStep);
      newSkinTrack.style.transform = 'translateX(' + swiperOffset + 'px)';
    }
  });
}

function showBrandDetail(brandData) {
  brandGalleryView.style.display = "none";
  brandDetailView.style.display = "block";
  backGalleryBtn.style.display = "block";
  seriesBannerImg.src = brandData.bannerImg;
  seriesBannerImg.onerror = function() { this.src = "../skin_banner_placeholder.img"; };
  seriesLogoImg.src = brandData.logoImg;
  seriesNameText.textContent = brandData.brandName;
  seriesDescText.textContent = brandData.descText;
  renderSeriesSkin(brandData.skinList);
  brandDetailView.scrollIntoView({ behavior: "smooth", block: "start" });
}

if (backGalleryBtn) {
  backGalleryBtn.addEventListener("click", function(e) {
    e.preventDefault();
    brandGalleryView.style.display = "block";
    brandDetailView.style.display = "none";
    backGalleryBtn.style.display = "none";
    seriesSkinGrid.innerHTML = "";
    brandGalleryView.scrollIntoView({ behavior: "smooth" });
  });
}

function renderSeriesSkin(skinArr) {
  seriesSkinGrid.innerHTML = "";
  if (!skinArr || skinArr.length === 0) {
    seriesSkinGrid.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:#94a89a;padding:2rem;">该系列时装数据待补充</p>';
    return;
  }

  skinArr.forEach(function(skin) {
    var skinDom = document.createElement("div");
    skinDom.className = "series-skin-item";
    var isCol = CollectUtil.isCollected("skin", skin.id);
    skinDom.innerHTML =
      '<img src="' + skin.img + '" alt="' + skin.name + '" loading="lazy" onerror="this.src=\'../skin_placeholder.img\'">' +
      '<span class="skin-tag">' + (skin.tag || "常规") + '</span>' +
      '<div class="skin-name">' + skin.name + '</div>' +
      '<div class="skin-btn-group">' +
        '<button class="view-full-btn" data-img="' + skin.img + '" data-name="' + skin.name + '" data-tag="' + (skin.tag || '') + '">放大</button>' +
        '<button class="collect-skin-btn ' + (isCol ? 'collected' : '') + '" data-skin-id="' + skin.id + '">' + (isCol ? '已收藏' : '收藏') + '</button>' +
      '</div>';
    seriesSkinGrid.appendChild(skinDom);
  });

  seriesSkinGrid.querySelectorAll(".view-full-btn").forEach(function(btn) {
    btn.addEventListener("click", function(e) {
      e.stopPropagation();
      bigImg.src = btn.dataset.img;
      imgInfoTitle.textContent = btn.dataset.name;
      imgInfoDesc.textContent = "获取途径：" + (btn.dataset.tag || "常规");
      skinModal.classList.add("show");
    });
  });

  seriesSkinGrid.querySelectorAll(".collect-skin-btn").forEach(function(btn) {
    btn.addEventListener("click", function(e) {
      e.stopPropagation();
      if (!LoginState.isLogin()) return showTip("请先登录后收藏时装");
      var sid = btn.dataset.skinId;
      if (CollectUtil.isCollected("skin", sid)) {
        CollectUtil.removeCollect("skin", sid);
        btn.textContent = "收藏";
        btn.classList.remove("collected");
        showTip("已取消收藏");
      } else {
        CollectUtil.addCollect("skin", sid);
        btn.textContent = "已收藏";
        btn.classList.add("collected");
        showTip("收藏成功！");
      }
    });
  });
}

if (skinModal) {
  skinModal.addEventListener("click", function(e) {
    if (e.target === skinModal || e.target.classList.contains("close-modal")) {
      skinModal.classList.remove("show");
    }
  });
}

if (saveBtn) {
  saveBtn.addEventListener("click", function() {
    saveImage(bigImg.src, imgInfoTitle.textContent || "皮肤壁纸");
    showTip("壁纸保存中...");
  });
}

if (skinSearchInput) {
  skinSearchInput.addEventListener("input", function(e) {
    var keyword = e.target.value.trim().toLowerCase();
    if (!keyword) { searchResults.style.display = "none"; return; }

    var results = [];
    for (var key in brandAllData) {
      var brand = brandAllData[key];
      brand.skinList.forEach(function(skin) {
        if (skin.name.toLowerCase().indexOf(keyword) !== -1) {
          results.push({ name: skin.name, img: skin.img, brandName: brand.brandName });
        }
      });
    }

    if (results.length === 0) {
      searchResults.style.display = "block";
      searchResultsGrid.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:#94a89a;">未找到匹配的时装</p>';
      return;
    }

    searchResults.style.display = "block";
    searchResultsGrid.innerHTML = "";
    results.forEach(function(skin) {
      var item = document.createElement("div");
      item.className = "series-skin-item";
      item.innerHTML =
        '<img src="' + skin.img + '" alt="' + skin.name + '" loading="lazy" onerror="this.src=\'../skin_placeholder.img\'">' +
        '<span class="skin-tag">' + skin.brandName + '</span>' +
        '<div class="skin-name">' + skin.name + '</div>';
      searchResultsGrid.appendChild(item);
    });
  });
}

initNewSkinSwiper();
renderBrandGallery();
