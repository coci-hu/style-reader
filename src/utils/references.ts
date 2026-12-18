export interface FilmRef {
  title: string
  year: string
  director: string
  note: string
}

export interface BookRef {
  title: string
  author: string
  note: string
}

export interface ArtistRef {
  name: string
  genre: string
  note: string
}

export interface Archetype {
  key: string
  label: string
  tone: string
  toneDesc: string
  target: {
    lum: number
    sat: number
    warm: number
    contrast: number
    edge: number
    hue: number
  }
  films: FilmRef[]
  books: BookRef[]
  artists: ArtistRef[]
}

export const ARCHETYPES: Archetype[] = [
  {
    key: 'pastel',
    label: '雾粉柔梦',
    tone: '莫兰迪粉 · 雾面低饱和',
    toneDesc: '粉色被灰调压住，像一张被日光晒淡的胶片；高光柔化，几乎没有纯色。',
    target: { lum: 0.78, sat: 0.18, warm: 0.55, contrast: 0.1, edge: 0.018, hue: 345 },
    films: [
      { title: '迷失东京', year: '2003', director: '索菲亚·科波拉', note: '酒店窗光与淡粉灰，把孤独拍得很轻' },
      { title: '玛丽·安托瓦内特', year: '2006', director: '索菲亚·科波拉', note: '马卡龙色堆叠，甜到发闷的宫廷' },
      { title: '布达佩斯大饭店', year: '2014', director: '韦斯·安德森', note: '糖果粉的对称童话，秩序里藏着告别' }
    ],
    books: [
      { title: '洛丽塔', author: '纳博科夫', note: '甜腻与阴影同时存在' },
      { title: '到灯塔去', author: '伍尔夫', note: '光线与意识一样缓慢流动' },
      { title: '挪威的森林', author: '村上春树', note: '青春被处理成一层薄雾' }
    ],
    artists: [
      { name: '王菲', genre: '华语流行 / 梦泡', note: '声音悬在半空，不落地' },
      { name: 'Lana Del Rey', genre: '梦幻流行', note: '旧好莱坞式的甜，带一点自毁' },
      { name: 'Cigarettes After Sex', genre: '梦泡', note: '像雨后被压低音量的房间' },
      { name: 'Mazzy Star', genre: '梦幻流行', note: '慢到极致的粉调回声' },
      { name: '陈绮贞', genre: '民谣流行', note: '轻，但不单薄' }
    ]
  },
  {
    key: 'retro-warm',
    label: '复古暖调',
    tone: '琥珀暖调 · 复古低对比',
    toneDesc: '像被时间晒过的纸，暖色缓慢沉淀；高光里有一点颗粒，旧而不脏。',
    target: { lum: 0.55, sat: 0.3, warm: 0.6, contrast: 0.17, edge: 0.04, hue: 30 },
    films: [
      { title: '天堂电影院', year: '1988', director: '朱塞佩·托纳多雷', note: '暖黄的小镇与放映机的光' },
      { title: '阿甘正传', year: '1994', director: '罗伯特·泽米吉斯', note: '金色年代，回忆自带滤镜' },
      { title: '请以你的名字呼唤我', year: '2017', director: '卢卡·瓜达尼诺', note: '夏日、蝉鸣与褪色的暖' }
    ],
    books: [
      { title: '城南旧事', author: '林海音', note: '旧北京的暖色，从孩子的眼睛里出来' },
      { title: '百年孤独', author: '马尔克斯', note: '黄色与记忆一起发烫' },
      { title: '呼兰河传', author: '萧红', note: '荒凉底色上的一层旧暖' }
    ],
    artists: [
      { name: 'The Beatles', genre: '摇滚', note: '复古底色的源头之一' },
      { name: '邓丽君', genre: '华语流行', note: '甜得干净，像磁带里的暖' },
      { name: '罗大佑', genre: '民谣摇滚', note: '旧时代的火气与体温' },
      { name: 'Norah Jones', genre: '爵士流行', note: '近距离的暖，像烛光' },
      { name: 'Adele', genre: '灵魂 / 流行', note: '把情绪唱成旧照片的颜色' }
    ]
  },
  {
    key: 'mono',
    label: '黑白冷峻',
    tone: '黑白灰 · 高反差',
    toneDesc: '颜色被抽走，只留下明暗；轮廓干脆，情绪不外露。',
    target: { lum: 0.38, sat: 0.05, warm: 0.12, contrast: 0.3, edge: 0.06, hue: 0 },
    films: [
      { title: '罗马', year: '2018', director: '阿方索·卡隆', note: '黑白里的水面与尘埃' },
      { title: '曼哈顿', year: '1979', director: '伍迪·艾伦', note: '黑白城市，浪漫与刻薄并存' },
      { title: '辛德勒的名单', year: '1993', director: '史蒂文·斯皮尔伯格', note: '黑白中的一点红，克制到极点' }
    ],
    books: [
      { title: '局外人', author: '加缪', note: '冷、短、不留余地' },
      { title: '卡拉马佐夫兄弟', author: '陀思妥耶夫斯基', note: '在黑暗里追问意义' },
      { title: '佩德罗·巴拉莫', author: '胡安·鲁尔福', note: '亡魂说话的灰色旷野' }
    ],
    artists: [
      { name: 'Nirvana', genre: '垃圾摇滚', note: '粗粝、直白、不修饰' },
      { name: 'Joy Division', genre: '后朋', note: '黑白封面的冷' },
      { name: 'Radiohead', genre: '另类摇滚', note: '克制的焦虑，灰得有声' },
      { name: '李志', genre: '民谣', note: '城市夜晚的粗颗粒' },
      { name: '崔健', genre: '摇滚', note: '硬线条里的体温' }
    ]
  },
  {
    key: 'minimal',
    label: '清冷极简',
    tone: '冷白灰 · 极简低饱和',
    toneDesc: '光很干净，颜色几乎退场；留白比内容更重要。',
    target: { lum: 0.72, sat: 0.06, warm: 0.1, contrast: 0.08, edge: 0.015, hue: 210 },
    films: [
      { title: '帕特森', year: '2016', director: '吉姆·贾木许', note: '日常的灰白，安静得像诗' },
      { title: '小森林', year: '2014', director: '森淳一', note: '清透到能听见风' },
      { title: '东京物语', year: '1953', director: '小津安二郎', note: '低机位与灰白，克制到近乎无形' }
    ],
    books: [
      { title: '雪国', author: '川端康成', note: '冷白与徒劳的美' },
      { title: '瓦尔登湖', author: '梭罗', note: '把生活削到最少' },
      { title: '小径分岔的花园', author: '博尔赫斯', note: '精确、冷静、无限' }
    ],
    artists: [
      { name: '坂本龍一', genre: '电子 / 现代古典', note: '留白处也是音乐' },
      { name: 'Brian Eno', genre: '氛围', note: '把空间让给空气' },
      { name: '窦唯', genre: '实验 / 氛围', note: '越来越轻，越来越空' },
      { name: 'Ólafur Arnalds', genre: '新古典', note: '冷调里的温度' },
      { name: 'Aphex Twin', genre: '电子', note: '冷静结构下的柔软' }
    ]
  },
  {
    key: 'moss',
    label: '墨绿幽暗',
    tone: '苔绿墨色 · 低照度',
    toneDesc: '绿被压进暗处，像森林背光的一面；表面安静，底下有东西在动。',
    target: { lum: 0.3, sat: 0.22, warm: 0.12, contrast: 0.2, edge: 0.05, hue: 130 },
    films: [
      { title: '绿衣骑士', year: '2021', director: '大卫·洛维', note: '墨绿与金，神话般的暗' },
      { title: '龙虾', year: '2015', director: '欧格斯·兰斯莫斯', note: '冷绿秩序，荒诞而不动声色' },
      { title: '湮灭', year: '2018', director: '亚历克斯·加兰', note: '虹彩绿，美得让人不安' }
    ],
    books: [
      { title: '呼啸山庄', author: '艾米莉·勃朗特', note: '荒原上的暗绿与执念' },
      { title: '焚舟纪', author: '安吉拉·卡特', note: '幽暗里的华丽与危险' },
      { title: '人间失格', author: '太宰治', note: '阴影里的一点自我剖白' }
    ],
    artists: [
      { name: 'Nick Cave', genre: '暗黑民谣 / 摇滚', note: '低音里的布道' },
      { name: 'PJ Harvey', genre: '另类摇滚', note: '粗粝、野性、暗涌' },
      { name: 'Portishead', genre: '神游舞曲', note: '黑色电影质感的声音' },
      { name: '万能青年旅店', genre: '独立摇滚', note: '旧工业与暗绿的北方' },
      { name: '谢天笑', genre: '摇滚', note: '噪音里的一点绿光' }
    ]
  },
  {
    key: 'mint',
    label: '薄荷清透',
    tone: '薄荷青 · 通透高调',
    toneDesc: '颜色薄得像被水稀释过，光可以穿过去；呼吸感强，几乎没有重量。',
    target: { lum: 0.74, sat: 0.13, warm: 0.12, contrast: 0.09, edge: 0.025, hue: 155 },
    films: [
      { title: '海街日记', year: '2015', director: '是枝裕和', note: '青绿与日常，光线温柔' },
      { title: '四月物语', year: '1998', director: '岩井俊二', note: '樱花与薄荷色的春天' },
      { title: '碧海蓝天', year: '1988', director: '吕克·贝松', note: '蓝绿到透明' }
    ],
    books: [
      { title: '人间草木', author: '汪曾祺', note: '清淡、干净、有生气' },
      { title: '枕草子', author: '清少纳言', note: '细碎观察里的清透' },
      { title: '我的阿勒泰', author: '李娟', note: '风与草的颜色' }
    ],
    artists: [
      { name: '落日飞车', genre: '梦幻流行', note: '松弛、微甜、透明' },
      { name: 'The xx', genre: '独立流行', note: '极简音色，留白多' },
      { name: 'Beach House', genre: '梦幻流行', note: '漂浮的薄荷色雾' },
      { name: '陈粒', genre: '独立流行', note: '轻，却有个性' },
      { name: '岑宁儿', genre: '民谣', note: '像清晨的空气' }
    ]
  },
  {
    key: 'night',
    label: '蓝夜',
    tone: '靛蓝夜色 · 霓虹低照度',
    toneDesc: '蓝被推到临界，光只剩霓虹与人造灯；城市在夜里变得更真实。',
    target: { lum: 0.28, sat: 0.25, warm: 0.1, contrast: 0.22, edge: 0.06, hue: 225 },
    films: [
      { title: '银翼杀手2049', year: '2017', director: '丹尼斯·维伦纽瓦', note: '橙与青的对撞，雾里的霓虹' },
      { title: '亡命驾驶', year: '2011', director: '尼古拉斯·温丁·雷弗恩', note: '蓝紫车灯与沉默' },
      { title: '重庆森林', year: '1994', director: '王家卫', note: '蓝绿霓虹里的擦肩' }
    ],
    books: [
      { title: '夜色温柔', author: '菲茨杰拉德', note: '明亮的夜，慢慢垮掉' },
      { title: '白夜行', author: '东野圭吾', note: '黑夜里唯一的白' },
      { title: '冷血', author: '卡波特', note: '冷调的纪实，锋利如刀' }
    ],
    artists: [
      { name: 'The Weeknd', genre: '另类 R&B', note: '夜店灯下的孤独' },
      { name: 'Frank Ocean', genre: 'R&B', note: '极夜里的一点体温' },
      { name: 'Massive Attack', genre: '神游舞曲', note: '低频蓝调的城市' },
      { name: '陈奕迅', genre: '华语流行', note: '夜里的自白' },
      { name: '麦浚龙', genre: '粤语流行', note: '暗调叙事，像电影' }
    ]
  },
  {
    key: 'amber',
    label: '琥珀金棕',
    tone: '琥珀金棕 · 暖调胶质',
    toneDesc: '金色落在木、皮革与烟雾上；像老唱片的封套，光是温的。',
    target: { lum: 0.48, sat: 0.32, warm: 0.7, contrast: 0.2, edge: 0.05, hue: 38 },
    films: [
      { title: '教父', year: '1972', director: '弗朗西斯·福特·科波拉', note: '琥珀暗调，权力在阴影里' },
      { title: '天堂之日', year: '1978', director: '泰伦斯·马力克', note: '黄金时刻的田野与逆光' },
      { title: '美国往事', year: '1984', director: '赛尔乔·莱昂内', note: '棕金里的时间' }
    ],
    books: [
      { title: '追忆似水年华', author: '普鲁斯特', note: '时间被写成气味与颜色' },
      { title: '活着', author: '余华', note: '苦日子里的一点暖' },
      { title: '额尔古纳河右岸', author: '迟子建', note: '森林与火塘的金' }
    ],
    artists: [
      { name: 'Bob Dylan', genre: '民谣摇滚', note: '旧木吉他的颜色' },
      { name: '李宗盛', genre: '华语民谣', note: '粗粝质地，越听越暖' },
      { name: '蔡琴', genre: '华语流行', note: '中低音的金棕色' },
      { name: 'Fleetwood Mac', genre: '摇滚', note: '七十年代的阳光' },
      { name: '陈升', genre: '民谣', note: '带着酒气的暖调' }
    ]
  },
  {
    key: 'vivid',
    label: '浓彩撞色',
    tone: '高饱和 · 撞色',
    toneDesc: '颜色不掩饰自己，红与绿直接对撞；情绪外放，但仍被构图提着。',
    target: { lum: 0.55, sat: 0.5, warm: 0.4, contrast: 0.22, edge: 0.07, hue: 350 },
    films: [
      { title: '天使爱美丽', year: '2001', director: '让-皮埃尔·热内', note: '绿与红的童话拼贴' },
      { title: '罗拉快跑', year: '1998', director: '汤姆·提克威', note: '红发与高速色块' },
      { title: '花样年华', year: '2000', director: '王家卫', note: '暗红与金，色彩本身成了欲望' }
    ],
    books: [
      { title: '看不见的城市', author: '卡尔维诺', note: '颜色与想象力的堆叠' },
      { title: '恶之花', author: '波德莱尔', note: '浓烈到刺目的美' },
      { title: '夜航西飞', author: '柏瑞尔·马卡姆', note: '非洲的饱和色' }
    ],
    artists: [
      { name: 'David Bowie', genre: '华丽摇滚', note: '变色龙式的浓彩' },
      { name: 'Prince', genre: '放克 / 流行', note: '紫与红的舞台' },
      { name: '张蔷', genre: '迪斯科', note: '八十年代的荧光色' },
      { name: 'Roxy Music', genre: '艺术摇滚', note: '华丽、艳、精确' },
      { name: '新裤子', genre: '独立流行', note: '复古亮色的快乐' }
    ]
  },
  {
    key: 'ash',
    label: '雾灰中性',
    tone: '雾灰 · 低对比中性',
    toneDesc: '几乎没有颜色，只有材质与光；情绪被收进灰里，安静而耐久。',
    target: { lum: 0.6, sat: 0.04, warm: 0.15, contrast: 0.1, edge: 0.02, hue: 0 },
    films: [
      { title: '一一', year: '2000', director: '杨德昌', note: '日常灰调里的漫长' },
      { title: '海边的曼彻斯特', year: '2016', director: '肯尼斯·洛纳根', note: '冷灰的海与沉默' },
      { title: '一次别离', year: '2011', director: '阿斯哈·法哈蒂', note: '克制的灰，就是现实本身' }
    ],
    books: [
      { title: '我与地坛', author: '史铁生', note: '灰里的光' },
      { title: '平如美棠', author: '饶平如', note: '素净的旧时光' },
      { title: '小于一', author: '布罗茨基', note: '冷静的句子，缓慢的重量' }
    ],
    artists: [
      { name: 'Bon Iver', genre: '独立民谣', note: '雪地里的和声' },
      { name: 'Sufjan Stevens', genre: '独立民谣', note: '安静而细密的叙事' },
      { name: '朴树', genre: '民谣', note: '干净、克制、少年感' },
      { name: '万晓利', genre: '民谣', note: '灰调里的荒诞' },
      { name: '钟立风', genre: '民谣', note: '旧书页的声音' }
    ]
  },
  {
    key: 'dusk',
    label: '暗紫暮色',
    tone: '暮紫 · 低照度紫调',
    toneDesc: '紫混进阴影里，像将暗未暗的天；带一点危险，也带一点浪漫。',
    target: { lum: 0.32, sat: 0.3, warm: 0.25, contrast: 0.22, edge: 0.055, hue: 285 },
    films: [
      { title: '霓虹恶魔', year: '2016', director: '尼古拉斯·温丁·雷弗恩', note: '紫与霓虹的冷艳' },
      { title: '月光男孩', year: '2016', director: '巴里·詹金斯', note: '蓝紫里的柔软' },
      { title: '黑天鹅', year: '2010', director: '达伦·阿罗诺夫斯基', note: '暗紫与黑的心理' }
    ],
    books: [
      { title: '荒原', author: '艾略特', note: '紫丁香与灰烬' },
      { title: '不安之书', author: '佩索阿', note: '暮色里的自我' },
      { title: '情人', author: '玛格丽特·杜拉斯', note: '暮色里的欲望' }
    ],
    artists: [
      { name: 'Kanye West', genre: '说唱', note: '采样与紫色情绪的实验' },
      { name: 'The Cure', genre: '后朋 / 暗潮', note: '紫色阴影里的浪漫' },
      { name: 'Depeche Mode', genre: '电子摇滚', note: '暗紫合成器' },
      { name: 'FKA twigs', genre: '另类 R&B', note: '脆弱又危险' },
      { name: '伍佰', genre: '摇滚', note: '夜色里的台语摇滚' }
    ]
  },
  {
    key: 'earth',
    label: '沙丘大地',
    tone: '沙丘大地 · 原始色',
    toneDesc: '沙、土、石的颜色，几乎没有人为的光；朴素、辽阔，带一点苍凉。',
    target: { lum: 0.45, sat: 0.3, warm: 0.75, contrast: 0.18, edge: 0.045, hue: 45 },
    films: [
      { title: '沙丘', year: '2021', director: '丹尼斯·维伦纽瓦', note: '沙色与巨物，庄严的荒芜' },
      { title: '疯狂的麦克斯4：狂暴之路', year: '2015', director: '乔治·米勒', note: '橙沙与机械' },
      { title: '阿拉伯的劳伦斯', year: '1962', director: '大卫·里恩', note: '沙漠里的长镜头与光' }
    ],
    books: [
      { title: '撒哈拉的故事', author: '三毛', note: '沙里的生活气' },
      { title: '尘埃落定', author: '阿来', note: '土司领地的土色' },
      { title: '沙丘', author: '弗兰克·赫伯特', note: '星球尺度的荒芜' }
    ],
    artists: [
      { name: 'Leonard Cohen', genre: '民谣 / 诗歌', note: '低沉的、经过时间的声音' },
      { name: '苏阳', genre: '民谣摇滚', note: '黄土地的花儿' },
      { name: '五条人', genre: '民谣', note: '县城里的土味与浪漫' },
      { name: 'Fleet Foxes', genre: '独立民谣', note: '旷野和声' },
      { name: '李健', genre: '民谣流行', note: '旷野里的清亮' }
    ]
  }
]

