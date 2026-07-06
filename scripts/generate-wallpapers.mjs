// Generates a set of built-in, self-contained SVG "wallpaper" backgrounds.
// Using generated vector art (rather than fetched stock photos) keeps every
// wallpaper offline-capable, license-free, and cheap for the service worker
// to precache.
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const outDir = path.resolve(__dirname, '..', 'public', 'wallpapers')
await mkdir(outDir, { recursive: true })

const W = 800
const H = 1400

const svg = (body, defs = '') => `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${defs ? `<defs>${defs}</defs>` : ''}${body}</svg>`

const wallpapers = {
  'nature-forest': svg(
    `<rect width="${W}" height="${H}" fill="url(#sky)"/>
     <path d="M0,900 L120,760 L220,860 L340,700 L460,840 L560,720 L680,840 L800,760 L800,${H} L0,${H} Z" fill="#0f3d2e"/>
     <path d="M0,1000 L160,880 L300,980 L420,860 L560,990 L680,900 L800,1000 L800,${H} L0,${H} Z" fill="#155843" opacity="0.9"/>
     <path d="M0,1120 L200,1020 L360,1110 L520,1000 L680,1100 L800,1040 L800,${H} L0,${H} Z" fill="#1d7a5f"/>`,
    `<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
       <stop offset="0" stop-color="#bff0d0"/>
       <stop offset="1" stop-color="#4fb28a"/>
     </linearGradient>`
  ),

  'nature-meadow': svg(
    `<rect width="${W}" height="${H}" fill="url(#sky)"/>
     <circle cx="620" cy="260" r="90" fill="#fff6d8" opacity="0.9"/>
     <path d="M0,950 Q200,880 400,950 T800,950 L800,${H} L0,${H} Z" fill="#8bc76a"/>
     <path d="M0,1080 Q200,1000 400,1080 T800,1080 L800,${H} L0,${H} Z" fill="#67ab4d"/>`,
    `<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
       <stop offset="0" stop-color="#a8e2ff"/>
       <stop offset="1" stop-color="#d7f2a3"/>
     </linearGradient>`
  ),

  'mountains-dawn': svg(
    `<rect width="${W}" height="${H}" fill="url(#sky)"/>
     <circle cx="400" cy="520" r="140" fill="#ffd9a0" opacity="0.85"/>
     <path d="M0,760 L180,520 L340,700 L500,420 L640,660 L800,500 L800,${H} L0,${H} Z" fill="#5b4a7a" opacity="0.85"/>
     <path d="M0,900 L220,660 L380,840 L560,600 L720,820 L800,700 L800,${H} L0,${H} Z" fill="#3c3160"/>
     <path d="M0,1040 L240,820 L420,1000 L600,780 L800,980 L800,${H} L0,${H} Z" fill="#241c40"/>`,
    `<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
       <stop offset="0" stop-color="#ffc38b"/>
       <stop offset="0.5" stop-color="#f5867e"/>
       <stop offset="1" stop-color="#5b4a9e"/>
     </linearGradient>`
  ),

  'mountains-mist': svg(
    `<rect width="${W}" height="${H}" fill="url(#sky)"/>
     <path d="M0,820 L200,600 L360,780 L520,560 L680,760 L800,640 L800,${H} L0,${H} Z" fill="#7c93a8" opacity="0.55"/>
     <path d="M0,960 L220,740 L400,920 L580,700 L760,900 L800,860 L800,${H} L0,${H} Z" fill="#526a80" opacity="0.75"/>
     <path d="M0,1120 L260,900 L440,1080 L620,860 L800,1060 L800,${H} L0,${H} Z" fill="#31465a"/>`,
    `<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
       <stop offset="0" stop-color="#dbeafe"/>
       <stop offset="1" stop-color="#93a9c2"/>
     </linearGradient>`
  ),

  'beach-sunset': svg(
    `<rect width="${W}" height="${H}" fill="url(#sky)"/>
     <circle cx="400" cy="560" r="120" fill="#ffe1a8"/>
     <rect y="820" width="${W}" height="${H - 820}" fill="url(#sea)"/>
     <path d="M0,900 Q200,860 400,900 T800,900" stroke="#ffe9c7" stroke-width="6" fill="none" opacity="0.6"/>
     <path d="M0,980 Q200,940 400,980 T800,980" stroke="#ffe9c7" stroke-width="6" fill="none" opacity="0.5"/>
     <rect y="1260" width="${W}" height="${H - 1260}" fill="#eddcae"/>`,
    `<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
       <stop offset="0" stop-color="#ff9a76"/>
       <stop offset="1" stop-color="#ffd9a0"/>
     </linearGradient>
     <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1">
       <stop offset="0" stop-color="#4a8f9e"/>
       <stop offset="1" stop-color="#2c6470"/>
     </linearGradient>`
  ),

  'beach-lagoon': svg(
    `<rect width="${W}" height="${H}" fill="url(#sky)"/>
     <rect y="760" width="${W}" height="${H - 760}" fill="url(#sea)"/>
     <path d="M0,840 Q200,800 400,840 T800,840" stroke="#eafffb" stroke-width="8" fill="none" opacity="0.5"/>
     <path d="M0,1240 Q200,1180 400,1240 T800,1240 L800,${H} L0,${H} Z" fill="#f3e7c9"/>`,
    `<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
       <stop offset="0" stop-color="#bdf3ff"/>
       <stop offset="1" stop-color="#8fe3d8"/>
     </linearGradient>
     <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1">
       <stop offset="0" stop-color="#38c6c2"/>
       <stop offset="1" stop-color="#1a7f8c"/>
     </linearGradient>`
  ),

  'city-skyline': svg(
    `<rect width="${W}" height="${H}" fill="url(#sky)"/>
     <g fill="#2b2545">
       <rect x="40" y="760" width="90" height="420"/>
       <rect x="150" y="660" width="70" height="520"/>
       <rect x="240" y="820" width="100" height="360"/>
       <rect x="360" y="580" width="80" height="600"/>
       <rect x="460" y="720" width="110" height="460"/>
       <rect x="590" y="640" width="70" height="540"/>
       <rect x="680" y="780" width="100" height="400"/>
     </g>
     <g fill="#f4d47c" opacity="0.85">
       <rect x="60" y="800" width="10" height="14"/><rect x="90" y="840" width="10" height="14"/>
       <rect x="170" y="700" width="10" height="14"/><rect x="190" y="760" width="10" height="14"/>
       <rect x="260" y="860" width="10" height="14"/><rect x="300" y="900" width="10" height="14"/>
       <rect x="380" y="620" width="10" height="14"/><rect x="410" y="680" width="10" height="14"/>
       <rect x="480" y="760" width="10" height="14"/><rect x="520" y="820" width="10" height="14"/>
       <rect x="610" y="680" width="10" height="14"/><rect x="630" y="740" width="10" height="14"/>
       <rect x="700" y="820" width="10" height="14"/><rect x="740" y="880" width="10" height="14"/>
     </g>`,
    `<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
       <stop offset="0" stop-color="#8ec5ff"/>
       <stop offset="1" stop-color="#f6c9c9"/>
     </linearGradient>`
  ),

  'city-night': svg(
    `<rect width="${W}" height="${H}" fill="url(#sky)"/>
     <g fill="#ffffff" opacity="0.7">
       <circle cx="120" cy="180" r="2"/><circle cx="260" cy="120" r="2"/><circle cx="420" cy="200" r="2"/>
       <circle cx="600" cy="140" r="2"/><circle cx="700" cy="240" r="2"/><circle cx="340" cy="90" r="2"/>
     </g>
     <g fill="#120f28">
       <rect x="40" y="820" width="90" height="360"/>
       <rect x="150" y="700" width="70" height="480"/>
       <rect x="240" y="880" width="100" height="300"/>
       <rect x="360" y="620" width="80" height="560"/>
       <rect x="460" y="760" width="110" height="420"/>
       <rect x="590" y="680" width="70" height="500"/>
       <rect x="680" y="820" width="100" height="360"/>
     </g>
     <g fill="#7dd3fc">
       <rect x="60" y="850" width="10" height="14"/><rect x="90" y="900" width="10" height="14"/>
       <rect x="170" y="740" width="10" height="14"/><rect x="190" y="800" width="10" height="14"/>
       <rect x="260" y="920" width="10" height="14"/><rect x="300" y="960" width="10" height="14"/>
       <rect x="380" y="660" width="10" height="14"/><rect x="410" y="720" width="10" height="14"/>
       <rect x="480" y="800" width="10" height="14"/><rect x="520" y="860" width="10" height="14"/>
     </g>`,
    `<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
       <stop offset="0" stop-color="#0b1330"/>
       <stop offset="1" stop-color="#241a45"/>
     </linearGradient>`
  ),

  'space-nebula': svg(
    `<rect width="${W}" height="${H}" fill="#050414"/>
     <circle cx="400" cy="600" r="420" fill="url(#neb)" opacity="0.8"/>
     <circle cx="200" cy="1100" r="260" fill="url(#neb2)" opacity="0.7"/>
     <g fill="#ffffff">
       <circle cx="80" cy="120" r="2"/><circle cx="700" cy="90" r="1.6"/><circle cx="620" cy="260" r="2"/>
       <circle cx="140" cy="340" r="1.4"/><circle cx="500" cy="180" r="1.8"/><circle cx="740" cy="420" r="2"/>
       <circle cx="60" cy="900" r="1.6"/><circle cx="300" cy="1240" r="2"/><circle cx="680" cy="1180" r="1.6"/>
       <circle cx="420" cy="1320" r="1.8"/>
     </g>`,
    `<radialGradient id="neb" cx="50%" cy="50%" r="50%">
       <stop offset="0" stop-color="#a855f7" stop-opacity="0.9"/>
       <stop offset="1" stop-color="#a855f7" stop-opacity="0"/>
     </radialGradient>
     <radialGradient id="neb2" cx="50%" cy="50%" r="50%">
       <stop offset="0" stop-color="#22d3ee" stop-opacity="0.8"/>
       <stop offset="1" stop-color="#22d3ee" stop-opacity="0"/>
     </radialGradient>`
  ),

  'space-stars': svg(
    `<rect width="${W}" height="${H}" fill="url(#sky)"/>
     <circle cx="600" cy="300" r="70" fill="#f5f0e6"/>
     <circle cx="580" cy="280" r="70" fill="#0b0a1f"/>
     <g fill="#ffffff">
       ${Array.from({ length: 40 })
         .map(() => {
           const x = Math.round(Math.random() * W)
           const y = Math.round(Math.random() * H)
           const r = (Math.random() * 1.6 + 0.6).toFixed(1)
           return `<circle cx="${x}" cy="${y}" r="${r}"/>`
         })
         .join('')}
     </g>`,
    `<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
       <stop offset="0" stop-color="#0a0a23"/>
       <stop offset="1" stop-color="#1b1440"/>
     </linearGradient>`
  ),

  'abstract-waves': svg(
    `<rect width="${W}" height="${H}" fill="url(#bg)"/>
     <path d="M0,500 Q200,420 400,500 T800,500 L800,760 Q600,680 400,760 T0,760 Z" fill="#ffffff" opacity="0.12"/>
     <path d="M0,760 Q200,680 400,760 T800,760 L800,1020 Q600,940 400,1020 T0,1020 Z" fill="#ffffff" opacity="0.1"/>
     <path d="M0,1020 Q200,940 400,1020 T800,1020 L800,${H} L0,${H} Z" fill="#ffffff" opacity="0.08"/>`,
    `<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
       <stop offset="0" stop-color="#7c3aed"/>
       <stop offset="1" stop-color="#db2777"/>
     </linearGradient>`
  ),

  'abstract-blobs': svg(
    `<rect width="${W}" height="${H}" fill="url(#bg)"/>
     <circle cx="200" cy="380" r="260" fill="#ffffff" opacity="0.14"/>
     <circle cx="620" cy="760" r="300" fill="#ffffff" opacity="0.1"/>
     <circle cx="260" cy="1140" r="220" fill="#ffffff" opacity="0.12"/>`,
    `<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
       <stop offset="0" stop-color="#4338ca"/>
       <stop offset="1" stop-color="#0ea5e9"/>
     </linearGradient>`
  ),

  'abstract-mesh': svg(
    `<rect width="${W}" height="${H}" fill="url(#bg)"/>
     <circle cx="120" cy="220" r="340" fill="#f472b6" opacity="0.35"/>
     <circle cx="680" cy="500" r="360" fill="#facc15" opacity="0.28"/>
     <circle cx="300" cy="1000" r="380" fill="#34d399" opacity="0.3"/>
     <circle cx="640" cy="1260" r="300" fill="#60a5fa" opacity="0.3"/>`,
    `<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
       <stop offset="0" stop-color="#111827"/>
       <stop offset="1" stop-color="#1e293b"/>
     </linearGradient>`
  ),

  'holiday-snow': svg(
    `<rect width="${W}" height="${H}" fill="url(#sky)"/>
     <path d="M0,1000 L160,880 L320,980 L480,860 L640,980 L800,900 L800,${H} L0,${H} Z" fill="#eaf3fb"/>
     <g fill="#ffffff">
       ${Array.from({ length: 60 })
         .map(() => {
           const x = Math.round(Math.random() * W)
           const y = Math.round(Math.random() * H)
           const r = (Math.random() * 3 + 1.5).toFixed(1)
           return `<circle cx="${x}" cy="${y}" r="${r}" opacity="${(Math.random() * 0.5 + 0.5).toFixed(2)}"/>`
         })
         .join('')}
     </g>`,
    `<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
       <stop offset="0" stop-color="#7fb8e0"/>
       <stop offset="1" stop-color="#c7e3f5"/>
     </linearGradient>`
  ),

  'holiday-lights': svg(
    `<rect width="${W}" height="${H}" fill="#0d1b2a"/>
     <path d="M0,140 Q200,220 400,140 T800,140" stroke="#0f2942" stroke-width="4" fill="none"/>
     <path d="M0,340 Q200,420 400,340 T800,340" stroke="#0f2942" stroke-width="4" fill="none"/>
     <g>
       ${['#f87171', '#facc15', '#4ade80', '#60a5fa', '#f472b6']
         .flatMap((c, i) =>
           Array.from({ length: 8 }).map((_, j) => {
             const x = 40 + j * 100
             const y = i % 2 === 0 ? 140 + Math.sin(j) * 30 : 340 + Math.sin(j + 1) * 30
             return `<circle cx="${x}" cy="${y}" r="9" fill="${c}"/>`
           })
         )
         .join('')}
     </g>`
  ),

  'minimal-soft': svg(
    `<rect width="${W}" height="${H}" fill="url(#bg)"/>`,
    `<linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
       <stop offset="0" stop-color="#f5f3ff"/>
       <stop offset="1" stop-color="#e0e7ff"/>
     </linearGradient>`
  ),

  'minimal-paper': svg(
    `<rect width="${W}" height="${H}" fill="#f8f7f4"/>
     <circle cx="640" cy="220" r="180" fill="#efece5"/>
     <circle cx="120" cy="1200" r="240" fill="#efece5"/>`
  ),
}

for (const [id, content] of Object.entries(wallpapers)) {
  await writeFile(path.join(outDir, `${id}.svg`), content, 'utf8')
  console.log('wrote', id)
}
