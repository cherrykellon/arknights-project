// ==========================================
// Arknights 同人站 - 首页交互脚本
// ==========================================

// ========== 1. Banner 全屏轮播 ==========
var swiperItems = document.querySelectorAll(".swiper-item");
var bannerDots = document.getElementById("bannerDots");
var bannerPrev = document.getElementById("bannerPrev");
var bannerNext = document.getElementById("bannerNext");
var swiperIndex = 0;
var swiperTimer = null;

// 生成指示器
if (bannerDots && swiperItems.length > 0) {
  for (var i = 0; i < swiperItems.length; i++) {
    (function(idx) {
      var dot = document.createElement("span");
      dot.className = "banner-dot" + (idx === 0 ? " active" : "");
      dot.addEventListener("click", function() { goToSlide(idx); });
      bannerDots.appendChild(dot);
    })(i);
  }
}

function goToSlide(index) {
  swiperItems[swiperIndex].classList.remove("active");
  var dots = bannerDots ? bannerDots.querySelectorAll(".banner-dot") : null;
  if (dots && dots[swiperIndex]) dots[swiperIndex].classList.remove("active");

  swiperIndex = index;

  swiperItems[swiperIndex].classList.add("active");
  if (dots && dots[swiperIndex]) dots[swiperIndex].classList.add("active");
}

function nextSlide() {
  var next = (swiperIndex + 1) % swiperItems.length;
  goToSlide(next);
}

function prevSlide() {
  var prev = (swiperIndex - 1 + swiperItems.length) % swiperItems.length;
  goToSlide(prev);
}

function startSwiper() {
  stopSwiper();
  swiperTimer = setInterval(nextSlide, 4000);
}

function stopSwiper() {
  if (swiperTimer) clearInterval(swiperTimer);
}

if (bannerPrev) {
  bannerPrev.addEventListener("click", function() { prevSlide(); startSwiper(); });
}
if (bannerNext) {
  bannerNext.addEventListener("click", function() { nextSlide(); startSwiper(); });
}

var bannerSwiperEl = document.getElementById("bannerSwiper");
if (bannerSwiperEl) {
  bannerSwiperEl.addEventListener("mouseenter", stopSwiper);
  bannerSwiperEl.addEventListener("mouseleave", startSwiper);
}

if (swiperItems.length > 1) startSwiper();

// ========== 2. 热门干员动态加载 ==========
var hotOperatorScroll = document.getElementById("hotOperatorScroll");

var featuredOperators = [
  { id: "凯尔希·思衡托", job: "医疗", star: 6, camp: "罗德岛", img: "./半身像_凯尔希·思衡托_1.png" },
  { id: "圣聆初雪", job: "术师", star: 6, camp: "谢拉格", img: "./半身像_圣聆初雪_1.png" },
  { id: "新约能天使", job: "特种", star: 6, camp: "企鹅物流", img: "./半身像_新约能天使_1.png" },
  { id: "凛御银灰", job: "先锋", star: 6, camp: "谢拉格", img: "./半身像_凛御银灰_1.png" },
  { id: "遥", job: "辅助", star: 6, camp: "东", img: "./半身像_遥_1.png" },
  { id: "荒芜拉普兰德", job: "术师", star: 6, camp: "叙拉古", img: "./半身像_荒芜拉普兰德_1.png" },
  { id: "维什戴尔", job: "狙击", star: 6, camp: "巴别塔", img: "./半身像_维什戴尔_1.png" },
  { id: "逻各斯", job: "术师", star: 6, camp: "罗德岛-精英干员", img: "./半身像_逻各斯_1.png" },
];

function renderHotOperators() {
  if (!hotOperatorScroll) return;

  hotOperatorScroll.innerHTML = "";
  featuredOperators.forEach(function(op) {
    var card = document.createElement("div");
    card.className = "operator-card";
    card.title = op.id + " - " + op.job + " - " + starString(op.star);

    var starsHtml = "";
    for (var s = 0; s < op.star; s++) { starsHtml += "★"; }

    card.innerHTML =
      '<img src="' + op.img + '" alt="' + op.id + '" loading="lazy"' +
      ' onerror="this.src=\'./operator_avatar_placeholder.img\'">' +
      '<h4>' + op.id + '</h4>' +
      '<div class="op-star">' + starsHtml + '</div>' +
      '<p>' + op.job + ' · ' + op.camp + '</p>';

    card.addEventListener("click", function() {
      window.location.href = "./pages/operator-detail.html?id=" + encodeURIComponent(op.id);
    });
    hotOperatorScroll.appendChild(card);
  });
}
renderHotOperators();

