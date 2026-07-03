// ==========================================
// Arknights 同人站 - 活动页脚本
// ==========================================

var pvVideo = document.querySelector(".pv-wrap video");

if (pvVideo) {
  pvVideo.addEventListener("play", function() {
    console.log("Activity PV started");
  });
  pvVideo.addEventListener("pause", function() {
    console.log("Activity PV paused");
  });
  pvVideo.addEventListener("error", function() {
    console.log("PV video not deployed yet");
  });
}

// 页面加载时检查 URL 锚点，跳转到对应新闻区块
window.addEventListener("DOMContentLoaded", function() {
  var hash = window.location.hash;
  if (hash) {
    var target = document.querySelector(hash);
    if (target) {
      setTimeout(function() {
        target.scrollIntoView({ behavior: "smooth", block: "center" });
        target.style.borderColor = "#4ade80";
        setTimeout(function() { target.style.borderColor = ""; }, 2000);
      }, 300);
    }
  }
});

// 时间线点击跳转到对应新闻区块
var timelineItems = document.querySelectorAll(".timeline-item");
var newsBlocks = document.querySelectorAll(".news-block");

timelineItems.forEach(function(item, index) {
  item.style.cursor = "pointer";
  item.addEventListener("click", function() {
    if (newsBlocks[index]) {
      newsBlocks[index].scrollIntoView({ behavior: "smooth", block: "center" });
      newsBlocks[index].style.borderColor = "#4ade80";
      setTimeout(function() {
        newsBlocks[index].style.borderColor = "";
      }, 2000);
    }
  });
});

// 往期活动卡片点击
var pastCards = document.querySelectorAll(".past-event-card");
pastCards.forEach(function(card) {
  card.addEventListener("click", function() {
    var name = card.querySelector("span") ? card.querySelector("span").textContent : "往期活动";
    showTip("「" + name + "」详情页开发中，敬请期待");
  });
});

// 奖励区悬停
var rewardBox = document.querySelector(".reward-box");
if (rewardBox) {
  rewardBox.addEventListener("mouseenter", function() { rewardBox.style.borderColor = "#a3e635"; });
  rewardBox.addEventListener("mouseleave", function() { rewardBox.style.borderColor = ""; });
}
