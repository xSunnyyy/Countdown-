import sharp from 'sharp'
import { mkdir } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '..')
const outDir = path.join(root, 'public', 'icons')

await mkdir(outDir, { recursive: true })

const source = path.join(root, 'scripts', 'icon-source.svg')
const maskableSource = path.join(root, 'scripts', 'icon-source-maskable.svg')

const targets = [
  { file: 'icon-32.png', size: 32, src: source },
  { file: 'icon-192.png', size: 192, src: source },
  { file: 'icon-512.png', size: 512, src: source },
  { file: 'apple-touch-icon.png', size: 180, src: source },
  { file: 'icon-maskable-192.png', size: 192, src: maskableSource },
  { file: 'icon-maskable-512.png', size: 512, src: maskableSource },
]

for (const t of targets) {
  await sharp(t.src, { density: 384 })
    .resize(t.size, t.size)
    .png()
    .toFile(path.join(outDir, t.file))
  console.log('generated', t.file)
}
