# 你今天是什么塞尔达（刮刮卡兴趣卡）

刮刮卡式的兴趣卡：刮开银色涂层，抽出塞尔达系列某部作品里的一位角色。下方是维基风格的人物图鉴，按作品分组收集已刮开的卡片。

- `card/`：页面本体（单个 HTML，无依赖）。用任意静态服务器打开 `card/index.html`。
  - `card/img/`：角色贴纸图（`<角色id>.webp`）和作品封面（`cover-<作品id>.jpg`）。
- `frames/`：每部作品的专属卡框。
  - `边框提示词.md`：20 部作品的 Gemini 提示词。
  - `gemini-raw/`：Gemini 原图，命名为 `<作品id>.jpeg`（oot、mm、ph、eow）。
- `card/frames/<作品id>.webp`：抠好中间窗口的透明卡框，页面直接使用。

在线预览：https://claude.ai/artifact/Tso2MqjTjsfBDiN9DVb6Um
