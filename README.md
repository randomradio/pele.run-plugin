# Pele Mermaid

A fast, lightweight, offline Mermaid diagram renderer plugin for [Cindy](https://github.com/makecindy/cindy), powered by **[Pele](https://pele.run/)** (`pele.run`).

Pele Mermaid turns Mermaid diagrams—flowcharts, sequence diagrams, class diagrams, state machines, ER diagrams, Gantt charts, and more—into crisp, theme-aware SVGs directly inside Cindy without heavy runtime dependencies or external network calls.

## Features

- **Powered by [pele.run](https://pele.run/)**: Bundles `pele` (`pele.global.js`, zero external CDN requests) directly inside the plugin UI for fast, synchronous SVG rendering.
- **Inline Agent Tool (`render_mermaid` / `$pele`)**: Any AI agent can invoke `render_mermaid` (or be prompted with `$pele`) to display an interactive SVG diagram card right in the chat stream.
- **Assistant Message Renderer (`message.body` & `message.actions`)**: Switch any assistant reply containing ```` ```mermaid ```` code blocks to the **Pele Mermaid** view to render all closed Mermaid fences in place while preserving surrounding prose and non-Mermaid code blocks.
- **Live Mermaid Playground**: Open the **Pele Mermaid Playground** command to paste, edit, and preview diagrams in real time with built-in Flowchart, Sequence, and State examples.
- **Streaming Safety & Graceful Fallback**:
  - Skips rendering unclosed ```` ```mermaid ```` fences during incremental streaming, displaying formatted raw code until the fence closes.
  - Wraps `pele.render()` in `try / catch` so malformed Mermaid syntax falls back cleanly to a formatted code block instead of breaking the UI.
- **Dynamic Light & Dark Theme Adaptation**: Maps Pele's `--pele-*` CSS custom properties (`--pele-bg`, `--pele-fg`, `--pele-muted`, `--pele-line`, `--pele-surface`, `--pele-surface-alt`, `--pele-border`) to Cindy's design tokens so diagrams adapt immediately when switching Light/Dark themes without re-rendering.
- **Interactive Controls**: Zoom (`−` / `100%` / `+`), toggle raw Mermaid source, copy Mermaid source, and copy rendered SVG.
- **Minimal Permissions & 100% Offline**: Only requests `context` (to read the message content when viewing an assistant reply). No network, filesystem, Node worker, or credential permissions required.

## Development

```bash
npm install
npm run build
npm test
```

## Credits

- Rendering engine: **[Pele](https://pele.run/)** ([github.com/obsidianmd/pele](https://github.com/obsidianmd/pele), MIT License)
- Built for **[Cindy](https://github.com/makecindy/cindy)**
