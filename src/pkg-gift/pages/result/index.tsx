import { useState, type ReactNode } from 'react'
import { View, Text, Image, ScrollView } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { getImages, getReading, setImages } from '../../../store/session'
import { pickFlower } from '../../utils/flowers'
import { statusBarTop } from '../../../utils/layout'
import './index.scss'

function Section (props: {
  index: string
  label: string
  delay: number
  children: ReactNode
}) {
  return (
    <View className='section' style={{ animationDelay: `${props.delay}ms` }}>
      <View className='section__head'>
        <Text className='section__index'>{props.index}</Text>
        <Text className='section__label'>{props.label}</Text>
        <View className='section__line' />
      </View>
      {props.children}
    </View>
  )
}

export default function Result () {
  const reading = getReading()
  const images = getImages()
  const top = statusBarTop()
  const [copied, setCopied] = useState(false)
  const [saved, setSaved] = useState(false)
  const [shot, setShot] = useState(0)
  const [scrollLeft, setScrollLeft] = useState(0)
  const unit = Taro.getSystemInfoSync().windowWidth / 750
  const stepPx = 220 * unit
  const maxScroll = Math.max(0, (220 * images.length - 658) * unit)

  const slide = (dir: number) => {
    const next = Math.max(0, Math.min(maxScroll, scrollLeft + dir * stepPx))
    setScrollLeft(next)
    setShot(Math.round(next / stepPx))
  }

  const [songIndex, setSongIndex] = useState(0)
  const [songLeft, setSongLeft] = useState(0)
  const songs = reading ? reading.songs : []
  const songStep = 660 * unit
  const songMax = Math.max(0, (660 * songs.length - 660) * unit)

  const slideSong = (dir: number) => {
    const next = Math.max(0, Math.min(songMax, songLeft + dir * songStep))
    setSongLeft(next)
    setSongIndex(Math.round(next / songStep))
  }

  const openSong = (title: string, artist: string) => {
    const keyword = `${title} ${artist}`
    if (process.env.TARO_ENV === 'h5') {
      window.open(`https://music.163.com/#/search/m/?s=${encodeURIComponent(keyword)}`, '_blank')
    } else {
      Taro.setClipboardData({ data: keyword })
    }
  }

  if (!reading) {
    return (
      <View className='page result result--empty' style={{ paddingTop: `${top}px` }}>
        <Text className='empty__text'>还没有读解结果。</Text>
        <Text
          className='empty__link'
          onClick={() => Taro.reLaunch({ url: '/pages/index/index' })}
        >
          去选择影像
        </Text>
      </View>
    )
  }

  const totalRatio = reading.swatches.reduce((acc, item) => acc + item.ratio, 0) || 1
  const flower = pickFlower(reading.swatches, `${reading.enName}${reading.name}`)
  const copyText = [
    reading.copyText,
    '',
    '⑥ 赠你一枝花',
    `${flower.name} · ${flower.language}`,
    flower.note
  ].join('\n')

  const copy = async () => {
    try {
      await Taro.setClipboardData({ data: copyText })
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (e) {
      Taro.showToast({ title: '复制失败', icon: 'none' })
    }
  }

  const restart = () => {
    setImages([])
    Taro.reLaunch({ url: '/pages/index/index' })
  }

  const openFlower = () => {
    if (process.env.TARO_ENV === 'h5') {
      window.open(flower.src, '_blank')
      return
    }
    Taro.previewImage({
      urls: [flower.src],
      current: flower.src
    })
  }

  const saveFlower = async () => {
    if (process.env.TARO_ENV === 'h5') {
      const link = document.createElement('a')
      link.href = flower.src
      link.download = `flower-${flower.no}.jpg`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      setSaved(true)
      setTimeout(() => setSaved(false), 2000)
      return
    }
    try {
      const fs = Taro.getFileSystemManager()
      const data = fs.readFileSync(flower.src.replace(/^\//, ''), 'base64')
      const filePath = `${Taro.env.USER_DATA_PATH}/flower-${flower.no}.jpg`
      fs.writeFileSync(filePath, data as string, 'base64')
      await Taro.saveImageToPhotosAlbum({ filePath })
      setSaved(true)
      setTimeout(() => setSaved(false), 2400)
      Taro.showToast({ title: '已存入相册', icon: 'none' })
    } catch (e) {
      Taro.showToast({ title: '保存失败，可长按图片保存', icon: 'none' })
    }
  }

  const copyHex = (hex: string) => {
    Taro.setClipboardData({ data: hex })
  }

  return (
    <View className='page result' style={{ paddingTop: `${top}px` }}>
      <View className='result__head'>
        <Text className='caps'>Style Reading</Text>
        <Text className='caps'>{reading.date}</Text>
      </View>

      <View className='result__name'>
        <Text className='result__en serif'>{reading.enName}</Text>
        <Text className='result__cn'>{reading.name}</Text>
      </View>

      <View className='strip-wrap'>
        <ScrollView
          className='strip'
          scrollX
          enableFlex
          scrollWithAnimation
          scrollLeft={scrollLeft}
          onScroll={event => setScrollLeft(event.detail.scrollLeft)}
          style={{ height: images.length === 1 ? '420rpx' : images.length === 2 ? '380rpx' : '272rpx' }}
        >
          <View className='strip__track'>
            {images.map((src, index) => (
              <Image
                key={`${src}-${index}`}
                className={`strip__img ${images.length === 1 ? 'strip__img--solo' : ''} ${images.length === 2 ? 'strip__img--duo' : ''}`}
                hoverClass='strip__img--press'
                src={src}
                mode='aspectFill'
              />
            ))}
          </View>
        </ScrollView>
        {images.length > 3 ? (
          <View
            className={`strip__arrow strip__arrow--left ${shot === 0 ? 'strip__arrow--off' : ''}`}
            hoverClass='strip__arrow--press'
            onClick={() => slide(-1)}
          >
            <Text className='strip__arrow-text'>←</Text>
          </View>
        ) : null}
        {images.length > 3 ? (
          <View
            className={`strip__arrow strip__arrow--right ${scrollLeft + 1 >= maxScroll ? 'strip__arrow--off' : ''}`}
            hoverClass='strip__arrow--press'
            onClick={() => slide(1)}
          >
            <Text className='strip__arrow-text'>→</Text>
          </View>
        ) : null}
      </View>
      <View className='strip__meta'>
        <Text className='strip__caption caps'>
          {images.length} images · one reading
        </Text>
        <View className='strip__rule' />
      </View>

      <Section index='01' label='主色调' delay={80}>
        <Text className='sec__text'>{reading.paletteLead}</Text>

        <View className='palette'>
          {reading.swatches.map(item => (
            <View
              key={`seg-${item.hex}`}
              className='palette__seg'
              hoverClass='copy-press'
              onClick={() => copyHex(item.hex)}
              style={{
                width: `${(item.ratio / totalRatio) * 100}%`,
                backgroundColor: item.hex
              }}
            />
          ))}
        </View>

        <View className='swatch-list'>
          {reading.swatches.map(item => (
            <View className='swatch' key={`row-${item.hex}`} hoverClass='copy-press' onClick={() => copyHex(item.hex)}>
              <View className='swatch__dot' style={{ backgroundColor: item.hex }} />
              <Text className='swatch__name'>{item.name}</Text>
              <Text className='swatch__hex'>{item.hex}</Text>
              <Text className='swatch__ratio'>{Math.round((item.ratio / totalRatio) * 100)}%</Text>
            </View>
          ))}
        </View>

        <Text className='palette__metrics'>{reading.paletteMetrics}</Text>

        {reading.quad.length > 0 && (
          <View>
            <View className='quad'>
              {reading.quad.map(item => (
                <View className='quad__cell' key={item.role} hoverClass='copy-press' onClick={() => copyHex(item.hex)}>
                  <View className='quad__color' style={{ backgroundColor: item.hex }} />
                  <View className='quad__info'>
                    <Text className='quad__role'>{item.role}</Text>
                    <Text className='quad__name'>{item.name}</Text>
                    <Text className='quad__hex'>{item.hex}</Text>
                  </View>
                </View>
              ))}
            </View>
          </View>
        )}
      </Section>

      <Section index='02' label='画面质感' delay={160}>
        <Text className='sec__title'>{reading.textureTitle}</Text>

        <View className='song-deck'>
          <View className='song-deck__head'>
            <Text className='song-deck__label caps'>lyrics · 歌词歌单</Text>
            <View className='song-deck__rule' />
          </View>
          <ScrollView
            className='songs'
            scrollX
            enableFlex
            scrollWithAnimation
            scrollLeft={songLeft}
            onScroll={event => setSongLeft(event.detail.scrollLeft)}
          >
            <View className='songs__track'>
              {reading.songs.map((song, index) => (
                <View className='song-card' key={`${song.artist}-${song.title}`}>
                  <View className='song-card__head'>
                    <Text className='song-card__index'>
                      {index + 1 < 10 ? `0${index + 1}` : `${index + 1}`}
                    </Text>
                    <Text className='song-card__artist'>{song.artist}</Text>
                  </View>
                  <Text className='song-card__title serif'>{song.title}</Text>
                  <Text className='song-card__line'>{song.line}</Text>
                  <View
                    className='song-card__play'
                    hoverClass='song-card__play--press'
                    onClick={() => openSong(song.title, song.artist)}
                  >
                    <Text className='song-card__play-icon'>♪</Text>
                    <Text className='song-card__play-text'>网易云</Text>
                  </View>
                </View>
              ))}
            </View>
          </ScrollView>
          {reading.songs.length > 1 ? (
            <View className='song-deck__nav'>
              <View
                className={`song-deck__arrow ${songIndex === 0 ? 'song-deck__arrow--off' : ''}`}
                hoverClass='song-deck__arrow--press'
                onClick={() => slideSong(-1)}
              >
                <Text className='song-deck__arrow-text'>←</Text>
              </View>
              <View className='song-deck__dots'>
                {reading.songs.map((song, index) => (
                  <View
                    key={`dot-${song.title}`}
                    className={`song-deck__dot ${songIndex === index ? 'song-deck__dot--on' : ''}`}
                  />
                ))}
              </View>
              <View
                className={`song-deck__arrow ${songIndex === reading.songs.length - 1 ? 'song-deck__arrow--off' : ''}`}
                hoverClass='song-deck__arrow--press'
                onClick={() => slideSong(1)}
              >
                <Text className='song-deck__arrow-text'>→</Text>
              </View>
            </View>
          ) : null}
        </View>
      </Section>

      <Section index='03' label='风格标签' delay={240}>
        <View className='tags'>
          {reading.tags.map(tag => (
            <View className='tag' key={tag}>
              <Text className='tag__text'>{tag}</Text>
            </View>
          ))}
        </View>
      </Section>

      <Section index='04' label='电影色调' delay={320}>
        <Text className='sec__title'>{reading.tone}</Text>
        <Text className='sec__text'>{reading.toneDesc}</Text>
        <View className='refs'>
          {reading.films.map(film => (
            <View className='ref' key={film.title}>
              <View className='ref__head'>
                <Text className='ref__title'>《{film.title}》</Text>
                <Text className='ref__meta'>{film.year} / {film.director}</Text>
              </View>
              <Text className='ref__note'>{film.note}</Text>
            </View>
          ))}
        </View>
      </Section>

      <Section index='05' label='同频文学' delay={400}>
        <View className='refs'>
          {reading.books.map(book => (
            <View className='ref' key={book.title}>
              <View className='ref__head'>
                <Text className='ref__title'>《{book.title}》</Text>
                <Text className='ref__meta'>{book.author}</Text>
              </View>
              <Text className='ref__note'>{book.note}</Text>
            </View>
          ))}
        </View>
      </Section>

      <Section index='06' label='赠你一枝花' delay={480}>
        <View className='gift'>
          <View className='gift__frame' hoverClass='gift__frame--press' onClick={openFlower}>
            <Image
              className='gift__img'
              src={flower.src}
              mode='aspectFill'
              showMenuByLongpress
            />
          </View>
          <View className='gift__meta'>
            <Text className='gift__name serif'>{flower.name}</Text>
            <Text className='gift__language'>{flower.language}</Text>
          </View>
          <Text className='gift__note'>{flower.note}</Text>
          <View
            className={`gift__save ${saved ? 'gift__save--done' : ''}`}
            hoverClass='gift__save--press'
            onClick={saveFlower}
          >
            <Text className='gift__save-icon'>↓</Text>
            <Text className='gift__save-text'>{saved ? '已 存 入 相 册' : '存 下 这 一 枝'}</Text>
          </View>
        </View>
      </Section>

      <Text className='result__sign serif'>read&nbsp;slowly</Text>

      <View className='bar'>
        <View
          className={`bar__btn ${copied ? 'bar__btn--done' : ''}`}
          hoverClass='bar__btn--press'
          onClick={copy}
        >
          <Text className='bar__btn-text'>{copied ? '已 复 制' : '复 制 读 解'}</Text>
        </View>
        <View className='bar__btn' hoverClass='bar__btn--press' onClick={restart}>
          <Text className='bar__btn-icon'>↺</Text>
          <Text className='bar__btn-text'>重新选择</Text>
        </View>
      </View>
    </View>
  )
}
