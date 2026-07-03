// ==========================================
// Arknights 同人站 - 全局公共脚本
// ==========================================

// 全局DOM元素
const backTopBtn = document.querySelector(".back-top");

// 全局导航栏
var globalNav = document.querySelector(".global-nav");
var lastScrollY = 0;

// 滚动监听：返回顶部按钮 + 导航栏渐隐
window.addEventListener("scroll", function() {
  var scrollY = window.scrollY;

  // 返回顶部按钮
  if (backTopBtn) {
    if (scrollY > 400) {
      backTopBtn.classList.add("show");
    } else {
      backTopBtn.classList.remove("show");
    }
  }

  // 导航栏：向下滚动超过300px后渐隐
  if (globalNav) {
    if (scrollY > 300 && scrollY > lastScrollY) {
      globalNav.classList.add("hidden");
    } else if (scrollY < 200) {
      globalNav.classList.remove("hidden");
    }
  }

  lastScrollY = scrollY;
});

// 鼠标移到页面顶部附近时显示导航
if (globalNav) {
  document.addEventListener("mousemove", function(e) {
    if (e.clientY < 60 && window.scrollY > 300) {
      globalNav.classList.remove("hidden");
    }
  });
}

if (backTopBtn) {
  backTopBtn.addEventListener("click", function() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// 全局弹窗 - 关闭按钮绑定
document.addEventListener("click", (e) => {
  if (e.target.closest(".close-modal")) {
    const modal = e.target.closest(".global-modal");
    if (modal) modal.classList.remove("show");
  }
  if (e.target.classList.contains("global-modal")) {
    e.target.classList.remove("show");
  }
});

// ESC 关闭弹窗
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    const modals = document.querySelectorAll(".global-modal.show");
    modals.forEach(m => m.classList.remove("show"));
  }
});

// ========== 本地存储工具 ==========
const StorageUtil = {
  set(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {
      console.warn("localStorage write failed:", e);
    }
  },
  get(key) {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : null;
    } catch (e) {
      console.warn("localStorage read failed:", e);
      return null;
    }
  },
  remove(key) {
    localStorage.removeItem(key);
  }
};

// ========== 登录状态管理 ==========
const LoginState = {
  isLogin() {
    return StorageUtil.get("userLogin") || false;
  },
  login(name) {
    StorageUtil.set("userLogin", true);
    StorageUtil.set("userName", name);
  },
  logout() {
    StorageUtil.remove("userLogin");
    StorageUtil.remove("userName");
    StorageUtil.remove("collectOp");
    StorageUtil.remove("collectSkin");
  },
  getName() {
    return StorageUtil.get("userName") || "访客";
  }
};

// ========== 收藏工具 ==========
const CollectUtil = {
  getCollectList(type) {
    const key = type === "op" ? "collectOp" : "collectSkin";
    return StorageUtil.get(key) || [];
  },
  addCollect(type, id) {
    const key = type === "op" ? "collectOp" : "collectSkin";
    let list = this.getCollectList(type);
    if (!list.includes(id)) {
      list.push(id);
      StorageUtil.set(key, list);
      return true;
    }
    return false;
  },
  removeCollect(type, id) {
    const key = type === "op" ? "collectOp" : "collectSkin";
    let list = this.getCollectList(type);
    list = list.filter(item => item !== id);
    StorageUtil.set(key, list);
  },
  isCollected(type, id) {
    const list = this.getCollectList(type);
    return list.includes(id);
  },
  getCount(type) {
    return this.getCollectList(type).length;
  }
};

