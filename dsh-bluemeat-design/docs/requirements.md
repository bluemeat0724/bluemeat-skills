# dsh-bluemeat-design 改造需求

- 状态：已实施（Stage 2 / Stage 3 完成）
- 日期：2026-11-03
- 上游：op7418/dsh-guizang-design v0.1.3（commit `d16cea6`，2026-10-31）
- 目标位置：本仓库 `dsh-bluemeat-design/`
- 运行环境：本机 DSH desktop profile（GUI `http://127.0.0.1:50312`）

## 1. 目标

把现在安装的「歸藏设计」插件改造成本仓库维护的 `dsh-bluemeat-design`：

1. 完整保留插件能力：5 个 skill、侧栏页面（概览 / 我的作品 / 内容生产工作流 / 语气档案 / 官方示例）、作品库、语气档案、命令入口。
2. 所有 skill 只允许用户主动调用（`/` 菜单），从模型可见目录中移除，模型不能自动加载或自动接下一步。
3. 插件身份、skill 名、工具名、路由、数据目录、CSS 类名前缀全部换成 BlueMeat。
4. skill 正文去品牌化；生成的 PPT、网页、卡片不写品牌署名；上游署名只保留在 NOTICE / LICENSE / README。
5. 6 份官方样张全部重做，内容为「统一设计系统」，不出现品牌页脚。
6. 在本机 desktop profile 安装并完成验收后，卸载旧的 `dsh-guizang-design`。

## 2. 非目标

- 不重做设计系统的视觉：主题、字体、版式、WebGL 特效、模板结构保持上游。
- 不发布 npm，不保留上游自动同步机制。
- 不做数据迁移：本机 `~/.dsh/guizang-design` 不存在，没有作品或语气档案。
- 不改 `skills/` 下其他全局 skill，也不把它们收进插件。
- 不做英文 README，不重拍 README 截图。
- 不自动 git commit；每个阶段结束给 diff 摘要，用户要求时再提交。

## 3. 现状

- 已安装插件：`dsh-guizang-design@0.1.3`，由 desktop profile 的 `package.json` 管理。
- 能力：4 个随包 skill（PPT、卡片、网页、去 AI 味）+ 1 个插件自有 skill（语气档案），加侧栏页面、作品库、工作流、语气档案。
- 4 个随包 skill 是上游 4 个仓库的快照，由 `tools/vendor-skills.mjs` 拉取；正文里有明确的「归藏」品牌、来源识别和赞助商说明。
- 6 份官方样张（PPT ×2、卡片 ×2、网页 ×2）都是上游作者的作品，带品牌页脚。
- 插件自带的图标和页面头像属于上游作者。
- 本机没有该插件的数据目录，升级不涉及迁移。

## 4. 已确认决策

| 决策点 | 结论 |
|---|---|
| 改造对象 | fork 完整的 `dsh-guizang-design`，保留整套功能 |
| 代码位置 | 本仓库新建 `dsh-bluemeat-design/` 子目录，现有 `skills/` 不动 |
| 改名深度 | 插件、skill、工具、路由、数据目录、CSS 类名/变量前缀全部换名 |
| skill 命令 | `bluemeat-ppt`、`bluemeat-cards`、`bluemeat-page`、`bluemeat-voice`；`humanizer-zh` 保持原名 |
| skill 来源 | 内联为本仓库源码，删除 vendor 脚本与生成声明，不再自动同步上游 |
| 手动调用 | 5 个 skill 全部 `disable-model-invocation`，模型目录不可见，只在 `/` 菜单出现 |
| 工作流 | 草稿预填或以 `/命令` 标注每一步；不再让模型自动接下一步 |
| 品牌名 | 界面和文档统一用「BlueMeat 设计」 |
| 品牌文案 | skill 正文去品牌化；生成物页脚/署名位置不写品牌 |
| 上游署名 | 只在 NOTICE / README 集中署名；LICENSE 原样保留 |
| 图标与头像 | 用 `bluemeat0724` 的 GitHub 头像；侧栏图标用居中裁剪版 |
| 官方样张 | 6 份全部重做，用「统一设计系统」内容；功能完成后生成 |
| 文档 | 极简中文 README，无截图；删除英文 README |
| 安装 | 本地 link 到 desktop profile，完整验收后卸载旧插件 |
| 交付节奏 | Stage 1 本文档 → Stage 2 改造与安装 → Stage 3 样张与收尾 |

## 5. 命名映射

