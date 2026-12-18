export interface Flower {
  src: string
  name: string
  language: string
  note: string
  /** 花图底色（取自图片四角） */
  bg: string
  /** 花图花瓣主色（取自图片中心） */
  petal: string
}

export interface GiftFlower extends Flower {
  no: number
}

export interface ColorInput {
  hex: string
  ratio: number
}

export const FLOWERS: Flower[] = [
  { src: '/pkg-gift/assets/flowers/01.jpg', name: '百合', language: '纯洁与祝福', note: '白得近乎透明，像一句还没说出口的祝祷。', bg: '#0f0f0f', petal: '#e3e2e6' },
  { src: '/pkg-gift/assets/flowers/02.jpg', name: '风铃草', language: '温柔的回音', note: '风经过时，它替你把心事轻轻摇响。', bg: '#101010', petal: '#c9c7e7' },
  { src: '/pkg-gift/assets/flowers/03.jpg', name: '玫瑰', language: '炽热的告白', note: '夜越深，红得越像一个不肯退让的答案。', bg: '#0e0e0e', petal: '#80101d' },
  { src: '/pkg-gift/assets/flowers/04.jpg', name: '蝴蝶兰', language: '幸福向你飞来', note: '花瓣停成蝶的样子，仿佛下一秒就要起飞。', bg: '#0d0f10', petal: '#b6b5ae' },
  { src: '/pkg-gift/assets/flowers/05.jpg', name: '郁金香', language: '克制的爱', note: '杯口收得很紧，像一句说完就收住的话。', bg: '#0d0d0d', petal: '#c8b09f' },
  { src: '/pkg-gift/assets/flowers/06.jpg', name: '洋桔梗', language: '不变的心意', note: '层层叠叠的粉，把话都说软了。', bg: '#0f0f0f', petal: '#b1727f' },
  { src: '/pkg-gift/assets/flowers/07.jpg', name: '绣球', language: '团聚与圆满', note: '一大团小小的花，拥挤着也要一起开。', bg: '#0f0f0f', petal: '#62729f' },
  { src: '/pkg-gift/assets/flowers/08.jpg', name: '鸢尾', language: '信使与消息', note: '深紫里藏着消息，只讲给懂的人听。', bg: '#121212', petal: '#917bae' },
  { src: '/pkg-gift/assets/flowers/09.jpg', name: '大丽花', language: '热烈与荣耀', note: '花瓣整齐排开，像一场郑重其事的盛放。', bg: '#111111', petal: '#c44539' },
  { src: '/pkg-gift/assets/flowers/10.jpg', name: '花毛茛', language: '迷人的魅力', note: '白得安静，却让人一直想再看一眼。', bg: '#121212', petal: '#d6d0be' },
  { src: '/pkg-gift/assets/flowers/11.jpg', name: '玫瑰', language: '温柔的偏爱', note: '不张扬的颜色，正好适合慢慢喜欢。', bg: '#080808', petal: '#9d8691' },
  { src: '/pkg-gift/assets/flowers/12.jpg', name: '文心兰', language: '隐秘的欢喜', note: '一串小黄花，是心里偷偷亮起的灯。', bg: '#0f0f0f', petal: '#dfcd1e' },
  { src: '/pkg-gift/assets/flowers/13.jpg', name: '马蹄莲', language: '清白的心', note: '一枝到底，简单得不需要解释。', bg: '#0e0e0e', petal: '#d5d3cb' },
  { src: '/pkg-gift/assets/flowers/14.jpg', name: '风信子', language: '重生的爱', note: '紫得沉静，像旧事在心里重新开了一次。', bg: '#121212', petal: '#9e8bc6' },
  { src: '/pkg-gift/assets/flowers/15.jpg', name: '飞燕草', language: '自由与轻盈', note: '淡蓝的花穗，是被风催着往上长的念头。', bg: '#0f0f0f', petal: '#a7aed4' },
  { src: '/pkg-gift/assets/flowers/16.jpg', name: '牡丹', language: '雍容与富贵', note: '粉色铺满整个画面，连留白都显得慷慨。', bg: '#0f0f10', petal: '#cda4af' },
  { src: '/pkg-gift/assets/flowers/17.jpg', name: '月季', language: '等待与长情', note: '深红的花心，一圈一圈都是耐性。', bg: '#0c0c0c', petal: '#821722' },
  { src: '/pkg-gift/assets/flowers/18.jpg', name: '铃兰', language: '幸福归来', note: '小铃铛低垂着，只肯为一个人响。', bg: '#0c0c0a', petal: '#dddddb' },
  { src: '/pkg-gift/assets/flowers/19.jpg', name: '栀子', language: '永恒的爱', note: '白花绿叶，干净得像夏天刚洗过的衬衫。', bg: '#0d0d0d', petal: '#dedee1' },
  { src: '/pkg-gift/assets/flowers/20.jpg', name: '芍药', language: '依依不舍', note: '酒红底色里，粉色开得有点舍不得。', bg: '#111111', petal: '#905764' },
  { src: '/pkg-gift/assets/flowers/21.jpg', name: '荷花', language: '清净与自持', note: '暗色里浮出一朵白，是自己给自己的体面。', bg: '#070707', petal: '#d7d6d3' },
  { src: '/pkg-gift/assets/flowers/22.jpg', name: '丁香', language: '青春的愁', note: '淡紫的小花挤在一起，说些旧年的小秘密。', bg: '#0d0d0d', petal: '#a793ad' },
  { src: '/pkg-gift/assets/flowers/23.jpg', name: '向日葵', language: '沉默的忠诚', note: '连光源都不需要，它自己朝着某个方向。', bg: '#0d0d0d', petal: '#cc831e' },
  { src: '/pkg-gift/assets/flowers/24.jpg', name: '樱花', language: '刹那的绚烂', note: '花期很短，所以每一朵都开得很用力。', bg: '#0e0e0e', petal: '#cdb9cc' },
  { src: '/pkg-gift/assets/flowers/25.jpg', name: '水仙', language: '自省与骄傲', note: '低着头也能开得很好，那是另一种骄傲。', bg: '#111111', petal: '#cfc59f' },
  { src: '/pkg-gift/assets/flowers/26.jpg', name: '罂粟', language: '遗忘与安慰', note: '橙红的花瓣薄得像纸，一碰就会醒。', bg: '#0f0f0f', petal: '#c54823' },
  { src: '/pkg-gift/assets/flowers/27.jpg', name: '木槿', language: '温柔的坚持', note: '朝开暮落，却每天都重新来一次。', bg: '#0e0e0e', petal: '#ca8879' },
  { src: '/pkg-gift/assets/flowers/28.jpg', name: '茉莉', language: '你是我的', note: '花小得像句耳语，味道却留得很久。', bg: '#090909', petal: '#dadada' },
  { src: '/pkg-gift/assets/flowers/29.jpg', name: '月季', language: '温和的眷顾', note: '杏色不争不抢，安静地占住一小块光。', bg: '#100f10', petal: '#c1907d' },
  { src: '/pkg-gift/assets/flowers/30.jpg', name: '雏菊', language: '纯真与希望', note: '白色花瓣围成一圈，像孩子在数心事。', bg: '#121212', petal: '#d4d3d0' },
  { src: '/pkg-gift/assets/flowers/31.jpg', name: '矢车菊', language: '谦逊的相逢', note: '紫得细碎，是田野边不经意的一次遇见。', bg: '#0f0f0e', petal: '#5c6bb6' },
  { src: '/pkg-gift/assets/flowers/32.jpg', name: '梅花', language: '坚韧与清高', note: '枝上只剩几朵，也够撑住整个冬天。', bg: '#0b0a09', petal: '#d6bbcb' },
  { src: '/pkg-gift/assets/flowers/33.jpg', name: '绣球', language: '被理解的愿望', note: '白绿的团花，像一句终于被听懂的话。', bg: '#0e1012', petal: '#c1c3bb' },
  { src: '/pkg-gift/assets/flowers/34.jpg', name: '彼岸花', language: '隔岸的思念', note: '红得决绝，开在看得见却去不了的地方。', bg: '#0e0e0e', petal: '#ac3438' },
  { src: '/pkg-gift/assets/flowers/35.jpg', name: '铁线莲', language: '高洁的心', note: '细藤托着紫花，轻得像随时会飘走。', bg: '#0e0d0e', petal: '#806fae' },
  { src: '/pkg-gift/assets/flowers/36.jpg', name: '蝴蝶兰', language: '真挚的祝福', note: '一簇白蝶停在暗处，安静得会发光。', bg: '#0d0d0d', petal: '#d6d5d4' },
  { src: '/pkg-gift/assets/flowers/37.jpg', name: '雪滴', language: '逆境中的希望', note: '雪还没化，它先开了。', bg: '#10110f', petal: '#d6d7d4' },
  { src: '/pkg-gift/assets/flowers/38.jpg', name: '含羞草', language: '敏感而坦率', note: '一串绒黄，风一碰就轻轻发抖。', bg: '#101010', petal: '#d8bf1e' },
  { src: '/pkg-gift/assets/flowers/39.jpg', name: '牡丹', language: '深沉的静气', note: '紫到发黑，是把热闹收进心里的样子。', bg: '#0f0f0f', petal: '#653a5a' },
  { src: '/pkg-gift/assets/flowers/40.jpg', name: '白掌', language: '一帆风顺', note: '一片白帆停在深处，像要去一个安静的地方。', bg: '#0e0e0e', petal: '#d2cfcb' },
  { src: '/pkg-gift/assets/flowers/41.jpg', name: '万寿菊', language: '长久的守候', note: '橙色小花，有着不合时宜的耐心。', bg: '#131412', petal: '#c56b13' },
  { src: '/pkg-gift/assets/flowers/42.jpg', name: '石竹', language: '单纯的喜欢', note: '粉色很小，却开得很直。', bg: '#0f0f0f', petal: '#d888a7' },
  { src: '/pkg-gift/assets/flowers/43.jpg', name: '玉兰', language: '报恩与高洁', note: '米白底上一朵白，像刚落下的雪。', bg: '#0c0d0f', petal: '#d0cfcb' },
  { src: '/pkg-gift/assets/flowers/44.jpg', name: '百子莲', language: '爱的降临', note: '蓝色簇成一团，像一场小型的节日。', bg: '#0e0e0e', petal: '#8b8cc8' },
  { src: '/pkg-gift/assets/flowers/45.jpg', name: '山茶', language: '理想的爱', note: '深绿里一朵白，稳稳地开在中间。', bg: '#0d0d0d', petal: '#dad9d9' },
  { src: '/pkg-gift/assets/flowers/46.jpg', name: '大丽花', language: '华丽与感激', note: '深红层层递进，把情绪推到最里面。', bg: '#101010', petal: '#7f1b21' },
  { src: '/pkg-gift/assets/flowers/47.jpg', name: '雏菊', language: '藏在心里的爱', note: '黑底上的白，一点就亮。', bg: '#111110', petal: '#d6d5d1' },
  { src: '/pkg-gift/assets/flowers/48.jpg', name: '薰衣草', language: '等待爱情', note: '紫得发灰，是等了很久也不吵的颜色。', bg: '#0d0d0d', petal: '#9a95ad' },
  { src: '/pkg-gift/assets/flowers/49.jpg', name: '萱草', language: '忘忧', note: '橙色花瓣外翻，像把心事摊开晒太阳。', bg: '#101010', petal: '#e58935' },
  { src: '/pkg-gift/assets/flowers/50.jpg', name: '昙花', language: '短暂的奇迹', note: '只开一夜，所以整夜都值得。', bg: '#101011', petal: '#cbcac9' },
  { src: '/pkg-gift/assets/flowers/51.jpg', name: '耧斗菜', language: '胜利的许诺', note: '蓝花低垂，像一枚尚未完成的冠。', bg: '#0b0b0b', petal: '#788cd2' },
  { src: '/pkg-gift/assets/flowers/52.jpg', name: '芍药', language: '情有独钟', note: '白色开得极慢，慢到最后只剩柔软。', bg: '#0e0e0e', petal: '#cdc6ba' },
  { src: '/pkg-gift/assets/flowers/53.jpg', name: '小苍兰', language: '纯洁的友情', note: '黄色小喇叭，朝天说着轻快的话。', bg: '#0d0d0d', petal: '#d6bd34' },
  { src: '/pkg-gift/assets/flowers/54.jpg', name: '风信子', language: '喜悦与重生', note: '粉色一串，把春天提前搬进屋里。', bg: '#111215', petal: '#d6a7c0' },
  { src: '/pkg-gift/assets/flowers/55.jpg', name: '曼陀罗', language: '不可预知的相遇', note: '白花垂着，像夜里忽然响起的铃。', bg: '#0e0e0e', petal: '#cfceca' },
  { src: '/pkg-gift/assets/flowers/56.jpg', name: '金盏', language: '离别的祝福', note: '橙色的小花盘，把告别说得暖一些。', bg: '#151515', petal: '#c77414' },
  { src: '/pkg-gift/assets/flowers/57.jpg', name: '鸢尾', language: '光明与自由', note: '蓝紫立在黑里，是唯一的光源。', bg: '#131313', petal: '#a197b8' },
  { src: '/pkg-gift/assets/flowers/58.jpg', name: '珍珠梅', language: '努力与希望', note: '细白如雾，风一吹就散成光。', bg: '#0f0f0f', petal: '#c6bc9d' },
  { src: '/pkg-gift/assets/flowers/59.jpg', name: '风铃草', language: '感谢与温柔', note: '蓝底上的粉紫小钟，为你多响一次。', bg: '#0d0e0f', petal: '#cfaac9' },
  { src: '/pkg-gift/assets/flowers/60.jpg', name: '百合', language: '心想事成', note: '粉白的花影，像刚许完的一个愿。', bg: '#090a09', petal: '#cdc6c9' }
]

