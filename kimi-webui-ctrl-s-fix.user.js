// ==UserScript==
// @name         Kimi Web UI: Ctrl+S 不再弹浏览器保存页
// @namespace    pengyu.local
// @version      1.1.0
// @description  让 Kimi Code Web 主输入框先处理 Ctrl+S / Cmd+S，再按需阻止浏览器保存网页。
// @match        http://127.0.0.1/*
// @match        http://localhost/*
// @noframes
// @run-at       document-start
// @grant        none
// ==/UserScript==

// 必须在冒泡阶段兜底。捕获阶段取消事件会让 ProseMirror 跳过 Kimi 的快捷键。
window.addEventListener('keydown', function (event) {
  if (event.defaultPrevented || event.isComposing || event.keyCode === 229) return;
  if (event.ctrlKey === event.metaKey || event.shiftKey || event.altKey) return;
  if (event.key !== 's' && event.key !== 'S') return;

  // kimi web 的端口会变。只处理主对话编辑器，保留其他本地页面的保存快捷键。
  if (!(event.target instanceof Element)) return;
  if (!event.target.closest('#app .chat-main .composer-card .ProseMirror[contenteditable="true"]')) return;
  event.preventDefault();
});
