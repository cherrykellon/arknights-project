// ==========================================
// Arknights 同人站 - 登录/注册逻辑
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

  // 在登录页隐藏右上角登录按钮（已经在登录页了）
  var navTools = document.querySelector(".nav-tools");
  if (navTools) {
    navTools.style.display = "none";
  }

  // ========== 元素引用 ==========
  var tabs = document.querySelectorAll(".login-tab");
  var loginForm = document.getElementById("loginForm");
  var registerForm = document.getElementById("registerForm");
  var switchLinks = document.querySelectorAll(".switch-link");

  // 输入框
  var loginUser = document.getElementById("loginUser");
  var loginPass = document.getElementById("loginPass");
  var regUser = document.getElementById("regUser");
  var regPass = document.getElementById("regPass");
  var regPass2 = document.getElementById("regPass2");

  // 错误 span
  var loginUserError = document.getElementById("loginUserError");
  var loginPassError = document.getElementById("loginPassError");
  var loginGlobalError = document.getElementById("loginGlobalError");
  var regUserError = document.getElementById("regUserError");
  var regPassError = document.getElementById("regPassError");
  var regPass2Error = document.getElementById("regPass2Error");
  var regGlobalError = document.getElementById("regGlobalError");

  // 获取重定向地址
  var redirectUrl = getQuery("redirect") || "../index.html";

  function getQuery(key) {
    var m = location.search.match(new RegExp("[?&]" + key + "=([^&]*)"));
    return m ? decodeURIComponent(m[1]) : null;
  }

  // ========== 标签切换 ==========
  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      var target = this.getAttribute("data-tab");
      switchTab(target);
    });
  });

  switchLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      var target = this.getAttribute("data-to");
      switchTab(target);
    });
  });

  function switchTab(target) {
    tabs.forEach(function (t) { t.classList.remove("active"); });
    document.querySelector(".login-tab[data-tab='" + target + "']").classList.add("active");

    loginForm.classList.remove("active");
    registerForm.classList.remove("active");

    if (target === "login") {
      loginForm.classList.add("active");
    } else {
      registerForm.classList.add("active");
    }

    // 切换时清除错误
    clearErrors();
  }

  // ========== 清除所有错误提示 ==========
  function clearErrors() {
    var errors = document.querySelectorAll(".form-error");
    errors.forEach(function (e) { e.classList.remove("show"); e.textContent = ""; });
  }

  // ========== 账号存储 ==========
  function getAccounts() {
    try {
      return JSON.parse(localStorage.getItem("akAccounts")) || [];
    } catch (e) {
      return [];
    }
  }

  function saveAccounts(accounts) {
    localStorage.setItem("akAccounts", JSON.stringify(accounts));
  }

  function findAccount(username) {
    var accounts = getAccounts();
    for (var i = 0; i < accounts.length; i++) {
      if (accounts[i].username === username) return accounts[i];
    }
    return null;
  }

  // ========== 表单验证 ==========

  // --- 登录 ---
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();
    clearErrors();
    var user = loginUser.value.trim();
    var pass = loginPass.value;
    var valid = true;

    if (!user) {
      loginUserError.textContent = "请输入用户名";
      loginUserError.classList.add("show");
      valid = false;
    }

    if (!pass) {
      loginPassError.textContent = "请输入密码";
      loginPassError.classList.add("show");
      valid = false;
    }

    if (!valid) return;

    // 验证账号
    var account = findAccount(user);
    if (!account) {
      loginGlobalError.textContent = "用户不存在，请先注册";
      loginGlobalError.classList.add("show");
      return;
    }

    if (account.password !== pass) {
      loginGlobalError.textContent = "密码错误，请重试";
      loginGlobalError.classList.add("show");
      return;
    }

    // 登录成功
    LoginState.login(user);

    // 显示成功并跳转
    showSuccessAndRedirect("登录成功，欢迎回来！", user);
  });

  // --- 注册 ---
  registerForm.addEventListener("submit", function (e) {
    e.preventDefault();
    clearErrors();
    var user = regUser.value.trim();
    var pass = regPass.value;
    var pass2 = regPass2.value;
    var valid = true;

    // 用户名验证
    if (!user) {
      regUserError.textContent = "请输入用户名";
      regUserError.classList.add("show");
      valid = false;
    } else if (user.length < 2) {
      regUserError.textContent = "用户名至少2个字符";
      regUserError.classList.add("show");
      valid = false;
    } else if (/[<>"'&\/]/.test(user)) {
      regUserError.textContent = "用户名包含非法字符";
      regUserError.classList.add("show");
      valid = false;
    }

    // 检查用户名是否已存在
    if (valid && findAccount(user)) {
      regUserError.textContent = "该用户名已被注册";
      regUserError.classList.add("show");
      valid = false;
    }

    // 密码验证
    if (!pass) {
      regPassError.textContent = "请输入密码";
      regPassError.classList.add("show");
      valid = false;
    } else if (pass.length < 4) {
      regPassError.textContent = "密码至少4个字符";
      regPassError.classList.add("show");
      valid = false;
    }

    // 确认密码
    if (!pass2) {
      regPass2Error.textContent = "请再次输入密码";
      regPass2Error.classList.add("show");
      valid = false;
    } else if (pass !== pass2) {
      regPass2Error.textContent = "两次输入的密码不一致";
      regPass2Error.classList.add("show");
      valid = false;
    }

    if (!valid) return;

    // 保存账号
    var accounts = getAccounts();
    accounts.push({ username: user, password: pass });
    saveAccounts(accounts);

    // 自动登录
    LoginState.login(user);

    // 显示成功并跳转
    showSuccessAndRedirect("注册成功，欢迎加入罗德岛！", user);
  });

  // ========== 成功提示 & 跳转 ==========
  function showSuccessAndRedirect(msg, name) {
    // 隐藏所有表单和标签
    document.querySelector(".login-tabs").style.display = "none";
    loginForm.classList.remove("active");
    registerForm.classList.remove("active");

    // 显示成功状态
    var tip = document.querySelector(".login-success-tip");
    if (!tip) {
      tip = document.createElement("div");
      tip.className = "login-success-tip";
      tip.innerHTML =
        '<div class="success-icon">&#10003;</div>' +
        '<p class="success-msg"></p>';
      document.querySelector(".login-container").appendChild(tip);
    }
    tip.querySelector(".success-msg").textContent = msg + "（" + name + "）";
    tip.classList.add("show");

    // 跳转
    setTimeout(function () {
      window.location.href = redirectUrl;
    }, 1200);
  }

});
