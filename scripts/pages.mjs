// Give links in the teacher guides and classroom QR codes their own Pages entry.
// React Router handles the query string and navigation after the first load.
import { copyFile, mkdir } from 'node:fs/promises'

const paths = ['teacher', 'learn', 'family']
for (let week = 1; week <= 8; week++) {
  paths.push(`learn/${week}`, `family/${week}`, `classroom/${week}`, `week/${week}`)
  for (const entry of ['kit', 'slides', 'practice', 'game', 'home', 'solo', 'card']) {
    paths.push(`week/${week}/${entry}`)
  }
}
paths.push('week/5/fireflies')
await copyFile('dist/index.html', 'dist/404.html')
for (const path of paths) {
  await mkdir(`dist/${path}`, { recursive: true })
  await copyFile('dist/index.html', `dist/${path}/index.html`)
}
