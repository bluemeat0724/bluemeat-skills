import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'

const ROOT = fileURLToPath(new URL('..', import.meta.url))
const home = mkdtempSync(join(tmpdir(), 'bm-studio-'))
process.env.DSH_HOME = home
const { createSkillProvider, readSkills, REWRITES } = await import('../lib/skills.js')
const { addWork, dataDir, listWorks, removeWork } = await import('../lib/library.js')
const { RECIPES, SKILLS, nextIssue, nextOfWork } = await import('../lib/recipes.js')
const { libraryTool, voiceTool, TOOLS } = await import('../lib/tools.js')

const provider = createSkillProvider([join(ROOT, 'skills'), join(ROOT, 'own-skills')], ROOT)
const NAMES = ['bluemeat-cards', 'bluemeat-page', 'bluemeat-ppt', 'bluemeat-voice', 'humanizer-zh']

test('五个 skill 都注册了，名字合法，且只允许用户调用', async () => {
  const list = await provider.list({})
  assert.deepEqual(list.map((c) => c.name).sort(), NAMES)
  assert.equal(provider.name, 'bluemeat-design')
  for (const c of list) {
    assert.match(c.name, /^[a-z0-9]+(-[a-z0-9]+)*$/)
    assert.ok(c.description.length > 20)
    assert.equal(c.resourceBase.kind, 'directory')
    assert.deepEqual(c.invocation, { modelInvocable: false, userInvocable: true })
  }
})

test('每个 SKILL.md 都声明了手动调用', async () => {
  for (const c of await provider.list({})) {
    const fm = readFileSync(c.path, 'utf8').match(/^---\n([\s\S]*?)\n---/)
    assert.ok(fm, c.name)
    assert.match(fm[1], /^disable-model-invocation: true$/m, c.name)
    assert.match(fm[1], /^user-invocable: true$/m, c.name)
  }
})

