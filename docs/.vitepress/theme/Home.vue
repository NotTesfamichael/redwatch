<script setup lang="ts">
import { ref, computed } from 'vue'

const ways = [
  { name: 'Docker', code: `docker build -t redwatch https://github.com/NotTesfamichael/redwatch.git
docker run -d --name redwatch --restart unless-stopped \\
  -v /var/run/docker.sock:/var/run/docker.sock \\
  redwatch --cleanup --interval 6h` },
  { name: 'Compose', code: `services:
  redwatch:
    build: https://github.com/NotTesfamichael/redwatch.git
    restart: unless-stopped
    command: --cleanup --interval 6h
    volumes:
      - /var/run/docker.sock:/var/run/docker.sock` },
  { name: 'Just look', code: `docker build -t redwatch https://github.com/NotTesfamichael/redwatch.git
docker run --rm -v /var/run/docker.sock:/var/run/docker.sock \\
  redwatch --run-once --monitor-only` },
]
const way = ref(0)
const copied = ref(false)
async function copy() {
  try {
    await navigator.clipboard.writeText(ways[way.value].code)
    copied.value = true
    setTimeout(() => (copied.value = false), 1600)
  } catch { copied.value = false }
}

const runs = [
  { name: 'It works', rows: [
    ['web', 'v1', 'running', 'A newer image is in the registry.'],
    ['web-redwatch-old', 'v1', 'set aside', 'The old container is renamed, not deleted.'],
    ['web', 'v2', 'starting', 'Same settings, networks and volumes.'],
    ['web', 'v2', 'running', 'Still up after 5 seconds. The old one is removed.'],
  ] },
  { name: 'It crashes', rows: [
    ['web', 'v1', 'running', 'A newer image is in the registry.'],
    ['web-redwatch-old', 'v1', 'set aside', 'The old container is renamed, not deleted.'],
    ['web', 'v2', 'exit 3', 'The new version stops with an error.'],
    ['web', 'v1', 'running', 'The old container is back. v2 is not tried again.'],
  ] },
]
const run = ref(1)
const rows = computed(() => runs[run.value].rows)

const doors = [
  ['Quickstart', '/guide/quickstart', 'Build it, run it, see what it would change.'],
  ['Choose containers', '/guide/containers', 'By name, label or scope.'],
  ['Notifications', '/notifications/', 'Discord, Slack, Teams, email and seven more.'],
  ['Options', '/reference/options', 'Every option with its variable.'],
  ['HTTP API', '/reference/api', 'Start an update from your pipeline; feed Prometheus.'],
  ['Move from Watchtower', '/guide/migrate', 'Two renames in your Compose file.'],
]
</script>

<template>
  <div class="home">
    <header>
      <h1>Redwatch</h1>
      <p class="lead">
        Keeps your Docker containers on the <mark>newest image</mark>.<br class="wide">
        When a new version fails, it <mark>puts the old one back</mark>.
      </p>
      <p class="care"><b>Early software.</b> Try it with <code>--monitor-only</code> first, or on containers you can afford to lose.</p>

      <div class="tabs" role="tablist" aria-label="Ways to start">
        <button v-for="(w, i) in ways" :key="w.name" role="tab" :aria-selected="way === i" @click="way = i">{{ w.name }}</button>
      </div>
      <div class="code">
        <pre tabindex="0"><code>{{ ways[way].code }}</code></pre>
        <button class="copy" @click="copy" aria-live="polite">{{ copied ? 'copied' : 'copy' }}</button>
      </div>
      <p class="links"><a href="/guide/quickstart">Read the quickstart</a><a href="https://github.com/NotTesfamichael/redwatch">Source on GitHub</a></p>
    </header>

    <section class="split">
      <div>
        <h2>A bad release does not take you down</h2>
        <p>The old container waits beside the new one until the new one has proved it can run. If it crashes, or its health check fails, you are back where you were.</p>
        <p><a href="/guide/updates">How an update works</a></p>
      </div>
      <div>
        <div class="tabs" role="tablist" aria-label="Two updates">
          <button v-for="(r, i) in runs" :key="r.name" role="tab" :aria-selected="run === i" @click="run = i">{{ r.name }}</button>
        </div>
        <ol class="steps" :key="run">
          <li v-for="(r, i) in rows" :key="i" :style="{ '--n': i }">
            <span class="name">{{ r[0] }}</span><span class="ver">{{ r[1] }}</span>
            <span class="state" :class="{ bad: r[2].startsWith('exit'), good: r[2] === 'running' && i === 3 }">{{ r[2] }}</span>
            <span class="why">{{ r[3] }}</span>
          </li>
        </ol>
      </div>
    </section>

    <section class="split">
      <div><h2>What it takes care of</h2></div>
      <dl>
        <div><dt>Your settings stay</dt><dd>Networks, fixed addresses, volumes, limits and health checks carry over, including unnamed volumes.</dd></div>
        <div><dt>Order is respected</dt><dd>Compose <code>depends_on</code> decides what stops first and starts last.</dd></div>
        <div><dt>Interruptions are repaired</dt><dd>If Redwatch is killed halfway, the next start finishes the update or undoes it.</dd></div>
        <div><dt>New images can wait</dt><dd><code>--cooldown-delay 3d</code> skips anything younger than three days.</dd></div>
        <div><dt>Small machines are welcome</dt><dd>Built for Intel, AMD and ARM, without needing recent processor features.</dd></div>
      </dl>
    </section>

    <section class="split">
      <div>
        <h2>Written in Blood</h2>
        <p>Blood is a young language with memory safety and no garbage collector. Every function names the outside services it touches, so the whole update engine is tested against a Docker that exists only in memory.</p>
      </div>
      <p class="doorlist"><a href="/about/blood">What Blood brings, and what it costs</a><a href="/about/comparison">Redwatch and Watchtower compared</a></p>
    </section>

    <nav class="doors" aria-label="Documentation">
      <a v-for="d in doors" :key="d[1]" :href="d[1]"><b>{{ d[0] }}</b><span>{{ d[2] }}</span></a>
    </nav>
    <footer>Apache-2.0. Not affiliated with Watchtower, Docker or Blood.</footer>
  </div>
