# BlueMeat 设计 · dsh-bluemeat-design

DeepSeek Harness（dsh）插件：5 个手动触发的 skill，加一个侧栏展示库。网页 PPT、图文卡片、网页排版、去 AI 味、语气档案共用一套杂志风 / 瑞士风设计系统。

**所有 skill 都只能由用户在 `/` 菜单里主动调用。** 它们不会出现在模型可见的 skill 目录里，模型不能自动加载，也不能自动接着调下一步。

## 安装

### 本地安装

1. 在本目录安装运行依赖：

   ```bash
   pnpm install
   # 第一次出图如果提示缺少浏览器：
   pnpm exec playwright install chromium
   ```

2. 把本目录 link 进 dsh profile。在 profile 的 `package.json` 里加依赖，并把包名加进 `dsh.profile.bundles`：

   ```json
   {
     "dependencies": {
       "dsh-bluemeat-design": "link:/绝对路径/dsh-bluemeat-design"
     },
     "dsh": {
       "profile": {
         "bundles": ["…", "dsh-bluemeat-design"]
       }
     }
   }
   ```

3. 让宿主热加载或重启 dsh，侧栏出现「BlueMeat 设计」。

非 Electron 管理的 profile 也可以先用 `dsh plugin --profile <profile> add link:/绝对路径/dsh-bluemeat-design`，再把包名加进 bundles。

## 命令

| 命令 | 做什么 | 产出 |
|---|---|---|
| `/bluemeat-ppt` | 横向翻页网页 PPT，杂志风或瑞士风 | 单个 HTML |
| `/bluemeat-cards` | 小红书 3:4 组图、公众号 21:9 头图、1:1 分享卡 | PNG |
| `/bluemeat-page` | 把文章排成精排单页网页 | HTML / PDF / 长图 |
| `/humanizer-zh` | 删掉中文里的空话、重复和模板化表达 | 改好的文字 |
| `/bluemeat-voice` | 学习并保存你的写作语气档案 | Markdown |

页面里的「开始创作」「做同款」「使用工作流」「语气档案」都会开一个新对话并预填以命令开头的草稿；多步工作流在草稿里写明下一步要发送哪条命令。

## 页面

侧栏「BlueMeat 设计」有五个页签：

- **概览**：作品、专栏、工作流、语气档案的数量；skill 入口；最近作品。
- **我的作品**：skill 交付后用 `bluemeat_library_add` 登记，带缩略图；支持筛选、搜索、按专栏归组。
- **内容生产工作流**：跨 skill 的常用组合，标注每一步的命令。
- **语气档案**：查看档案；从本机 DSH 对话或你写过的文章学习。
- **官方示例**：6 份内置样张，可打开、可做同款。

## 数据

作品库和语气档案存在本机：

```text
$DSH_HOME/bluemeat-design/       # 默认 ~/.dsh/bluemeat-design/
```

插件只在这个目录读写，不需要迁移旧数据。

## 来源与许可

本插件是 [op7418/dsh-guizang-design](https://github.com/op7418/dsh-guizang-design) 的修改版，原项目与 skill 作者为 歸藏。改名、去品牌、手动调用改造和重做样张的说明见 [NOTICE](NOTICE)；上游仓库、commit 与许可也在那里。

- 本插件整体：AGPL-3.0-only，见 [LICENSE](LICENSE)。
- `humanizer-zh`：MIT，版权行保留在 [skills/humanizer-zh/LICENSE](skills/humanizer-zh/LICENSE)。
