# Pele Mermaid

由 **[Pele](https://pele.run/)**（`pele.run`）驱动的 [Cindy](https://github.com/makecindy/cindy) 轻量级离线 Mermaid 图表渲染插件。

Pele Mermaid 无需引入笨重的传统 Mermaid 运行时或发起任何外部网络请求，即可在 Cindy 内将流程图、时序图、类图、状态图、ER 图、甘特图等 Mermaid 代码快速渲染为自适应浅色/深色主题的清晰 SVG。

## 核心特性

- **基于 [pele.run](https://pele.run/) 离线引擎**：内置打包 `pele`（`pele.global.js`，零 CDN 依赖），纯离线同步渲染 SVG，启动快、体积轻。
- **对话内嵌渲染工具（`render_mermaid` / `$pele`）**：AI Agent 可直接调用 `render_mermaid`（或通过 `$pele` 唤起），在聊天流中展示交互式 SVG 图表卡片。
- **AI 回复正文渲染（`message.body` / `message.actions`）**：在任意包含 ```` ```mermaid ```` 代码块的 AI 回复上切换为 **Pele Mermaid** 视图，原地将所有已闭合的 Mermaid 围栏渲染为 SVG，同时保留正文与其它代码块。
- **实时 Mermaid 演练场（Playground）**：通过命令打开 **Pele Mermaid Playground**，内置流程图、时序图、状态图示例，支持实时编辑与防抖预览。
- **流式安全与语法错误自动降级**：
  - 流式输出期间若检测到未闭合的 ```` ```mermaid ```` 围栏，自动保持原始代码块展示，不触发渲染报错。
  - 所有 `pele.render()` 调用均包裹在 `try / catch` 中，遇到语法错误时优雅回退为格式化源码块，绝不破坏界面。
- **浅色 / 深色主题动态适配**：将 Pele 的 `--pele-*` CSS 变量（`--pele-bg`、`--pele-fg`、`--pele-muted`、`--pele-line`、`--pele-surface`、`--pele-surface-alt`、`--pele-border`）映射到 Cindy 宿主主题变量，切换浅色/深色模式即时生效，无需重新渲染。
- **实用交互工具栏**：支持缩放（`−` / `100%` / `+`）、切换源码视图、一键复制 Mermaid 源码与复制 SVG。
- **最小权限与纯离线运行**：仅申请 `context` 权限（用于在切换消息正文视图时读取回复文本），无需网络、文件系统、Node 进程或任何账号凭证。

## 本地开发

```bash
npm install
npm run build
npm test
```

## 致谢

- 渲染引擎：**[Pele](https://pele.run/)**（[github.com/obsidianmd/pele](https://github.com/obsidianmd/pele)，MIT 协议）
- 插件平台：**[Cindy](https://github.com/makecindy/cindy)**
