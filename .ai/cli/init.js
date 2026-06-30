#!/usr/bin/env node
/**
 * AIWorkflow100X — project initializer.
 *
 * Fills the per-project "TBD" slots in the .ai/ project layer from a single
 * stack pick. Auto-detects the stack, applies a recommended recipe (stack table,
 * tooling commands, libraries, plugins), lets you change any field, then writes:
 *   - context/stack.md        (regenerated)
 *   - context/dependencies.md (regenerated)
 *   - context/project.md      (name / description / repository patched)
 *   - config/config.yml       (plugins.active patched)
 *
 * Zero dependencies — Node built-ins only.
 *
 * Usage:
 *   node .ai/cli/init.js                 # interactive (auto-detects stack)
 *   node .ai/cli/init.js --stack nextjs  # preselect a stack
 *   node .ai/cli/init.js --yes           # accept all recommendations, no prompts
 *   node .ai/cli/init.js --list          # list available stacks
 *   node .ai/cli/init.js --force         # overwrite already-filled files
 *   node .ai/cli/init.js --help
 */

'use strict';

const fs = require('fs');
const path = require('path');
const readline = require('readline');
const { execSync } = require('child_process');

const AI_DIR = path.resolve(__dirname, '..');
const ROOT = path.resolve(AI_DIR, '..');
const CONTEXT = path.join(AI_DIR, 'context');
const CONFIG = path.join(AI_DIR, 'config');
const STACKS = require('./stacks.json');
const ROW_ORDER = STACKS._meta.rowOrder;

// ── tiny ANSI helpers (no deps) ────────────────────────────────────────────
const C = process.stdout.isTTY
  ? { dim: s => `\x1b[2m${s}\x1b[0m`, bold: s => `\x1b[1m${s}\x1b[0m`, cyan: s => `\x1b[36m${s}\x1b[0m`, green: s => `\x1b[32m${s}\x1b[0m`, yellow: s => `\x1b[33m${s}\x1b[0m` }
  : { dim: s => s, bold: s => s, cyan: s => s, green: s => s, yellow: s => s };

// ── arg parsing ─────────────────────────────────────────────────────────────
function parseArgs(argv) {
  const args = { yes: false, force: false, list: false, help: false, stack: null };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--yes' || a === '-y') args.yes = true;
    else if (a === '--force' || a === '-f') args.force = true;
    else if (a === '--list' || a === '-l') args.list = true;
    else if (a === '--help' || a === '-h') args.help = true;
    else if (a === '--stack' || a === '-s') args.stack = argv[++i];
    else if (a.startsWith('--stack=')) args.stack = a.slice('--stack='.length);
  }
  return args;
}

const stackKeys = () => Object.keys(STACKS).filter(k => k !== '_meta');

function printHelp() {
  console.log(`
${C.bold('AIWorkflow100X — project initializer')}

Fills the per-project TBD slots from one stack pick (recommended, editable).

${C.bold('Usage')}
  node .ai/cli/init.js                 interactive (auto-detects the stack)
  node .ai/cli/init.js --stack <key>   preselect a stack
  node .ai/cli/init.js --yes           accept all recommendations, no prompts
  node .ai/cli/init.js --list          list available stacks
  node .ai/cli/init.js --force         overwrite files that are already filled
  node .ai/cli/init.js --help          this message

${C.bold('Stacks')}  ${stackKeys().join(', ')}
`);
}

function printList() {
  console.log(`\n${C.bold('Available stacks')}\n`);
  for (const k of stackKeys()) console.log(`  ${C.cyan(k.padEnd(10))} ${STACKS[k].label}`);
  console.log('');
}

// ── stack detection from the target repo ─────────────────────────────────────
function detectStack() {
  const pkgPath = path.join(ROOT, 'package.json');
  let pkgDeps = {};
  if (fs.existsSync(pkgPath)) {
    try {
      const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
      pkgDeps = Object.assign({}, pkg.dependencies, pkg.devDependencies);
    } catch (_) { /* ignore malformed package.json */ }
  }
  for (const key of stackKeys()) {
    const r = STACKS[key];
    if ((r.detect || []).some(f => fs.existsSync(path.join(ROOT, f)))) return key;
    if ((r.detectPackageJson || []).some(dep => pkgDeps[dep])) return key;
  }
  return null;
}

