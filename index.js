/**
 * dsh-logic-panel · Host half.
 *
 * A GATE, not a takeover. It never calls `system-prompt/assemble`, never
 * replaces the prompt pipeline, and never becomes the only source of truth.
 * It only registers scoped sections that shadow (or blank) already-registered
 * ones, using the same shadow semantics `dsh-persona` uses for presets.
 *
 * Control surface: one JSON file in the profile data directory.
 *   { "disable": ["cortex-self"], "override": { "deployment:persona-prefix": "…" } }
 *
 * Every read is defensive: a missing or malformed file means "no gates".
 *
 * @module @local/dsh-logic-panel
 */

import { existsSync, readFileSync, mkdirSync, writeFileSync, appendFileSync } from 'node:fs'
import { dirname, join } from 'node:path'

export const name = 'logic-panel'

/** The prompt registry and the agent registry are both needed to reach agent scope. */
export const inject = ['systemPrompt', 'agents']

/** Placement used for every shadow we register; the original keeps its own. */
const SHADOW_ORDER = 0

/**
 * Resolve the profile data directory without assuming a shell is present.
 *
 * `DSH_PROFILE_DIR` is the direct hit; when a plugin runs in a context that has
 * only `DSH_HOME` + `DSH_PROFILE`, rebuild the same path instead of guessing.
 * @param {Record<string, string | undefined>} env
 * @returns {string}
 */
export function dataDir(env = process.env) {
  if (env.DSH_PROFILE_DIR) return join(env.DSH_PROFILE_DIR, 'logic-panel')
  const home = env.DSH_HOME || '.'
  const profile = env.DSH_PROFILE
  if (profile) return join(home, 'profiles', profile, 'logic-panel')
  return join(home, 'logic-panel')
}

/**
 * Resolve the gate file path.
 * @param {{ gateFile?: string } | undefined} config
 * @param {Record<string, string | undefined>} env
 * @returns {string}
 */
export function gatePath(config, env = process.env) {
  if (config && typeof config.gateFile === 'string' && config.gateFile.trim()) return config.gateFile
  return join(dataDir(env), 'gate.json')
}

/**
 * Normalize any parsed value into a gate plan.
 *
 * Pure: no IO, no context. This is the function tests exercise directly.
 * @param {unknown} raw
 * @returns {{ disable: string[], override: Record<string, string> }}
 */
export function normalizeGate(raw) {
  const disable = []
  const override = {}
  if (!raw || typeof raw !== 'object') return { disable, override }
  const candidateDisable = Array.isArray(raw.disable) ? raw.disable : []
  for (const entry of candidateDisable) {
    if (typeof entry !== 'string') continue
    const name = entry.trim()
    if (!name || name.length > 200) continue
    if (!disable.includes(name)) disable.push(name)
  }
  const candidateOverride = raw.override && typeof raw.override === 'object' ? raw.override : {}
  for (const [key, value] of Object.entries(candidateOverride)) {
    const name = String(key).trim()
    if (!name || name.length > 200) continue
    if (typeof value !== 'string') continue
    override[name] = value
  }
  return { disable, override }
}

/**
 * Read a gate file, returning an empty plan on every failure mode.
 * @param {string} file
 * @returns {{ disable: string[], override: Record<string, string>, error: string | null }}
 */
export function readGate(file) {
  if (!existsSync(file)) return { disable: [], override: {}, error: null }
  try {
    const parsed = JSON.parse(readFileSync(file, 'utf8'))
    const normalized = normalizeGate(parsed)
    return { ...normalized, error: null }
  } catch (error) {
    return { disable: [], override: {}, error: String((error && error.message) || error) }
  }
}

/**
 * Write a gate file atomically enough for one-process use.
 * @param {string} file
 * @param {{ disable?: string[], override?: Record<string, string> }} gate
 * @returns {{ ok: boolean, error: string | null }}
 */
