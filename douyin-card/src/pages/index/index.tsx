import { View, Text, Image } from '@tarojs/components'
import Taro, { useLoad } from '@tarojs/taro'
import { useMemo, useState } from 'react'
import { CustomNavSpace } from '@/components/custom-nav-space'
import { ZeldaCard } from '@/components/zelda-card'
import { CHARS, GAMES, STORAGE_KEY } from '@/data/zelda'
import './index.css'

const validIds = (list: unknown): string[] =>
  Array.isArray(list) ? list.filter((id): id is string => typeof id === 'string' && CHARS.some((c) => c.id === id)) : []

function readGot(): string[] {
  try {
    return validIds(Taro.getStorageSync(STORAGE_KEY))
  } catch (error) {
    console.warn('[zelda-album] read storage failed', error)
    return []
  }
}

export default function Index() {
  const [got, setGot] = useState<string[]>(readGot)
  const [pick, setPick] = useState('')
  const [onlyGot, setOnlyGot] = useState(false)

  useLoad((options: Record<string, string | undefined>) => {
    const decode = (v?: string) => {
      try {
        return decodeURIComponent(v ?? '')
      } catch {
        return ''
      }
    }
    const fromCard = validIds(decode(options?.got).split(','))
    const picked = decode(options?.pick)
    const merged = Array.from(new Set([...readGot(), ...fromCard, ...(validIds([picked]))]))
    setGot(merged)
    if (validIds([picked]).length) setPick(picked)
    try {
      Taro.setStorageSync(STORAGE_KEY, merged)
    } catch (error) {
      console.warn('[zelda-album] save storage failed', error)
    }
  })

  const today = useMemo(() => CHARS.find((c) => c.id === pick), [pick])
  const todayGame = today ? GAMES.find((g) => g.id === today.game) : undefined
  const pct = Math.round((got.length / CHARS.length) * 100)
  const progressText = `${got.length} / ${CHARS.length}`

  return (
    <View className="album-root flex min-h-screen flex-col">
      <View className="album-hero flex flex-col px-5 pb-8">
        <CustomNavSpace />
        <Text className="album-kicker mt-2 block text-center text-xs">THE LEGEND OF ZELDA</Text>
        <Text className="album-title mt-2 block text-center text-3xl font-black text-white">海拉鲁人物图鉴</Text>
        <Text className="mt-2 block text-center text-sm text-slate-300">20 部作品按发售年份排列，刮开过的角色都收在这里</Text>
        <View className="mt-5 flex flex-col items-center">
          <View className="flex items-end gap-2">
            <Text className="text-sm text-slate-300">已收集</Text>
            <Text className="album-num text-3xl font-bold text-amber-300">{progressText}</Text>
          </View>
          <View className="album-bar mt-3 h-3 w-4/5 overflow-hidden rounded-full">
            <View className="album-bar-fill h-full rounded-full" style={{ width: `${Math.max(pct, got.length ? 3 : 0)}%` }} />
          </View>
        </View>

        {today && todayGame ? (
          <View className="mt-6 flex flex-col items-center">
            <Text className="album-today-tag rounded-full px-3 py-1 text-xs font-bold">今日刮到</Text>
            <View className="mt-3 w-3/5">
              <ZeldaCard game={todayGame} char={today} size="lg" />
            </View>
            <Text className="album-name mt-3 block text-2xl font-black">{today.name}</Text>
            <Text className="mt-1 block text-sm italic text-slate-300">{today.en}</Text>
            <Text className="mt-2 block text-sm text-amber-200">{`${todayGame.year}年发售的《${todayGame.title}》里的角色`}</Text>
            <Text className="mt-2 block px-4 text-center text-base leading-relaxed text-slate-100">{today.desc}</Text>
          </View>
        ) : (
          <View className="mt-5 px-5">
            <Text className="block text-center text-sm leading-relaxed text-slate-300">
              {got.length ? '回到兴趣卡再刮一张，看看今天是谁' : '还没有刮开任何卡片。回到兴趣卡，点开涂层刮一张吧'}
            </Text>
          </View>
        )}
      </View>
      <View className="album-fade h-16" />

      <View className="album-paper flex flex-1 flex-col px-4 pb-10 pt-5">
        <View className="flex gap-2">
          <View
            className={`rounded-full px-4 py-2 ${onlyGot ? 'album-chip' : 'album-chip-on'}`}
            onClick={() => setOnlyGot(false)}
          >
            <Text className="text-sm font-bold">全部作品</Text>
          </View>
          <View
            className={`rounded-full px-4 py-2 ${onlyGot ? 'album-chip-on' : 'album-chip'}`}
            onClick={() => setOnlyGot(true)}
          >
            <Text className="text-sm font-bold">只看已刮开</Text>
          </View>
        </View>

        {onlyGot && !got.length ? (
          <Text className="mt-8 block text-center text-sm text-stone-500">还没有刮开任何卡片。回到兴趣卡刮一张吧！</Text>
        ) : null}

        {GAMES.map((g) => {
          const list = CHARS.filter((c) => c.game === g.id)
          const shown = onlyGot ? list.filter((c) => got.includes(c.id)) : list
          if (onlyGot && !shown.length) return null
          const n = list.filter((c) => got.includes(c.id)).length
          const opened = shown.filter((c) => got.includes(c.id))
          const locked = onlyGot ? [] : list.filter((c) => !got.includes(c.id))
          return (
            <View key={g.id} className="mt-8 flex flex-col">
              <View className="album-game-head flex gap-3 pl-3" style={{ borderLeftColor: g.color }}>
                <Image className="album-cover shrink-0 rounded" src={g.cover} mode="aspectFill" />
                <View className="flex min-w-0 flex-1 flex-col">
                  <Text className="album-game-title block text-xl font-black">{g.title}</Text>
                  <Text className="mt-1 block text-sm italic text-stone-500">{g.en}</Text>
                  <View className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
                    <Text className="text-xs text-stone-600">{`发售 ${g.year}`}</Text>
                    <Text className="text-xs text-stone-600">{`平台 ${g.platform}`}</Text>
                    <Text className="text-xs text-stone-600">{`销量 ${g.sales}`}</Text>
                  </View>
                  <View className="mt-2 flex items-center gap-2">
                    <Text className="text-xs font-bold text-stone-700">{`卡片 ${n} / ${list.length}`}</Text>
                    {g.sketch ? <Text className="album-sketch rounded px-2 text-xs">临时蜡笔画</Text> : null}
                  </View>
                </View>
              </View>
              <Text className="mt-3 block text-sm leading-relaxed text-stone-800">{g.intro}</Text>
              {opened.length ? (
                <View className="mt-4 grid grid-cols-3 gap-x-3 gap-y-4">
                  {opened.map((c) => (
                    <View key={c.id} className="flex flex-col">
                      <ZeldaCard game={g} char={c} />
                      <View className="mt-2 flex flex-col">
                        <View className="flex items-center gap-1">
                          <Text className="album-char-name text-sm font-black">{c.name}</Text>
                          {c.id === pick ? <Text className="album-today-mini rounded px-1 text-xs font-bold">今日</Text> : null}
                        </View>
                        <Text className="mt-1 block text-xs leading-snug text-stone-600">{c.desc}</Text>
                      </View>
                    </View>
                  ))}
                </View>
              ) : null}
              {locked.length ? (
                <View className="mt-4 flex flex-col">
                  <Text className="text-xs font-bold text-stone-400">{`还有 ${locked.length} 位没刮到`}</Text>
                  <View className="mt-2 grid grid-cols-6 gap-2">
                    {locked.map((c) => (
                      <View key={c.id} className="album-lock flex items-center justify-center rounded border-2 border-solid" style={{ borderColor: g.color }}>
                        <Text className="album-lock-q text-base font-black">?</Text>
                      </View>
                    ))}
                  </View>
                </View>
              ) : null}
            </View>
          )
        })}

        <Text className="mt-12 block border-t border-stone-300 pt-4 text-xs leading-relaxed text-stone-500">
          非官方粉丝作品，与任天堂无关。卡框、背景和音乐为原创；角色图与封面为任天堂官方美术，版权归任天堂所有；年份为日本首发年份。收集记录只保存在本机。
        </Text>
      </View>
    </View>
  )
}