function gitRemote() {
  try {
    return execSync('git config --get remote.origin.url', { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] })
      .toString().trim() || null;
  } catch (_) { return null; }
}

// ── build editable state from a recipe ───────────────────────────────────────
function buildState(key) {
  const r = STACKS[key];
  const rows = {};
  for (const name of ROW_ORDER) {
    const src = r.rows[name] || { tech: '—', version: '—' };
    rows[name] = { tech: src.tech, version: src.version || '—', plugin: src.plugin || '—' };
  }
  return {
    stackKey: key,
    project: {
      name: path.basename(ROOT),
      description: 'TBD',
      repository: gitRemote() || 'TBD',
    },
    rows,
    commands: Object.assign({}, r.commands),
    env: Object.assign({}, r.env),
    plugins: [...r.plugins],
    dependencies: r.dependencies.map(d => Object.assign({}, d)),
  };
}

// ── interactive prompts ───────────────────────────────────────────────────────
function ask(rl, q) { return new Promise(res => rl.question(q, a => res(a))); }

async function chooseStack(rl, detected) {
  const keys = stackKeys();
  console.log(`\n${C.bold('Pick your primary stack')} ${C.dim('(libraries & TBDs are filled automatically)')}\n`);
  keys.forEach((k, i) => {
    const mark = k === detected ? C.green('  ← detected') : '';
    console.log(`  ${C.cyan(String(i + 1).padStart(2))}) ${STACKS[k].label}${mark}`);
  });
  const def = detected ? keys.indexOf(detected) + 1 : 1;
  const ans = (await ask(rl, `\nNumber ${C.dim(`[${def}]`)}: `)).trim();
  if (!ans) return keys[def - 1];
  const n = parseInt(ans, 10);
  if (n >= 1 && n <= keys.length) return keys[n - 1];
  if (keys.includes(ans)) return ans;
  console.log(C.yellow(`Unrecognized "${ans}", using default.`));
  return keys[def - 1];
}

// Flat list of editable fields, each with a label, current display, and setter.
function editableFields(state, rl) {
  const fields = [];
  fields.push({
    label: 'Project name', get: () => state.project.name,
    edit: async () => { const v = (await ask(rl, `  Project name [${state.project.name}]: `)).trim(); if (v) state.project.name = v; },
  });
  fields.push({
    label: 'Description', get: () => state.project.description,
    edit: async () => { const v = (await ask(rl, `  One-line description [${state.project.description}]: `)).trim(); if (v) state.project.description = v; },
  });
  for (const name of ROW_ORDER) {
    const row = state.rows[name];
    fields.push({
      label: name, get: () => row.version && row.version !== '—' ? `${row.tech} — ${row.version}` : row.tech,
      edit: async () => {
        const t = (await ask(rl, `  ${name} — technology [${row.tech}]: `)).trim(); if (t) row.tech = t;
        const v = (await ask(rl, `  ${name} — version [${row.version}]: `)).trim(); if (v) row.version = v;
      },
    });
  }
  for (const cmd of ['install', 'run', 'test', 'lint', 'build', 'migrate']) {
    fields.push({
      label: `cmd: ${cmd}`, get: () => state.commands[cmd],
      edit: async () => { const v = (await ask(rl, `  ${cmd} command [${state.commands[cmd]}]: `)).trim(); if (v) state.commands[cmd] = v; },
    });
  }
  fields.push({
    label: 'Active plugins', get: () => state.plugins.join(', ') || '—',
    edit: async () => {
      const v = (await ask(rl, `  Active plugins (comma-separated) [${state.plugins.join(', ')}]: `)).trim();
      if (v) state.plugins = v.split(',').map(s => s.trim()).filter(Boolean);
    },
  });
  return fields;
}

