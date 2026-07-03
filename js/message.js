// ==========================================
// Arknights 同人站 - 留言板脚本
// ==========================================

function getLocalMsg() {
  var data = StorageUtil.get("msgList");
  return data || [
    { id: 1, user: "博士A", time: "2026-06-28", content: "新干员强度很不错，推荐大家练！尤其是三技能的爆发太强了。", likes: 12 },
    { id: 2, user: "刀客塔B", time: "2026-06-27", content: "这套时装原画太精美了，已全部拿下！珊瑚海岸系列太棒了", likes: 8 },
    { id: 3, user: "罗德岛清洁工", time: "2026-06-25", content: "活动关卡难度偏高，求攻略思路。有没有大佬分享一下低配打法？", likes: 15 },
    { id: 4, user: "源石虫保护协会", time: "2026-06-23", content: "终于把集成战略全结局通了！这次的设定真的很用心，期待新主题。", likes: 20 },
    { id: 5, user: "龙门近卫局", time: "2026-06-20", content: "有没有大佬分析一下当前版本的强度环境？新手入坑不知道怎么培养干员...", likes: 6 },
    { id: 6, user: "企鹅物流快递员", time: "2026-06-18", content: "能天使天下第一！不接受反驳！", likes: 25 }
  ];
}

function saveLocalMsg(list) {
  StorageUtil.set("msgList", list);
}

var msgContainer = document.getElementById("msgContainer");
var userNameInput = document.getElementById("userName");
var msgContentInput = document.getElementById("msgContent");
var postBtn = document.getElementById("postBtn");
var pagination = document.getElementById("pagination");
var totalMsgSpan = document.getElementById("totalMsg");
var nameCount = document.getElementById("nameCount");
var msgCount = document.getElementById("msgCount");

var msgList = getLocalMsg();
var pageSize = 6;
var currentPage = 1;
var nextId = msgList.length > 0 ? Math.max.apply(null, msgList.map(function(m) { return m.id; })) + 1 : 1;

if (userNameInput) {
  userNameInput.addEventListener("input", function() {
    if (nameCount) nameCount.textContent = userNameInput.value.length;
  });
}

if (msgContentInput) {
  msgContentInput.addEventListener("input", function() {
    if (msgCount) msgCount.textContent = msgContentInput.value.length;
  });
}

function renderMsg() {
  if (!msgContainer) return;

  var totalPage = Math.ceil(msgList.length / pageSize) || 1;
  if (currentPage > totalPage) currentPage = totalPage;
  if (currentPage < 1) currentPage = 1;

  var start = (currentPage - 1) * pageSize;
  var end = start + pageSize;
  var pageData = msgList.slice(start, end);

  if (totalMsgSpan) totalMsgSpan.textContent = msgList.length;

  if (msgList.length === 0) {
    msgContainer.innerHTML = '<div class="empty-msg"><p>还没有留言，快来成为第一位发言的博士吧！</p></div>';
    pagination.innerHTML = "";
    return;
  }

  var loginName = LoginState.isLogin() ? LoginState.getName() : "";

  msgContainer.innerHTML = "";
  pageData.forEach(function(msg) {
    var isOwner = loginName && msg.user === loginName;

    var dom = document.createElement("div");
    dom.className = "msg-item";
    dom.setAttribute("data-msg-id", msg.id);
    dom.innerHTML =
      '<div class="msg-header">' +
        '<span class="msg-user">' + escapeHtml(msg.user) + '</span>' +
        '<span class="msg-time">' + msg.time + '</span>' +
      '</div>' +
      '<div class="msg-content">' + escapeHtml(msg.content) + '</div>' +
      '<div class="msg-edit-area" style="display:none;">' +
        '<textarea class="edit-textarea" rows="3" maxlength="500">' + escapeHtml(msg.content) + '</textarea>' +
        '<div class="edit-actions">' +
          '<button class="edit-save-btn">保存</button>' +
          '<button class="edit-cancel-btn">取消</button>' +
        '</div>' +
      '</div>' +
      '<div class="msg-actions">' +
        '<button class="msg-like-btn" data-id="' + msg.id + '">赞 ' + (msg.likes || 0) + '</button>' +
        '<button class="msg-reply-btn" data-id="' + msg.id + '">回复</button>' +
        (isOwner ? '<button class="msg-edit-btn" data-id="' + msg.id + '">编辑</button>' : '') +
        (isOwner ? '<button class="msg-del-btn" data-id="' + msg.id + '">删除</button>' : '') +
      '</div>';
    msgContainer.appendChild(dom);
  });

  msgContainer.querySelectorAll(".msg-like-btn").forEach(function(btn) {
    btn.addEventListener("click", function() {
      var id = Number(btn.dataset.id);
      var found = msgList.find(function(m) { return m.id === id; });
      if (found) {
        found.likes = (found.likes || 0) + 1;
        saveLocalMsg(msgList);
        btn.textContent = '赞 ' + found.likes;
        btn.classList.add("liked");
        setTimeout(function() { btn.classList.remove("liked"); }, 600);
      }
    });
  });

  msgContainer.querySelectorAll(".msg-reply-btn").forEach(function(btn) {
    btn.addEventListener("click", function() {
      var id = Number(btn.dataset.id);
      var found = msgList.find(function(m) { return m.id === id; });
      if (found) {
        showTip("回复 @" + found.user + "：功能开发中");
      }
    });
  });

  // --- 编辑按钮 ---
  msgContainer.querySelectorAll(".msg-edit-btn").forEach(function(btn) {
    btn.addEventListener("click", function() {
      var id = Number(btn.dataset.id);
      enterEditMode(id);
    });
  });

  // --- 删除按钮 ---
  msgContainer.querySelectorAll(".msg-del-btn").forEach(function(btn) {
    btn.addEventListener("click", function() {
      var id = Number(btn.dataset.id);
      var found = msgList.find(function(m) { return m.id === id; });
      if (!found) return;
      if (confirm("确定要删除这条留言吗？\n\n\"" + found.content.substring(0, 50) + (found.content.length > 50 ? "…" : "") + "\"")) {
        msgList = msgList.filter(function(m) { return m.id !== id; });
        saveLocalMsg(msgList);
        renderMsg();
        showTip("留言已删除");
      }
    });
  });

  renderPagination(totalPage);
}