// 横向滚动按钮
var opScrollPrev = document.getElementById("opScrollPrev");
var opScrollNext = document.getElementById("opScrollNext");

if (opScrollPrev) {
  opScrollPrev.addEventListener("click", function() {
    if (hotOperatorScroll) hotOperatorScroll.scrollBy({ left: -250, behavior: "smooth" });
  });
}
if (opScrollNext) {
  opScrollNext.addEventListener("click", function() {
    if (hotOperatorScroll) hotOperatorScroll.scrollBy({ left: 250, behavior: "smooth" });
  });
}

// ========== 3. PV 封面切换播放 ==========
var pvCover = document.querySelector(".pv-cover");
var pvVideo = document.querySelector(".pv-video");
var pvPlayIcon = document.querySelector(".pv-play-icon");

if (pvCover) {
  pvCover.addEventListener("click", function() {
    pvCover.style.display = "none";
    if (pvPlayIcon) pvPlayIcon.style.display = "none";
    if (pvVideo) {
      pvVideo.style.display = "block";
      pvVideo.play().catch(function() {
        pvVideo.style.display = "none";
        pvCover.style.display = "block";
        if (pvPlayIcon) pvPlayIcon.style.display = "flex";
        showTip("PV视频资源尚未部署");
      });
    }
  });
}

// ========== 4. 皮肤预览 ==========
var skinPreviewGrid = document.getElementById("skinPreviewGrid");

var previewSkins = [
  { name: "识芳", brand: "时代系列", img: "./image/立绘/立绘_琴柳_skin1.png" },
  { name: "来路", brand: "0011-飙系列", img: "./image/立绘/立绘_明椒_skin1.png" },
  { name: "棠云巧梦", brand: "0011-韵系列", img: "./image/立绘/立绘_白面鸮_skin2.png" },
  { name: "夏卉 FA062", brand: "珊瑚海岸", img: "./image/立绘/立绘_史尔特尔_skin2.png" },
  { name: "晶化信念", brand: "音律联觉", img: "./image/立绘/立绘_死芒_skin2.png" },
  { name: "红丝带之约", brand: "待予花冠", img: "./image/立绘/立绘_豆苗_skin2.png" },
];

function renderPreviewSkins() {
  if (!skinPreviewGrid) return;

  skinPreviewGrid.innerHTML = "";
  previewSkins.forEach(function(skin) {
    var card = document.createElement("div");
    card.className = "skin-card";
    card.innerHTML =
      '<img src="' + skin.img + '" alt="' + skin.name + '" loading="lazy"' +
      ' onerror="this.src=\'./skin_placeholder.img\'">' +
      '<div class="skin-info"><h5>' + skin.name + '</h5><span>' + skin.brand + '</span></div>';
    card.addEventListener("click", function() {
      window.location.href = "./pages/skin.html";
    });
    skinPreviewGrid.appendChild(card);
  });
}
renderPreviewSkins();

// ========== 5. 图片点击预览 ==========
var imageModal = document.getElementById("imageModal");
var modalPreviewImg = document.getElementById("modalPreviewImg");
var modalPreviewName = document.getElementById("modalPreviewName");

document.querySelectorAll(".operator-card img, .skin-card img, .event-poster img").forEach(function(img) {
  img.style.cursor = "pointer";
  img.addEventListener("click", function(e) {
    e.stopPropagation();
    if (!imageModal) return;
    modalPreviewImg.src = img.src;
    modalPreviewName.textContent = img.alt || "";
    imageModal.classList.add("show");
  });
});

// ========== 6. 初始化 ==========
document.addEventListener("DOMContentLoaded", function() {
  console.log("Arknights 首页已就绪");
});
