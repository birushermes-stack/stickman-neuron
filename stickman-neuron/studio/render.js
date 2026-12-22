const { chromium } = require('playwright-core');
const { execSync } = require('child_process');
const fs = require('fs'), path = require('path');
const plan = JSON.parse(fs.readFileSync(process.argv[2] || 'plan.json'));
const fps = plan.meta.fps || 30, total = Math.ceil(plan.meta.duration * fps);
(async () => {
  fs.mkdirSync('frames', { recursive: true });
  const b = await chromium.launch();
  const page = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await page.goto('file://' + path.resolve('studio.html'));
  await page.waitForFunction(() => window.__ready);
  for (let i = 0; i < total; i++) {
    await page.evaluate(t => window.__seek(t), i / fps);
    await page.screenshot({ path: `frames/f${String(i).padStart(4, '0')}.png` });
  }
  await b.close();
  const audio = plan.audio?.voice ? `-i ${plan.audio.voice} -map 1:a -c:a aac` : '';
  execSync(`ffmpeg -y -framerate ${fps} -i frames/f%04d.png ${audio} ` +
    `-c:v libx264 -pix_fmt yuv420p -vf scale=1080:1920 out.mp4`, { stdio: 'inherit' });
  console.log('✅ out.mp4 généré');
})();