function renderReview(state, fields) {
  console.log(`\n${C.bold('Recommended setup')} ${C.dim(`(stack: ${state.stackKey})`)}\n`);
  fields.forEach((f, i) => {
    console.log(`  ${C.cyan(String(i + 1).padStart(2))}) ${f.label.padEnd(28)} ${C.dim(f.get())}`);
  });
  console.log(`\n${C.bold('Recommended libraries')} ${C.dim('(→ context/dependencies.md)')}`);
  state.dependencies.forEach(d => console.log(`     • ${d.package} ${C.dim('— ' + d.purpose)}`));
}

async function reviewLoop(rl, state) {
  const fields = editableFields(state, rl);
  for (;;) {
    renderReview(state, fields);
    const ans = (await ask(rl, `\n${C.green('Enter')} to accept, or a number to change a field: `)).trim();
    if (!ans) return;
    const n = parseInt(ans, 10);
    if (n >= 1 && n <= fields.length) { console.log(''); await fields[n - 1].edit(); }
    else console.log(C.yellow('Enter a field number, or just press Enter to accept.'));
  }
}

// ── file writers ──────────────────────────────────────────────────────────────
function row(name, r) {
  const plugin = r.plugin && r.plugin !== '—' ? r.plugin : '—';
  return `| ${name} | ${r.tech} | ${r.version || '—'} | ${plugin} |`;
}

function renderStackMd(state) {
  const cmds = state.commands;
  return `# context/stack.md — Technology Stack

> **Purpose:** The authoritative list of technologies in use. Drives which
> \`.ai/plugins/\` Claude loads. Update whenever a tool is added or removed.
>
> _Generated by \`.ai/cli/init.js\` from the "${state.stackKey}" recipe — edit freely._

## Detected / Declared Stack
| Layer | Technology | Version | Plugin to load |
|-------|------------|---------|----------------|
${ROW_ORDER.map(n => row(n, state.rows[n])).join('\n')}

## Active Plugins
List the \`.ai/plugins/\` directories enabled for this project:
${state.plugins.length ? state.plugins.map(p => `- ${p}`).join('\n') : '- —'}

## Tooling Commands (Claude uses them directly)
\`\`\`bash
# install dependencies
${cmds.install}
# run the app
${cmds.run}
# run tests
${cmds.test}
# lint / format
${cmds.lint}
# build
${cmds.build}
# run migrations
${cmds.migrate}
\`\`\`

## Environment / Runtime Notes
- **Supported OS / platforms:** ${state.env.os}
- **Required services running locally:** ${state.env.services}
- **Env var source:** ${state.env.envsource}
`;
}

function renderDependenciesMd(state) {
  const depRows = state.dependencies.length
    ? state.dependencies.map(d => `| ${d.package} | ${d.purpose} | latest | ${d.why} | Low |`).join('\n')
    : '| TBD | TBD | TBD | TBD | TBD |';
  return `# context/dependencies.md — Dependencies & Integrations

> **Purpose:** What this project depends on — libraries, services, and APIs — plus
> the rules for changing them. Claude checks here before adding or upgrading deps.
>
> _Recommended libraries seeded by \`.ai/cli/init.js\` ("${state.stackKey}" recipe) — adjust to reality._

## Dependency Policy
- **Adding a dependency requires:** a justification + no suitable stdlib/existing option.
- **Prefer:** well-maintained, widely-used, permissively-licensed packages.
- **Avoid:** abandoned, single-maintainer-critical, or copyleft-incompatible libs.

## Key Runtime Dependencies
| Package | Purpose | Version | Why chosen | Risk |
|---------|---------|---------|------------|------|
${depRows}

## External Services / Integrations
| Service | Purpose | Auth method | Failure mode handling | Docs |
|---------|---------|-------------|-----------------------|------|
| TBD | TBD | TBD | TBD | TBD |

## Internal Dependencies (other repos/services)
- TBD

## Upgrade Notes / Pinned Versions
- **Pinned (do not bump without care):** TBD — reason
- **Known incompatibilities:** TBD

## License Inventory
- TBD (run a license check in CI; record exceptions here)
`;
}

