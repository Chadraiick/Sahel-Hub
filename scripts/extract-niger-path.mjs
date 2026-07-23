import fs from 'node:fs'

const svg = fs.readFileSync('public/niger-map.svg', 'utf8')
const match = svg.match(/<path d="([^"]+)"/)
if (!match) throw new Error('Path not found')

fs.mkdirSync('src/data', { recursive: true })
fs.writeFileSync(
  'src/data/nigerPath.ts',
  `/** Contour SVG du Niger (source: Simplemaps, usage commercial autorisé). */\nexport const NIGER_MAP_VIEWBOX = '0 0 1000 786'\nexport const NIGER_MAP_PATH = \`${match[1]}\`\n`,
)
console.log('ok', match[1].length)