| 对象 | 旧 | 新 |
|---|---|---|
| npm 包 | `dsh-guizang-design` | `dsh-bluemeat-design` |
| 插件 id / cordis id / client id | `guizang-design` / `dsh-guizang-design` | `bluemeat-design` / `dsh-bluemeat-design` |
| 侧栏与页面标题 | 歸藏设计 | BlueMeat 设计 |
| skill provider | `guizang-design` | `bluemeat-design` |
| 页面路由 | `/guizang-design` | `/bluemeat-design` |
| 数据目录 | `$DSH_HOME/guizang-design` | `$DSH_HOME/bluemeat-design` |
| 模型工具 | `guizang_library_add`、`guizang_voice` | `bluemeat_library_add`、`bluemeat_voice` |
| 页面事件 | `guizang-design:start` 等 | `bluemeat-design:start` 等 |
| PPT skill | `guizang-ppt-skill` | `bluemeat-ppt` |
| 卡片 skill | `guizang-social-card-skill` | `bluemeat-cards` |
| 网页 skill | `guizang-page-skill` | `bluemeat-page` |
| 语气 skill | `guizang-voice` | `bluemeat-voice` |
| 去 AI 味 skill | `humanizer-zh` | 不变 |
| 类名 / 标记前缀 | `gz-`、`GZ:` | `bm-`、`BM:` |
| CSS 变量 | `--guizang-*` | `--bluemeat-*` |
| 相关文件名 | `gz-swiss.css`、`gz-components.md`、`gz-theme.mjs`、`gz-fonts.mjs` 等 | 对应 `bm-*` |
| 正文全写品牌 | 归藏 / 歸藏 / Guizang / GUIZANG | BlueMeat / bluemeat |

替换顺序：先具体 skill 名，再全写品牌，再缩写前缀。`LICENSE`、`NOTICE`、README 的「来源与许可」段不参与机械替换。

## 6. 手动调用机制

两层同时生效：

1. 每个 `SKILL.md` frontmatter 增加：
   ```yaml
   disable-model-invocation: true
   user-invocable: true
   ```
2. `lib/skills.js` 的 provider invocation 改成：
   ```js
   { modelInvocable: false, userInvocable: true }
   ```

结果：

- 5 个 skill 不出现在模型可见的 skill 目录，模型无法自动加载。
- `/` 菜单仍能看到并使用 5 个命令；DSH 会给它们标记为仅用户可调用。
- `bluemeat_library_add`、`bluemeat_voice` 两个工具保持模型可调用，作品登记和语气档案读写不受影响。
- 多步工作流必须由用户在下一步主动发命令，不能靠模型续接。

## 7. 页面与工作流

- 侧栏五个页签全部保留：概览、我的作品、内容生产工作流、语气档案、官方示例。
- `lib/recipes.js` 的 SKILLS starter 全部改成新命令，并保留「预填但不发送」的交互。
- RECIPES 提示词改写：
  - 第一步以对应 `/bluemeat-*` 开头。
  - 需要第二步时，明确写「完成这一步后停下，提示我发送 `/bluemeat-* ...`」，不再出现「模型会接着调用」。
  - 工作流卡片上直接显示每一步的命令。
- 「做同款」「做新一期」「语气档案」按钮的草稿同样以对应命令开头。
- 页面里的「四个 skill」等计数和文案改成 5 个 skill。

## 8. 品牌、署名与许可

- 删除 `SKILL.md` 里的来源识别、作者维护声明、赞助商说明。
- 删除模板页脚、水印、演示稿角标里的品牌；生成物不出现品牌署名。
- 删除 `skills/guizang-social-card-skill/COMMERCIAL_LICENSING.md`（上游商业授权说明，不适用于本 fork）。
- 删除 `README.en.md`、`screenshots/`、`screenshots.json`、`docs/0.1.1-todo.md`。
- `LICENSE` 文件原样保留：根目录与 3 个 AGPL skill 的 AGPL-3.0 文本；`humanizer-zh` 的 MIT 文本及其版权行。
- 根目录新增 `NOTICE`，列出：
  - 上游插件 `op7418/dsh-guizang-design`（AGPL-3.0-only，commit `d16cea6`）；
  - 4 个 skill 仓库与 commit；
  - `humanizer-zh` 的 MIT 版权；
  - 本 fork 做过的修改：改名、去除品牌、改为手动调用、删除旧样张与赞助商说明、重做样张。
- `README.md` 用中文写：安装方式、5 个命令、页面能力、来源与许可、已知限制；不贴截图。
- 图标：下载 `https://github.com/bluemeat0724.png`，生成 `icon.png`（侧栏用居中裁剪）与 `gallery/avatar.jpg`（页面头像）。

## 9. 官方样张

6 份，ID 与上游一致，内容统一为「统一设计系统」：

| ID | skill | 内容 |
|---|---|---|
| `ppt-magazine` | `bluemeat-ppt` | 杂志风，墨水经典主题 |
| `ppt-swiss` | `bluemeat-ppt` | 瑞士风，克莱因蓝主题 |
| `card-editorial` | `bluemeat-cards` | 杂志风小红书组图 |
| `card-swiss` | `bluemeat-cards` | 瑞士风小红书组图 |
| `page-magazine` | `bluemeat-page` | 杂志风单页网页 |
| `page-swiss` | `bluemeat-page` | 瑞士风单页网页 |

