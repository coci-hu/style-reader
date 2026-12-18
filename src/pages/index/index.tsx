import { useEffect, useState } from 'react'
import { View, Text, Image } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { setImages } from '../../store/session'
import { stopTheme } from '../../utils/audio'
import { statusBarTop } from '../../utils/layout'
import './index.scss'

const MAX = 5
const MARQUEE = 'TONE · TEXTURE · COMPOSITION · MOOD · TAGS · CONTEXT · '

export default function Index () {
  const [images, setList] = useState<string[]>([])
  const top = statusBarTop()

  useEffect(() => {
    stopTheme()
  }, [])

  const choose = async () => {
    if (images.length >= MAX) return
    try {
      const res = await Taro.chooseImage({
        count: MAX - images.length,
        sizeType: ['compressed'],
        sourceType: ['album', 'camera']
      })
      const paths = (res.tempFilePaths || []).filter(Boolean) as string[]
      if (!paths.length) return
      setList(prev => [...prev, ...paths].slice(0, MAX))
    } catch (e) {
      // 用户取消选择时不做提示
    }
  }

  const remove = (index: number) => {
    setList(prev => prev.filter((_, i) => i !== index))
  }

  const preview = (index: number) => {
    Taro.previewImage({ current: images[index], urls: images })
  }

  const start = () => {
    if (!images.length) return
    setImages(images)
    Taro.navigateTo({ url: '/pages/analyzing/index' })
  }

  return (
    <View className='page home' style={{ paddingTop: `${top}px` }}>
      <View className='home__head'>
        <Text className='caps'>Aesthetic Tool · No.01</Text>
        <Text className='caps'>Local Reading</Text>
      </View>

      <View className='home__hero'>
        <Text className='home__watermark serif'>C</Text>
        <View className='home__title serif'>
          <Text className='home__title-line'>Chroma</Text>
          <Text className='home__title-line home__title-line--second'>Note</Text>
        </View>
        <Text className='home__cn'>色 笺<Text className='home__cn-dot'> ·</Text></Text>
      </View>

      <View className='home__rule' />

      <Text className='home__intro'>
        五张影像，一种气息。
      </Text>

      <View className='home__meta'>
        <Text className='home__meta-index'>01</Text>
        <Text className='home__meta-label'>选择影像</Text>
        <View className='ticks'>
          {Array.from({ length: MAX }).map((_, i) => (
            <View key={`tick-${i}`} className={`tick ${i < images.length ? 'tick--on' : ''}`} />
          ))}
        </View>
        <Text className='home__meta-count'>{images.length}/{MAX}</Text>
      </View>

      <View
        className={`picker ${images.length >= MAX ? 'picker--off' : ''} ${images.length ? 'picker--compact' : ''}`}
        hoverClass='picker--press'
        onClick={choose}
      >
        <View className='picker__plus'>
          <View className='picker__plus-h' />
          <View className='picker__plus-v' />
        </View>
        <Text className='picker__text'>{images.length ? '继 续 添 加' : '添 加 影 像'}</Text>
        <Text className='picker__hint'>JPG / PNG · 本机读解</Text>
      </View>

      {images.length > 0 && (
        <View className='gallery'>
          {images.map((path, index) => (
            <View className='gallery__cell' key={`${path}-${index}`}>
              <View className='gallery__box' hoverClass='gallery__box--press' onClick={() => preview(index)}>
                <Image className='gallery__img' src={path} mode='aspectFill' />
                <Text className='gallery__no serif'>{String(index + 1).padStart(2, '0')}</Text>
              </View>
              <View className='gallery__del' onClick={() => remove(index)}>
                <Text className='gallery__x'>×</Text>
              </View>
            </View>
          ))}
        </View>
      )}

      <View className='marquee'>
        <View className='marquee__track'>
          <Text className='marquee__text'>{MARQUEE}</Text>
          <Text className='marquee__text'>{MARQUEE}</Text>
        </View>
      </View>

      <View className='bar'>
        <View
          className={`bar__btn ${images.length ? '' : 'bar__btn--off'}`}
          hoverClass='bar__btn--press'
          onClick={start}
        >
          <Text className='bar__btn-text'>开 始 读 解</Text>
          <Text className='bar__btn-arrow'>→</Text>
        </View>
      </View>
    </View>
  )
}