</template>

<style scoped>
.home { max-width: 1120px; margin: 0 auto; padding: 72px 32px 48px; font-size: 16px; line-height: 1.7; }
h1 { font: 400 clamp(76px, 17vw, 208px)/.95 var(--display); text-transform: uppercase; color: var(--red); margin: 0 0 32px -.03em; }
h2 { font: 400 32px/1.15 var(--display); text-transform: uppercase; text-wrap: balance; margin: 0 0 16px; }
p { margin: 0 0 16px; }
a { color: var(--red-text); text-underline-offset: 5px; }
a:hover { text-decoration: underline; }
.lead { font-size: clamp(17px, 2.3vw, 23px); line-height: 1.75; }
.care { color: var(--ash); max-width: 68ch; }
.care b { color: var(--red-text); font-weight: 500; }
code { font-family: var(--vp-font-family-mono); }
.tabs { display: flex; gap: 24px; margin: 32px 0 12px; }
.tabs button { min-height: 44px; color: var(--ash); border-bottom: 2px solid var(--line); }
.tabs button[aria-selected=true] { color: var(--bone); border-color: var(--red); }
.code { position: relative; background: var(--panel); max-width: 860px; }
.code pre { margin: 0; padding: 22px 84px 22px 24px; overflow-x: auto; font-size: 14px; line-height: 1.75; min-height: 142px; }
.copy { position: absolute; top: 8px; right: 8px; min-height: 44px; padding: 0 16px; color: var(--ash); background: var(--panel); }
.copy:hover { color: var(--bone); }
.links, .doorlist { display: flex; flex-wrap: wrap; gap: 12px 36px; margin-top: 24px; }
.doorlist { flex-direction: column; margin-top: 0; }
.split { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 8fr); gap: 32px 72px; margin-top: 112px; }
.split > div > p { color: var(--ash); }
.split .tabs { margin-top: 0; }
.steps { list-style: none; margin: 0; padding: 0; }
.steps li { display: grid; grid-template-columns: 18ch 4ch minmax(0, 1fr); gap: 2px 16px; padding: 14px 0; border-bottom: 1px solid var(--line); }
.steps .ver { color: var(--ash); }
.steps .state { justify-self: start; }
.steps .state.bad { background: var(--red); color: var(--ink); font-weight: 700; padding: 0 .4em; }
.steps .state.good { color: var(--red-text); }
.steps .why { grid-column: 1 / -1; color: var(--ash); font-size: 14px; }
@media (prefers-reduced-motion: no-preference) {
  .steps li { animation: step .32s ease-out backwards; animation-delay: calc(var(--n) * 160ms); }
  @keyframes step { from { opacity: 0; } }
}
dl { margin: 0; }
dl div { padding: 16px 0; border-bottom: 1px solid var(--line); }
dl div:first-child { padding-top: 0; }
dt { font-weight: 700; }
dd { margin: 4px 0 0; color: var(--ash); }
dd code { color: var(--bone); }
.doors { display: grid; grid-template-columns: repeat(auto-fit, minmax(290px, 1fr)); gap: 1px; background: var(--line); border: 1px solid var(--line); margin-top: 112px; }
.doors a { background: var(--ink); padding: 22px 24px; color: var(--bone); }
.doors a:hover { background: var(--red); color: var(--ink); text-decoration: none; }
.doors b { display: block; }
.doors span { color: var(--ash); font-size: 14px; }
.doors a:hover span { color: var(--ink); }
footer { margin-top: 64px; color: var(--ash); font-size: 13px; }
@media (max-width: 760px) {
  .wide { display: none; }
  .home { padding: 40px 20px; }
  .split { grid-template-columns: minmax(0, 1fr); margin-top: 72px; }
  .doors { margin-top: 72px; }
  .code { display: flex; flex-direction: column; }
  .code pre { padding: 20px; font-size: 13px; }
  .copy { position: static; align-self: flex-start; padding: 0 20px; }
  .steps li { grid-template-columns: 17ch 3ch minmax(0, 1fr); gap: 2px 10px; font-size: 14px; }
}
</style>
