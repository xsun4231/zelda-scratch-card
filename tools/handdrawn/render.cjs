const { chromium } = require('playwright');
(async () => {
  const { svgFor, C } = await import('/tmp/repo006/tools/handdrawn/draw.mjs');
  const ids = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(C);
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 600, height: 800 } });
  for (const [i, id] of ids.entries()) {
    await p.setContent(`<html><body style="margin:0;background:transparent">${svgFor(id, Object.keys(C).indexOf(id))}</body></html>`);
    await p.screenshot({ path: `/tmp/hd/png/${id}.png`, omitBackground: true, clip: { x: 0, y: 0, width: 600, height: 800 } });
  }
  await b.close(); console.log('rendered', ids.length);
})();
