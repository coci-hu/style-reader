import { Frame, sampleImage } from './pixels'
import { matchArchetype, SONGS, type ArtistRef, type BookRef, type FilmRef, type SongRef } from './references'

export interface Swatch {
  hex: string
  name: string
  ratio: number
}

export interface SceneRef {
  title: string
  desc: string
}

export interface QuadColor {
  role: string
  hex: string
  name: string
  note: string
}

export interface Reading {
  enName: string
  name: string
  date: string
  swatches: Swatch[]
  quad: QuadColor[]
  paletteLead: string
  paletteMetrics: string
  textureTitle: string
  textureDesc: string
  compTitle: string
  compDesc: string
  mood: string
  tags: string[]
  scenes: SceneRef[]
  sceneNote: string
  tone: string
  toneDesc: string
  films: FilmRef[]
  books: BookRef[]
  artists: ArtistRef[]
  songs: SongRef[]
  copyText: string
}

interface Stats {
  n: number
  lum: number
  contrast: number
  sat: number
  warm: number
  cool: number
  dark: number
  light: number
  vivid: number
  edge: number
  centerBias: number
}

interface Hsl {
  h: number
  s: number
  l: number
}

function rgbToHsl(r: number, g: number, b: number): Hsl {
  const rn = r / 255
  const gn = g / 255
  const bn = b / 255
  const max = Math.max(rn, gn, bn)
  const min = Math.min(rn, gn, bn)
  const l = (max + min) / 2
  const d = max - min
  let h = 0
  let s = 0
  if (d > 0) {
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
    if (max === rn) h = (gn - bn) / d + (gn < bn ? 6 : 0)
    else if (max === gn) h = (bn - rn) / d + 2
    else h = (rn - gn) / d + 4
    h *= 60
  }
  return { h, s, l }
}

const HUE_BANDS: { max: number; light: string; mid: string; deep: string }[] = [
  { max: 12, light: '胭脂白', mid: '烟粉', deep: '绛红' },
  { max: 27, light: '蜜桃', mid: '暖砂', deep: '赭石' },
  { max: 44, light: '杏色', mid: '奶咖', deep: '陶土' },
  { max: 60, light: '米金', mid: '亚麻', deep: '橄榄' },
  { max: 92, light: '淡苔', mid: '苔绿', deep: '松墨' },
  { max: 150, light: '薄荷绿', mid: '雾绿', deep: '青苔' },
  { max: 188, light: '雾青', mid: '青灰', deep: '孔雀蓝' },
  { max: 222, light: '天青', mid: '灰蓝', deep: '靛青' },
  { max: 262, light: '淡蓝灰', mid: '雾蓝', deep: '夜蓝' },
  { max: 292, light: '藕荷', mid: '紫灰', deep: '暮紫' },
  { max: 332, light: '淡藕', mid: '玫瑰灰', deep: '梅子' },
  { max: 361, light: '樱粉', mid: '烟粉', deep: '酒红' }
]

function nameColor(h: number, s: number, l: number): string {
  if (l >= 0.965) return '雪白'
  if (s < 0.055) {
    if (l > 0.88) return '月白'
    if (l > 0.72) return '浅灰'
    if (l > 0.52) return '中灰'
    if (l > 0.28) return '深灰'
    return '墨黑'
  }
  if (l < 0.14 && s < 0.34) return '墨黑'
  const band = HUE_BANDS.find(item => h < item.max) || HUE_BANDS[HUE_BANDS.length - 1]
  if (l >= 0.76) return band.light
  if (l >= 0.4) return band.mid
  return band.deep
}

function toHex(v: number): string {
  const n = Math.max(0, Math.min(255, Math.round(v)))
  return n.toString(16).padStart(2, '0')
}

function hexToHsl(hex: string): Hsl {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  return rgbToHsl(r, g, b)
}

function hslToHex(h: number, s: number, l: number): string {
  const hn = ((h % 360) + 360) % 360
  const sn = Math.max(0, Math.min(1, s))
  const ln = Math.max(0, Math.min(1, l))
  const c = (1 - Math.abs(2 * ln - 1)) * sn
  const x = c * (1 - Math.abs(((hn / 60) % 2) - 1))
  const m = ln - c / 2
  let r = 0
  let g = 0
  let b = 0
  if (hn < 60) {
    r = c
    g = x
  } else if (hn < 120) {
    r = x
    g = c
  } else if (hn < 180) {
    g = c
    b = x
  } else if (hn < 240) {
    g = x
    b = c
  } else if (hn < 300) {
    r = x
    b = c
  } else {
    r = c
    b = x
  }
  const to = (v: number) => toHex((v + m) * 255)
  return `#${to(r)}${to(g)}${to(b)}`.toUpperCase()
}

