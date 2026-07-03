// ==========================================
// Arknights 同人站 - 干员详情页脚本
// ==========================================

var opId = null;
var opData = null;

// 从 URL 获取干员 id
var params = new URLSearchParams(window.location.search);
opId = params.get("id");

// DOM
var mainArt = document.getElementById("mainArt");
var detailOpName = document.getElementById("detailOpName");
var detailOpStar = document.getElementById("detailOpStar");
var detailOpTags = document.getElementById("detailOpTags");
var artTabs = document.querySelectorAll(".art-tab");

// 当前展示的立绘类型
var currentArt = "e2";

// 加载干员数据
function loadDetail() {
  if (!opId) {
    showError("未指定干员");
    return;
  }

  // 先显示名称
  if (detailOpName) detailOpName.textContent = opId;

  try {
    if (typeof OPERATOR_RAW_DATA === "undefined") {
      throw new Error("数据未加载");
    }
    var raw = OPERATOR_RAW_DATA;

    var found = null;
    for (var i = 0; i < raw.length; i++) {
      if (raw[i].id === opId) {
        found = raw[i];
        break;
      }
    }

    if (!found) {
      showError("未找到干员「" + opId + "」");
      return;
    }

    opData = found;
    renderDetail();
  } catch (err) {
    showError("数据加载失败：" + err.message);
  }
}

// Excel日期序列号 → "MM月DD日"
function excelToBirth(serial) {
  if (typeof serial !== "number") return serial;
  // Excel serial: days since 1899-12-30
  var d = new Date((serial - 25569) * 86400 * 1000);
  return (d.getMonth() + 1) + "月" + d.getDate() + "日";
}

// 评级分类
function ratingClass(val) {
  if (!val) return "";
  if (val === "卓越" || val === "优良" || val === "■■") return "rating-high";
  if (val === "标准" || val === "普通") return "rating-normal";
  return "rating-low";
}

function renderDetail() {
  if (!opData) return;

  // 名称
  if (detailOpName) detailOpName.textContent = opData.id;

  // 星级
  var starsHtml = "";
  for (var s = 0; s < Number(opData.star); s++) { starsHtml += "★"; }
  if (detailOpStar) detailOpStar.textContent = starsHtml;

  // 标签
  if (detailOpTags) {
    detailOpTags.textContent = opData.job + " · " + opData.camp;
  }

  // 立绘
  showArt("skin");

  // ========== 基础档案 ==========
  var basicGrid = document.getElementById("basicInfoGrid");
  if (basicGrid) {
    var illClass = "";
    var illText = opData.illStatus || "未知";
    if (illText.indexOf("感染者") !== -1 && illText.indexOf("非") === -1) {
      illClass = "infected";
    } else if (illText.indexOf("非感染者") !== -1) {
      illClass = "non-infected";
    }

    var basicFields = [
      { label: "性别", value: opData.gender || "未知" },
      { label: "种族", value: opData.race || "未知" },
      { label: "出身地", value: opData.origin || "未知" },
      { label: "生日", value: excelToBirth(opData.birthday) },
      { label: "身高", value: opData.height || "未知" },
      { label: "矿石病", value: illText, cssClass: illClass },
      { label: "战斗经验", value: opData.exp || "未知" }
    ];

    basicGrid.innerHTML = "";
    basicFields.forEach(function(f) {
      var row = document.createElement("div");
      row.className = "info-row";
      row.innerHTML =
        '<span class="info-label">' + f.label + '</span>' +
        '<span class="info-value' + (f.cssClass ? " " + f.cssClass : "") + '">' + f.value + '</span>';
      basicGrid.appendChild(row);
    });
  }

  // ========== 作战与生理档案 ==========
  var combatGrid = document.getElementById("combatInfoGrid");
  if (combatGrid) {
    var combatFields = [
      { label: "物理强度", value: opData.phyPower || "未知" },
      { label: "战场机动", value: opData.mobility || "未知" },
      { label: "生理耐受", value: opData.tolerance || "未知" },
      { label: "战术规划", value: opData.tactic || "未知" },
      { label: "战斗技巧", value: opData.skillMaster || "未知" },
      { label: "源石技艺", value: opData.artAdapt || "未知" },
      { label: "体细胞融合率", value: (typeof opData.fusionRate === "number" ? (opData.fusionRate * 100).toFixed(1) + "%" : (opData.fusionRate || "未知")) },
      { label: "血液结晶密度", value: opData.crystalDensity || "未知" }
    ];

    combatGrid.innerHTML = "";
    combatFields.forEach(function(f) {
      var row = document.createElement("div");
      row.className = "info-row";
      var rClass = ratingClass(f.value);
      var isMedical = (f.label === "体细胞融合率" || f.label === "血液结晶密度");
      row.innerHTML =
        '<span class="info-label">' + f.label + '</span>' +
        '<span class="info-value' +
        (rClass ? " " + rClass : "") +
        (isMedical ? " medical-data" : "") +
        '">' + f.value + '</span>';
      combatGrid.appendChild(row);
    });
  }

  // 更新收藏按钮状态
  updateCollectBtn();
}

