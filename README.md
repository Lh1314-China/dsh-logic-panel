# 底层逻辑面板

看得到、改得动、关得掉——一个**闸门**，不是接管者。

## 它是什么

**左侧栏只有一个入口**「底层逻辑」，面板内两个内页（tab）切换，不占额外侧栏位：

- **注入总览**（tab 1）：55 块的结构层（来源标签、字数、首行）＋ 全文；可展开、可编辑、双确认保存。
- **闸门 · 运行时注册表**：静态扫出来的 section 名单（当前 5 个），勾选要关的段。
- **回滚存储**（tab 2）：修改记录按块保存，只回滚那一块；占用、版本数、清理都在这一页。

## 它不是什么

**它没有接入注入通道。** `index.js` 不调用 `system-prompt/assemble`，不注册 prompt 钩子做组装，不成为唯一来源。

它做的事只有一件：**在 agent 作用域注册同名 section**，用 DSH 官方语义遮蔽（shadow）原有的那一段。

```js
// 关掉一段
agent.ctx.systemPrompt.section({ name: 'cortex-self', order: 0, text: '' })
// 改掉一段
agent.ctx.systemPrompt.section({ name: 'cortex-self', order: 0, text: '新文本' })
```

原插件照常注册，只是被更内层盖住。撤掉这一层，原样回来。

## 闸门文件

控制面是一个 JSON 文件：

```
~/.dsh/profiles/<profile>/logic-panel/gate.json
```

```json
{
  "disable": ["cortex-self"],
  "override": { "deployment:persona-prefix": "你想替换的文本" }
}
```

- `disable` 优先于 `override`（禁就是禁）
- 文件不存在 = 没有闸门
- 文件坏 = 记一条 warn，按无闸门处理，**不静默、不抛错中断**
- 写入后**新会话**生效；已开的会话不变

## 为什么不是接管

闸门自己也是插件、也吃同一条通道。让它接管组装，等于把地基押在一个可卸载的插件上——它一坏，全局跟着坏。

现在的设计里，它**只加一层遮蔽**：能加就加，加不上就报 `blocked`，从不静默吞掉。

## 已知 section 名单怎么来的

`known-sections.json` 是从已装插件源码里静态扫出来的（`systemPrompt.section/context({ name: ... })`），只读、不执行代码。换记忆插件、升级版本后重扫一次即可：

```powershell
node tools/scan-sections.mjs "$env:USERPROFILE\.dsh\profiles\<profile>\node_modules" plugins/dsh-logic-panel/known-sections.json
```

## 本地自用 vs 发布

`snapshot.json` 含本机真实提示正文（私人称呼、私人段落、账号名）。**发布前必须换成脱敏版**：

```powershell
node tools/gen-panel-data.mjs <session.vN.jsonl.zstd> snapshot.json --redact
```

`--redact` 只输出序号、字数、类别、行数，首行一律替换为占位——实测零泄露。

## 验证

```powershell
node --test plugins/dsh-logic-panel/test/host.test.mjs   # 14 项
node tools/selfcheck.mjs plugins/dsh-logic-panel          # 12 项
```

连跑 7 遍结果一致（14/14 · 12/12 · 70775 bytes）。
