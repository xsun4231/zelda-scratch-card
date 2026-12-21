import { View, Text, Image } from '@tarojs/components'
import { FRAMES, type ZeldaChar, type ZeldaGame } from '@/data/zelda'
import './zelda-card.css'

interface Props {
  game: ZeldaGame
  char?: ZeldaChar
  size?: 'lg' | 'sm'
}

export function ZeldaCard({ game, char, size = 'sm' }: Props) {
  const frame = FRAMES[game.frame]
  const locked = !char
  const plate = char ? char.name : '？？？'
  return (
    <View className={`zcard zcard-${size}${locked ? ' is-locked' : ''}`}>
      <View className="zcard-plate-bg" style={{ backgroundColor: frame.plate }} />
      <View className="zcard-window" style={{ backgroundColor: game.color }}>
        <View className="zcard-glow" />
        {char ? (
          <Image className="zcard-art" src={char.img} mode="aspectFit" />
        ) : (
          <View className="zcard-q">
            <Text className="zcard-q-text text-4xl">?</Text>
          </View>
        )}
      </View>
      <Image className="zcard-frame" src={frame.url} mode="scaleToFill" />
      <View className="zcard-plate">
        <Text className={`zcard-plate-text ${size === 'lg' ? 'text-xl' : 'text-xs'}${frame.lightText ? ' is-light' : ''}`}>{plate}</Text>
      </View>
    </View>
  )
}