function hash (text: string): number {
  let h = 2166136261
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return Math.abs(h)
}

interface Hsv {
  h: number
  s: number
  v: number
}

function toHsv (hex: string): Hsv {
  const r = parseInt(hex.slice(1, 3), 16) / 255
  const g = parseInt(hex.slice(3, 5), 16) / 255
  const b = parseInt(hex.slice(5, 7), 16) / 255
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  const d = max - min
  let h = 0
  if (d > 0) {
    if (max === r) h = ((g - b) / d) % 6
    else if (max === g) h = (b - r) / d + 2
    else h = (r - g) / d + 4
    h *= 60
    if (h < 0) h += 360
  }
  return { h, s: max === 0 ? 0 : d / max, v: max }
}

function distance (a: Hsv, b: Hsv): number {
  const dv = Math.abs(a.v - b.v) * 100
  const ds = Math.abs(a.s - b.s) * 70
  let dh = 0
  if (a.s > 0.16 && b.s > 0.16 && a.v > 0.2 && b.v > 0.2) {
    let d = Math.abs(a.h - b.h)
    if (d > 180) d = 360 - d
    dh = d * 0.85
  }
  return dv + ds + dh
}

/**
 * 按读解出的色板挑一枝花：花瓣色与画面主色越接近越优先，
 * 同分时用 seed 做轻微偏移，保证同类风格不会永远送同一枝。
 */
let cacheKey = ''
let cacheFlower: GiftFlower | null = null

export function pickFlower (swatches: ColorInput[], seed: string): GiftFlower {
  const key = `${seed}|${swatches.map(item => item.hex).join(',')}`
  if (cacheFlower && cacheKey === key) return cacheFlower
  const usable = swatches.filter(item => toHsv(item.hex).v >= 0.16)
  const pool = usable.length ? usable : swatches
  const total = pool.reduce((acc, item) => acc + (item.ratio || 1), 0) || 1
  let bestNo = 1
  let bestScore = Number.POSITIVE_INFINITY
  for (let i = 0; i < FLOWERS.length; i += 1) {
    const petal = toHsv(FLOWERS[i].petal)
    let score = 0
    for (let k = 0; k < pool.length; k += 1) {
      const weight = (pool[k].ratio || 1) / total
      score += weight * distance(petal, toHsv(pool[k].hex))
    }
    score += ((hash(`${seed}·${i}`) % 1000) / 1000) * 16
    if (score < bestScore) {
      bestScore = score
      bestNo = i + 1
    }
  }
  cacheKey = key
  cacheFlower = { ...FLOWERS[bestNo - 1], no: bestNo }
  return cacheFlower
}