// ========== 图片下载工具 ==========
function saveImage(imgSrc, fileName) {
  var a = document.createElement("a");
  a.href = imgSrc;
  a.download = (fileName || "image") + ".png";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

// ========== 全局提示弹窗（Toast风格） ==========
function showTip(text, duration) {
  duration = duration || 2500;
  var existing = document.querySelector(".global-toast");
  if (existing) existing.remove();

  var toast = document.createElement("div");
  toast.className = "global-toast";
  toast.textContent = text;
  toast.style.cssText = [
    "position: fixed; top: 90px; left: 50%; transform: translateX(-50%);",
    "background: #141e18; color: #e2e8e4; padding: 12px 28px;",
    "z-index: 9999; font-size: 0.95rem;",
    "border: 1px solid #4ade80;",
    "box-shadow: 0 4px 20px rgba(0,0,0,0.5);",
    "animation: toastIn 0.3s ease, toastOut 0.3s ease " + (duration - 300) + "ms forwards;",
    "pointer-events: none;"
  ].join("");

  if (!document.getElementById("toast-styles")) {
    var style = document.createElement("style");
    style.id = "toast-styles";
    style.textContent = [
      "@keyframes toastIn { from { opacity:0; transform:translateX(-50%) translateY(-10px); }",
      "to { opacity:1; transform:translateX(-50%) translateY(0); } }",
      "@keyframes toastOut { from { opacity:1; }",
      "to { opacity:0; transform:translateX(-50%) translateY(-10px); } }"
    ].join(" ");
    document.head.appendChild(style);
  }

  document.body.appendChild(toast);
  setTimeout(function() { toast.remove(); }, duration);
}

// ========== 格式化日期 ==========
function formatDate(timestamp) {
  var d = new Date(timestamp);
  return d.getFullYear() + "-" +
    String(d.getMonth() + 1).padStart(2, "0") + "-" +
    String(d.getDate()).padStart(2, "0");
}

// ========== 星级字符串 ==========
function starString(n) {
  var s = "";
  for (var i = 0; i < Number(n); i++) { s += "★"; }
  return s;
}

// ========== 导航登录/登出按钮统一处理 ==========
function initNavAuth() {
  var navTools = document.querySelector(".nav-tools");
  if (!navTools) return;

  // 清空重建
  navTools.innerHTML = "";

  // 已登录状态
  if (LoginState.isLogin()) {
    var userName = LoginState.getName();

    // 收藏数量 — 点击跳转收藏页
    var badge = document.createElement("button");
    badge.className = "collect-badge";
    badge.title = "查看我的收藏";
    var opCount = CollectUtil.getCount("op");
    var skinCount = CollectUtil.getCount("skin");
    badge.innerHTML = "★ 收藏 " + opCount + " / " + skinCount;
    badge.addEventListener("click", function() {
      var isInPages = window.location.pathname.indexOf("/pages/") !== -1;
      var colPath = isInPages ? "collection.html" : "pages/collection.html";
      window.location.href = colPath;
    });

    // 用户名
    var nameSpan = document.createElement("span");
    nameSpan.className = "user-name-display";
    nameSpan.textContent = userName;

    // 登出按钮
    var logoutBtn = document.createElement("button");
    logoutBtn.className = "logout-btn";
    logoutBtn.textContent = "登出";
    logoutBtn.addEventListener("click", function() {
      if (confirm("确定要退出登录吗？退出后将清除收藏数据。")) {
        LoginState.logout();
        showTip("已退出登录");
        setTimeout(function() { location.reload(); }, 500);
      }
    });

    navTools.appendChild(badge);
    navTools.appendChild(nameSpan);
    navTools.appendChild(logoutBtn);

  } else {
    // 未登录状态 — 跳转到登录页
    var loginBtn = document.createElement("button");
    loginBtn.className = "login-btn";
    loginBtn.textContent = "登录";
    loginBtn.addEventListener("click", function() {
      // 根据当前页面路径决定登录页路径
      var isInPages = window.location.pathname.indexOf("/pages/") !== -1;
      var loginPath = isInPages ? "login.html" : "pages/login.html";
      // 带上 redirect 参数，登录成功后返回当前页
      var currentPage = encodeURIComponent(window.location.href);
      window.location.href = loginPath + "?redirect=" + currentPage;
    });

    navTools.appendChild(loginBtn);
  }
}

// ========== 页面加载初始化 ==========
document.addEventListener("DOMContentLoaded", function() {
  initNavAuth();
});

// ========== 滚动淡入动画 ==========
function initScrollReveal() {
  if (!("IntersectionObserver" in window)) return;
  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("fade-in-up");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll("[data-reveal]").forEach(function(el) {
    observer.observe(el);
  });
}

document.addEventListener("DOMContentLoaded", function() {
  initScrollReveal();
});