// 切换立绘
function showArt(type) {
  if (!opData) return;
  currentArt = type;

  if (type === "e2") {
    mainArt.src = "../立绘_" + opData.id + "_2.png";
  } else if (type === "skin") {
    mainArt.src = "../立绘_" + opData.id + "_1.png";
  }

  mainArt.onerror = function() {
    if (type === "e2") {
      this.src = "../operator_portrait_placeholder.img";
    } else {
      // 如果没有时装立绘，显示占位并提示
      this.src = "../operator_portrait_placeholder.img";
    }
  };

  // 更新标签页状态
  artTabs.forEach(function(tab) {
    if (tab.dataset.art === type) {
      tab.classList.add("active");
    } else {
      tab.classList.remove("active");
    }
  });
}

// 绑定标签切换
artTabs.forEach(function(tab) {
  tab.addEventListener("click", function() {
    var artType = tab.dataset.art;
    showArt(artType);
  });
});

// ========== 收藏按钮 ==========
var collectBtn = document.getElementById("detailCollectBtn");
var collectIcon = collectBtn ? collectBtn.querySelector(".collect-icon") : null;
var collectText = collectBtn ? collectBtn.querySelector(".collect-text") : null;

function updateCollectBtn() {
  if (!collectBtn || !opId) return;

  if (!LoginState.isLogin()) {
    collectBtn.style.display = "none";
    return;
  }

  collectBtn.style.display = "inline-flex";

  if (CollectUtil.isCollected("op", opId)) {
    collectBtn.classList.add("collected");
    collectIcon.textContent = "★";
    collectText.textContent = "已收藏";
  } else {
    collectBtn.classList.remove("collected");
    collectIcon.textContent = "☆";
    collectText.textContent = "收藏干员";
  }
}

if (collectBtn) {
  collectBtn.addEventListener("click", function () {
    if (!opId) return;

    if (!LoginState.isLogin()) {
      showTip("请先登录后再收藏");
      return;
    }

    if (CollectUtil.isCollected("op", opId)) {
      CollectUtil.removeCollect("op", opId);
      showTip("已取消收藏：" + opId);
    } else {
      CollectUtil.addCollect("op", opId);
      showTip("已收藏干员：" + opId);
    }

    updateCollectBtn();
    // 刷新导航栏收藏徽标
    if (typeof initNavAuth === "function") initNavAuth();
  });
}

// ========== 收起/展开档案 ==========
var infoToggleBtn = document.getElementById("infoToggleBtn");
var infoSection = document.getElementById("detailInfoSection");
var toggleIcon = infoToggleBtn ? infoToggleBtn.querySelector(".toggle-icon") : null;
var toggleText = infoToggleBtn ? infoToggleBtn.querySelector(".toggle-text") : null;
var infoCollapsed = false;

if (infoToggleBtn && infoSection) {
  infoToggleBtn.addEventListener("click", function () {
    infoCollapsed = !infoCollapsed;
    if (infoCollapsed) {
      infoSection.classList.add("collapsed");
      infoToggleBtn.classList.add("collapsed");
      toggleIcon.textContent = "▸";
      toggleText.textContent = "展开档案";
    } else {
      infoSection.classList.remove("collapsed");
      infoToggleBtn.classList.remove("collapsed");
      toggleIcon.textContent = "▾";
      toggleText.textContent = "收起档案";
    }
  });
}

function showError(msg) {
  if (detailOpName) detailOpName.textContent = msg;
  if (mainArt) mainArt.src = "../operator_portrait_placeholder.img";
}

loadDetail();
