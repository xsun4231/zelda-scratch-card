// 声音全部用 Web Audio 现场合成，不带音频文件。算法来自 card/index.html。
(function () {
  let AC = null, paper = null, paperStop = 0, timer = null, step = 0, nextT = 0, bgmOn = false
  const Ctx = window.AudioContext || window.webkitAudioContext
  function ac() {
    if (!Ctx) return null
    if (!AC) AC = new Ctx()
    if (AC.state !== 'running') AC.resume()
    return AC
  }
  const hz = m => 440 * Math.pow(2, (m - 69) / 12)
  function tone(m, t, len, type, vol) {
    const o = AC.createOscillator(), g = AC.createGain()
    o.type = type; o.frequency.value = hz(m)
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + len)
    o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + len + .05)
  }
  // 刮纸声：持续的摩擦噪声，音量跟随手指速度，停手即止
  function paperInit() {
    const n = AC.sampleRate * 2, b = AC.createBuffer(1, n, AC.sampleRate), d = b.getChannelData(0)
    let env = 0, tgt = .6, lp0 = 0, cnt = 0
    for (let i = 0; i < n; i++) {
      if (--cnt <= 0) { cnt = AC.sampleRate * (.004 + Math.random() * .018); tgt = .25 + Math.random() * .9 }
      env += (tgt - env) * .004
      const w = Math.random() * 2 - 1
      lp0 += (w - lp0) * .55
      let v = (w * .6 + lp0 * .4) * env
      if (Math.random() < .0009) v += (Math.random() < .5 ? -1 : 1) * (.6 + Math.random() * .6)
      d[i] = v
    }
    const src = AC.createBufferSource(), hp = AC.createBiquadFilter(), pk = AC.createBiquadFilter(), lp = AC.createBiquadFilter(), g = AC.createGain()
    src.buffer = b; src.loop = true
    hp.type = 'highpass'; hp.frequency.value = 700; hp.Q.value = .5
    pk.type = 'peaking'; pk.frequency.value = 2600; pk.Q.value = .8; pk.gain.value = 5
    lp.type = 'lowpass'; lp.frequency.value = 5200; lp.Q.value = .4
    g.gain.value = 0
    src.connect(hp); hp.connect(pk); pk.connect(lp); lp.connect(g); g.connect(AC.destination); src.start()
    paper = { g: g, pk: pk, lp: lp }
  }
  function scratch(dist) {
    if (!AC) return
    if (!paper) paperInit()
    const t = AC.currentTime, sp = Math.min(1, dist / 26)
    paper.g.gain.setTargetAtTime(.05 + .17 * sp, t, .015)
    paper.lp.frequency.setTargetAtTime(3600 + 3400 * sp, t, .03)
    paper.pk.frequency.setTargetAtTime(2000 + 1600 * sp + Math.random() * 300, t, .03)
    clearTimeout(paperStop)
    paperStop = setTimeout(() => paper.g.gain.setTargetAtTime(0, AC.currentTime, .03), 70)
  }
  function chime() {
    if (!ac()) return
    const t = AC.currentTime;
    [74, 78, 81, 86, 90].forEach((m, i) => tone(m, t + i * .09, .9, 'sine', .09))
  }
  const prog = [[62, 66, 69, 74], [59, 62, 66, 71], [55, 59, 62, 67], [57, 61, 64, 69]], pat = [0, 1, 2, 3, 2, 1, 2, 3]
  const melody = [78, 76, 74, 76, 78, 81, 78, null, 76, 74, 71, 74, 76, null, 74, null, 74, 76, 78, 79, 78, 76, 74, 71, 73, 74, 76, null, 69, null, null, null]
  function sched() {
    while (nextT < AC.currentTime + .6) {
      const ch = prog[Math.floor(step / 8) % 4], m = melody[step % 32]
      tone(ch[pat[step % 8]] - 12, nextT, .5, 'triangle', .05)
      if (step % 8 === 0) tone(ch[0] - 24, nextT, 2.2, 'sine', .06)
      if (m && Math.floor(step / 32) % 2 === 1) tone(m, nextT, .45, 'square', .018)
      step++; nextT += .28
    }
  }
  function music(on) {
    bgmOn = on
    clearInterval(timer)
    if (on && ac()) { nextT = AC.currentTime + .1; timer = setInterval(sched, 150) }
  }
  // 切到后台就停，回来再接着放
  document.addEventListener('visibilitychange', () => {
    if (!AC) return
    if (document.hidden) { clearInterval(timer); AC.suspend() }
    else { AC.resume(); if (bgmOn) music(true) }
  })
  window.SND = { unlock: ac, scratch: scratch, chime: chime, music: music }
})()
