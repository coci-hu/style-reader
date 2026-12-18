import { useEffect, useRef, useState } from 'react'
import { View, Text, Image } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { getImages, setReading } from '../../store/session'
import { startTheme } from '../../utils/audio'
import { readStyle } from '../../utils/reading'
import { statusBarTop } from '../../utils/layout'
import './index.scss'

const STEPS = ['正在读取光影与色相', '比对影像之间的共同线索', '归拢质感、构图与气息']
const MIN_DURATION = 2800

export default function Analyzing () {
  const [step, setStep] = useState(0)
  const [failed, setFailed] = useState('')
  const imagesRef = useRef(getImages())
  const top = statusBarTop()
  const frames = imagesRef.current
  const stripHeight = 72 + frames.length * 126

  useEffect(() => {
    const images = imagesRef.current
    if (!images.length) {
      Taro.reLaunch({ url: '/pages/index/index' })
      return
    }
    let alive = true
    startTheme()
    const timer = setInterval(() => {
      setStep(prev => (prev + 1 < STEPS.length ? prev + 1 : prev))
    }, 1100)
    const startedAt = Date.now()

    readStyle(images)
      .then(reading => {
        const wait = Math.max(0, MIN_DURATION - (Date.now() - startedAt))
        setTimeout(() => {
          if (!alive) return
          setReading(reading)
          Taro.redirectTo({ url: '/pkg-gift/pages/result/index' })
        }, wait)
      })
      .catch(() => {
        if (!alive) return
        setFailed('影像读取失败，可能是不受支持的格式。')
      })

    return () => {
      alive = false
      clearInterval(timer)
    }
  }, [])

  return (
    <View className='page reading' style={{ paddingTop: `${top}px` }}>
      <View className='reading__head'>
        <Text className='caps'>Style Reading</Text>
        <Text className='caps'>In Progress</Text>
      </View>

      <View className='reading__center'>
        <View className='strip' style={{ height: `${stripHeight}rpx` }}>
          <View className='strip__reel'>
            <View className='strip__cap strip__cap--l' />
            <View className='strip__bar' />
            <View className='strip__cap strip__cap--r' />
          </View>
          <View className='film'>
            <View className='film__sprocket film__sprocket--l' />
            <View className='film__sprocket film__sprocket--r' />
            <View className='film__frames'>
              {frames.map((src, index) => (
                <Image
                  key={`${src}-${index}`}
                  className='film__frame'
                  src={src}
                  mode='aspectFill'
                />
              ))}
            </View>
            <View className='film__scan' />
          </View>
        </View>
        <Text className='reading__en serif'>reading&nbsp;the&nbsp;light</Text>
        <Text className='reading__step'>{failed || STEPS[step]}</Text>

        {failed ? (
          <Text className='reading__back' onClick={() => Taro.navigateBack()}>返 回 修 改</Text>
        ) : null}
      </View>

      <Text className='reading__foot caps'>pixel study · on device</Text>
    </View>
  )
}
