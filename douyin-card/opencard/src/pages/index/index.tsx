import { useCallback, useEffect, useRef, useState } from "react";
import { View, Text, Image } from "@tarojs/components";
import { useCardTaro, useReady, useDidShow, useDidHide } from "@tarojs/taro";
import { navigateToMiniProgram } from "@open-dy/vibecoding-sdk-opencard/interest-card/runtime/opencard";
import { CHARS, FRAMES, FOIL_URL, GAMES, SOUNDS, STORAGE_KEY, type ZeldaChar } from "@/data/zelda";
import "./index.css";

const COLS = 3;
const ROWS = 4;
const TILES = COLS * ROWS;
const REVEAL_AT = Math.ceil(TILES / 2);
const TILE_IDS = Array.from({ length: TILES }, (_, i) => i);
const miniAppPreloadAppList = [APP_ID].filter((id) => id.length > 0);

type Phase = "foil" | "revealed";

function pickChar(got: string[]): ZeldaChar {
  const left = CHARS.filter((c) => !got.includes(c.id));
  const pool = left.length ? left : CHARS;
  return pool[Math.floor(Math.random() * pool.length)];
}

function neighbours(i: number): number[] {
  const r = Math.floor(i / COLS);
  const c = i % COLS;
  const out: number[] = [];
  if (c > 0) out.push(i - 1);
  if (c < COLS - 1) out.push(i + 1);
  if (r > 0) out.push(i - COLS);
  if (r < ROWS - 1) out.push(i + COLS);
  return out;
}

function readPoint(event: unknown): { x: number; y: number } | null {
  const e = event as {
    changedTouches?: Array<{ pageX?: number; pageY?: number }>;
    touches?: Array<{ pageX?: number; pageY?: number }>;
    detail?: { x?: number; y?: number };
  };
  const t = e?.changedTouches?.[0] ?? e?.touches?.[0];
  if (t && Number.isFinite(t.pageX) && Number.isFinite(t.pageY)) return { x: t.pageX as number, y: t.pageY as number };
  const d = e?.detail;
  if (d && Number.isFinite(d.x) && Number.isFinite(d.y)) return { x: d.x as number, y: d.y as number };
  return null;
}

