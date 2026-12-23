// node render.cjs                   -> out/video.mp4 (adds FILM.audio if it is set)
// node render.cjs --stills 2,8,15   -> out/sheet.jpg, a contact sheet to check before a full render
const { chromium } = require('playwright');
const { spawn, execFileSync } = require('node:child_process');
const { pathToFileURL } = require('node:url');
const path = require('node:path');
const fs = require('node:fs');

(async () => {
  const args = process.argv.slice(2);
  const stillsAt = args.indexOf('--stills');
  const argVal = name => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : null; };
  const outDir = path.join(__dirname, 'out');
  fs.mkdirSync(outDir, { recursive: true });

  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  page.on('pageerror', e => console.error('page error:', e.message));
  await page.goto(pathToFileURL(path.join(__dirname, 'index.html')).href + '?render=1');
  await page.evaluate(() => window.READY);
  const film = await page.evaluate(() => ({ duration: window.DURATION, fps: window.FPS, audio: window.FILM.audio || null }));
  const frame = async t => { await page.evaluate(s => window.seek(s), t); return page.screenshot({ type: 'jpeg', quality: 93 }); };

  if (stillsAt >= 0) {
    const times = String(args[stillsAt + 1] || '').split(',').map(Number).filter(n => !Number.isNaN(n));
    if (!times.length) throw new Error('Give times in seconds, for example: --stills 2,8,15');
    const files = [];
    for (const t of times) { const f = path.join(outDir, `still_${t}.jpg`); fs.writeFileSync(f, await frame(t)); files.push(f); }
    const cols = Math.min(times.length, 6);
    const inputs = files.flatMap(f => ['-i', f]);
    const scaled = files.map((_, i) => `[${i}]scale=360:640[v${i}]`).join(';');
    const layout = files.map((_, i) => `${(i % cols) * 360}_${Math.floor(i / cols) * 640}`).join('|');
    const graph = files.length > 1 ? `${scaled};${files.map((_, i) => `[v${i}]`).join('')}xstack=inputs=${files.length}:layout=${layout}:fill=black` : '[0]scale=360:640';
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...inputs, '-filter_complex', graph, path.join(outDir, 'sheet.jpg')]);
    console.log('wrote out/sheet.jpg at', times.join(', '), 's');
  } else {
    const out = argVal('--out') ? path.resolve(argVal('--out')) : path.join(outDir, 'video.mp4');
    fs.mkdirSync(path.dirname(out), { recursive: true });
    const total = Math.round(film.duration * film.fps);
    const from = Math.max(0, parseInt(argVal('--from') || '0', 10));
    const to = Math.min(total, parseInt(argVal('--to') || String(total), 10));
    const a = ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(film.fps), '-c:v', 'mjpeg', '-i', '-'];
    if (film.audio) a.push('-i', path.join(__dirname, film.audio));
    a.push('-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '19', '-movflags', '+faststart');
    if (film.audio) a.push('-c:a', 'aac', '-b:a', '192k', '-shortest');
    a.push(out);
    const ff = spawn('ffmpeg', a, { stdio: ['pipe', 'ignore', 'inherit'] });
    for (let i = from; i < to; i++) {
      const buf = await frame(i / film.fps);
      if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
      if (i % 150 === 0) console.log(`frame ${i}/${to}`);
    }
    ff.stdin.end();
    await new Promise(r => ff.on('close', r));
    console.log('wrote', out);
  }
  await browser.close();
})().catch(e => { console.error(e.message); process.exit(1); });