function renderPagination(totalPage) {
  if (!pagination) return;

  if (totalPage <= 1) {
    pagination.innerHTML = "";
    return;
  }

  var html = '<button ' + (currentPage === 1 ? "disabled" : "") + ' data-page="prev">上一页</button>';

  for (var i = 1; i <= totalPage; i++) {
    html += '<button class="' + (i === currentPage ? 'active' : '') + '" data-page="' + i + '">' + i + '</button>';
  }

  html += '<button ' + (currentPage === totalPage ? "disabled" : "") + ' data-page="next">下一页</button>';

  pagination.innerHTML = html;

  pagination.querySelectorAll("button").forEach(function(btn) {
    btn.addEventListener("click", function() {
      var page = btn.dataset.page;
      if (page === "prev") { if (currentPage > 1) currentPage--; }
      else if (page === "next") { if (currentPage < totalPage) currentPage++; }
      else { currentPage = Number(page); }
      renderMsg();
      msgContainer.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}

function escapeHtml(str) {
  var div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

// ========== 编辑模式 ==========
function enterEditMode(id) {
  var item = document.querySelector('.msg-item[data-msg-id="' + id + '"]');
  if (!item) return;

  var contentDiv = item.querySelector(".msg-content");
  var editArea = item.querySelector(".msg-edit-area");
  var actionsDiv = item.querySelector(".msg-actions");
  var textarea = editArea.querySelector(".edit-textarea");

  contentDiv.style.display = "none";
  editArea.style.display = "block";
  // 隐藏操作区
  if (actionsDiv) actionsDiv.style.display = "none";

  textarea.focus();
  // 光标移到末尾
  textarea.setSelectionRange(textarea.value.length, textarea.value.length);

  var saveBtn = editArea.querySelector(".edit-save-btn");
  var cancelBtn = editArea.querySelector(".edit-cancel-btn");

  // 保存
  saveBtn.onclick = function() {
    var newContent = textarea.value.trim();
    if (!newContent || newContent.length < 2) {
      showTip("留言内容至少需要2个字符");
      return;
    }
    var found = msgList.find(function(m) { return m.id === id; });
    if (found) {
      found.content = newContent;
      saveLocalMsg(msgList);
      renderMsg();
      showTip("留言已更新");
    }
  };

  // 取消
  cancelBtn.onclick = function() {
    contentDiv.style.display = "";
    editArea.style.display = "none";
    if (actionsDiv) actionsDiv.style.display = "";
  };
}

if (postBtn) {
  postBtn.addEventListener("click", function() {
    var name = userNameInput.value.trim() || "匿名博士";
    var content = msgContentInput.value.trim();

    if (!content) return showTip("请输入留言内容");
    if (content.length < 2) return showTip("留言内容至少需要2个字符");

    var now = new Date();
    var timeStr = now.getFullYear() + "-" +
      String(now.getMonth() + 1).padStart(2, "0") + "-" +
      String(now.getDate()).padStart(2, "0");

    var newMsg = { id: nextId++, user: name, time: timeStr, content: content, likes: 0 };

    msgList.unshift(newMsg);
    saveLocalMsg(msgList);

    userNameInput.value = "";
    msgContentInput.value = "";
    if (nameCount) nameCount.textContent = "0";
    if (msgCount) msgCount.textContent = "0";

    currentPage = 1;
    renderMsg();
    showTip("留言发布成功！");
  });
}

renderMsg();