export default function IndexPage() {
  const taroRef = useRef<openCardTaro>();
  const scratchAudioRef = useRef<ReturnType<openCardTaro["createInnerAudioContext"]>>();
  const chimeAudioRef = useRef<ReturnType<openCardTaro["createInnerAudioContext"]>>();
  const winRectRef = useRef<{ left: number; top: number; width: number; height: number } | null>(null);
  const miniAppReadyRef = useRef(false);
  const miniAppShownRef = useRef(false);
  const miniAppPreloadAttemptedRef = useRef(false);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const gotLoadedRef = useRef(false);

  const [got, setGot] = useState<string[]>([]);
  const [current, setCurrent] = useState<ZeldaChar>(() => pickChar([]));
  const [cleared, setCleared] = useState<number[]>([]);
  const [phase, setPhase] = useState<Phase>("foil");
  const [fresh, setFresh] = useState(true);
  const [flash, setFlash] = useState(false);
  const [tall, setTall] = useState(false);
  const [hit, setHit] = useState<{ tile: number; key: number } | null>(null);

  const game = GAMES.find((g) => g.id === current.game) ?? GAMES[0];
  const frame = FRAMES[game.frame];

  const measure = useCallback(() => {
    const taro = taroRef.current;
    if (!taro) return;
    try {
      const q = taro.createSelectorQuery();
      q.select(".zc-window").boundingClientRect();
      q.select(".widget-body").boundingClientRect();
      q.exec((res: Array<{ left: number; top: number; width: number; height: number } | null>) => {
        const win = res?.[0];
        const body = res?.[1];
        if (win && win.width > 0 && win.height > 0) winRectRef.current = win;
        if (body && body.height > 0) setTall((prev) => (prev === body.height > 360 ? prev : body.height > 360));
      });
    } catch (error) {
      console.warn("[zelda-card] measure failed", error);
    }
  }, []);

  const tryPreloadMiniApps = useCallback(() => {
    if (miniAppPreloadAttemptedRef.current || !miniAppReadyRef.current || !miniAppShownRef.current) return;
    const taro = taroRef.current;
    if (!taro) return;
    miniAppPreloadAttemptedRef.current = true;
    if (miniAppPreloadAppList.length === 0) return;
    if (typeof taro?.preloadMiniApp !== "function") return;
    try {
      void Promise.resolve(taro.preloadMiniApp({ appList: miniAppPreloadAppList })).catch(() => undefined);
    } catch (error) {
      console.warn("[zelda-card] preload failed", error);
    }
  }, []);

  const loadGot = useCallback(() => {
    const taro = taroRef.current;
    if (!taro || gotLoadedRef.current) return;
    gotLoadedRef.current = true;
    try {
      const raw = taro.getStorageSync(STORAGE_KEY);
      const list = Array.isArray(raw) ? raw.filter((id: unknown) => typeof id === "string" && CHARS.some((c) => c.id === id)) : [];
      setGot(list);
      if (list.includes(current.id)) setCurrent(pickChar(list));
    } catch (error) {
      console.warn("[zelda-card] read storage failed", error);
    }
  }, [current.id]);

  useCardTaro((taro) => {
    taroRef.current = taro;
    loadGot();
    if (!scratchAudioRef.current) {
      try {
        const a = taro.createInnerAudioContext();
        a.src = SOUNDS.scratch;
        a.volume = 0.9;
        a.onError((err: unknown) => console.warn("[zelda-card] scratch audio error", SOUNDS.scratch, err));
        scratchAudioRef.current = a;
        const b = taro.createInnerAudioContext();
        b.src = SOUNDS.chime;
        b.volume = 0.8;
        b.onError((err: unknown) => console.warn("[zelda-card] chime audio error", SOUNDS.chime, err));
        chimeAudioRef.current = b;
      } catch (error) {
        console.warn("[zelda-card] create audio failed", error);
      }
    }
    tryPreloadMiniApps();
  });

  useReady(() => {
    miniAppReadyRef.current = true;
    tryPreloadMiniApps();
    measure();
  });

  useDidShow(() => {
    miniAppShownRef.current = true;
    tryPreloadMiniApps();
    measure();
  });

  useDidHide(() => {
    scratchAudioRef.current?.stop();
    chimeAudioRef.current?.stop();
  });

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach(clearTimeout);
      scratchAudioRef.current?.destroy();
      chimeAudioRef.current?.destroy();
    };
  }, []);

  const later = (fn: () => void, ms: number) => {
    timersRef.current.push(setTimeout(fn, ms));
  };

  const play = (ref: typeof scratchAudioRef) => {
    const a = ref.current;
    if (!a) return;
    try {
      a.stop();
      a.play();
    } catch (error) {
      console.warn("[zelda-card] play failed", error);
    }
  };

  const reveal = (list: string[]) => {
    setPhase("revealed");
    setCleared(TILE_IDS);
    setFlash(true);
    later(() => setFlash(false), 950);
    play(chimeAudioRef);
    const isNew = !list.includes(current.id);
    setFresh(isNew);
    if (isNew) {
      const next = [...list, current.id];
      setGot(next);
      try {
        taroRef.current?.setStorageSync(STORAGE_KEY, next);
      } catch (error) {
        console.warn("[zelda-card] save storage failed", error);
      }
    }
  };

  const scratchAt = (event: unknown) => {
    if (phase !== "foil") return;
    const left = TILE_IDS.filter((i) => !cleared.includes(i));
    if (!left.length) return;
    let hit = -1;
    const p = readPoint(event);
    const rect = winRectRef.current;
    if (p && rect) {
      const cx = Math.floor(((p.x - rect.left) / rect.width) * COLS);
      const cy = Math.floor(((p.y - rect.top) / rect.height) * ROWS);
      if (cx >= 0 && cx < COLS && cy >= 0 && cy < ROWS) hit = cy * COLS + cx;
    }
    if (hit < 0 || cleared.includes(hit)) {
      if (p && rect && hit >= 0) {
        const near = neighbours(hit).filter((i) => !cleared.includes(i));
        hit = near.length ? near[Math.floor(Math.random() * near.length)] : left[Math.floor(Math.random() * left.length)];
      } else {
        hit = left[Math.floor(Math.random() * left.length)];
      }
    }
    const extra = neighbours(hit).filter((i) => !cleared.includes(i) && i !== hit);
    const add = [hit];
    if (extra.length) add.push(extra[Math.floor(Math.random() * extra.length)]);
    const next = [...cleared, ...add];
    setCleared(next);
    setHit((prev) => ({ tile: hit, key: (prev?.key ?? 0) + 1 }));
    play(scratchAudioRef);
    if (next.length >= REVEAL_AT) later(() => reveal(got), 260);
  };

  const again = () => {
    if (phase !== "revealed") return;
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
    setFlash(false);
    setCleared([]);
    setHit(null);
    setPhase("foil");
    setCurrent(pickChar(got.filter((id) => id !== current.id).concat(current.id)));
    later(measure, 60);
  };

  const openAlbum = () => {
    const taro = taroRef.current;
    if (!taro) return;
    const pick = phase === "revealed" ? current.id : "";
    const path = `pages/index/index?pick=${encodeURIComponent(pick)}&got=${encodeURIComponent(got.join(","))}`;
    navigateToMiniProgram(taro, { path })
      .then((res: unknown) => console.log("[zelda-card] open album", res))
      .catch((error: unknown) => console.error("[zelda-card] open album failed", error));
  };

  const revealed = phase === "revealed";
  const plateText = revealed ? current.name : "？？？";
  const progressText = `已刮开 ${Math.min(cleared.length, TILES)} / ${TILES} 块`;
  const albumText = `图鉴 ${got.length} / ${CHARS.length}`;
  const metaText = `${game.year}年发售的《${game.title}》里的角色`;
  const statusText = fresh ? "新卡片！已收进图鉴" : "之前刮到过，图鉴里已经有啦";
  const plateClass = `zc-plate${revealed ? " is-on" : ""}${frame.lightText ? " is-light" : ""}`;

  return (
    <View className="widget-root">
      <View className={tall ? "widget-body zc-body is-tall" : "widget-body zc-body"} __lynx_timing_flag="__lynx_timing_actual_fmp">
        <View className="zc-card" ariaLabel="刮刮卡，点中间的涂层刮开" onClick={scratchAt}>
          <View className="zc-plate-bg" style={{ backgroundColor: frame.plate }} />
          <View className="zc-window" style={{ backgroundColor: game.color }}>
            <View className="zc-window-glow" />
            <Image className="zc-art" src={current.img} mode="aspectFit" />
            {TILE_IDS.map((i) => (
              <View
                key={`${current.id}-${i}`}
                className={`zc-tile zc-tile-r${Math.floor(i / COLS)} zc-tile-c${i % COLS}${cleared.includes(i) ? " is-gone" : ""}`}
              >
                <Image
                  className={`zc-foil zc-foil-r${Math.floor(i / COLS)} zc-foil-c${i % COLS}`}
                  src={FOIL_URL}
                  mode="scaleToFill"
                />
              </View>
            ))}
            {!revealed ? <View className="zc-sheen" /> : null}
            {hit && !revealed ? (
              <View
                key={`hit-${hit.key}`}
                className={`zc-hit zc-tile-r${Math.floor(hit.tile / COLS)} zc-tile-c${hit.tile % COLS}`}
              />
            ) : null}
            <View className={`zc-burst${flash ? " is-go" : ""}`} />
          </View>
          <Image className="zc-frame" src={frame.url} mode="scaleToFill" />
          <View className={plateClass}>
            <Text className="zc-plate-text">{plateText}</Text>
          </View>
        </View>

        <View className="zc-side">
          {revealed ? (
            <View className="zc-info is-in">
              <Text className="zc-name">{current.name}</Text>
              <Text className="zc-en">{current.en}</Text>
              <View className="zc-rule" />
              <Text className="zc-meta">{metaText}</Text>
              <Text className="zc-desc">{current.desc}</Text>
              <Text className="zc-status">{statusText}</Text>
            </View>
          ) : (
            <View className="zc-info">
              <Text className="zc-kicker">THE LEGEND OF ZELDA</Text>
              <Text className="zc-prompt">刮开三角力量</Text>
              <Text className="zc-tip">点一下刮一块，刮开一半揭晓今天是谁</Text>
              <View className="zc-rule" />
              <Text className="zc-count">{`${progressText} · ${albumText}`}</Text>
            </View>
          )}
          <View className="zc-actions">
            {revealed ? (
              <View className="zc-btn zc-btn-ghost" onClick={again}>
                <Text className="zc-btn-text zc-btn-ghost-text">再刮一张</Text>
              </View>
            ) : null}
            <View className="zc-btn zc-btn-main" onClick={openAlbum}>
              <Text className="zc-btn-text">查看图鉴</Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}
