import Taro from '@tarojs/taro'
// Gymnopédie No.1 — Erik Satie, piano: Robin Alciatore (Musopen, public domain)
import themeFile from '../assets/audio/theme.mp3'

let mini: ReturnType<typeof Taro.createInnerAudioContext> | null = null
let web: HTMLAudioElement | null = null
let playing = false

function packageFile (): string | null {
  const fs = Taro.getFileSystemManager()
  const target = `${Taro.env.USER_DATA_PATH}/chroma-note-theme.mp3`
  try {
    fs.accessSync(target)
    return target
  } catch (e) {
    // not extracted yet
  }
  const raw = String(themeFile)
  const candidates = [raw, raw.replace(/^\//, ''), raw.replace(/^\.\//, '')]
  for (let i = 0; i < candidates.length; i += 1) {
    try {
      const data = fs.readFileSync(candidates[i], 'base64')
      fs.writeFileSync(target, data as string, 'base64')
      return target
    } catch (e) {
      // try next candidate
    }
  }
  return null
}

/** 主题氛围音：进入分析页即播放，循环，跨页延续 */
export function startTheme () {
  if (process.env.TARO_ENV === 'h5') {
    if (!web) {
      web = new Audio(themeFile)
      web.loop = true
      web.volume = 0.5
    }
    const task = web.play()
    if (task && task.catch) task.catch(() => undefined)
    playing = true
    return
  }
  if (!mini) {
    const src = packageFile() || String(themeFile)
    if (Taro.setInnerAudioOption) {
      try {
        const task = Taro.setInnerAudioOption({ obeyMuteSwitch: false, mixWithOther: true })
        if (task && task.catch) task.catch(() => undefined)
      } catch (e) {
        // older base library
      }
    }
    mini = Taro.createInnerAudioContext()
    mini.src = src
    mini.loop = true
    mini.volume = 0.45
    mini.onError(() => {
      playing = false
    })
  }
  mini.play()
  playing = true
}

export function stopTheme () {
  if (web) {
    web.pause()
    web.currentTime = 0
  }
  if (mini) {
    try {
      mini.stop()
    } catch (e) {
      // ignore
    }
  }
  playing = false
}

export function isThemePlaying (): boolean {
  return playing
}
