# Kimi Code Web UI — Ctrl+S 冲突修复脚本

一个 Violentmonkey/Tampermonkey 用户脚本，解决 [Kimi Code](https://www.kimi.com/code) Web UI 中 **Ctrl+S（steer/插嘴）与浏览器"保存页面"快捷键冲突**的问题。

## 问题

Kimi Code Web UI 把 steer（向正在运行的会话插入消息）绑定在 `Ctrl+S` 上。当页面没有拦截该按键的默认行为时，按下 `Ctrl+S` 会弹出浏览器的"保存页面"对话框，steer 功能同时失效。

## 原理

脚本在**捕获阶段**监听 `keydown`，仅对 `Ctrl+S` 调用 `preventDefault()`：

- 浏览器默认的"保存页面"行为被拦截 ✅
- 事件本身继续传播，Web UI 自己的 steer 处理器照常收到按键 ✅

脚本只作用于 `http://127.0.0.1:58627/*`（Kimi Code Web UI 的本地源），不影响其他网站的 Ctrl+S 行为。

## 安装

1. 安装用户脚本管理器：[Violentmonkey](https://violentmonkey.github.io/) 或 Tampermonkey
2. 点击安装：[kimi-webui-ctrl-s-fix.user.js](https://github.com/WeiPengyu407/kimi-webui-ctrl-s-fix/raw/main/kimi-webui-ctrl-s-fix.user.js)

## 许可

MIT
