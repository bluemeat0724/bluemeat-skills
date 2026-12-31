# bluemeat-skills

个人维护的 skill、DeepSeek Harness 插件与 Pony 全局指令集合，侧重手动触发，减少常驻上下文。

## 安装

### 全局 skills

默认只安装 `skills/` 下需手动触发的 skills，不包含项目级或实验性内容。实际安装路径由 `skills` CLI 根据目标 agent 选择。

```bash
npx skills add bluemeat0724/bluemeat-skills -g
```

### 项目级 skill

在目标项目根目录执行包含 skill name 的仓库子路径命令，不添加 `-g`：

```bash
npx skills add bluemeat0724/bluemeat-skills/skills-project-level/langchain-dev-guide
```

### 全局 AGENTS.md

将 [Pony 指令](agents_md/AGENTS.md) 安装到 `~/.agent/` 和 `~/.codex/`：

```bash
(script=$(curl -fsSL https://raw.githubusercontent.com/bluemeat0724/bluemeat-skills/main/agents_md/install.sh) && sh -c "$script")
```

脚本完整下载成功后才执行。安装时先下载并检查 `AGENTS.md` 非空，再备份旧文件到各自目录的 `AGENTS.md.bak.XXXXXX`，最后逐个原子替换；下载失败不修改原文件。目标为符号链接或非普通文件时停止安装。

本地自检：`python3 agents_md/test_install.py`。

## DSH 插件 · `dsh-bluemeat-design/`

把网页 PPT、图文卡片、网页排版、去 AI 味、语气档案五个 skill 和侧栏展示库打包成一个 DeepSeek Harness 插件。所有 skill 都带 `disable-model-invocation: true`，只能由用户在 `/` 菜单里主动调用。

- 插件代码、skill 正文和官方样张都在 [`dsh-bluemeat-design/`](dsh-bluemeat-design/)。
- 安装：在 dsh 插件页面添加本地插件，spec 填本目录的绝对路径，例如 `link:/Users/you/projects/bluemeat-skills/dsh-bluemeat-design`；或对自建 profile 运行 `dsh plugin --profile <profile> add link:<路径>`。
- 作品库和语气档案：`$DSH_HOME/bluemeat-design/`。
- 来源与许可见插件里的 [NOTICE](dsh-bluemeat-design/NOTICE)；上游是 [op7418/dsh-guizang-design](https://github.com/op7418/dsh-guizang-design)，AGPL-3.0-only。

这个目录不是 `npx skills add` 的 skill 目录，安装插件不会把这五个 skill 装进全局 skills。

## Skill 目录

### 手动触发 · `skills/`

以下 skills 均为 manual-only，需要用户主动调用。手动触发由 `disable-model-invocation: true`（Pi 等）与 `agents/openai.yaml` 里的 `policy.allow_implicit_invocation: false`（Codex）双门控保证，模型不会隐式调用。

| Skill | 用途 |
|---|---|
| `apple-glass-ui` | 克制的 Apple 风玻璃质感设计语言：玻璃仅用于导航、composer、浮层等控制层，内容面保持稳定、高对比；改进/评审/重构 Web 界面的视觉层级与响应式布局时使用，复用现有技术栈，只动视觉不动行为 |
| `architecture-evolution-review` | 从全代码库视角评估自然生长或 vibe-coded 项目的架构漂移，配套可失效的 Markdown 架构日志（`.architecture/optimization-log.md`）做增量复扫，避免每次重读未变代码；输出 `architecture-optimization-<project>-<YYYY-MM-DD-HHmm>.md`，含 Python 后端与 React 前端专项 reference |
| `code-audit` | 以资深架构师视角对整个代码库做全面审计：性能、代码精简、架构与可读性、健壮性与资源安全、并发与类型安全、安全与依赖治理六维度，按收益/风险三级输出重构方案；只报告不改码，不改变任何对外行为契约 |
| `deep-code-review` | 高推理模型专用的深度代码审查：从功能正确性与架构设计合理性两维度审查 PR/Diff，靠静态推理与反例构造发现缺陷，严禁全量回归测试，仅允许按需单点验证或自写最小 PoC 用证伪；输出按 Blocker/Major/Minor/Design Note 分级的结构化报告 |
| `grill-request` | 对需求/计划/任务做持续追问式访谈，沿设计树逐分支解耦依赖、逐项对齐决策；每个问题先给出推荐答案，可由代码/上下文确认的事实直接查证而非询问 |
| `html-report` | 生成自包含的 HTML 报告/文档（单文件、免构建、随处可开），代替 Markdown 交付可视化、可交互、可分享的输出 |
| `pony-plan` | Pony 人设全局规划指令：以「懒惰资深工程师」身份在规划阶段投入额外功夫，产出周全计划 |
| `install-project-skills` | 从 `impeccable` 和 `langchain-dev-guide` 中选择，确认后安装所选项到当前项目的 `.agents/skills/` |
| `review-commit-push` | 完整审核仓库变更，按功能点组织提交，每完成一批即单独推送，并保留无关用户改动 |
| `writing-great-skills` | Skill 编写的元参考：把可预测性作为根美德，定义上下文/认知负载、信息层级（in-skill step → in-skill reference → external reference）、leading word 等 vocabulary，及过早完成、冗余、no-op、否定等失败模式；写/审 skill 时随取随用 |

### 项目级 · `skills-project-level/`

| Skill | 用途 |
|---|---|
| `langchain-dev-guide` | LangChain / LangGraph 工程实践参考，覆盖 DeepAgents、结构化输出、兼容模型接入、中间件、流式输出和多 Agent 编排等常见问题 |

### 实验性 · `working/`

| Skill | 用途 |
|---|---|
| `working/prototype` | 一次性原型代码，针对难以在纸上推理的逻辑/状态模型或 UI 形态做快速验证；分 `LOGIC.md`（终端交互式状态机）与 `UI.md`（同路由多风格切换）两条分支，使用完即弃并沉淀决策 |
| `working/taste-skill` | Anti-slop 前端设计（skill 名 `design-taste-frontend`）：落地页、作品集与重设计场景推断合适的设计方向，输出非模板化界面；重设计先审计，交付前严格预检 |

## 手动触发配置

Cursor、Pi、Claude Code 使用 skill frontmatter 中的 `disable-model-invocation: true`。

Codex 通过 `agents/openai.yaml` 配置等价能力：

```yaml
policy:
  allow_implicit_invocation: false
```

## 致谢

- `langchain-dev-guide` 源自 [AgentSeek](https://github.com/ob-labs/agentseek/tree/main/skills/langchain-dev-guide)。本仓库维护精简入口，详细参考按需查阅。
- `grill-request`、`prototype` 受 [mattpocock/skills](https://github.com/mattpocock/skills) 启发。
- `taste-skill` 来自 [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill/blob/main/skills/taste-skill/SKILL.md)。

`pony` skill 与 `agents_md/AGENTS.md` Pony 人设受以下项目启发：

- [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail) — `ponytail:` 注释约定的原型
- [multica-ai/andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills) — 四大原则（Think Before Coding / Simplicity First / Surgical Changes / Goal-Driven Execution）的 LLM 行为基线；原作者 [Andrej Karpathy](https://github.com/karpathy)
