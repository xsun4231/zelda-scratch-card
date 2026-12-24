(function () {
  const G = window.ZC.G, W = window.ZC.W, M = window.ZC.M, FR = window.ZC.FR, FRM = window.ZC.FRM
  const KEY = 'zelda-scratch-v1'
  const $ = id => document.getElementById(id)

  const ALL = []
  G.forEach(g => g.ch.forEach(c => ALL.push({ id: c[0], n: c[1], en: c[2], m: c[3], d: c[4], g: g })))
  const byId = {}
  ALL.forEach(c => { byId[c.id] = c })

  let got = [], cur = null, revealed = false
  const save = () => window.XHS.store(KEY, { got: got, cur: cur ? cur.id : null })

  /* ---------- 卡牌 ---------- */
  const fid = g => FRM[g.id] || 'eow'
  const frameSrc = k => './assets/frames/' + k + '.webp'
  const imgSrc = c => './assets/img/' + c.id + '.webp'
  const meta = c => c.g.y + '年发售的《' + c.g.t + '》'
  function shade(hex, a) {
    const n = parseInt(hex.slice(1), 16), f = v => Math.max(0, Math.min(255, v + a))
    return 'rgb(' + f(n >> 16) + ',' + f(n >> 8 & 255) + ',' + f(n & 255) + ')'
  }
  // 卡面底色；fallback 为真时补上文字和图标，图片加载失败时用
  function backdrop(c, fallback) {
    const a = c.g.c, gid = 'g' + (++backdrop.n)
    return '<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="' + gid + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + shade(a, 50) + '"/><stop offset="1" stop-color="' + shade(a, -60) + '"/></linearGradient></defs>' +
      '<rect width="400" height="300" fill="url(#' + gid + ')"/><g fill="none" stroke="#fff" stroke-opacity=".18"><circle cx="200" cy="150" r="120"/><circle cx="200" cy="150" r="95" stroke-dasharray="4 8"/><circle cx="200" cy="150" r="150"/></g>' +
      (fallback ? '<path transform="translate(140 90) scale(1.2)" d="' + M[c.m] + '" fill="#fff" fill-rule="evenodd" fill-opacity=".92"/>' : '') + '</svg>'
  }
  backdrop.n = 0
  // lazy：图片先放 data-src，进入可视范围再加载
  function artHtml(c, lazy) {
    return '<div class="art">' + backdrop(c) + '<img data-id="' + c.id + '" ' + (lazy ? 'data-src' : 'src') + '="' + imgSrc(c) + '" alt="' + c.n + '"></div>'
  }
  const plateCls = c => 'plate' + (c.n.length > 5 ? ' long' : '')
  function cardHtml(c, lazy) {
    const k = fid(c.g)
    return '<div class="fcard" data-g="' + k + '" style="--pl:' + FR[k] + '"><div class="plb"></div><div class="win">' + artHtml(c, lazy) + '</div><img class="frm" src="' + frameSrc(k) + '" alt=""><div class="' + plateCls(c) + '">' + c.n + '</div></div>'
  }
  // error 事件不冒泡，用捕获统一处理
  document.addEventListener('error', e => {
    const t = e.target
    if (!t || t.tagName !== 'IMG') return
    if (t.dataset.id && byId[t.dataset.id]) t.parentNode.innerHTML = backdrop(byId[t.dataset.id], true)
    else if (t.classList.contains('cover')) t.style.visibility = 'hidden'
  }, true)

  /* ---------- 刮刮卡 ---------- */
  const cv = $('foil'), ctx = cv.getContext('2d'), stage = $('stage')
  const probe = document.createElement('canvas'), pctx = probe.getContext('2d', { willReadFrequently: true })
  probe.width = 36; probe.height = 48
  let drawing = false, touched = false, last = null, moves = 0, t1 = 0, t2 = 0

  function fit() {
    const mid = $('mid')
    if (!mid.clientHeight) return
    const w = Math.floor(Math.min(340, mid.clientWidth * .84, (mid.clientHeight - 12) / 1.4016))
    stage.style.setProperty('--w', w + 'px')
    if (!revealed && !touched) paintFoil()
  }

  function paintFoil() {
    const w = cv.clientWidth, h = cv.clientHeight, d = Math.min(2, window.devicePixelRatio || 1)
    if (!w || !h) return
    cv.width = Math.round(w * d); cv.height = Math.round(h * d)
    ctx.setTransform(d, 0, 0, d, 0, 0)
    ctx.globalCompositeOperation = 'source-over'
    const gr = ctx.createLinearGradient(0, 0, w, h)
    gr.addColorStop(0, '#c9ccd6'); gr.addColorStop(.45, '#f4f5f9'); gr.addColorStop(.55, '#b6bac6'); gr.addColorStop(1, '#e2e4ea')
    ctx.fillStyle = gr; ctx.fillRect(0, 0, w, h)
    // 涂层图案：四芒星罗盘
    const star = (cx, cy, r, inner, turn) => {
      ctx.beginPath()
      for (let i = 0; i < 8; i++) {
        const a = turn + i * Math.PI / 4, q = i % 2 ? inner : r
        ctx[i ? 'lineTo' : 'moveTo'](cx + Math.sin(a) * q, cy - Math.cos(a) * q)
      }
      ctx.closePath()
    }
    ctx.fillStyle = 'rgba(110,116,138,.18)'
    for (let y = 22, r = 0; y < h + 20; y += 36, r++) for (let x = (r % 2) * 30 - 10; x < w + 20; x += 60) { star(x, y, 9, 3, 0); ctx.fill() }
    const cx = w / 2, cy = h * .42, sz = Math.min(w, h) * .5
    const halo = ctx.createRadialGradient(cx, cy, 0, cx, cy, sz * .95)
    halo.addColorStop(0, 'rgba(242,201,76,.5)'); halo.addColorStop(.45, 'rgba(242,201,76,.14)'); halo.addColorStop(1, 'rgba(242,201,76,0)')
    ctx.fillStyle = halo; ctx.fillRect(0, 0, w, h)
    const g = ctx.createLinearGradient(0, cy - sz * .44, 0, cy + sz * .44)
    g.addColorStop(0, '#fff3b0'); g.addColorStop(.45, '#f2c94c'); g.addColorStop(1, '#b8862b')
    ctx.shadowColor = 'rgba(90,60,10,.45)'; ctx.shadowBlur = 10; ctx.shadowOffsetY = 3
    ctx.lineJoin = 'round'; ctx.strokeStyle = '#7a5418'; ctx.lineWidth = 1.5; ctx.fillStyle = g
    star(cx, cy, sz * .3, sz * .1, Math.PI / 4); ctx.fill(); ctx.stroke()
    star(cx, cy, sz * .48, sz * .12, 0); ctx.fill(); ctx.stroke()
    ctx.shadowColor = 'rgba(0,0,0,0)'; ctx.shadowBlur = 0; ctx.shadowOffsetY = 0
    ctx.strokeStyle = 'rgba(184,134,43,.55)'; ctx.beginPath(); ctx.arc(cx, cy, sz * .38, 0, 7); ctx.stroke()
    ctx.textAlign = 'center'
    ctx.fillStyle = '#4a5068'; ctx.font = '900 ' + Math.round(w * .09) + 'px "Noto Serif SC",serif'; ctx.fillText('刮开看看', cx, cy + sz * .44 + w * .14)
    ctx.fillStyle = '#5d6478'; ctx.font = '500 ' + Math.max(10, Math.round(w * .05)) + 'px "Noto Serif SC",serif'; ctx.fillText('今天的你是哪位海拉鲁居民？', cx, cy + sz * .44 + w * .235)
    ctx.globalCompositeOperation = 'destination-out'; ctx.lineCap = ctx.lineJoin = 'round'; ctx.lineWidth = w * .19
    cv.classList.add('ready')
  }

  function newCard() {
    const left = ALL.filter(c => got.indexOf(c.id) < 0), pool = left.length ? left : ALL
    cur = pool[Math.floor(Math.random() * pool.length)]
    revealed = touched = drawing = false; moves = 0; last = null
    clearTimeout(t1); clearTimeout(t2)
    const k = fid(cur.g)
    stage.dataset.g = k
    stage.classList.remove('flash')
    stage.style.setProperty('--pl', FR[k])
    // 自定义属性里的相对地址在各浏览器里解析基准不一致，转成绝对地址再给 mask 用
    stage.style.setProperty('--fm', 'url("' + new URL(frameSrc(k), document.baseURI).href + '")')
    $('frm').src = frameSrc(k)
    $('face').innerHTML = artHtml(cur)
    $('plate').className = plateCls(cur); $('plate').textContent = ''
    $('desc').classList.remove('on'); $('desc').innerHTML = ''
    $('hint').classList.remove('off')
    $('burst').classList.remove('go')
    cv.classList.remove('done')
    $('skip').hidden = false
    $('again').hidden = $('save').hidden = $('note').hidden = true
    paintFoil()
    save()
  }

  function at(e) { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top] }
  function scratch(p) {
    const from = last || p
    window.SND.scratch(Math.hypot(p[0] - from[0], p[1] - from[1]))
    ctx.beginPath(); ctx.moveTo(from[0], from[1]); ctx.lineTo(p[0], p[1] + .01); ctx.stroke()
    last = p
    if (++moves % 8 === 0) check()
  }
  // 缩到 36×48 再数透明像素，比整张读回快得多
  function check() {
    pctx.clearRect(0, 0, 36, 48); pctx.drawImage(cv, 0, 0, 36, 48)
    const d = pctx.getImageData(0, 0, 36, 48).data
    let clear = 0
    for (let i = 3; i < d.length; i += 4) if (d[i] < 90) clear++
    if (clear / (36 * 48) > .5) reveal()
  }
  function reveal() {
    if (revealed || !cur) return
    revealed = true; drawing = false
    const c = cur, fresh = got.indexOf(c.id) < 0, b = $('burst')
    if (fresh) got.push(c.id)
    save()
    cv.classList.add('done')
    window.SND.chime()
    b.classList.remove('go'); stage.classList.remove('flash'); void b.offsetWidth
    b.classList.add('go'); stage.classList.add('flash')
    $('plate').textContent = c.n
    $('hint').classList.add('off')
    $('desc').innerHTML = '<small>' + (fresh ? '<b class="new">新卡片</b>' : '') + meta(c) + ' · <i class="en">' + c.en + '</i></small>' + c.d
    t1 = setTimeout(() => $('plate').classList.add('on'), 600)
    t2 = setTimeout(() => $('desc').classList.add('on'), 900)
    $('skip').hidden = true
    $('again').hidden = $('save').hidden = $('note').hidden = false
    count()
  }
  cv.addEventListener('pointerdown', e => {
    if (revealed || !cur) return
    window.SND.unlock()
    drawing = touched = true; last = null
    try { cv.setPointerCapture(e.pointerId) } catch (err) {}
    scratch(at(e))
  })
  cv.addEventListener('pointermove', e => { if (drawing) scratch(at(e)) });
  ['pointerup', 'pointercancel'].forEach(t => cv.addEventListener(t, () => { if (drawing) { drawing = false; check() } }))

  /* ---------- 图鉴 ---------- */
  let onlyGot = false, io = null
  const opened = g => ALL.filter(c => c.g === g && got.indexOf(c.id) >= 0)
  function count() { $('t-count').textContent = got.length }

  function renderAlbum() {
    $('prog').innerHTML = '已收集 <b>' + got.length + ' / ' + ALL.length + '</b>'
    $('bar').style.width = got.length / ALL.length * 100 + '%'
    $('f-all').classList.toggle('on', !onlyGot); $('f-got').classList.toggle('on', onlyGot)
    // 三列卡牌的宽度，左右边距各 16，列距 10
    $('wiki').style.setProperty('--w', Math.floor(($('app').clientWidth - 32 - 20) / 3) + 'px')
    const html = W.map(w => {
      const g = G.filter(x => x.id === w.id)[0]
      if (!g) return ''
      const mine = opened(g), left = g.ch.length - mine.length
      if (onlyGot && !mine.length) return ''
      return '<div class="game" style="--c:' + w.c + '"><div class="ghead"><img class="cover" data-src="./assets/img/cover-' + w.id + '.webp" alt=""><div class="gt"><h3>' + w.t + '</h3><div class="en">' + w.en + '</div>' +
        '<div class="m"><span>发售 ' + w.y + '</span><span>平台 ' + w.p + '</span></div><div class="m">销量 ' + w.s + '</div>' +
        '<div class="m"><b>卡片 ' + mine.length + ' / ' + g.ch.length + '</b> ' + (g.tmp ? '<span class="tag">临时蜡笔画</span>' : '') + '</div></div></div>' +
        '<p class="intro">' + w.i + '</p>' +
        (mine.length ? '<div class="cards">' + mine.map(c => '<button class="it" data-open="' + c.id + '">' + cardHtml(c, true) + '<h4>' + c.n + (revealed && c === cur ? '<span class="today">今日</span>' : '') + '</h4><p>' + c.d + '</p></button>').join('') + '</div>' : '') +
        (left && !onlyGot ? '<div class="left">还有 ' + left + ' 位没刮到</div><div class="locks">' + new Array(left + 1).join('<span class="lock">?</span>') + '</div>' : '') + '</div>'
    }).join('')
    $('wiki').innerHTML = html || '<p class="empty">还没有刮开任何卡片。回到刮卡页刮一张吧！</p>'
    const imgs = $('wiki').querySelectorAll('img[data-src]'), show = im => { im.src = im.dataset.src; im.removeAttribute('data-src') }
    if (io) io.disconnect()
    if (!window.IntersectionObserver) { Array.prototype.forEach.call(imgs, show); return }
    io = new IntersectionObserver(list => list.forEach(x => { if (x.isIntersecting) { io.unobserve(x.target); show(x.target) } }), { rootMargin: '400px 0px' })
    Array.prototype.forEach.call(imgs, im => io.observe(im))
  }
  function go(name) {
    ['scratch', 'album'].forEach(k => { $('page-' + k).classList.toggle('on', k === name); $('t-' + k).classList.toggle('on', k === name) })
    if (name === 'album') renderAlbum(); else fit()
  }
  $('t-scratch').addEventListener('click', () => go('scratch'))
  $('t-album').addEventListener('click', () => go('album'))
  $('f-all').addEventListener('click', () => { onlyGot = false; renderAlbum() })
  $('f-got').addEventListener('click', () => { onlyGot = true; renderAlbum() })

  /* ---------- 大图查看 ---------- */
  let viewing = null
  $('wiki').addEventListener('click', e => {
    const b = e.target.closest('[data-open]')
    if (!b) return
    viewing = byId[b.dataset.open]
    const w = Math.floor(Math.min(320, $('app').clientWidth * .76, ($('app').clientHeight - 250) / 1.4016))
    $('v-card').style.setProperty('--w', w + 'px')
    $('v-card').innerHTML = cardHtml(viewing)
    $('v-desc').innerHTML = '<small>' + meta(viewing) + ' · <i class="en">' + viewing.en + '</i></small>' + viewing.d
    $('viewer').hidden = false
  })
  $('v-close').addEventListener('click', () => { $('viewer').hidden = true })

  /* ---------- 分享图 ---------- */
  function loadImg(src) {
    return new Promise(ok => { const im = new Image(); im.onload = () => ok(im); im.onerror = () => ok(null); im.src = src })
  }
  function lines(x, text, max) {
    const out = ['']
    text.split('').forEach(ch => {
      const cur0 = out[out.length - 1]
      // 标点不放行首
      if (x.measureText(cur0 + ch).width > max && '，。、！？；：》”）'.indexOf(ch) < 0) out.push(ch); else out[out.length - 1] = cur0 + ch
    })
    return out
  }
  async function poster(c) {
    const k = fid(c.g), res = await Promise.all([loadImg(imgSrc(c)), loadImg(frameSrc(k)), document.fonts ? document.fonts.ready : null])
    const pic = res[0], frame = res[1], cvs = document.createElement('canvas'), x = cvs.getContext('2d')
    cvs.width = 1080; cvs.height = 1440
    const F = '"Noto Serif SC","Songti SC",serif'
    const bg = x.createLinearGradient(0, 0, 0, 1440)
    bg.addColorStop(0, '#0c1229'); bg.addColorStop(.6, '#25356b'); bg.addColorStop(1, '#5c4a7a')
    x.fillStyle = bg; x.fillRect(0, 0, 1080, 1440)
    x.fillStyle = '#fff'
    for (let i = 0; i < 90; i++) { x.globalAlpha = .25 + (i % 7) / 12; x.beginPath(); x.arc((i * 137.5) % 1080, (i * 211.3) % 1400, i % 5 ? 1.6 : 3, 0, 7); x.fill() }
    x.globalAlpha = 1; x.textAlign = 'center'; x.textBaseline = 'alphabetic'
    x.font = '900 58px ' + F; x.fillText('你今天是什么塞尔达？', 540, 112)
    // 卡牌
    const w = 640, h = w * 1.4016, L = (1080 - w) / 2, T = 156
    x.fillStyle = FR[k]; x.fillRect(L + w * .135, T + h * .797, w * .73, h * .09)
    const wx = L + w * .135, wy = T + h * .1, ww = w * .73, wh = h * .685
    const ag = x.createLinearGradient(wx, wy, wx + ww, wy + wh)
    ag.addColorStop(0, shade(c.g.c, 50)); ag.addColorStop(1, shade(c.g.c, -60))
    x.fillStyle = ag; x.fillRect(wx, wy, ww, wh)
    if (pic) {
      const s = Math.min(ww * .86 / pic.width, wh * .86 / pic.height)
      x.drawImage(pic, wx + (ww - pic.width * s) / 2, wy + (wh - pic.height * s) / 2, pic.width * s, pic.height * s)
    }
    if (frame) x.drawImage(frame, L, T, w, h)
    x.fillStyle = k === 'oot' || k === 'mm' ? '#fff' : '#2a1805'
    x.font = '900 ' + (c.n.length > 5 ? 42 : 50) + 'px ' + F; x.fillText(c.n, 540, T + h * .86)
    // 文字
    x.fillStyle = '#f2c94c'; x.font = '900 52px ' + F; x.fillText('今天我是 ' + c.n, 540, 1140)
    x.fillStyle = '#b8c2e3'; x.font = '500 30px ' + F; x.fillText(meta(c), 540, 1190)
    x.fillStyle = '#f3f1e8'; x.font = '500 34px ' + F
    lines(x, c.d, 860).slice(0, 3).forEach((s, i) => x.fillText(s, 540, 1250 + i * 48))
    x.fillStyle = 'rgba(255,255,255,.7)'; x.font = '500 26px ' + F; x.fillText('在小红书搜小工具「你今天是什么塞尔达」来刮一张', 540, 1410)
    return cvs.toDataURL('image/jpeg', .92)
  }

  let busy = false, toastT = 0
  function toast(s) { $('toast').textContent = s; $('toast').classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => $('toast').classList.remove('on'), 1800) }
  function preview(url, tip) { $('s-img').src = url; $('s-tip').textContent = tip; $('share').hidden = false }
  $('s-close').addEventListener('click', () => { $('share').hidden = true })
  async function share(c, kind) {
    if (busy || !c) return
    busy = true; toast('正在生成图片…')
    try {
      const url = await poster(c)
      if (kind === 'save') {
        const r = await window.XHS.saveImage(url)
        if (r === 'ok') toast('已保存到相册')
        else if (r === 'fail') toast('没有存成功，请检查相册权限')
        else preview(url, '当前环境不能直接存相册，长按图片可以保存')
      } else {
        const title = '今天我是' + c.n
        const body = '刮开银色涂层，刮到了' + meta(c) + '里的' + c.n + '。' + c.d + '\n在小红书搜小工具「你今天是什么塞尔达」，看看你今天是谁。\n#塞尔达传说 #你今天是什么塞尔达'
        const r = await window.XHS.postNote(url, title, body)
        if (r === 'unsupported') preview(url, '在小红书里会带着这张图打开发布页\n标题：' + title)
      }
      if ($('toast').textContent === '正在生成图片…') $('toast').classList.remove('on')
    } catch (e) { toast('图片没有生成成功，请再试一次') }
    busy = false
  }
  $('save').addEventListener('click', () => share(cur, 'save'))
  $('note').addEventListener('click', () => share(cur, 'note'))
  $('v-save').addEventListener('click', () => share(viewing, 'save'))
  $('v-note').addEventListener('click', () => share(viewing, 'note'))

  /* ---------- 启动 ---------- */
  $('again').addEventListener('click', newCard)
  $('skip').addEventListener('click', () => { window.SND.unlock(); reveal() })
  $('music').addEventListener('click', e => {
    const on = e.currentTarget.getAttribute('aria-pressed') !== 'true'
    e.currentTarget.setAttribute('aria-pressed', on)
    e.currentTarget.textContent = on ? '音乐 开' : '音乐 关'
    window.SND.music(on)
  })
  let stars = ''
  for (let i = 0; i < 70; i++) stars += '<circle cx="' + (i * 137.5) % 800 + '" cy="' + (i * 71.3) % 340 + '" r="' + (i % 5 ? .8 : 1.4) + '" opacity="' + (.3 + (i % 7) / 10) + '"/>'
  $('stars').innerHTML = stars
  window.addEventListener('resize', () => { fit(); if ($('page-album').classList.contains('on')) renderAlbum() })
  if (document.fonts) document.fonts.ready.then(() => { if (cur && !revealed && !touched) paintFoil() })
  window.XHS.load(KEY).then(s => {
    got = ((s && s.got) || []).filter((id, i, a) => byId[id] && a.indexOf(id) === i)
    count(); fit(); newCard()
  })
})()
