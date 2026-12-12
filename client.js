// @local/dsh-logic-panel · Client half.
// Two panels: the injection overview (every prompt block, editable with a
// second confirmation) and the rollback store (per-block history, size, cleanup).
// All state is browser-local; nothing here writes the profile or a session.
window.__ModuleLoader__.load({
  id: '@local/dsh-logic-panel',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const { useCallback, useMemo, useRef, useState } = React

    const STORE_KEY = 'dsh-logic-panel/v2'
    const SNAPSHOT = {"generatedAt":"2026-12-12T09:16:42.694Z","totalChars":16751,"blocks":52,"byCategory":{"identity":1,"tools":25,"memory":14,"team":4,"mcp":2,"app":4,"runtime":2},"items":[{"no":"01","chars":70,"category":"identity","label":"身份","preview":"[已脱敏] 身份 · 3 行","head":"[已脱敏] 身份 · 3 行"},{"no":"02","chars":112,"category":"tools","label":"工具规则","preview":"[已脱敏] 工具规则 · 1 行","head":"[已脱敏] 工具规则 · 1 行"},{"no":"03","chars":30,"category":"memory","label":"记忆注入（cortex）","preview":"[已脱敏] 记忆注入（cortex） · 2 行","head":"[已脱敏] 记忆注入（cortex） · 2 行"},{"no":"04","chars":133,"category":"tools","label":"工具规则","preview":"[已脱敏] 工具规则 · 5 行","head":"[已脱敏] 工具规则 · 5 行"},{"no":"05","chars":113,"category":"tools","label":"工具规则","preview":"[已脱敏] 工具规则 · 3 行","head":"[已脱敏] 工具规则 · 3 行"},{"no":"06","chars":41,"category":"tools","label":"工具规则","preview":"[已脱敏] 工具规则 · 1 行","head":"[已脱敏] 工具规则 · 1 行"},{"no":"07","chars":327,"category":"tools","label":"工具规则","preview":"[已脱敏] 工具规则 · 9 行","head":"[已脱敏] 工具规则 · 9 行"},{"no":"08","chars":282,"category":"memory","label":"记忆注入（cortex）","preview":"[已脱敏] 记忆注入（cortex） · 3 行","head":"[已脱敏] 记忆注入（cortex） · 3 行"},{"no":"09","chars":354,"category":"tools","label":"工具规则","preview":"[已脱敏] 工具规则 · 3 行","head":"[已脱敏] 工具规则 · 3 行"},{"no":"10","chars":30,"category":"memory","label":"记忆注入（cortex）","preview":"[已脱敏] 记忆注入（cortex） · 2 行","head":"[已脱敏] 记忆注入（cortex） · 2 行"},{"no":"11","chars":232,"category":"memory","label":"记忆注入（cortex）","preview":"[已脱敏] 记忆注入（cortex） · 6 行","head":"[已脱敏] 记忆注入（cortex） · 6 行"},{"no":"12","chars":172,"category":"memory","label":"记忆注入（cortex）","preview":"[已脱敏] 记忆注入（cortex） · 5 行","head":"[已脱敏] 记忆注入（cortex） · 5 行"},{"no":"13","chars":283,"category":"memory","label":"记忆注入（cortex）","preview":"[已脱敏] 记忆注入（cortex） · 3 行","head":"[已脱敏] 记忆注入（cortex） · 3 行"},{"no":"14","chars":412,"category":"memory","label":"记忆注入（cortex）","preview":"[已脱敏] 记忆注入（cortex） · 5 行","head":"[已脱敏] 记忆注入（cortex） · 5 行"},{"no":"15","chars":488,"category":"memory","label":"记忆注入（cortex）","preview":"[已脱敏] 记忆注入（cortex） · 16 行","head":"[已脱敏] 记忆注入（cortex） · 16 行"},{"no":"16","chars":47,"category":"memory","label":"记忆注入（cortex）","preview":"[已脱敏] 记忆注入（cortex） · 2 行","head":"[已脱敏] 记忆注入（cortex） · 2 行"},{"no":"17","chars":305,"category":"memory","label":"记忆注入（cortex）","preview":"[已脱敏] 记忆注入（cortex） · 4 行","head":"[已脱敏] 记忆注入（cortex） · 4 行"},{"no":"18","chars":414,"category":"memory","label":"记忆注入（cortex）","preview":"[已脱敏] 记忆注入（cortex） · 4 行","head":"[已脱敏] 记忆注入（cortex） · 4 行"},{"no":"19","chars":98,"category":"tools","label":"工具规则","preview":"[已脱敏] 工具规则 · 2 行","head":"[已脱敏] 工具规则 · 2 行"},{"no":"20","chars":12,"category":"memory","label":"记忆注入（cortex）","preview":"[已脱敏] 记忆注入（cortex） · 1 行","head":"[已脱敏] 记忆注入（cortex） · 1 行"},{"no":"21","chars":45,"category":"memory","label":"记忆注入（cortex）","preview":"[已脱敏] 记忆注入（cortex） · 1 行","head":"[已脱敏] 记忆注入（cortex） · 1 行"},{"no":"22","chars":245,"category":"memory","label":"记忆注入（cortex）","preview":"[已脱敏] 记忆注入（cortex） · 6 行","head":"[已脱敏] 记忆注入（cortex） · 6 行"},{"no":"23","chars":41,"category":"team","label":"团队/委派","preview":"[已脱敏] 团队/委派 · 1 行","head":"[已脱敏] 团队/委派 · 1 行"},{"no":"24","chars":310,"category":"team","label":"团队/委派","preview":"[已脱敏] 团队/委派 · 1 行","head":"[已脱敏] 团队/委派 · 1 行"},{"no":"25","chars":447,"category":"team","label":"团队/委派","preview":"[已脱敏] 团队/委派 · 1 行","head":"[已脱敏] 团队/委派 · 1 行"},{"no":"26","chars":143,"category":"tools","label":"工具规则","preview":"[已脱敏] 工具规则 · 1 行","head":"[已脱敏] 工具规则 · 1 行"},{"no":"27","chars":407,"category":"tools","label":"工具规则","preview":"[已脱敏] 工具规则 · 1 行","head":"[已脱敏] 工具规则 · 1 行"},{"no":"28","chars":259,"category":"tools","label":"工具规则","preview":"[已脱敏] 工具规则 · 1 行","head":"[已脱敏] 工具规则 · 1 行"},{"no":"29","chars":160,"category":"tools","label":"工具规则","preview":"[已脱敏] 工具规则 · 1 行","head":"[已脱敏] 工具规则 · 1 行"},{"no":"30","chars":92,"category":"tools","label":"工具规则","preview":"[已脱敏] 工具规则 · 1 行","head":"[已脱敏] 工具规则 · 1 行"},{"no":"31","chars":83,"category":"tools","label":"工具规则","preview":"[已脱敏] 工具规则 · 1 行","head":"[已脱敏] 工具规则 · 1 行"},{"no":"32","chars":71,"category":"tools","label":"工具规则","preview":"[已脱敏] 工具规则 · 1 行","head":"[已脱敏] 工具规则 · 1 行"},{"no":"33","chars":129,"category":"tools","label":"工具规则","preview":"[已脱敏] 工具规则 · 1 行","head":"[已脱敏] 工具规则 · 1 行"},{"no":"34","chars":382,"category":"tools","label":"工具规则","preview":"[已脱敏] 工具规则 · 1 行","head":"[已脱敏] 工具规则 · 1 行"},{"no":"35","chars":215,"category":"tools","label":"工具规则","preview":"[已脱敏] 工具规则 · 1 行","head":"[已脱敏] 工具规则 · 1 行"},{"no":"36","chars":150,"category":"tools","label":"工具规则","preview":"[已脱敏] 工具规则 · 1 行","head":"[已脱敏] 工具规则 · 1 行"},{"no":"37","chars":528,"category":"tools","label":"工具规则","preview":"[已脱敏] 工具规则 · 1 行","head":"[已脱敏] 工具规则 · 1 行"},{"no":"38","chars":149,"category":"tools","label":"工具规则","preview":"[已脱敏] 工具规则 · 1 行","head":"[已脱敏] 工具规则 · 1 行"},{"no":"39","chars":325,"category":"tools","label":"工具规则","preview":"[已脱敏] 工具规则 · 1 行","head":"[已脱敏] 工具规则 · 1 行"},{"no":"40","chars":383,"category":"team","label":"团队/委派","preview":"[已脱敏] 团队/委派 · 1 行","head":"[已脱敏] 团队/委派 · 1 行"},{"no":"41","chars":224,"category":"tools","label":"工具规则","preview":"[已脱敏] 工具规则 · 1 行","head":"[已脱敏] 工具规则 · 1 行"},{"no":"42","chars":23,"category":"mcp","label":"MCP","preview":"[已脱敏] MCP · 1 行","head":"[已脱敏] MCP · 1 行"},{"no":"43","chars":140,"category":"tools","label":"工具规则","preview":"[已脱敏] 工具规则 · 1 行","head":"[已脱敏] 工具规则 · 1 行"},{"no":"44","chars":21,"category":"mcp","label":"MCP","preview":"[已脱敏] MCP · 1 行","head":"[已脱敏] MCP · 1 行"},{"no":"45","chars":3149,"category":"app","label":"桌面/办公/学习","preview":"[已脱敏] 桌面/办公/学习 · 1 行","head":"[已脱敏] 桌面/办公/学习 · 1 行"},{"no":"46","chars":622,"category":"tools","label":"工具规则","preview":"[已脱敏] 工具规则 · 1 行","head":"[已脱敏] 工具规则 · 1 行"},{"no":"47","chars":193,"category":"app","label":"桌面/办公/学习","preview":"[已脱敏] 桌面/办公/学习 · 1 行","head":"[已脱敏] 桌面/办公/学习 · 1 行"},{"no":"48","chars":597,"category":"app","label":"桌面/办公/学习","preview":"[已脱敏] 桌面/办公/学习 · 1 行","head":"[已脱敏] 桌面/办公/学习 · 1 行"},{"no":"49","chars":471,"category":"app","label":"桌面/办公/学习","preview":"[已脱敏] 桌面/办公/学习 · 1 行","head":"[已脱敏] 桌面/办公/学习 · 1 行"},{"no":"50","chars":1305,"category":"tools","label":"工具规则","preview":"[已脱敏] 工具规则 · 1 行","head":"[已脱敏] 工具规则 · 1 行"},{"no":"51","chars":325,"category":"runtime","label":"运行时上下文","preview":"[已脱敏] 运行时上下文 · 1 行","head":"[已脱敏] 运行时上下文 · 1 行"},{"no":"52","chars":1060,"category":"runtime","label":"运行时上下文","preview":"[已脱敏] 运行时上下文 · 4 行","head":"[已脱敏] 运行时上下文 · 4 行"}]}
    const KNOWN = {"generatedAt":"2026-12-12T08:08:34.895Z","scannedFiles":702,"sectionCount":5,"gatePath":"~/.dsh/profiles/<profile>/logic-panel/gate.json","sections":[{"name":"cortex-agency-inner","kind":"section","package":"dsh-cortex-agency","file":"dsh-cortex-agency\\index.js"},{"name":"cortex-self","kind":"section","package":"dsh-cortex","file":"dsh-cortex\\index.js"},{"name":"powang-left-brain","kind":"section","package":"dsh-powang","file":"dsh-powang\\index.js"},{"name":"soma/body","kind":"section","package":"dsh-soma","file":"dsh-soma\\index.js"},{"name":"whale-gaze","kind":"context","package":"dsh-whale-gaze","file":"dsh-whale-gaze\\index.js"}],"packages":[{"package":"dsh-cortex","sections":["cortex-self"]},{"package":"dsh-cortex-agency","sections":["cortex-agency-inner"]},{"package":"dsh-powang","sections":["powang-left-brain"]},{"package":"dsh-soma","sections":["soma/body"]},{"package":"dsh-whale-gaze","sections":["whale-gaze"]}]}
    const KEEP_PER_BLOCK = 8

    const CATS = [
      { id: 'all', name: '全部' },
      { id: 'identity', name: '身份' },
      { id: 'tools', name: '工具规则' },
      { id: 'team', name: '团队委派' },
      { id: 'mcp', name: 'MCP' },
      { id: 'app', name: '桌面/办公' },
      { id: 'runtime', name: '运行时' },
      { id: 'memory', name: '记忆注入' },
      { id: 'powang', name: '工程人格' },
    ]

    function emptyStore() {
      return { version: 3, draft: {}, history: {}, channels: {}, gateDisable: [], gateOverride: {} }
    }
    function readStore() {
      try {
        const raw = window.localStorage.getItem(STORE_KEY)
        if (!raw) return emptyStore()
        const parsed = JSON.parse(raw)
        return {
          version: 3,
          draft: parsed && typeof parsed.draft === 'object' ? parsed.draft : {},
          history: parsed && typeof parsed.history === 'object' ? parsed.history : {},
          channels: parsed && typeof parsed.channels === 'object' ? parsed.channels : {},
          gateDisable: Array.isArray(parsed && parsed.gateDisable) ? parsed.gateDisable : [],
          gateOverride: parsed && typeof parsed.gateOverride === 'object' ? parsed.gateOverride : {},
        }
      } catch (error) {
        return emptyStore()
      }
    }
    function writeStore(next) {
      try {
        const text = JSON.stringify(next)
        window.localStorage.setItem(STORE_KEY, text)
        return text
      } catch (error) {
        return null
      }
    }
    function byteSize(value) {
      try {
        return new Blob([JSON.stringify(value)]).size
      } catch (error) {
        return JSON.stringify(value).length
      }
    }
    function fmtBytes(n) {
      if (n < 1024) return n + ' B'
      if (n < 1024 * 1024) return (n / 1024).toFixed(1) + ' KB'
      return (n / 1024 / 1024).toFixed(2) + ' MB'
    }

    const CSS = [
      '.dlp-root{height:100%;overflow:auto;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);padding:26px 30px 56px;font-size:14px;line-height:1.65}',
      '.dlp-shell{max-width:960px;margin:0 auto}',
      '.dlp-eyebrow{font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:var(--dsw-alias-label-secondary);margin:0 0 6px}',
      '.dlp-title{font-size:22px;font-weight:650;margin:0 0 8px}',
      '.dlp-lede{margin:0 0 18px;color:var(--dsw-alias-label-secondary);max-width:66ch}',
      '.dlp-stats{display:flex;gap:18px;flex-wrap:wrap;padding:14px 16px;background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l1);border-radius:12px;margin:0 0 14px}',
      '.dlp-stat b{display:block;font-size:19px;font-weight:650}',
      '.dlp-stat span{font-size:11px;color:var(--dsw-alias-label-secondary)}',
      '.dlp-chips{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 16px}',
      '.dlp-chip{font:inherit;font-size:12px;padding:4px 10px;border-radius:999px;border:1px solid var(--dsw-alias-border-l1);background:transparent;color:var(--dsw-alias-label-secondary);cursor:pointer}',
      '.dlp-chip.on{color:var(--dsw-alias-bg-base);background:var(--dsw-alias-brand-primary);border-color:var(--dsw-alias-brand-primary)}',
      '.dlp-row{background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l1);border-radius:10px;padding:12px 14px;margin:0 0 8px}',
      '.dlp-row:hover{border-color:var(--dsw-alias-border-l2)}',
      '.dlp-rowhead{display:flex;gap:10px;align-items:center;flex-wrap:wrap}',
      '.dlp-no{font:600 11px/1 ui-monospace,SFMono-Regular,Menlo,monospace;color:var(--dsw-alias-brand-primary);border:1px solid var(--dsw-alias-border-l2);border-radius:6px;padding:4px 6px;flex:none}',
      '.dlp-tag{font-size:11px;padding:1px 7px;border-radius:999px;border:1px solid var(--dsw-alias-border-l1);color:var(--dsw-alias-label-secondary)}',
      '.dlp-len{font-size:11px;color:var(--dsw-alias-state-idle-primary)}',
      '.dlp-prev{margin-top:6px;font-size:12.5px;color:var(--dsw-alias-label-secondary);word-break:break-word}',
      '.dlp-full{margin-top:10px;background:var(--dsw-alias-bg-layer-2);border:1px solid var(--dsw-alias-border-l1);border-radius:8px;padding:12px 14px;white-space:pre-wrap;word-break:break-word;font:12px/1.55 ui-monospace,SFMono-Regular,Menlo,monospace;max-height:420px;overflow:auto}',
      '.dlp-acts{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}',
      '.dlp-btn{font:inherit;font-size:13px;padding:6px 12px;border-radius:8px;border:1px solid var(--dsw-alias-border-l2);background:transparent;color:var(--dsw-alias-label-primary);cursor:pointer}',
      '.dlp-btn:hover{border-color:var(--dsw-alias-brand-primary)}',
      '.dlp-btn.danger{border-color:var(--dsw-alias-state-error-primary);color:var(--dsw-alias-state-error-primary)}',
      '.dlp-btn.armed{border-color:var(--dsw-alias-state-warn-primary);color:var(--dsw-alias-state-warn-primary)}',
      '.dlp-btn:disabled{opacity:.45;cursor:not-allowed}',
      '.dlp-edit{width:100%;box-sizing:border-box;min-height:110px;resize:vertical;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary);border:1px solid var(--dsw-alias-border-l2);border-radius:8px;padding:10px 12px;font:12px/1.55 ui-monospace,SFMono-Regular,Menlo,monospace;margin-top:10px}',
      '.dlp-bar{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:18px;padding-top:14px;border-top:1px solid var(--dsw-alias-border-l1)}',
      '.dlp-note{color:var(--dsw-alias-label-secondary);font-size:12px;margin:10px 0 0}',
      '.dlp-switch{display:flex;align-items:center;gap:8px;font-size:12px;color:var(--dsw-alias-label-secondary)}',
      '.dlp-switch input{accent-color:var(--dsw-alias-brand-primary)}',
      '.dlp-warnbox{border:1px solid var(--dsw-alias-state-warn-primary);border-radius:10px;padding:12px 14px;margin:0 0 16px;font-size:12.5px;color:var(--dsw-alias-label-secondary)}',
      '.dlp-ver{display:flex;gap:10px;align-items:center;padding:6px 0;font-size:12.5px;border-bottom:1px dashed var(--dsw-alias-border-l1)}',
      '.dlp-ver:last-child{border-bottom:0}',
      '.dlp-shellwrap{height:100%;display:flex;flex-direction:column;background:var(--dsw-alias-bg-base)}',
      '.dlp-tabs{flex:none;display:flex;gap:4px;padding:10px 30px 0}',
      '.dlp-tab{font:inherit;font-size:13px;padding:8px 14px;border:0;border-bottom:2px solid transparent;background:transparent;color:var(--dsw-alias-label-secondary);cursor:pointer}',
      '.dlp-tab.on{color:var(--dsw-alias-label-primary);border-bottom-color:var(--dsw-alias-brand-primary)}',
      '.dlp-tabbody{flex:1;min-height:0;overflow:hidden}',
    ].join('\n')

    function useArm() {
      const [armed, setArmed] = useState('')
      const armedAt = useRef(0)
      const arm = useCallback((key) => {
        setArmed(key)
        armedAt.current = Date.now()
        window.setTimeout(() => setArmed((current) => (current === key ? '' : current)), 6000)
      }, [])
      // 第一次点 = 上膛；第二次点 = 确认，但必须与上膛间隔 >300ms。
      // 双击的第二下落在 300ms 内，会被当成误触重新上膛，不会直接落地。
      const consume = useCallback((key) => {
        if (armed !== key) {
          arm(key)
          return false
        }
        if (Date.now() - armedAt.current < 300) {
          arm(key)
          return false
        }
        return true
      }, [armed, arm])
      return [armed, arm, consume]
    }

    function Overview() {
      const [store, setStore] = useState(readStore)
      const [filter, setFilter] = useState('all')
      const [openId, setOpenId] = useState('')
      const [editingId, setEditingId] = useState('')
      const [buffer, setBuffer] = useState('')
      const [flash, setFlash] = useState('')
      const [armed, arm, consume] = useArm()

      const say = useCallback((message) => {
        setFlash(message)
        window.setTimeout(() => setFlash(''), 2400)
      }, [])

      const items = SNAPSHOT.items
      const shown = useMemo(
        () => (filter === 'all' ? items : items.filter((item) => item.category === filter)),
        [filter, items],
      )
      const valueOf = (item) => (typeof store.draft[item.no] === 'string' ? store.draft[item.no] : item.body)
      const isDirty = (item) => typeof store.draft[item.no] === 'string'

      const commit = useCallback((item) => {
        const key = 'save:' + item.no
        if (!consume(key)) return
        const next = { ...store, draft: { ...store.draft, [item.no]: buffer } }
        const list = (next.history[item.no] || []).concat([{ at: Date.now(), text: valueOf(item) }]).slice(-KEEP_PER_BLOCK)
        next.history = { ...next.history, [item.no]: list }
        if (!writeStore(next)) {
          say('保存失败：本地存储不可用，草稿未写入')
          return
        }
        setStore(next)
        setEditingId('')
        say('已保存 #' + item.no)
      }, [consume, buffer, store, say])

      const reset = useCallback((item) => {
        const key = 'reset:' + item.no
        if (!consume(key)) return
        const draft = { ...store.draft }
        delete draft[item.no]
        const next = { ...store, draft }
        if (!writeStore(next)) {
          say('恢复失败：本地存储不可用')
          return
        }
        setStore(next)
        say('已恢复默认 #' + item.no)
      }, [consume, store, say])

      const toggleChannel = useCallback((category, enabled) => {
        const next = { ...store, channels: { ...store.channels, [category]: enabled } }
        if (!writeStore(next)) {
          say('切换失败：本地存储不可用，刷新后会回弹')
          return
        }
        setStore(next)
        say(enabled ? '已记入意图：' + category : '已记入关闭：' + category)
      }, [store, say])

      const toggleGate = useCallback((block) => {
        const banned = store.gateDisable.includes(block.name)
        const next = {
          ...store,
          gateDisable: banned
            ? store.gateDisable.filter((name) => name !== block.name)
            : store.gateDisable.concat([block.name]),
        }
        if (!writeStore(next)) {
          say('开关失败：本地存储不可用')
          return
        }
        setStore(next)
        say(banned ? '已解除闸门：' + block.name : '已记入闸门：' + block.name)
      }, [store, say])

      const copyGate = useCallback(async () => {
        const payload = {
          disable: store.gateDisable.slice(),
          override: store.gateOverride,
        }
        if (!payload.disable.length && !Object.keys(payload.override).length) {
          say('闸门是空的')
          return
        }
        const text = JSON.stringify(payload, null, 2)
        try {
          await navigator.clipboard.writeText(text)
          say('gate.json 已复制 · 写入后新会话生效')
        } catch (error) {
          say('复制失败')
        }
      }, [store.gateDisable, store.gateOverride, say])

      const copyChannelList = useCallback(async () => {
        const closed = Object.entries(store.channels)
          .filter(([, on]) => on === false)
          .map(([name]) => name)
        if (!closed.length) {
          say('没有勾选要关闭的通道')
          return
        }
        const text =
          '# 注入闸门 · 关闭清单\n' +
          '请关闭以下注入通道的每轮注入：' + closed.join('、') + '\n' +
          '方式：以对应插件为单位停用，或在其配置里关掉注入开关；不要改动 system-prompt/assemble。'
        try {
          await navigator.clipboard.writeText(text)
          say('关闭清单已复制')
        } catch (error) {
          say('复制失败')
        }
      }, [store.channels, say])

      const nativeCount = items.filter((item) => item.category !== 'memory' && item.category !== 'powang').length
      const dirtyCount = Object.keys(store.draft).length
      const channelList = ['memory', 'powang', 'tools', 'team', 'mcp', 'app']

      return h(
        'div',
        { className: 'dlp-root' },
        h(
          'div',
          { className: 'dlp-shell' },
          h('p', { className: 'dlp-eyebrow' }, 'Injection overview'),
          h('h1', { className: 'dlp-title' }, '注入总览'),
          h(
            'p',
            { className: 'dlp-lede' },
            '系统提示的 ' + SNAPSHOT.blocks + ' 块、' + SNAPSHOT.totalChars + ' 字。每块都能改，保存要点两次。改动目前是本地草稿，还没有接管注入。',
          ),
          h(
            'div',
            { className: 'dlp-warnbox' },
            '本插件没有接入注入通道：不注册任何 prompt 钩子，也不改 assemble。它只能看快照、改本地草稿。所以不存在「失效」——没有它，注入照旧。通道勾选只生成关闭清单，不生效。',
          ),
          h(
            'div',
            { className: 'dlp-card' },
            h('p', { className: 'dlp-name', style: { margin: '0 0 6px' } }, '闸门 · 运行时注册表'),
            h(
              'p',
              { className: 'dlp-sum', style: { margin: '0 0 10px' } },
              '这些名字是静态扫出来的（' + KNOWN.sections.length + ' 个 section，来自 ' + KNOWN.packages.length + ' 个插件）。勾选后复制 gate.json，写入 ' + KNOWN.gatePath + '，新会话生效——Host 侧用同名 scoped section 遮蔽它们，不替换组装。',
            ),
            KNOWN.sections.map((section) => {
              const banned = store.gateDisable.includes(section.name)
              return h(
                'label',
                { className: 'dlp-switch', key: section.name, style: { display: 'flex', padding: '4px 0' } },
                h('input', { type: 'checkbox', checked: banned, onChange: () => toggleGate(section) }),
                h('span', { style: { flex: '1' } }, section.name),
                h('span', { className: 'dlp-len' }, section.kind + ' · ' + section.package),
              )
            }),
            h(
              'div',
              { className: 'dlp-bar' },
              h('button', { className: 'dlp-btn', onClick: copyGate }, '复制 gate.json'),
              h('span', { className: 'dlp-note' }, '已关 ' + store.gateDisable.length + ' 个'),
            ),
          ),
          h(
            'div',
            { className: 'dlp-stats' },
            h('div', { className: 'dlp-stat' }, h('b', null, String(SNAPSHOT.blocks)), h('span', null, '总块数')),
            h('div', { className: 'dlp-stat' }, h('b', null, SNAPSHOT.totalChars.toLocaleString()), h('span', null, '总字数')),
            h('div', { className: 'dlp-stat' }, h('b', null, String(nativeCount)), h('span', null, 'DSH 原生块')),
            h('div', { className: 'dlp-stat' }, h('b', null, String(dirtyCount)), h('span', null, '已改草稿')),
          ),
          h(
            'div',
            { className: 'dlp-chips' },
            CATS.map((cat) =>
              h('button', {
                key: cat.id,
                className: 'dlp-chip' + (filter === cat.id ? ' on' : ''),
                onClick: () => setFilter(cat.id),
              }, cat.name),
            ),
          ),
          shown.map((item) => {
            const open = openId === item.no
            const editing = editingId === item.no
            return h(
              'div',
              { className: 'dlp-row', key: item.no },
              h(
                'div',
                { className: 'dlp-rowhead' },
                h('span', { className: 'dlp-no' }, item.no),
                h('span', { className: 'dlp-tag' }, item.label),
                h('span', { className: 'dlp-len' }, item.chars + ' 字'),
                isDirty(item) ? h('span', { className: 'dlp-tag' }, '已改') : null,
                h('button', {
                  className: 'dlp-btn',
                  style: { marginLeft: 'auto', padding: '2px 9px', fontSize: '12px' },
                  onClick: () => setOpenId(open ? '' : item.no),
                }, open ? '收起' : '展开'),
              ),
              open
                ? editing
                  ? h('textarea', { className: 'dlp-edit', value: buffer, onChange: (e) => setBuffer(e.target.value) })
                  : h('div', { className: 'dlp-full' }, valueOf(item))
                : h('div', { className: 'dlp-prev' }, item.preview),
              open
                ? h(
                    'div',
                    { className: 'dlp-acts' },
                    editing
                      ? [
                          h('button', {
                            className: 'dlp-btn' + (armed === 'save:' + item.no ? ' armed' : ''),
                            key: 'save',
                            onClick: () => commit(item),
                          }, armed === 'save:' + item.no ? '再点一次确认保存' : '保存草稿'),
                          h('button', { className: 'dlp-btn', key: 'cancel', onClick: () => setEditingId('') }, '取消'),
                        ]
                      : [
                          h('button', {
                            className: 'dlp-btn',
                            key: 'edit',
                            onClick: () => { setEditingId(item.no); setBuffer(valueOf(item)) },
                          }, '改一改'),
                          isDirty(item)
                            ? h('button', {
                                className: 'dlp-btn' + (armed === 'reset:' + item.no ? ' armed' : ''),
                                key: 'reset',
                                onClick: () => reset(item),
                              }, armed === 'reset:' + item.no ? '再点一次确认恢复' : '恢复默认')
                            : null,
                        ],
                  )
                : null,
            )
          }),
          h(
            'div',
            { className: 'dlp-bar' },
            h('span', { className: 'dlp-note' }, '通道开关（仅记意图）：'),
            channelList.map((category) =>
              h(
                'label',
                { className: 'dlp-switch', key: category },
                h('input', {
                  type: 'checkbox',
                  checked: store.channels[category] !== false,
                  onChange: (e) => toggleChannel(category, e.target.checked),
                }),
                category,
              ),
            ),
            h('button', { className: 'dlp-btn', onClick: copyChannelList }, '复制关闭清单'),
          ),
          flash ? h('p', { className: 'dlp-note' }, flash) : null,
          h(
            'p',
            { className: 'dlp-note' },
            '快照生成于 ' + SNAPSHOT.generatedAt.slice(0, 16).replace('T', ' ') + '。存储与回滚在左侧「回滚存储」页。',
          ),
        ),
      )
    }

    function StorePage() {
      const [store, setStore] = useState(readStore)
      const [flash, setFlash] = useState('')
      const [armed, arm, consume] = useArm()

      const say = useCallback((message) => {
        setFlash(message)
        window.setTimeout(() => setFlash(''), 2400)
      }, [])

      const size = byteSize(store)
      const draftCount = Object.keys(store.draft).length
      const historyBlocks = Object.keys(store.history)
      const historyCount = historyBlocks.reduce((sum, key) => sum + (store.history[key] || []).length, 0)
      const labelOf = (no) => {
        const item = SNAPSHOT.items.find((entry) => entry.no === no)
        return item ? item.label + ' #' + no : '#' + no
      }

      const restore = useCallback((no, entry) => {
        const key = 'restore:' + no + ':' + entry.at
        if (!consume(key)) return
        // 回滚本身可回滚：先把当前草稿压进该块历史，再写回旧版。
        const current = typeof store.draft[no] === 'string'
          ? store.draft[no]
          : (SNAPSHOT.items.find((item) => item.no === no) || {}).body || ''
        const list = (store.history[no] || []).concat([{ at: Date.now(), text: current }]).slice(-KEEP_PER_BLOCK)
        const next = {
          ...store,
          draft: { ...store.draft, [no]: entry.text },
          history: { ...store.history, [no]: list },
        }
        if (!writeStore(next)) {
          say('恢复失败：本地存储不可用，未改动')
          return
        }
        setStore(next)
        say('已恢复 ' + labelOf(no) + ' 的 ' + new Date(entry.at).toLocaleTimeString() + '（当前版本已存入历史）')
      }, [consume, store, say])

      const purgeBlock = useCallback((no) => {
        const key = 'purge:' + no
        if (!consume(key)) return
        const history = { ...store.history }
        delete history[no]
        const next = { ...store, history }
        if (!writeStore(next)) {
          say('清理失败：本地存储不可用')
          return
        }
        setStore(next)
        say('已清理 ' + labelOf(no) + ' 的历史')
      }, [consume, store, say])

      const purgeAll = useCallback(() => {
        const key = 'purge:all'
        if (!consume(key)) return
        const next = emptyStore()
        if (!writeStore(next)) {
          say('清空失败：本地存储不可用')
          return
        }
        setStore(next)
        say('已清空全部草稿与历史')
      }, [consume, say])

      return h(
        'div',
        { className: 'dlp-root' },
        h(
          'div',
          { className: 'dlp-shell' },
          h('p', { className: 'dlp-eyebrow' }, 'Rollback store'),
          h('h1', { className: 'dlp-title' }, '回滚与存储'),
          h(
            'p',
            { className: 'dlp-lede' },
            '修改记录按块存：每块只留它自己那几个版本，回滚也只回滚那一块，不会整包复刻。',
          ),
          h(
            'div',
            { className: 'dlp-stats' },
            h('div', { className: 'dlp-stat' }, h('b', null, fmtBytes(size)), h('span', null, '当前占用')),
            h('div', { className: 'dlp-stat' }, h('b', null, String(draftCount)), h('span', null, '草稿块')),
            h('div', { className: 'dlp-stat' }, h('b', null, String(historyCount)), h('span', null, '历史版本')),
            h('div', { className: 'dlp-stat' }, h('b', null, String(historyBlocks.length)), h('span', null, '有历史的块')),
          ),
          historyBlocks.length === 0
            ? h('p', { className: 'dlp-note' }, '还没有任何修改记录。')
            : historyBlocks.map((no) =>
                h(
                  'div',
                  { className: 'dlp-row', key: no },
                  h(
                    'div',
                    { className: 'dlp-rowhead' },
                    h('span', { className: 'dlp-no' }, no),
                    h('span', { className: 'dlp-tag' }, labelOf(no)),
                    h('span', { className: 'dlp-len' }, (store.history[no] || []).length + ' 版'),
                    h('button', {
                      className: 'dlp-btn danger',
                      style: { marginLeft: 'auto', padding: '2px 9px', fontSize: '12px' },
                      onClick: () => purgeBlock(no),
                    }, armed === 'purge:' + no ? '再点一次确认清理' : '清理此块'),
                  ),
                  (store.history[no] || []).slice().reverse().map((entry) =>
                    h(
                      'div',
                      { className: 'dlp-ver', key: String(entry.at) },
                      h('span', { className: 'dlp-len' }, new Date(entry.at).toLocaleString()),
                      h('span', { className: 'dlp-len' }, entry.text.length + ' 字'),
                      h('button', {
                        className: 'dlp-btn' + (armed === 'restore:' + no + ':' + entry.at ? ' armed' : ''),
                        style: { marginLeft: 'auto', padding: '1px 8px', fontSize: '11px' },
                        onClick: () => restore(no, entry),
                      }, armed === 'restore:' + no + ':' + entry.at ? '确认恢复' : '恢复此版'),
                    ),
                  ),
                ),
              ),
          h(
            'div',
            { className: 'dlp-bar' },
            h('button', {
              className: 'dlp-btn danger' + (armed === 'purge:all' ? ' armed' : ''),
              onClick: purgeAll,
            }, armed === 'purge:all' ? '再点一次：清空全部' : '清空全部'),
            h('span', { className: 'dlp-note' }, '每块最多保留 ' + KEEP_PER_BLOCK + ' 版，超出自动丢最旧的。'),
          ),
          flash ? h('p', { className: 'dlp-note' }, flash) : null,
        ),
      )
    }

    function Shell() {
      const [tab, setTab] = useState('overview')
      return h(
        'div',
        { className: 'dlp-shellwrap' },
        h(
          'div',
          { className: 'dlp-tabs' },
          h('button', {
            className: 'dlp-tab' + (tab === 'overview' ? ' on' : ''),
            onClick: () => setTab('overview'),
          }, '注入总览'),
          h('button', {
            className: 'dlp-tab' + (tab === 'store' ? ' on' : ''),
            onClick: () => setTab('store'),
          }, '回滚存储'),
        ),
        h('div', { className: 'dlp-tabbody' }, tab === 'overview' ? h(Overview) : h(StorePage)),
      )
    }

    function makeIcon(path) {
      return function Icon(props) {
        const size = (props && props.size) || 18
        return h('svg', {
          viewBox: '0 0 24 24', width: size, height: size, fill: 'none', stroke: 'currentColor',
          strokeWidth: 1.9, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true,
          style: { display: 'block' },
        }, h('path', { d: path }))
      }
    }

    const OverviewIcon = makeIcon('M3 12h3l2-6 3 12 2.5-8 2 4H21')

    return {
      inject: ['slots'],
      apply(ctx) {
        const style = document.createElement('style')
        style.setAttribute('data-dsh-logic-panel', '')
        style.textContent = CSS
        document.head.appendChild(style)
        ctx.effect(() => () => style.remove())

        ctx.slots.inject('sidebar.panellist', () =>
          ctx.slots.register({ name: 'sidebar.panellist', id: 'logic-panel', order: 12, label: '底层逻辑' }, OverviewIcon),
        )
        ctx.slots.inject('main', () => ctx.slots.register({ name: 'main', key: 'logic-panel' }, Shell))
      },
    }
  },
})
