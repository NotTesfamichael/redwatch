// Writes reference/options.md from the program's own option list, so the two cannot drift apart.
import { readFileSync, writeFileSync } from 'node:fs'

const here = new URL('..', import.meta.url)
const source = readFileSync(new URL('../src/config.blood', here), 'utf8')
const body = source.slice(source.indexOf('pub struct Args {'), source.indexOf('\n}\n', source.indexOf('pub struct Args {')))
const found = [...body.matchAll(/@cli\.Command\((.*)\)\n\s+(\w+): ([^=,]+?)(?: = (.*?))?,?\n/g)].map(([, attrs, field, type, value]) => {
  const pick = (k) => attrs.match(new RegExp(`\\b${k}: "((?:[^"\\\\]|\\\\.)*)"`))?.[1]
  const plain = (value ?? '').replace(/^"|"$/g, '')
  return {
    flag: '--' + field.replaceAll('_', '-'), field, short: pick('short'), env: pick('env'), help: pick('help'),
    positional: attrs.includes('positional'), value: ['', 'false', '[]'].includes(plain) ? '' : plain, takes: type.trim() !== 'bool',
  }
}).filter((o) => !o.positional)

const groups = [
  ['Docker', /^(host|tlsverify|cert_path|api_version)$/],
  ['When to check', /^(interval|schedule|update_on_start|run_once|porcelain)$/],
  ['Which containers', /^(label_enable|disable_containers|scope|include_|label_take)/],
  ['How to update', /^(stop_timeout|cooldown|settle|no_pull|no_restart|cleanup|remove_volumes|monitor_only|revive|enable_lifecycle|rolling|warn_on)/],
  ['HTTP API', /^http_api/],
  ['Notifications', /^notification(?!_(slack|msteams|email|gotify))/],
  ['Slack, Teams, Gotify and email without an address', /^notification_(slack|msteams|email|gotify)/],
  ['Output', /./],
]
const left = new Set(found)
const cell = (s) => s.replaceAll('|', '\\|').replaceAll('<', '&lt;').replace(/--[a-z][\w-]*( [a-z]+(?=$))?/g, '`$&`')
let out = `# Options

Every option works on the command line and as a variable. The command line wins. Names of containers
to watch go at the end: \`redwatch --cleanup web db\`.

A switch takes \`true\`, \`1\` or \`t\` as its variable's value, and \`false\`, \`0\` or \`f\`. An empty variable
counts as not set. \`redwatch --help\` prints this list.

<div class="options">

`
for (const [title, pattern] of groups) {
  const mine = [...left].filter((o) => pattern.test(o.field))
  mine.forEach((o) => left.delete(o))
  out += `## ${title}\n\n| Option | What it does | Default |\n|---|---|---|\n`
  for (const o of mine) {
    const names = (o.short ? `\`-${o.short}\`, ` : '') + `\`${o.flag}\``
    out += `| ${names}${o.env ? `<small>${o.env}</small>` : ''} | ${cell(o.help)} | ${o.value ? `\`${o.value}\`` : ''} |\n`
  }
  out += '\n'
}
out += `</div>

Three more variables hold the login for private registries: \`REPO_USER\`, \`REPO_PASS\` and
\`REPO_REGISTRY\`. See [Private registries](/guide/registries).
`
writeFileSync(new URL('reference/options.md', here), out)
console.log(`${found.length} options`)