生成方式：功能完成后，直接读仓库里的 skill 正文按步骤执行，不通过 DSH 的 `/` 命令，也不临时放开模型调用。产物放 `examples/`，同步更新 `examples/manifest.json` 与缩略图。

## 10. 安装与替换

- 用本地链接或 `npm pack` 把 `dsh-bluemeat-design` 装进 desktop profile；优先走市场插件的本地安装，必要时直接改 profile 的 `package.json` + pnpm。
- 安装后验证侧栏、页面、5 个命令和两个工具；旧的 `dsh-guizang-design` 在验证通过前保持安装。
- 验证通过后卸载 `dsh-guizang-design`，重启或热重载，确认没有重复入口、没有加载错误。
- 本机无旧数据，新数据目录从空开始；不写迁移逻辑。

## 11. 三阶段计划

### Stage 1 · 需求文档（本次）

- 写本文件并确认；不复制代码、不安装。

### Stage 2 · 改造与安装

1. 复制上游源码到 `dsh-bluemeat-design/`，删除不保留的文件。
2. 按映射表执行机械改名，重命名 skill 目录与文件。
3. 改 skill frontmatter 与 provider invocation，落实手动调用。
4. 去品牌化：skill 正文、模板、页面文案、页脚。
5. 改工作流、页面按钮、工具名、路由、数据目录。
6. 换图标与头像，写 NOTICE、README、来源说明。
7. 改写测试并跑通 `node --test`。
8. 本地安装到 desktop profile，完成 Stage 2 验收。
9. 输出 diff 摘要，等用户确认后进入 Stage 3。

### Stage 3 · 样张与收尾

1. 生成 6 份样张，更新 manifest 与缩略图。
2. 验收样张打开与「做同款」。
3. 卸载旧插件，重启验证。
4. 更新仓库根 `readme.md` 与 `AGENTS.md`。
5. 最终测试与验收清单，输出总结。

## 12. 验收清单

- [ ] 侧栏出现「BlueMeat 设计」，图标为本人头像裁剪版。
- [ ] 页面五个页签都能打开，无控制台错误。
- [ ] `/` 菜单出现 5 个命令：`/bluemeat-ppt`、`/bluemeat-cards`、`/bluemeat-page`、`/bluemeat-voice`、`/humanizer-zh`。
- [ ] 新会话里模型可见目录不包含这 5 个 skill，不能自动调用它们。
- [ ] 页面「开始创作」「做同款」「使用工作流」「语气档案」预填的草稿以正确命令开头。
- [ ] `bluemeat_library_add` 能登记作品，缩略图生成成功。
- [ ] `bluemeat_voice` 能读、写、记、收集语气档案。
- [ ] 6 份样张可打开，可「做同款」，页面无品牌页脚。
- [ ] 旧 `dsh-guizang-design` 卸载后无重复入口、无启动错误。
- [ ] `node --test` 全部通过。
- [ ] 仓库内除 LICENSE / NOTICE / README 来源段外，不出现 `guizang`、`归藏`、`GZ:`、`gz-`。

## 13. 风险与回退

| 风险 | 应对 |
|---|---|
| `gz-` 类名与 CSS 变量全量改名导致模板错位 | 机械替换后跑完整测试 + 6 份样张逐份目检；有问题按文件回退 |
| 手动调用让工作流断链 | 所有草稿显式写命令；页面显示步骤命令 |
| 本地 link 安装后 profile 启动失败 | 市场支持停用/恢复；保留旧插件，必要时改回 profile 依赖 |
| 样张生成耗时或浏览器依赖缺失 | 先跑通 PPT / 网页，再装 Chromium 跑卡片；逐份验收 |
| 上游 AGPL / MIT 署名处理不当 | LICENSE 原样保留，NOTICE 列全来源与修改；不删除版权行 |
| 页面里仍有隐藏品牌文案 | 机械替换后全仓 grep，白名单只留 LICENSE / NOTICE / README |

## 14. 待确认

- 无。Stage 2 / Stage 3 已按本文档实施。

## 15. 实施记录（2026-11-04）

- 插件以 `link:` 装进 desktop profile，宿主热加载成功；旧 `dsh-guizang-design` 已从依赖与 bundles 移除，旧路由返回 404。
- `node --test` 共 14 项全部通过；`skill` 工具加载 `bluemeat-ppt` 被拒（not available for model invocation）。
- 6 份样张写入 `examples/`，`examples/manifest.json` 可被插件页面读取；官方示例页显示 6 项。
- `bluemeat_voice` 与 `bluemeat_library_add` 在真实会话中调用成功；缩略图生成成功。
- 未执行 git commit；desktop profile 的 package / lock / patch 留有 `*.bak-*` 备份。
- 2026-11-10：「做同款」「做新一期」草稿改为只带标题、主题和摘要/备注，不再写本机文件路径；新增测试覆盖。