function distance(a: { r: number; g: number; b: number }, b: { r: number; g: number; b: number }): number {
  const dr = a.r - b.r
  const dg = a.g - b.g
  const db = a.b - b.b
  return Math.sqrt(dr * dr + dg * dg + db * db)
}

function extractSwatches(frames: Frame[], max = 5): Swatch[] {
  const bins = new Map<number, { r: number; g: number; b: number; n: number }>()
  let total = 0
  frames.forEach(frame => {
    const d = frame.data
    for (let i = 0; i < d.length; i += 4) {
      if (d[i + 3] < 48) continue
      const r = d[i]
      const g = d[i + 1]
      const b = d[i + 2]
      const key = ((r >> 4) << 8) | ((g >> 4) << 4) | (b >> 4)
      const bin = bins.get(key)
      if (bin) {
        bin.r += r
        bin.g += g
        bin.b += b
        bin.n += 1
      } else {
        bins.set(key, { r, g, b, n: 1 })
      }
      total += 1
    }
  })
  if (!total) return []
  const list = Array.from(bins.values())
    .map(bin => ({ r: bin.r / bin.n, g: bin.g / bin.n, b: bin.b / bin.n, n: bin.n }))
    .sort((a, b) => b.n - a.n)

  const groups: { r: number; g: number; b: number; n: number }[] = []
  list.forEach(color => {
    const hit = groups.find(group => distance(group, color) < 42)
    if (hit) {
      const n = hit.n + color.n
      hit.r = (hit.r * hit.n + color.r * color.n) / n
      hit.g = (hit.g * hit.n + color.g * color.n) / n
      hit.b = (hit.b * hit.n + color.b * color.n) / n
      hit.n = n
    } else {
      groups.push({ ...color })
    }
  })

  return groups.slice(0, max).map(group => {
    const r = Math.round(group.r)
    const g = Math.round(group.g)
    const b = Math.round(group.b)
    const hsl = rgbToHsl(r, g, b)
    return {
      hex: `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase(),
      name: nameColor(hsl.h, hsl.s, hsl.l),
      ratio: group.n / total
    }
  })
}

function buildQuad(swatches: Swatch[]): QuadColor[] {
  if (!swatches.length) return []
  const base = hexToHsl(swatches[0].hex)
  const second = swatches[1] ? hexToHsl(swatches[1].hex) : null

  const aux = second
    ? { h: second.h, s: Math.max(second.s, 0.1), l: second.l }
    : { h: base.h + 32, s: Math.max(base.s * 0.85, 0.1), l: Math.min(0.92, base.l + 0.14) }
  const contrast = {
    h: base.h + 180,
    s: Math.max(base.s * 0.9, 0.2),
    l: base.l > 0.62 ? Math.max(0.18, base.l - 0.28) : Math.min(0.86, base.l + 0.18)
  }
  const neutral = { h: base.h, s: 0.05, l: base.l > 0.5 ? 0.2 : 0.9 }

  const pack = (role: string, item: Hsl, note: string): QuadColor => ({
    role,
    hex: hslToHex(item.h, item.s, item.l),
    name: nameColor(((item.h % 360) + 360) % 360, item.s, item.l),
    note
  })

  return [
    pack('主色', { h: base.h, s: Math.max(base.s, 0.06), l: base.l }, '大面积铺底，定下整组的温度'),
    pack('辅色', aux, '承接主色，负责层次与过渡'),
    pack('对比色', contrast, '小面积点睛，让画面有张力'),
    pack('适配色', neutral, '收边与留白，把对比压回克制')
  ]
}

function frameStats(f: Frame): Stats {
  const { w, h, data } = f
  const luma = new Float32Array(w * h)
  const valid = new Uint8Array(w * h)
  let sum = 0
  let sum2 = 0
  let satSum = 0
  let warm = 0
  let cool = 0
  let dark = 0
  let light = 0
  let vivid = 0
  let n = 0

  for (let y = 0; y < h; y += 1) {
    for (let x = 0; x < w; x += 1) {
      const p = y * w + x
      const i = p * 4
      if (data[i + 3] < 48) continue
      const r = data[i]
      const g = data[i + 1]
      const b = data[i + 2]
      const l = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255
      luma[p] = l
      valid[p] = 1
      sum += l
      sum2 += l * l
      const hsl = rgbToHsl(r, g, b)
      satSum += hsl.s
      n += 1
      if (hsl.l < 0.24) dark += 1
      else if (hsl.l > 0.82) light += 1
      if (hsl.s > 0.45 && hsl.l > 0.28) vivid += 1
      if (hsl.s > 0.1) {
        if (hsl.h < 70 || hsl.h > 330) warm += 1
        else if (hsl.h > 150 && hsl.h < 278) cool += 1
      }
    }
  }

  let edgeSum = 0
  let edgeN = 0
  for (let y = 0; y < h; y += 1) {
    for (let x = 0; x < w; x += 1) {
      const p = y * w + x
      if (!valid[p]) continue
      if (x + 1 < w && valid[p + 1]) {
        edgeSum += Math.abs(luma[p] - luma[p + 1])
        edgeN += 1
      }
      if (y + 1 < h && valid[p + w]) {
        edgeSum += Math.abs(luma[p] - luma[p + w])
        edgeN += 1
      }
    }
  }

  let innerSum = 0
  let innerN = 0
  let outerSum = 0
  let outerN = 0
  for (let y = 0; y < h; y += 1) {
    for (let x = 0; x < w; x += 1) {
      const p = y * w + x
      if (!valid[p]) continue
      const inCenter = x > w * 0.3 && x < w * 0.7 && y > h * 0.3 && y < h * 0.7
      if (inCenter) {
        innerSum += luma[p]
        innerN += 1
      } else {
        outerSum += luma[p]
        outerN += 1
      }
    }
  }

  const base = n || 1
  const lum = sum / base
  const variance = Math.max(0, sum2 / base - lum * lum)
  return {
    n,
    lum,
    contrast: Math.sqrt(variance),
    sat: satSum / base,
    warm: warm / base,
    cool: cool / base,
    dark: dark / base,
    light: light / base,
    vivid: vivid / base,
    edge: edgeN ? edgeSum / edgeN : 0,
    centerBias: innerN && outerN ? innerSum / innerN - outerSum / outerN : 0
  }
}

function aggregate(stats: Stats[]): Stats {
  const totalN = stats.reduce((acc, s) => acc + s.n, 0) || 1
  const weighted = (pick: (s: Stats) => number) =>
    stats.reduce((acc, s) => acc + pick(s) * s.n, 0) / totalN
  return {
    n: totalN,
    lum: weighted(s => s.lum),
    contrast: weighted(s => s.contrast),
    sat: weighted(s => s.sat),
    warm: weighted(s => s.warm),
    cool: weighted(s => s.cool),
    dark: weighted(s => s.dark),
    light: weighted(s => s.light),
    vivid: weighted(s => s.vivid),
    edge: weighted(s => s.edge),
    centerBias: weighted(s => s.centerBias)
  }
}

const EN_HUE: { max: number; word: string; cn: string }[] = [
  { max: 12, word: 'Rose', cn: '绯红' },
  { max: 27, word: 'Peach', cn: '蜜桃' },
  { max: 44, word: 'Clay', cn: '陶土' },
  { max: 60, word: 'Amber', cn: '琥珀' },
  { max: 92, word: 'Olive', cn: '橄榄' },
  { max: 150, word: 'Mint', cn: '薄荷' },
  { max: 188, word: 'Celadon', cn: '青瓷' },
  { max: 222, word: 'Slate', cn: '石蓝' },
  { max: 262, word: 'Mist', cn: '雾蓝' },
  { max: 292, word: 'Lilac', cn: '丁香' },
  { max: 332, word: 'Rose', cn: '烟粉' },
  { max: 361, word: 'Rose', cn: '绯红' }
]

const NOUNS_EN = ['Whisper', 'Murmur', 'Stillness', 'Drift', 'Quiet', 'Hush', 'Afterglow']
const NOUNS_CN = ['低语', '静置', '余温', '薄雾', '留白', '微光', '未寄']

function pick<T>(list: T[], seed: number): T {
  return list[Math.abs(seed) % list.length]
}

function dominantChroma(frames: Frame[]): { h: number; s: number; l: number } {
  let best = { h: 0, s: 0, l: 0, score: -1 }
  const bins = new Map<number, { h: number; s: number; l: number; n: number }>()
  frames.forEach(frame => {
    const d = frame.data
    for (let i = 0; i < d.length; i += 4) {
      if (d[i + 3] < 48) continue
      const hsl = rgbToHsl(d[i], d[i + 1], d[i + 2])
      if (hsl.s < 0.08 || hsl.l < 0.15 || hsl.l > 0.92) continue
      const key = Math.round(hsl.h / 15) % 24
      const bin = bins.get(key)
      if (bin) {
        bin.h += hsl.h
        bin.s += hsl.s
        bin.l += hsl.l
        bin.n += 1
      } else {
        bins.set(key, { h: hsl.h, s: hsl.s, l: hsl.l, n: 1 })
      }
    }
  })
  bins.forEach(bin => {
    const score = bin.n * (bin.s / bin.n)
    if (score > best.score) {
      best = { h: bin.h / bin.n, s: bin.s / bin.n, l: bin.l / bin.n, score }
    }
  })
  return best
}

function describeTexture(s: Stats): { title: string; desc: string } {
  if (s.contrast < 0.15 && s.sat < 0.18 && s.lum > 0.48) {
    return {
      title: '哑光柔雾',
      desc: '高光被轻轻压住，边缘化开一圈软影；像隔着薄纱看事物，触感更接近纸而不是镜面。'
    }
  }
  if (s.lum > 0.68 && s.sat < 0.15) {
    return {
      title: '通透清薄',
      desc: '光线可以穿过去，颜色薄得像被水稀释过的墨；留白本身构成了画面的一部分。'
    }
  }
  if (s.contrast > 0.26 && s.sat < 0.22) {
    return {
      title: '冷峻哑光',
      desc: '明暗分界干脆，颜色被抽走了情绪；表面安静，却带着一点不容靠近的距离感。'
    }
  }
  if (s.dark > 0.42) {
    return {
      title: '低照度丝绒',
      desc: '画面大半沉在暗处，只有少量亮部透气；像剧场熄灯后的绒面，把多余的反光都吞了下去。'
    }
  }
  if (s.warm > 0.3 && s.sat > 0.16 && s.lum < 0.62) {
    return {
      title: '复古暖调',
      desc: '暖色缓慢沉淀，像被时间晒过的纸；颗粒与褪色感同时出现，旧而不脏。'
    }
  }
  if (s.sat > 0.4 && s.contrast > 0.14) {
    return {
      title: '浓彩厚涂',
      desc: '颜色铺得饱满，层次留在表面；情绪外放，却仍被秩序提着，不至于喧哗。'
    }
  }
  if (s.edge < 0.024) {
    return {
      title: '柔焦磨砂',
      desc: '焦点略微退后，轮廓被柔化；细节并不急着交给人看，先让人感到气氛。'
    }
  }
  return {
    title: '克制细腻',
    desc: '颜色与光线都收着力，细节干净；质感靠秩序建立，而不是靠装饰。'
  }
}

function describeComposition(s: Stats, frames: number): { title: string; desc: string } {
  if (s.light > 0.38 && s.edge < 0.05) {
    return {
      title: '大面积留白',
      desc: `画面把空间让给空白，元素数量不多且偏置；视线被轻轻引导，不需要用力寻找。${
        frames > 1 ? '多张影像共享同一种疏密，像同一组拍摄。' : ''
      }`
    }
  }
  if (s.centerBias > 0.055) {
    return {
      title: '中心聚焦',
      desc: '主体落在画面中部，四周压暗或留空；结构稳定，注意力集中，不向外分散。'
    }
  }
  if (s.edge > 0.075) {
    return {
      title: '满幅铺陈',
      desc: '元素几乎铺满画幅，信息密度偏高；靠重复、对齐与节奏维持秩序，而不是靠留白。'
    }
  }
  if (s.edge < 0.03) {
    return {
      title: '平铺静置',
      desc: '元素以水平方向排列，间距均匀；画面不追求戏剧性，只把彼此的关系摆正。'
    }
  }
  return {
    title: '横向舒展',
    desc: '前景与背景被压进相近的层次，视觉沿横向缓慢移动；节奏平稳，没有突兀的跳跃。'
  }
}

function describePalette(swatches: Swatch[], s: Stats): { lead: string; metrics: string } {
  const names = swatches.map(item => item.name)
  let lead = ''
  if (names.length === 0) {
    lead = '颜色被压到了极低的存在感，画面几乎只剩下明暗关系。'
  } else if (names.length === 1) {
    lead = `几乎由${names[0]}一种颜色撑起整个画面，其他层次都靠光影完成。`
  } else if (names.length === 2) {
    lead = `以${names[0]}铺底，${names[1]}收住边缘；两色之间没有第三种颜色插手。`
  } else if (names.length === 3) {
    lead = `以${names[0]}铺底，${names[1]}承接过渡，${names[2]}落在局部。`
  } else {
    lead = `以${names[0]}铺底，${names[1]}与${names[2]}彼此让位，${names[3]}只在大面积之外收边。`
  }
  const warmPart = Math.round(s.warm * 100)
  const coolPart = Math.round(s.cool * 100)
  const neutralPart = Math.max(0, 100 - warmPart - coolPart)
  const metrics = `明度 ${Math.round(s.lum * 100)}%　饱和 ${Math.round(s.sat * 100)}%　暖 ${warmPart} / 冷 ${coolPart} / 中性 ${neutralPart}`
  return { lead, metrics }
}

function describeMood(s: Stats, chroma: { h: number; s: number; l: number }): string {
  let time = ''
  if (s.lum > 0.66 && s.warm > 0.16) time = '像上午十点的窗边'
  else if (s.lum > 0.66) time = '像刚刚擦过的玻璃'
  else if (s.lum < 0.24) time = '像凌晨还没开灯的走廊'
  else if (s.lum < 0.4) time = '像傍晚六点将要亮灯的房间'
  else time = '像午后四点尚未开灯的房间'

  let core = ''
  if (chroma.score < 0) core = '颜色几乎退场，只剩下材质与光'
  else if (chroma.h < 20 || chroma.h > 330) core = '甜被压得很低，只在边缘渗出一点'
  else if (chroma.h < 60) core = '温度留在木与布上，像旧物被反复触摸'
  else if (chroma.h < 150) core = '空气是干净的，带一点叶子的涩'
  else if (chroma.h < 260) core = '情绪被收进冷色里，安静而不亲近'
  else core = '颜色偏一点紫，像将暗未暗的天色'

  const endings = [
    '事物被摆放得很有分寸，克制到几乎听不见声音。',
    '没有多余的东西，也没有缺席的东西。',
    '看久了会安静下来，像读完一页没有标点的诗。',
    '它不解释自己，只把气氛留在原地。',
    '适合被慢慢看，而不是被一眼记住。'
  ]
  const seed = Math.round(s.lum * 100 + s.sat * 61 + s.edge * 1300 + s.warm * 47)
  return `${time}——${core}。${pick(endings, seed)}`
}

function buildTags(s: Stats, textureTitle: string): string[] {
  const list: string[] = [textureTitle]
  list.push(s.sat < 0.16 ? '低饱和' : s.sat > 0.35 ? '色彩明确' : '中度饱和')
  list.push(s.lum > 0.62 ? '清透' : s.lum < 0.3 ? '暗调' : '柔光')
  list.push(s.light > 0.35 ? '留白感' : s.edge > 0.07 ? '细节密度' : '呼吸感')
  list.push(s.warm > 0.28 ? '暖调' : s.cool > 0.2 ? '冷调' : '中性调')
  return Array.from(new Set(list)).slice(0, 5)
}

const SCENE_POOL: SceneRef[] = [
  { title: '穿搭配色', desc: '主色压到低饱和，用一个深色收边，色相控制在三种以内。' },
  { title: '品牌视觉', desc: '主色用于大面积底色，辅助色只做细节，字体保持细体与足够行距。' },
  { title: '画册排版', desc: '大留白加小字号，图片不贴齐版心，让呼吸留在页边。' },
  { title: '静物摄影', desc: '侧向柔光压低高光，背景选纸或布，避开镜面反射。' },
  { title: '社交封面', desc: '主体居中偏上，四周留白，标题用衬线体点一处即可。' }
]

function buildScenes(s: Stats, seed: number): SceneRef[] {
  const order = SCENE_POOL.slice()
  const start = Math.abs(seed) % order.length
  const rotated = order.slice(start).concat(order.slice(0, start))
  const result = rotated.slice(0, 3)
  if (s.warm > 0.3) result[0] = SCENE_POOL[1]
  if (s.dark > 0.35) result[1] = SCENE_POOL[4]
  return Array.from(new Map(result.map(item => [item.title, item])).values()).slice(0, 3)
}

function today(): string {
  const d = new Date()
  const mm = `${d.getMonth() + 1}`.padStart(2, '0')
  const dd = `${d.getDate()}`.padStart(2, '0')
  return `${d.getFullYear()}.${mm}.${dd}`
}

export function composeReading(frames: Frame[]): Reading {
  const stats = aggregate(frames.map(frameStats))
  const swatches = extractSwatches(frames, 5)
  const chroma = dominantChroma(frames)
  const texture = describeTexture(stats)
  const composition = describeComposition(stats, frames.length)
  const palette = describePalette(swatches, stats)
  const mood = describeMood(stats, chroma)
  const tags = buildTags(stats, texture.title)

  const hueItem = chroma.score < 0
    ? { word: 'Ash', cn: '雾灰' }
    : EN_HUE.find(item => chroma.h < item.max) || EN_HUE[EN_HUE.length - 1]
  const lightWord = stats.lum > 0.62 ? 'Pale' : stats.lum < 0.3 ? 'Dusky' : 'Muted'
  const seed = Math.round(stats.lum * 100 + stats.sat * 83 + stats.edge * 2400 + stats.warm * 59)
  const enName = `${lightWord} ${hueItem.word} ${pick(NOUNS_EN, seed)}`
  const name = `${hueItem.cn}${pick(NOUNS_CN, seed)}`

  const scenes = buildScenes(stats, seed)
  const sceneNote = stats.light > 0.35 || stats.edge < 0.045
    ? '更适合需要停留、需要被反复观看的日常场景，而不是必须立刻抓住注意力的场合。'
    : '适合有明确视觉重心的场合，用它来立住一个画面，而不是铺满整面墙。'

  const archetype = matchArchetype({
    lum: stats.lum,
    sat: stats.sat,
    warm: stats.warm,
    contrast: stats.contrast,
    edge: stats.edge,
    hue: chroma.h,
    hasChroma: chroma.score > 0
  })

  const paletteLine = swatches.map(item => `${item.name} ${item.hex}`).join(' · ')
  const quad = buildQuad(swatches)
  const copyText = [
    `色笺 · ${today()}`,
    `影像 ${frames.length} 张　${name} / ${enName}`,
    '',
    '① 主色调',
    paletteLine,
    palette.lead,
    '四格配色',
    quad.map(item => `${item.role} ${item.name} ${item.hex} — ${item.note}`).join('\n'),
    '',
    '② 画面质感',
    texture.title,
    '歌词歌单',
    (SONGS[archetype.key] || []).map(song => `${song.title} / ${song.artist} — ${song.line}`).join('\n'),
    '',
    '③ 风格标签',
    tags.join(' / '),
    '',
    '④ 电影色调',
    `${archetype.tone}（${archetype.label}）`,
    archetype.toneDesc,
    archetype.films.map(film => `《${film.title}》${film.year} / ${film.director} — ${film.note}`).join('\n'),
    '',
    '⑤ 同频文学',
    archetype.books.map(book => `《${book.title}》${book.author} — ${book.note}`).join('\n')
  ].join('\n')

  return {
    enName,
    name,
    date: today(),
    swatches,
    quad,
    paletteLead: palette.lead,
    paletteMetrics: palette.metrics,
    textureTitle: texture.title,
    textureDesc: texture.desc,
    compTitle: composition.title,
    compDesc: composition.desc,
    mood,
    tags,
    scenes,
    sceneNote,
    tone: archetype.tone,
    toneDesc: archetype.toneDesc,
    films: archetype.films,
    books: archetype.books,
    artists: archetype.artists,
    songs: SONGS[archetype.key] || [],
    copyText
  }
}

export async function readStyle(sources: string[]): Promise<Reading> {
  const frames: Frame[] = []
  for (let i = 0; i < sources.length; i += 1) {
    frames.push(await sampleImage(sources[i]))
  }
  return composeReading(frames)
}