test('加载正文：<SKILL_ROOT> 换成实际目录，末尾附上插件说明', async () => {
  const c = (await provider.list({})).find((x) => x.name === 'bluemeat-ppt')
  const d = await provider.get(c, {})
  assert.ok(!d.content.includes('<SKILL_ROOT>'))
  assert.ok(d.content.includes(join(ROOT, 'skills', 'bluemeat-ppt')))
  assert.match(d.content, /## 在 BlueMeat 设计插件（DSH）里使用/)
  assert.match(d.content, /bluemeat_library_add/)
  assert.match(d.content, /bluemeat_voice/)
  assert.ok(!d.content.split('## 在 BlueMeat 设计插件（DSH）里使用')[1].includes('.mjs'), '附注里不再让模型跑脚本（沙箱写不了数据目录）')
  assert.match(d.content, /演讲回收/)
  const v = await provider.get((await provider.list({})).find((x) => x.name === 'bluemeat-voice'), {})
  assert.ok(!v.content.includes('<PLUGIN_ROOT>'))
  assert.ok(!v.content.includes('在 BlueMeat 设计插件（DSH）里使用'))
  assert.ok(!/voice\.mjs|语料档案/.test(v.content))
})

test('只适用于 git clone 安装的步骤都换掉了：每条替换都命中，正文里不再有 git 命令', async () => {
  const skills = readSkills([join(ROOT, 'skills')])
  for (const [name, rules] of Object.entries(REWRITES)) {
    const s = skills.find((x) => x.name === name)
    assert.ok(s, name)
    for (const [from] of rules) assert.match(s.body, from, `${name}：上游改了这一段，更新 REWRITES`)
  }
  for (const c of await provider.list({})) {
    const d = await provider.get(c, {})
    assert.ok(!/git -C|git fetch|git pull|rev-list/.test(d.content), c.name)
  }
})

test('作品库：登记、重复登记只更新、卡片目录收图并选首图、移除', () => {
  assert.equal(dataDir(), join(home, 'bluemeat-design'))
  const page = join(home, 'task-page')
  mkdirSync(page, { recursive: true })
  writeFileSync(join(page, 'index.html'), '<h1>x</h1>')
  const a = addWork(join(page, 'index.html'), { skill: 'bluemeat-page', title: '一' })
  const b = addWork(join(page, 'index.html'), { skill: 'bluemeat-page', title: '二' })
  assert.equal(a.id, b.id)
  assert.equal(listWorks().length, 1)

  const card = join(home, 'task-card')
  mkdirSync(join(card, 'output'), { recursive: true })
  for (const f of ['wechat-1x1-cover.png', 'xhs-01-cover.png', 'xhs-02.png', 'wechat-cover-pair-preview.png']) writeFileSync(join(card, 'output', f), '')
  const c = addWork(card, { skill: 'bluemeat-cards', title: '卡片', column: '周记' })
  assert.equal(c.entry, 'output/xhs-01-cover.png')
  assert.equal(c.files.length, 3)
  assert.equal(addWork(card, { title: '卡片 v2' }).id, c.id)
  assert.equal(listWorks().length, 2)
  assert.ok(removeWork(c.id))
  assert.equal(listWorks().length, 1)
})

test('语气档案：note 追加到「对话中学到的」，脚本和工具写的是同一份', async () => {
  const run = (...a) => execFileSync('node', [join(ROOT, 'scripts/voice.mjs'), ...a], { env: { ...process.env, DSH_HOME: home }, encoding: 'utf8' })
  assert.match(run('show'), /还没有语气档案。这不是错误/)
  run('note', '第一条')
  await voiceTool.execute({ action: 'note', text: '第二条' })
  const text = readFileSync(run('path').trim(), 'utf8')
  assert.match(text, /^# 语气档案\n/)
  assert.match(text, /## 对话中学到的\n- \d{4}-\d{2}-\d{2}：第一条\n- \d{4}-\d{2}-\d{2}：第二条/)
  assert.equal((await voiceTool.execute({ action: 'show' })).text, text)
})

test('bluemeat_voice：save 覆盖整份档案，参数不对时报错', async () => {
  await voiceTool.execute({ action: 'save', text: '# 语气档案\n更新：2026-10-31\n\n## 节奏与结构\n- 短句多' })
  assert.match((await voiceTool.execute({ action: 'show' })).text, /## 节奏与结构\n- 短句多\n$/)
  await assert.rejects(voiceTool.execute({ action: 'save', text: '没有标题' }), /一级标题/)
  await assert.rejects(voiceTool.execute({ action: 'note' }), /需要 text/)
  await assert.rejects(voiceTool.execute({ action: 'delete' }), /action 只能是/)
  await assert.rejects(voiceTool.execute({ action: 'show', path: '/x' }), /未知参数 path/)
})

test('bluemeat_library_add：登记作品，要求绝对路径和已知的 skill', async () => {
  const dir = join(home, 'task-tool')
  mkdirSync(dir, { recursive: true })
  writeFileSync(join(dir, 'index.html'), '<h1>x</h1>')
  const v = await libraryTool.execute({ path: join(dir, 'index.html'), skill: 'bluemeat-ppt', title: '工具登记', column: '周记' })
  const w = listWorks().find((x) => x.id === v.id)
  assert.equal(w.title, '工具登记')
  assert.equal(w.column, '周记')
  assert.match(libraryTool.output.render({}, v)[0].text, /已登记：工具登记/)
  await assert.rejects(libraryTool.execute({ path: 'index.html', skill: 'bluemeat-ppt', title: 'x' }), /绝对路径/)
  await assert.rejects(libraryTool.execute({ path: join(dir, 'index.html'), skill: 'humanizer-zh', title: 'x' }), /skill 只能是/)
  await assert.rejects(libraryTool.execute({ path: join(dir, 'index.html'), skill: 'bluemeat-ppt' }), /缺少 title/)
})

test('工具定义符合 DSH 工具注册表的要求', () => {
  const walk = (n, at) => {
    assert.equal(typeof n.type, 'string', at)
    if (n.type === 'object') {
      assert.equal(typeof n.additionalProperties, 'boolean', `${at}.additionalProperties 要写明`)
      for (const k of n.required || []) assert.ok(n.properties[k], `${at}.required ${k}`)
      for (const [k, p] of Object.entries(n.properties)) walk(p, `${at}.${k}`)
    }
  }
  for (const t of TOOLS) {
    assert.match(t.name, /^[a-z][a-z0-9_]*$/)
    assert.equal(typeof t.output.render, 'function')
    walk(t.parameters, `${t.name}.parameters`)
    walk(t.output.schema, `${t.name}.output`)
  }
})

test('工作流和 skill 草稿都以 /命令开头，引用的 skill 都存在，后续步骤写明命令', async () => {
  const names = new Set((await provider.list({})).map((c) => c.name))
  for (const r of RECIPES) {
    assert.match(r.prompt, /^\/[a-z-]+ /)
    assert.ok(names.has(r.prompt.slice(1).split(' ')[0]), r.id)
    for (const s of r.steps) assert.ok(names.has(s), `${r.id}: ${s}`)
    if (r.steps.length > 1) assert.match(r.prompt, /提示我发送 `\//, r.id)
    assert.ok(!/模型自己|接着调用/.test(r.prompt), r.id)
  }
  for (const s of SKILLS) assert.ok(s.starter.startsWith(`/${s.name} `))
})

test('插件身份与路由', () => {
  const pkg = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8'))
  assert.equal(pkg.name, 'dsh-bluemeat-design')
  assert.equal(pkg.dsh.bundle.patch, './cordis.patch.yml')
  assert.match(readFileSync(join(ROOT, 'cordis.patch.yml'), 'utf8'), /id: bluemeat-design/)
  const idx = readFileSync(join(ROOT, 'lib/index.js'), 'utf8')
  assert.match(idx, /export const name = 'bluemeat-design'/)
  assert.match(idx, /const BASE = '\/bluemeat-design'/)
})

test('除 LICENSE / NOTICE / README / docs 外，不再出现旧品牌', () => {
  const skip = new Set(['LICENSE', 'NOTICE', 'README.md'])
  const bad = /guizang|归藏|GZ:|gz-/i
  const walk = (dir) => {
    for (const name of readdirSync(dir)) {
      const p = join(dir, name)
      if (name === 'node_modules' || name === '.git' || name === 'docs' || name === 'test') continue
      const st = statSync(p)
      if (st.isDirectory()) { walk(p); continue }
      if (skip.has(name)) continue
      if (!/\.(md|js|mjs|html|css|json|yml|yaml)$/.test(name)) continue
      assert.ok(!bad.test(readFileSync(p, 'utf8')), p)
    }
  }
  walk(ROOT)
})

test('聊天记录：多帧 zstd 会话里只取用户亲手发的消息，去掉 /命令 前缀，长消息优先写进素材', async () => {
  const { zstdCompressSync } = await import('node:zlib')
  const { userMessages, writeCorpus } = await import('../lib/history.js')
  const dir = join(home, 'sessions', '--ws--', 'session-abc')
  mkdirSync(dir, { recursive: true })
  const ev = (o) => JSON.stringify(o) + '\n'
  const long = '我写东西习惯先讲结论，再补一个具体的例子。'.repeat(6)
  const frames = [
    ev({ type: 'session', version: 4, id: 'session-abc' }),
    ev({ type: 'session/title', seq: 1, time: 1, data: { title: '测试会话' } }),
    ev({ type: 'user/message', seq: 2, time: 1793000000000, data: { source: { kind: 'user' }, content: [{ type: 'text', text: `/bluemeat-ppt ${long}` }] } }),
    ev({ type: 'user/message', seq: 3, time: 1793000001000, data: { source: { kind: 'skill-invocation' }, content: [{ type: 'text', text: 'skill 正文，不算用户写的'.repeat(5) }] } }),
    ev({ type: 'user/message', seq: 4, time: 1793000002000, data: { source: { kind: 'user' }, content: [{ type: 'text', text: '好' }] } }),
  ].map((f) => zstdCompressSync(Buffer.from(f)))
  writeFileSync(join(dir, 'session.v4.jsonl.zstd'), Buffer.concat(frames))
  const msgs = userMessages()
  assert.equal(msgs.length, 2)
  assert.ok(msgs[0].text.startsWith('我写东西习惯'))
  assert.equal(msgs[0].title, '测试会话')
  const out = join(home, 'corpus.md')
  const r = writeCorpus(out)
  assert.equal(r.messages, 1)   // 「好」太短，不进素材
  assert.match(readFileSync(out, 'utf8'), /## 2026-\d\d-\d\d · 测试会话\n\n我写东西习惯/)
})

test('官方示例清单完整，文件都在', () => {
  const manifest = JSON.parse(readFileSync(join(ROOT, 'examples', 'manifest.json'), 'utf8'))
  assert.equal(manifest.examples.length, 6)
  const ids = new Set()
  for (const e of manifest.examples) {
    assert.ok(NAMES.includes(e.skill), e.id)
    assert.ok(!ids.has(e.id), e.id)
    ids.add(e.id)
    for (const f of [e.entry, ...(e.files || []), ...(e.thumb ? [e.thumb] : [])]) {
      assert.ok(existsSync(join(ROOT, 'examples', f)), `${e.id}: ${f}`)
    }
  }
})

test('做同款 / 做新一期 的草稿不写本机路径', () => {
  const example = { title: '统一设计系统 · 瑞士风 PPT', skill: 'bluemeat-ppt', summary: '克莱因蓝主题，6 页，ASCII 呼吸场与网格背景。' }
  const p = nextOfWork(example)
  assert.match(p, /^\/bluemeat-ppt /)
  assert.match(p, /克莱因蓝主题/)
  assert.ok(!/\/Users\/|\/home\/|[A-Za-z]:[\\/]/.test(p))
  assert.ok(!p.includes('先看一下这份作品'))
  assert.ok(!p.includes('网格背景。'))

  const issue = nextIssue('周记', { ...example, title: '第 01 期' })
  assert.match(issue, /^\/bluemeat-ppt /)
  assert.ok(!/\/Users\//.test(issue))

  const work = nextOfWork({ title: '旧作品', skill: 'bluemeat-page', theme: 'ikb', note: '三栏，行距宽' })
  assert.match(work, /主题 ikb/)
  assert.match(work, /三栏，行距宽/)
  assert.ok(!/\/Users\//.test(work))
})
