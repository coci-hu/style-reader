import Taro from '@tarojs/taro'

let cached = -1

/** 自定义导航栏需要自行让出状态栏高度，H5 下返回 0。 */
export function statusBarTop(): number {
  if (cached >= 0) return cached
  try {
    const info: any = typeof Taro.getWindowInfo === 'function'
      ? Taro.getWindowInfo()
      : Taro.getSystemInfoSync()
    cached = (info && info.statusBarHeight) || 0
  } catch (e) {
    cached = 0
  }
  return cached
}