function patchProjectMd(state) {
  const file = path.join(CONTEXT, 'project.md');
  if (!fs.existsSync(file)) return;
  let txt = fs.readFileSync(file, 'utf8');
  txt = txt.replace(/(- \*\*Project name:\*\* ).*/, `$1${state.project.name}`);
  txt = txt.replace(/(- \*\*One-line description:\*\* ).*/, `$1${state.project.description}`);
  txt = txt.replace(/(- \*\*Repository:\*\* ).*/, `$1${state.project.repository}`);
  fs.writeFileSync(file, txt);
}

function patchConfigYml(state) {
  const file = path.join(CONFIG, 'config.yml');
  if (!fs.existsSync(file)) return;
  let txt = fs.readFileSync(file, 'utf8');
  const list = `[${state.plugins.join(', ')}]`;
  // Replace the array on the `active:` line, preserving any trailing comment.
  const re = /^(\s*active:\s*)\[[^\]]*\](.*)$/m;
  if (re.test(txt)) txt = txt.replace(re, `$1${list}$2`);
  fs.writeFileSync(file, txt);
}

function alreadyFilled() {
  const f = path.join(CONTEXT, 'stack.md');
  return fs.existsSync(f) && !fs.readFileSync(f, 'utf8').includes('| Language | TBD |');
}

function writeAll(state) {
  fs.writeFileSync(path.join(CONTEXT, 'stack.md'), renderStackMd(state));
  fs.writeFileSync(path.join(CONTEXT, 'dependencies.md'), renderDependenciesMd(state));
  patchProjectMd(state);
  patchConfigYml(state);
}

// ── main ────────────────────────────────────────────────────────────────────
async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) return printHelp();
  if (args.list) return printList();

  if (args.stack && !stackKeys().includes(args.stack)) {
    console.error(C.yellow(`Unknown stack "${args.stack}". Available: ${stackKeys().join(', ')}`));
    process.exitCode = 1;
    return;
  }

  const detected = detectStack();
  if (detected && !args.stack) console.log(C.dim(`Detected stack: ${detected} (${STACKS[detected].label})`));

  let state;
  if (args.yes) {
    const key = args.stack || detected;
    if (!key) {
      console.error(C.yellow('--yes needs a stack. Pass --stack <key> (no stack could be auto-detected).'));
      process.exitCode = 1;
      return;
    }
    state = buildState(key);
  } else {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
    try {
      const key = args.stack || (await chooseStack(rl, detected));
      state = buildState(key);
      await reviewLoop(rl, state);

      if (alreadyFilled() && !args.force) {
        const ok = (await ask(rl, `\n${C.yellow('context/stack.md is already filled.')} Overwrite? [y/N]: `)).trim().toLowerCase();
        if (ok !== 'y' && ok !== 'yes') { console.log('Aborted — nothing written.'); rl.close(); return; }
      }
    } finally {
      rl.close();
    }
  }

  if (args.yes && alreadyFilled() && !args.force) {
    console.error(C.yellow('Files already filled. Re-run with --force to overwrite.'));
    process.exitCode = 1;
    return;
  }

  writeAll(state);
  console.log(`\n${C.green('✓ Project layer initialized')} (${state.stackKey})`);
  console.log(`  ${C.dim('wrote')} .ai/context/stack.md, .ai/context/dependencies.md`);
  console.log(`  ${C.dim('patched')} .ai/context/project.md, .ai/config/config.yml`);
  console.log(`  ${C.dim('plugins')} ${state.plugins.join(', ') || '—'}`);
  console.log(`\n${C.dim('Next: fill the remaining TBDs in context/project.md (goals, scope) and review the stack table.')}\n`);
}

main().catch(err => { console.error(err); process.exitCode = 1; });
