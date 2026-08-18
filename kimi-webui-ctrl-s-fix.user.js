// ==UserScript==
// @name         Kimi Web UI: Ctrl+S 不再弹浏览器保存页
// @namespace    pengyu.local
// @version      1.0
// @description  在 Kimi Code Web UI 页面上拦截 Ctrl+S 的浏览器默认行为（保存页面），但不阻止事件传播，Web UI 自己的插嘴(steer)功能不受影响
// @match        http://127.0.0.1:58627/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

window.addEventListener('keydown', function (e) {
  if ((e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey && e.key.toLowerCase() === 's') {
    // 只 preventDefault（拦浏览器"保存页面"），不 stopPropagation（Web UI 的 steer 照常收到事件）
    e.preventDefault();
  }
}, true);