export interface MatchInput {
  lum: number
  sat: number
  warm: number
  contrast: number
  edge: number
  hue: number
  hasChroma: boolean
}

export function matchArchetype(input: MatchInput): Archetype {
  let best = ARCHETYPES[0]
  let bestScore = Number.POSITIVE_INFINITY
  ARCHETYPES.forEach(item => {
    const t = item.target
    let score = 0
    score += (Math.abs(input.lum - t.lum) / 0.45) * 1.2
    score += (Math.abs(input.sat - t.sat) / 0.4) * 1.0
    score += (Math.abs(input.warm - t.warm) / 0.5) * 0.8
    score += (Math.abs(input.contrast - t.contrast) / 0.25) * 0.7
    score += (Math.abs(input.edge - t.edge) / 0.05) * 0.5
    if (input.hasChroma) {
      const raw = Math.abs(input.hue - t.hue)
      const hueDistance = Math.min(raw, 360 - raw) / 180
      score += hueDistance * 1.1
    }
    if (score < bestScore) {
      bestScore = score
      best = item
    }
  })
  return best
}

export interface SongRef {
  artist: string
  title: string
  line: string
}

/** 每个母题 5 首，歌词片段取最短的一句，只作气氛索引。 */
export const SONGS: Record<string, SongRef[]> = {
  pastel: [
    { artist: '王菲', title: '梦中人', line: '梦中人，一分钟抱紧' },
    { artist: 'Lana Del Rey', title: 'Summertime Sadness', line: 'Kiss me hard before you go' },
    { artist: 'Cigarettes After Sex', title: 'Apocalypse', line: 'Your lips, my lips, apocalypse' },
    { artist: 'Mazzy Star', title: 'Fade Into You', line: 'I want to hold the hand inside you' },
    { artist: '陈绮贞', title: '旅行的意义', line: '你离开我，就是旅行的意义' }
  ],
  'retro-warm': [
    { artist: 'The Beatles', title: 'Here Comes the Sun', line: "Little darling, it's been a long cold lonely winter" },
    { artist: '邓丽君', title: '月亮代表我的心', line: '你问我爱你有多深' },
    { artist: '罗大佑', title: '恋曲1990', line: '乌溜溜的黑眼珠和你的笑脸' },
    { artist: 'Norah Jones', title: "Don't Know Why", line: "I waited 'til I saw the sun" },
    { artist: 'Adele', title: 'Someone Like You', line: 'Never mind, I’ll find someone like you' }
  ],
  mono: [
    { artist: 'Nirvana', title: 'Come as You Are', line: 'Come as you are, as you were' },
    { artist: 'Joy Division', title: 'Love Will Tear Us Apart', line: 'Love, love will tear us apart, again' },
    { artist: 'Radiohead', title: 'No Surprises', line: "A heart that's full up like a landfill" },
    { artist: '李志', title: '梵高先生', line: '我们生来就是孤独' },
    { artist: '崔健', title: '一无所有', line: '我曾经问个不休，你何时跟我走' }
  ],
  minimal: [
    { artist: '坂本龍一', title: 'Merry Christmas Mr. Lawrence', line: '没有词，钢琴只留下呼吸' },
    { artist: 'Brian Eno', title: 'An Ending (Ascent)', line: '没有人声，像把房间让给空气' },
    { artist: 'Aphex Twin', title: 'Avril 14th', line: '两分钟钢琴，一句多余的话都没有' },
    { artist: '窦唯', title: '高级动物', line: '矛盾，虚伪，贪婪，欺骗' },
    { artist: 'Ólafur Arnalds', title: 'Near Light', line: '弦乐在空房间里慢慢亮起来' }
  ],
  moss: [
    { artist: 'Nick Cave', title: 'Into My Arms', line: "I don't believe in an interventionist God" },
    { artist: 'PJ Harvey', title: 'Down by the Water', line: 'Little fish, big fish swimming in the water' },
    { artist: 'Portishead', title: 'Roads', line: 'How can it feel this wrong?' },
    { artist: '万能青年旅店', title: '杀死那个石家庄人', line: '如此生活三十年，直到大厦崩塌' },
    { artist: '谢天笑', title: '冷血动物', line: '失真与嘶吼，像从地下传上来的风' }
  ],
  mint: [
    { artist: '落日飞车', title: 'My Jinji', line: '英文呢喃，海风把音量压得很低' },
    { artist: 'The xx', title: 'Intro', line: '两把吉他，一段不说话的空白' },
    { artist: 'Beach House', title: 'Space Song', line: 'Tender is the night' },
    { artist: '陈粒', title: '小半', line: '不敢回看，左顾右盼不自然的暗自喜欢' },
    { artist: '岑宁儿', title: '追光者', line: '我可以跟在你身后，像影子追着光梦游' }
  ],
  night: [
    { artist: 'The Weeknd', title: 'Blinding Lights', line: 'I’m blinded by the lights' },
    { artist: 'Frank Ocean', title: 'Thinkin Bout You', line: 'A tornado flew around my room before you came' },
    { artist: 'Massive Attack', title: 'Teardrop', line: 'Love, love is a verb' },
    { artist: '陈奕迅', title: '好久不见', line: '我来到你的城市' },
    { artist: '麦浚龙', title: '耿耿于怀', line: '旧情书，和没有寄出的回信' }
  ],
  amber: [
    { artist: 'Bob Dylan', title: "Blowin' in the Wind", line: 'The answer, my friend, is blowin’ in the wind' },
    { artist: '李宗盛', title: '山丘', line: '越过山丘，才发现无人等候' },
    { artist: '蔡琴', title: '被遗忘的时光', line: '是谁在敲打我窗' },
    { artist: 'Fleetwood Mac', title: 'Dreams', line: "Thunder only happens when it's raining" },
    { artist: '陈升', title: '北京一夜', line: 'One night in Beijing' }
  ],
  vivid: [
    { artist: 'David Bowie', title: 'Heroes', line: 'We could be heroes, just for one day' },
    { artist: 'Prince', title: 'Purple Rain', line: 'Purple rain, purple rain' },
    { artist: '张蔷', title: '路灯下的小姑娘', line: '亲爱的小妹妹' },
    { artist: 'Roxy Music', title: 'More Than This', line: 'More than this, there is nothing' },
    { artist: '新裤子', title: '你要跳舞吗', line: '你要跳舞吗' }
  ],
  ash: [
    { artist: 'Bon Iver', title: 'Holocene', line: 'And at once I knew I was not magnificent' },
    { artist: 'Sufjan Stevens', title: 'Mystery of Love', line: 'Oh, to see without my eyes' },
    { artist: '朴树', title: '平凡之路', line: '我曾经跨过山和大海' },
    { artist: '万晓利', title: '这一切没有想象的那么糟', line: '这一切没有想象的那么糟' },
    { artist: '钟立风', title: '像艳遇一样忧伤', line: '旧书页翻动，灰尘在光里落下' }
  ],
  dusk: [
    { artist: 'Kanye West', title: 'Runaway', line: 'Let’s have a toast for the douchebags' },
    { artist: 'The Cure', title: "Friday I'm in Love", line: "I don't care if Monday's blue" },
    { artist: 'Depeche Mode', title: 'Enjoy the Silence', line: 'Words are very unnecessary, they can only do harm' },
    { artist: 'FKA twigs', title: 'Cellophane', line: 'Didn’t I do it for you' },
    { artist: '伍佰', title: '挪威的森林', line: '那里湖面总是澄清，那里空气充满宁静' }
  ],
  earth: [
    { artist: 'Leonard Cohen', title: 'Anthem', line: 'There is a crack in everything, that’s how the light gets in' },
    { artist: '苏阳', title: '贤良', line: '你是世上的奇女子呀' },
    { artist: '五条人', title: '问题出现我再告诉大家', line: '问题出现我再告诉大家' },
    { artist: 'Fleet Foxes', title: 'White Winter Hymnal', line: 'I was following the pack' },
    { artist: '李健', title: '贝加尔湖畔', line: '就在某一天，你忽然出现' }
  ]
}

