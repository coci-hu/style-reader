import Taro from '@tarojs/taro'

export interface Frame {
  w: number
  h: number
  data: Uint8ClampedArray
}

const SIZE = 56

function sampleMini(src: string): Promise<Frame> {
  const canvas = Taro.createOffscreenCanvas({
    type: '2d',
    width: SIZE,
    height: SIZE
  }) as any
  const ctx = canvas.getContext('2d')
  const img = canvas.createImage()
  return new Promise<Frame>((resolve, reject) => {
    img.onload = () => {
      try {
        ctx.drawImage(img, 0, 0, SIZE, SIZE)
        const res = ctx.getImageData(0, 0, SIZE, SIZE)
        resolve({ w: SIZE, h: SIZE, data: res.data as Uint8ClampedArray })
      } catch (e) {
        reject(e)
      }
    }
    img.onerror = () => reject(new Error('image decode failed'))
    img.src = src
  })
}

function sampleH5(src: string): Promise<Frame> {
  return new Promise<Frame>((resolve, reject) => {
    const canvas = document.createElement('canvas')
    canvas.width = SIZE
    canvas.height = SIZE
    const ctx = canvas.getContext('2d')
    if (!ctx) {
      reject(new Error('canvas unavailable'))
      return
    }
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => {
      try {
        ctx.drawImage(img, 0, 0, SIZE, SIZE)
        const res = ctx.getImageData(0, 0, SIZE, SIZE)
        resolve({ w: SIZE, h: SIZE, data: res.data as Uint8ClampedArray })
      } catch (e) {
        reject(e)
      }
    }
    img.onerror = () => reject(new Error('image decode failed'))
    img.src = src
  })
}

/** 将图片缩至小尺寸并取回像素，用于本机色彩统计。 */
export function sampleImage(src: string): Promise<Frame> {
  if (process.env.TARO_ENV === 'h5') {
    return sampleH5(src)
  }
  return sampleMini(src)
}
