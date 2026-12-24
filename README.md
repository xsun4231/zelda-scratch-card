# 你今天是什么塞尔达（刮刮卡兴趣卡）

刮刮卡式的兴趣卡：刮开银色涂层，抽出塞尔达系列某部作品里的一位角色。下方是维基风格的人物图鉴，按作品分组收集已刮开的卡片。

- `card/`：页面本体（单个 HTML，无依赖）。用任意静态服务器打开 `card/index.html`。
  - `card/img/`：角色贴纸图（`<角色id>.webp`）和作品封面（`cover-<作品id>.jpg`）。
- `frames/`：每部作品的专属卡框。
  - `边框提示词.md`：20 部作品的 Gemini 提示词。
  - `gemini-raw/`：Gemini 原图，命名为 `<作品id>.jpeg`（oot、mm、ph、eow）。
- `card/frames/<作品id>.webp`：抠好中间窗口的透明卡框，页面直接使用。

在线预览：https://claude.ai/artifact/Tso2MqjTjsfBDiN9DVb6Um

## 各平台版本

- 抖音兴趣卡：`douyin-card/`。`opencard/` 是卡面，`src/pages/index` 是落地页「海拉鲁人物图鉴」，卡面上的「查看图鉴」会带着收集记录跳过去。
- 小红书小工具：`xhs/`。
  - `src/`：页面代码（刮卡、图鉴两个页签，存图和发笔记走小红书容器接口）。
  - `build.py`：`python xhs/build.py`（需要 pillow）。角色数据和图片从 `card/` 取，检查后产出 `xhs/dist/` 和 `xhs/release/zelda-scratch-minitool.zip`，后者用来上传创服平台。
  - `subset_font.py`：改了界面文字或角色介绍后，用它重建字体子集。
  - 上传时要勾选「保存到相册」和「发布笔记」相关权限，没勾选的接口会被平台拦掉。
  - 试玩：https://claude.ai/artifact/QgPpdnVWqFB9FeV1hY9uYa