export function writeGate(file, gate) {
  try {
    mkdirSync(dirname(file), { recursive: true })
    const normalized = normalizeGate(gate)
    writeFileSync(file, JSON.stringify(normalized, null, 2), 'utf8')
    return { ok: true, error: null }
  } catch (error) {
    return { ok: false, error: String((error && error.message) || error) }
  }
}

/**
 * Turn a gate into the exact sections to register on an agent scope.
 *
 * `disable` wins over `override` when a name appears in both: a ban is a ban.
 * @param {{ disable: string[], override: Record<string, string> }} gate
 * @returns {{ name: string, text: string, reason: 'disabled' | 'override' }[]}
 */
export function buildShadowPlan(gate) {
  const plan = []
  const banned = new Set(gate.disable)
  for (const name of gate.disable) {
    plan.push({ name, text: '', reason: 'disabled' })
  }
  for (const [name, text] of Object.entries(gate.override)) {
    if (banned.has(name)) continue
    if (!text) continue
    plan.push({ name, text, reason: 'override' })
  }
  return plan
}

/**
 * Summarize one assembly into the structure layer the panel shows.
 *
 * Only name / order / size / first line leave this function — never the whole
 * body. The body is what carries private content, so it stays out of snapshots.
 * @param {{ sections?: { name: string, order: number, text: string }[] }} assembly
 * @returns {{ name: string, order: number, chars: number, head: string, lines: number }[]}
 */
export function describeSections(assembly) {
  const sections = Array.isArray(assembly && assembly.sections) ? assembly.sections : []
  return sections.map((section) => {
    const text = typeof section.text === 'string' ? section.text : ''
    const lines = text ? text.split('\n').length : 0
    const firstLine = text.split('\n', 1)[0] || ''
    return {
      name: String(section.name),
      order: Number(section.order) || 0,
      chars: text.length,
      lines,
      head: firstLine.slice(0, 80),
    }
  })
}

/**
 * Compare two structure snapshots and report what changed.
 * @param {{ name: string, chars: number, head: string }[]} before
 * @param {{ name: string, chars: number, head: string }[]} after
 */
export function diffSections(before, after) {
  const beforeMap = new Map((before || []).map((item) => [item.name, item]))
  const afterMap = new Map((after || []).map((item) => [item.name, item]))
  const added = []
  const removed = []
  const changed = []
  for (const [key, value] of afterMap) {
    if (!beforeMap.has(key)) {
      added.push(value.name)
      continue
    }
    const previous = beforeMap.get(key)
    if (previous.chars !== value.chars || previous.head !== value.head) {
      changed.push({ name: value.name, fromChars: previous.chars, toChars: value.chars })
    }
  }
  for (const key of beforeMap.keys()) {
    if (!afterMap.has(key)) removed.push(key)
  }
  return { added, removed, changed }
}

/**
 * Infer the owning plugin from a section name, without keeping a hard-coded list.
 *
 * The registry only stores names, so this is a naming-convention estimate and is
 * labelled as such in the UI. It exists to group rows, never to authorize actions.
 * @param {string} sectionName
 * @returns {string}
 */
export function ownerHint(sectionName) {
  const raw = String(sectionName || '')
  if (raw.startsWith('deployment:')) return 'dsn-preset'
  if (raw === 'harness:identity') return 'dsh-system-prompt'
  if (raw.startsWith('cortex')) return 'dsh-cortex'
  if (raw.startsWith('powang')) return 'dsh-powang'
  if (raw.startsWith('shiori')) return 'dsh-shiori'
  if (raw.includes(':')) return raw.split(':')[0]
  return 'unknown'
}

/**
 * Register the gate on one agent scope and report what actually took effect.
 *
 * Registration is per-name so one conflicting name cannot block the rest.
 * A name that throws is reported as `blocked`; nothing is silently swallowed.
 * @param {import('@deepseek-ai/cordis').Context} agentCtx
 * @param {{ name: string, text: string, reason: string }[]} plan
 * @returns {{ applied: string[], blocked: { name: string, error: string }[], disposers: (() => void)[] }}
 */
