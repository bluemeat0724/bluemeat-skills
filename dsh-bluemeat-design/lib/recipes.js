// 页面里的「skill」和「内容生产工作流」。工作流是跨 skill 的常用组合：点一下就在新对话里填好第一步草稿，用户补上内容再发。
// 草稿以 /命令开头（DSH 把它当成用户显式调用这个 skill）。插件里的 skill 只能手动调用，所以后续步骤由页面标注命令，模型不会自己接着调。

export const SKILLS = [
  {
    name: 'bluemeat-ppt', title: '网页 PPT', family: '杂志风 / 瑞士风',
    short: '横向翻页的单文件 PPT',
    blurb: '横向翻页的单文件 PPT：WebGL 背景、演讲者视图、讲稿备注、数据大字报。',
    starter: '/bluemeat-ppt 帮我做一份 PPT。\n\n主题：\n受众：\n时长：\n素材：',
  },
  {
    name: 'bluemeat-cards', title: '图文卡片', family: '杂志风 / 瑞士风',
    short: '小红书组图、公众号封面',
    blurb: '小红书 3:4 组图、公众号 21:9 头图和 1:1 分享卡，一条命令出 PNG。',
    starter: '/bluemeat-cards 帮我做一组小红书卡片。\n\n内容：',
  },
  {
    name: 'bluemeat-page', title: '网页排版', family: '杂志风 / 瑞士风',
    short: '文章排成精排网页',
    blurb: '把文章、笔记排成精排单页网页，可导出 PDF 和长图。',
    starter: '/bluemeat-page 把下面这篇文章排成网页。\n\n',
  },
  {
    name: 'humanizer-zh', title: '去 AI 味', family: '中文润色',
    short: '删掉套话，留下你的语气',
    blurb: '删掉空话、重复和模板化表达，保留事实和作者自己的语气。',
    starter: '/humanizer-zh 帮我把下面这段文字去掉 AI 味：\n\n',
  },
]

export const RECIPES = [
  {
    id: 'one-article-three-outputs', title: '一篇文章，三种出口',
    summary: '同一篇文章排成网页，再做小红书组图和公众号封面，三者用同一套主题。',
    steps: ['bluemeat-page', 'bluemeat-cards'],
    prompt: '/bluemeat-page 把下面这篇文章排成网页。排完以后停下，把输出文件路径告诉我，并提示我发送 `/bluemeat-cards 参考 <刚排好的网页路径> 做一组小红书卡片和公众号封面（21:9 头图 + 1:1 分享卡），主题保持一致`。不要自己加载卡片 skill。\n\n文章：\n',
  },
  {
    id: 'humanize-then-typeset', title: '先去 AI 味，再排版',
    summary: '先把文字改自然，确认改动后再排成网页。',
    steps: ['humanizer-zh', 'bluemeat-page'],
    prompt: '/humanizer-zh 先把下面的文字去掉 AI 味，改完列出主要改动给我确认。确认后停下，提示我发送 `/bluemeat-page 把改好的文字排成网页`；不要自己加载排版 skill。\n\n',
  },
  {
    id: 'talk-to-article', title: '演讲回收',
    summary: '讲完的 PPT 不浪费：按讲稿备注和每页内容整理成文章，排成网页。',
    steps: ['bluemeat-page', 'humanizer-zh'],
    prompt: '/bluemeat-page 把这份 PPT 整理成一篇文章并排成网页：先读 deck 里每页的内容和演讲备注，按讲的顺序写成文章，保留口语里说得好的句子。整理完停下；如果还需要去 AI 味，提示我发送 `/humanizer-zh 把这篇整理稿去掉 AI 味`，不要自己加载润色 skill。\n\nPPT 文件：\n',
  },
  {
    id: 'brand-kit', title: '品牌套件',
    summary: '用品牌色生成一套受约束的主题，PPT 和卡片封面统一用它。',
    steps: ['bluemeat-ppt', 'bluemeat-cards'],
    prompt: '/bluemeat-ppt 用我们的品牌色做一份发布会 PPT（品牌色按 skill 里的品牌主题流程生成，不直接用原色）。做完停下，提示我发送 `/bluemeat-cards 用同一个品牌主题做公众号封面和 3 张小红书卡片`；不要自己加载卡片 skill。\n\n品牌色：#\n发布内容：\n',
  },
  {
    id: 'cover-matrix', title: '封面矩阵',
    summary: '一次做齐公众号 21:9 头图、1:1 分享卡和小红书 3:4 首图，同主题同关键词。',
    steps: ['bluemeat-cards'],
    prompt: '/bluemeat-cards 给这篇内容做一套封面矩阵：公众号 21:9 头图、1:1 分享卡、小红书 3:4 首图，同一套主题、同一组关键词，配对预览也出一张。\n\n内容：\n',
  },
  {
    id: 'bilingual', title: '中英双版本',
    summary: '一篇文章出中文和英文两版网页，英文按英文读者的习惯重写，不逐字直译。',
    steps: ['bluemeat-page'],
    prompt: '/bluemeat-page 把下面的文章做成中英两个版本的网页：英文版按英文读者的习惯重写（不逐字直译，专有名词保持一致），两版用同一套主题，各渲染一份。\n\n文章：\n',
  },
]

export const VOICE = {
  // 从 DSH 聊天记录学：素材由 /api/voice/collect 先整理好
  history: (r) => `/bluemeat-voice 从我在 DeepSeek 里的聊天记录学习我的语气。素材已经整理好：${r.path}（${r.sessions} 个会话里的 ${r.messages} 条消息，约 ${r.chars} 字，长消息优先）。按 skill 的步骤建档；已经有档案就更新，新发现和原来矛盾的地方列出来问我。建完把档案给我过目。`,
  articles: '/bluemeat-voice 用下面这些我写过的文章补充我的语气档案：新特征补进去，和原来矛盾的地方列出来问我。\n\n文章（文件路径、链接或直接贴）：\n',
}

// 做同款 / 做新一期只带标题、主题和备注，不把本机文件路径写进对话。
function styleHint(work) {
  const clean = (value) => String(value).replace(/[。．.；;，,]+$/, '').trim()
  if (work.summary) return `（${clean(work.summary)}）`
  const parts = []
  if (work.theme) parts.push(`主题 ${work.theme}`)
  if (work.note) parts.push(clean(work.note))
  return parts.length ? `（${parts.join('；')}）` : ''
}

// 专栏的「做新一期」：沿用最近一期的 skill、主题和版式
export function nextIssue(column, latest) {
  return `/${latest.skill || 'bluemeat-cards'} 这是专栏「${column}」的新一期。参考最近一期「${latest.title}」${styleHint(latest)}，保持同样的主题和版式；可以在「BlueMeat 设计」里打开对照。登记作品时 column 填「${column}」。\n\n本期内容：\n`
}

// 作品卡片上的「做同风格的下一份」
export function nextOfWork(work) {
  const skill = work.skill || 'bluemeat-page'
  return `/${skill} 参考作品库里的「${work.title}」${styleHint(work)}，按同样的风格和版式做一份新的。作品可以在「BlueMeat 设计」里打开对照。\n\n新内容：\n`
}
