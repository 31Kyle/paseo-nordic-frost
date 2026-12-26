# 极夜霜雪 · Nordic Frost

适用于 **Paseo**（ADE）的深蓝极夜配色主题与冬日氛围装饰插件，包含三层视差飘雪、顶部异步呼吸闪烁彩灯，以及输入框蚀刻冰晶边框、四角蕨霜、顶部积雪与发送阵风动效。

> 适用于 Paseo `>= 0.22.4`。配色主题支持全平台；飘雪、彩灯与输入框霜雪叠加层仅在桌面端与网页端生效。

## 效果预览（已脱敏）

> 以下截图已对侧边栏项目/会话列表、标题栏名称、用量数据、主机名、Windows 任务栏及水印做脱敏处理。

### 聊天界面与霜雪装饰

![极夜霜雪聊天界面预览](assets/preview-chat.png)

### 外观设置中的主题卡片

![极夜霜雪外观主题卡片](assets/preview-appearance.png)

## 特性

- **极夜霜雪配色主题**：深蓝极夜底 `#0f1722`、抬升面板 `#182230`、霜白文字 `#e8f4fb`、冰蓝边框与聚焦环 `#b9dcf0`、暖琥珀强调色 `#e69b4c`。
- **三层视差飘雪**：远景雪尘、中景柔光雪点、前景旋转细枝六角冰晶；经过代码块和输入框内部时自动压低透明度以保证文字清晰。
- **顶部呼吸闪烁彩灯**：默认垂挂在右上弧线（自动避让 Windows 最小化/最大化/关闭按钮），灯座与电线带微雪点缀，雪花飘过灯泡附近会映出暖金/冰蓝逆光；支持「暖琥珀 + 冰晶蓝」与「经典红绿金」配色，以及「右上角」/「顶部全宽双弧线」布局。
- **输入框霜雪装饰**：以 `pointer-events: none` 双层 Canvas 叠加实现四周冰霜玻璃框、3D 双峰挂雪、羽毛冰晶、融雪微光、右侧丝带旋风、发送按钮暖光呼吸，并自动检测并避让上方胶囊按钮（如任务数、子智能体、tok/s）；支持打字抖落细雪与发送消息时的飘雪阵风。
- **全界面克制点缀**：用户消息气泡顶边薄雪（随滚动自动裁剪）、代码块顶边薄霜与角落微雪、左侧边栏选中行细霜边与下方空白区慢落羽毛冰晶、窗口底边浅雪堆，以及鼠标吹雪互动（拨开飘雪、拂过雪盖或彩灯惊起雪屑）。
- **完整可配置与无障碍支持**：窗口隐藏时自动暂停渲染，遵循系统“减弱动态效果”偏好；支持仅在极夜霜雪主题激活时显示装饰。

## 安装方法

> **安全提示**：Paseo 插件属于受信任、无沙箱代码。服务端代码会在你的 daemon 主机上无沙箱运行，客户端代码会在 Paseo 应用内运行。安装前请自行审阅本仓库源码，并确保宿主机的 `config.json` 中已开启 `pluginsEnabled: true`。

### 方式一：直接从 GitHub 安装（推荐）

```bash
paseo plugin install github:31Kyle/paseo-nordic-frost --ref main
```

（`install` 与 `add` 等价；也可指定 `--id nordic-frost` 自定义运行时插件 ID。）

### 方式二：克隆到本地安装（便于二开）

```bash
git clone https://github.com/31Kyle/paseo-nordic-frost.git
cd paseo-nordic-frost
npm install
npm run typecheck
paseo plugin install "$(pwd)"
```

Windows PowerShell：

```powershell
git clone https://github.com/31Kyle/paseo-nordic-frost.git
cd paseo-nordic-frost
npm install
npm run typecheck
paseo plugin install "$PWD"
```

### 启用与设置

1. 首次安装后，在 Paseo 桌面端弹出的信任确认框中确认允许运行。
2. 到 **Settings → Appearance → Theme** 选择 **极夜霜雪 / Nordic Frost**。
3. 到 **Settings → Plugins → 极夜霜雪 / Nordic Frost** 调整动效参数（修改即时生效并自动保存）：
   - 启用/关闭全部装饰、仅在极夜霜雪主题下启用、遵循减弱动态效果
   - 彩灯闪烁开关、位置（右上角 / 全宽双弧线）、配色（暖琥珀 + 冰晶蓝 / 经典红绿金）
   - 飘雪开关、雪量密度（轻柔 / 适中 / 浪漫大雪）、风速（微风 / 轻风 / 阵风）、代码区避让
   - 输入框霜边积雪、发送消息飘雪阵风、用户消息气泡薄雪、彩灯积雪与受光雪花、鼠标吹雪互动、窗口底边浅雪堆、代码块顶边薄霜、侧边栏细霜与慢落冰晶、立即预览扬雪、恢复默认设置
4. 打开 Command Center（`Ctrl+K` / `Cmd+K`）可快捷执行：
   - 切换下雪动画
   - 切换顶部彩灯闪烁
   - 触发一次飘雪阵风

## 常用维护命令

```bash
paseo plugin ls
paseo plugin logs nordic-frost-christmas
paseo plugin reload nordic-frost-christmas
paseo plugin update nordic-frost-christmas
paseo plugin disable nordic-frost-christmas
paseo plugin remove nordic-frost-christmas
```

> 注：本仓库默认保留插件清单中的运行时 ID `nordic-frost-christmas`；若安装时通过 `--id` 指定了其他 ID，请将上述命令中的 ID 替换为对应名称。

## 本地开发

```bash
npm install
npm run typecheck
```

- `index.client.tsx` / `client/web.ts` / `client/settings-screen.tsx` / `client/i18n.ts`：客户端主题注册、双层 Canvas 动效引擎、设置界面与中英文文案
- `shared/settings.ts`：Zod 设置契约与默认值
- `index.server.ts`：注册宿主 daemon 设置持久化
