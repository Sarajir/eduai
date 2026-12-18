// Produce a self-contained, local preview without changing the GitHub Pages build.
import { build } from 'vite'
import { mkdir, readFile, writeFile, readdir } from 'node:fs/promises'

const assets = {}
for (const file of await readdir('public/town')) {
  if (file.endsWith('.webp')) {
    assets[file.slice(0, -5)] = 'data:image/webp;base64,' + (await readFile('public/town/' + file)).toString('base64')
  }
}
const result = await build({
  base: '/',
  publicDir: false,
  plugins: [{
    name: 'standalone-preview',
    enforce: 'pre',
    transform(code,id) {
      if (id.endsWith('/src/App.tsx')) return code.replaceAll('BrowserRouter', 'HashRouter')
      if (id.endsWith('/src/town/common.ts')) {
        return code.replace(/return import.meta.env.BASE_URL .*\.webp'/, 'return (' + JSON.stringify(assets) + ')[name]')
      }
      if (id.endsWith('/src/town/town.css') || id.endsWith('/src/week5/week.css')) {
        return code.replaceAll("url('/town/valley.webp')", 'var(--valley)')
      }
    }
  }],
  build: {write:false, assetsInlineLimit:Infinity, modulePreload:false}
})
const output = (Array.isArray(result) ? result[0] : result).output
const script = output.find(f => f.type==='chunk' && f.isEntry).code
const css = output.find(f => f.fileName.endsWith('.css')).source
if (!script.includes('data:image/webp') || !css.includes('var(--valley)')) {
  throw Error('Unexpected asset format in the preview')
}
const page = `<!DOCTYPE html><html lang="zh-Hans"><head><meta charset="utf-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1"/>
<title>Bridge Town · Same-Week Bridge</title>
<style>:root{--valley:url("${assets.valley}")}${css}</style></head>
<body><div id="root"></div><script type="module">${script.replace(/<\/script/gi, '<\\/script')}</script></body></html>`
await mkdir('preview.local',{recursive:true})
await writeFile('preview.local/Bridge-Town.html',page)
const weekFive = page.replace('<body>', `<body><script>
  if (!location.hash) location.replace('#/week/5')
  try { if (!localStorage.getItem('swb-lang')) localStorage.setItem('swb-lang', 'zh') } catch {}
</script>`)
await writeFile('preview.local/Week-5.html', weekFive)

const teacherGuide = page.replace('<body>', `<body><script>
  if (!location.hash) location.replace('#/week/1/kit?guide=all')
  try { if (!localStorage.getItem('swb-lang')) localStorage.setItem('swb-lang', 'zh') } catch {}
</script>`)
await writeFile('preview.local/Teacher-Quick-Start.html', teacherGuide)