export function registerShadow(agentCtx, plan) {
  const applied = []
  const blocked = []
  const disposers = []
  const registry = agentCtx && agentCtx.systemPrompt
  if (!registry || typeof registry.section !== 'function') {
    return { applied, blocked: plan.map((item) => ({ name: item.name, error: 'systemPrompt unavailable on this scope' })), disposers }
  }
  for (const item of plan) {
    // Try section first, then context: a name scanned as a context entry can only
    // be shadowed through the context registry. `interpolate: false` keeps user
    // text containing `{{…}}` literal instead of failing the render.
    const attempts = [
      () => registry.section({ name: item.name, order: SHADOW_ORDER, text: item.text, interpolate: false }),
      () => {
        if (typeof registry.context !== 'function') throw new Error('registry.context unavailable')
        return registry.context({ name: item.name, order: SHADOW_ORDER, text: item.text, interpolate: false })
      },
    ]
    const errors = []
    let done = false
    for (const attempt of attempts) {
      try {
        const dispose = attempt()
        if (typeof dispose === 'function') disposers.push(dispose)
        applied.push(item.name)
        done = true
        break
      } catch (error) {
        errors.push(String((error && error.message) || error))
      }
    }
    if (!done) blocked.push({ name: item.name, error: errors.join(' | ') })
  }
  return { applied, blocked, disposers }
}

/**
 * Append one observable line per agent so the gate can be checked without a
 * log viewer: a mounted gate that leaves no record is indistinguishable from a
 * gate that never ran.
 * @param {string} file
 * @param {Record<string, unknown>} record
 */
export function recordMount(file, record) {
  try {
    mkdirSync(dirname(file), { recursive: true })
    appendFileSync(file, JSON.stringify({ at: new Date().toISOString(), ...record }) + '\n', 'utf8')
    return true
  } catch (error) {
    return false
  }
}

/**
 * Plugin entry: read the gate file once, then apply it to every new agent.
 * @param {import('@deepseek-ai/cordis').Context} ctx
 * @param {{ gateFile?: string } | undefined} config
 */
export function apply(ctx, config) {
  const file = gatePath(config)
  const logger = ctx && typeof ctx.logger === 'object' ? ctx.logger : null
  const seen = new WeakSet()

  const registerOn = (agent) => {
    if (!agent || !agent.ctx || seen.has(agent)) return
    seen.add(agent)
    const gate = readGate(file)
    if (gate.error) logger?.warn?.(`logic-panel: gate file unreadable (${gate.error}); no gates applied`)
    const plan = buildShadowPlan(gate)
    logger?.info?.('logic-panel: gate ' + (plan.length ? plan.map((p) => p.name + '=' + p.reason).join(',') : 'empty'))
    if (plan.length === 0) return

    let disposers = []
    const ownDispose = () => {
      const pending = disposers.splice(0)
      for (const dispose of pending) {
        try { dispose() } catch (error) { /* already disposed by the scope */ }
      }
    }
    ctx.effect(() => ownDispose)

    agent.ctx.effect(() => {
      const result = registerShadow(agent.ctx, plan)
      disposers = disposers.concat(result.disposers)
      // 留痕：没记录就等于没跑过，事后只能靠猜。
      recordMount(join(dataDir(), 'mount-log.jsonl'), {
        gateFile: file,
        plan: plan.map((item) => item.name + '=' + item.reason),
        applied: result.applied,
        blocked: result.blocked,
      })
      if (result.applied.length) logger?.info?.('logic-panel: shadowed ' + result.applied.join(','))
      if (result.blocked.length) {
        logger?.warn?.('logic-panel: shadow blocked', result.blocked.map((b) => `${b.name}: ${b.error}`).join(' | '))
      }
      return ownDispose
    })
  }

  // `agent/created` carries a SessionStartSource, NOT the agent. Read the
  // registry instead and gate every agent not handled yet.
  const scan = () => {
    const registry = ctx && ctx.agents
    if (!registry || typeof registry.list !== 'function') return
    for (const agent of registry.list()) registerOn(agent)
  }

  if (ctx && typeof ctx.on === 'function') {
    ctx.on('agent/created', scan)
    scan()
  }
}
