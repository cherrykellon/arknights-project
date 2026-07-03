// ==========================================
// Arknights 同人站 - 设定档案页脚本
// ==========================================

var enemyData = [
  { name: "整合运动士兵", type: "近战", typeClass: "tag-melee", feature: "基础近战单位，以数量优势发起群体进攻", img: "../头像_敌人_士兵.png" },
  { name: "源石虫", type: "远程", typeClass: "tag-range", feature: "远距离喷射源石液，对单个目标造成法术伤害", img: "../头像_敌人_源石虫.png" },
  { name: "游击队盾卫", type: "精英", typeClass: "tag-elite", feature: "持有重型盾牌，正面大幅减伤，需要侧面或法术攻击", img: "../头像_敌人_游击队盾卫.png" },
  { name: "萨卡兹术师", type: "远程·精英", typeClass: "tag-elite", feature: "释放破坏性源石技艺，攻击范围大且伤害极高", img: "../头像_敌人_萨卡兹术师.png" },
  { name: "霜星", type: "首领", typeClass: "tag-boss", feature: "整合运动干部，冰系源石技艺，拥有多阶段毁灭性攻击", img: "../头像_敌人_霜星.png" },
  { name: "浮士德", type: "远程·首领", typeClass: "tag-boss", feature: "整合运动狙击手，隐身机制与超远程打击", img: "../头像_敌人_浮士德.png" },
  { name: "源石畸变体", type: "精英", typeClass: "tag-elite", feature: "高度感染变异生物，攻击附带感染积累效果", img: "../头像_敌人_源石畸变体.png" },
  { name: "帝国精锐前锋", type: "近战", typeClass: "tag-melee", feature: "乌萨斯帝国精锐部队，高攻速高移动", img: "../头像_敌人_帝国前锋精锐.png" }
];

var enemyGrid = document.getElementById("enemyGrid");

function renderEnemyList() {
  if (!enemyGrid) return;

  enemyGrid.innerHTML = "";
  enemyData.forEach(function(enemy) {
    var dom = document.createElement("div");
    dom.className = "enemy-item";
    dom.innerHTML =
      '<img src="' + enemy.img + '" alt="' + enemy.name + '" loading="lazy" onerror="this.src=\'../enemy_placeholder.img\'">' +
      '<div class="info">' +
        '<h4>' + enemy.name + '</h4>' +
        '<p><span class="enemy-tag ' + enemy.typeClass + '">' + enemy.type + '</span></p>' +
        '<p>' + enemy.feature + '</p>' +
      '</div>';

    dom.addEventListener("click", function() {
      showTip(enemy.name + " -- " + enemy.feature, 3000);
    });

    enemyGrid.appendChild(dom);
  });
}

renderEnemyList();

// 剧情阅读按钮
var storyReadBtns = document.querySelectorAll(".story-read-btn");
storyReadBtns.forEach(function(btn) {
  btn.addEventListener("click", function(e) {
    e.stopPropagation();
    var card = btn.closest(".story-card");
    var title = card ? (card.querySelector("h3") ? card.querySelector("h3").textContent : "剧情") : "剧情";
    showTip("「" + title + "」完整剧情文本加载中（模拟）");
  });
});

// 世界观卡片悬停
var loreCards = document.querySelectorAll(".lore-card");
loreCards.forEach(function(card) {
  card.addEventListener("mouseenter", function() {
    var icon = this.querySelector(".lore-card-icon-img");
    if (icon) {
      icon.style.transform = "scale(1.2)";
      icon.style.transition = "transform 0.3s ease";
    }
  });
  card.addEventListener("mouseleave", function() {
    var icon = this.querySelector(".lore-card-icon-img");
    if (icon) {
      icon.style.transform = "scale(1)";
    }
  });
});
