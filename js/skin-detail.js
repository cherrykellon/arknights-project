// ==========================================
// Arknights 同人站 - 品牌详情页脚本
// 依赖 skin.js 中的 brandAllData
// ==========================================

var seriesBannerImg = document.getElementById("seriesBannerImg");
var seriesLogoImg = document.getElementById("seriesLogoImg");
var seriesNameText = document.getElementById("seriesNameText");
var seriesDescText = document.getElementById("seriesDescText");
var seriesSkinGrid = document.getElementById("seriesSkinGrid");

var skinModal = document.getElementById("skinModal");
var bigImg = document.querySelector(".big-img");
var imgInfoTitle = document.querySelector(".img-info h3");
var imgInfoDesc = document.querySelector(".img-info p");
var saveBtn = document.querySelector(".save-btn");

var params = new URLSearchParams(window.location.search);
var brandKey = params.get("brand");

function loadBrandDetail() {
  var brandData = brandAllData[brandKey];
  if (!brandData) {
    document.querySelector(".skin-detail-page").innerHTML = '<p style="text-align:center;padding:3rem;color:#94a89a;">未找到该品牌</p>';
    return;
  }

  document.title = brandData.brandName + " - Arknights";
  seriesBannerImg.src = brandData.bannerImg;
  seriesBannerImg.onerror = function() { this.src = "../skin_banner_placeholder.img"; };
  seriesLogoImg.src = brandData.logoImg;
  seriesNameText.textContent = brandData.brandName;
  seriesDescText.textContent = brandData.descText;

  renderSeriesSkin(brandData.skinList);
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

loadBrandDetail();
