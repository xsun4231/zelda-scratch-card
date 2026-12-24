// 小红书容器能力适配（存储、存相册、发笔记）。写法沿用 004-hyrule-quiz 的 zelda-quiz/src/utils/xhs.js。
// 契约：https://miniapp-sandbox.xiaohongshu.com/minitool/doc 。普通浏览器里没有 window.xhs，走降级。
(function () {
  function tool() { return (window.xhs && window.xhs.miniTool) || null }
  function has(name) { const m = tool(); return !!m && typeof m[name] === 'function' }

  // buildVersion 末 3 位是编译序号；取不到时为 null（版本未知），不能当成低版本
  function readVersion(opt) {
    const v = opt && opt.miniToolEnv && opt.miniToolEnv.buildVersion
    return /^[1-9]\d{6,}$/.test(String(v)) ? Math.floor(Number(v) / 1000) : null
  }
  let verP = null
  function version() {
    if (!verP) verP = (async function () {
      const sync = readVersion(window.xhs && window.xhs.launchOptions)
      if (sync !== null || !has('getLaunchOptions')) return sync
      try { return readVersion(await tool().getLaunchOptions()) } catch (e) { return null }
    })()
    return verP
  }

  // 9.46+ 用容器 Storage；确认是低版本才用 localStorage；容器里版本未知时只存在内存里
  let modeP = null
  function mode() {
    if (!modeP) modeP = (async function () {
      if (!tool()) return 'local'
      const v = await version()
      if (v === null) return 'none'
      if (v >= 9460) return has('setStorage') && has('getStorage') ? 'xhs' : 'none'
      return 'local'
    })()
    return modeP
  }
  async function load(key) {
    try {
      const m = await mode()
      if (m === 'none') return null
      const raw = m === 'xhs' ? (await tool().getStorage({ key: key }) || {}).data : window.localStorage.getItem(key)
      return raw ? JSON.parse(raw) : null // iOS 上不存在的 key 返回空串
    } catch (e) { return null }
  }
  async function store(key, value) {
    try {
      const m = await mode()
      const data = JSON.stringify(value)
      if (m === 'xhs') await tool().setStorage({ key: key, data: data })
      else if (m === 'local') window.localStorage.setItem(key, data)
      return m !== 'none'
    } catch (e) { return false }
  }

  async function toFile(dataUrl) {
    if (!has('writeTempFile')) return dataUrl
    try { return (await tool().writeTempFile({ data: dataUrl }) || {}).filePath || dataUrl } catch (e) { return dataUrl }
  }
  // 都返回 'ok' | 'unsupported' | 'fail'
  async function saveImage(dataUrl) {
    if (!has('saveImageToPhotosAlbum')) return 'unsupported'
    try {
      await tool().saveImageToPhotosAlbum({ filePath: await toFile(dataUrl) })
      return 'ok'
    } catch (e) { return 'fail' }
  }
  async function postNote(dataUrl, title, content) {
    if (!has('postNote')) return 'unsupported'
    try {
      await tool().postNote({
        title: title.slice(0, 20),
        content: content.slice(0, 1000),
        pageType: 'photo_publish',
        mediaInfo: { image_resources: [{ url: await toFile(dataUrl) }] }
      })
      return 'ok'
    } catch (e) { return 'fail' }
  }

  window.XHS = { load: load, store: store, saveImage: saveImage, postNote: postNote }
})()
