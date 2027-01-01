// مساعد Luvoriq — website Gemini agent widget.
// Talks to POST /v1/site-agent/chat on the licensing Worker; the Gemini
// key lives only as a Worker secret, never in the browser.
(function () {
  var API = "https://licensing.muhamedhussein89.workers.dev/v1/site-agent/chat";
  var history = [];
  var busy = false;

  var root = document.createElement("div");
  root.className = "agent-root";
  root.innerHTML =
    '<button class="agent-fab" type="button" aria-expanded="false" aria-label="افتح مساعد Luvoriq">' +
    '<span class="agent-fab-dot" aria-hidden="true"></span>اسأل مساعد Luvoriq</button>' +
    '<section class="agent-panel" hidden aria-label="محادثة مساعد Luvoriq">' +
    '<header class="agent-head"><div><strong>مساعد Luvoriq</strong><small>وكيل Gemini — اسأل عن الأسعار والمميزات والتجربة</small></div>' +
    '<button class="agent-close" type="button" aria-label="اقفل المحادثة">✕</button></header>' +
    '<div class="agent-msgs" role="log" aria-live="polite"></div>' +
    '<div class="agent-quick">' +
    ["الاشتراك بكام؟", "فيه تجربة مجانية؟", "التخزين قابل للزيادة؟", "ادفع إزاي؟"]
      .map(function (q) { return '<button type="button" class="agent-chip">' + q + "</button>"; })
      .join("") +
    "</div>" +
    '<form class="agent-form"><input class="agent-input" type="text" maxlength="1000" placeholder="اكتب سؤالك عن Luvoriq…" aria-label="سؤالك" autocomplete="off">' +
    '<button class="agent-send" type="submit">ابعت</button></form>' +
    "</section>";
  document.body.appendChild(root);

  var fab = root.querySelector(".agent-fab");
  var panel = root.querySelector(".agent-panel");
  var msgs = root.querySelector(".agent-msgs");
  var form = root.querySelector(".agent-form");
  var input = root.querySelector(".agent-input");

  function linkify(text) {
    return text.replace(/\/(plans|buy|download|features|support)\//g, function (m) {
      return '<a href="' + m + '">' + m + "</a>";
    });
  }
  function addMsg(role, text) {
    var div = document.createElement("div");
    div.className = "agent-msg " + role;
    div.innerHTML = linkify(text.replace(/</g, "&lt;"));
    msgs.appendChild(div);
    msgs.scrollTop = msgs.scrollHeight;
    return div;
  }
  function openPanel() {
    panel.hidden = false;
    fab.setAttribute("aria-expanded", "true");
    root.classList.add("open");
    if (!history.length) {
      addMsg("assistant", "أهلاً بيك في Luvoriq. اسألني عن الأسعار، التجربة المجانية 14 يوماً، التخزين، أو طريقة الدفع.");
    }
    if (window.innerWidth > 640) input.focus();
  }
  function closePanel() {
    panel.hidden = true;
    fab.setAttribute("aria-expanded", "false");
    root.classList.remove("open");
  }
  fab.addEventListener("click", function () {
    panel.hidden ? openPanel() : closePanel();
  });
  root.querySelector(".agent-close").addEventListener("click", closePanel);

  function ask(question) {
    if (busy || !question.trim()) return;
    busy = true;
    history.push({ role: "user", content: question.trim() });
    addMsg("user", question.trim());
    var typing = addMsg("assistant typing", "بيكتب…");
    fetch(API, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ messages: history.slice(-12) }),
    })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        typing.remove();
        var reply = d && d.reply ? d.reply : "حصلت مشكلة، جرّب تاني أو شوف صفحة الدعم /support/.";
        history.push({ role: "assistant", content: reply });
        addMsg("assistant", reply);
      })
      .catch(function () {
        typing.remove();
        addMsg("assistant", "الاتصال قطع، جرّب تاني أو شوف صفحة الدعم /support/.");
      })
      .finally(function () { busy = false; if (window.innerWidth > 640) input.focus(); });
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var q = input.value;
    input.value = "";
    ask(q);
  });
  root.querySelectorAll(".agent-chip").forEach(function (chip) {
    chip.addEventListener("click", function () { ask(chip.textContent); });
  });
})();
