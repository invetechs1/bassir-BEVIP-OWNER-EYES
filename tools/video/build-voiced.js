/* يعيد تسجيل فيديو الدور مع توقيت مشاهد مطابق لمقاطع الصوت، ثم يبني مسار الصوت ويدمجه.
   يتطلب أولًا توليد الصوت في tools/video/audio/<role>/ (durations.json + a*.mp3).
   تشغيل:  ROLE=owner node tools/video/build-voiced.js
   المخرجات: docs/videos/Bassir-Guide-<role>-voiced.mp4 */
const path = require('path'), fs = require('fs'), { execFileSync } = require('child_process');
const L = require('./lib.js');
const NAR = JSON.parse(fs.readFileSync(path.join(__dirname, 'narration.json'), 'utf8'));
const ROLE = process.env.ROLE;
if (!L.ROLES[ROLE]) { console.error('bad ROLE (owner|owner_rep|consultant|contractor)'); process.exit(1); }
const R = L.ROLES[ROLE];
const AUD = path.join(__dirname, 'audio', ROLE);
const durs = JSON.parse(fs.readFileSync(path.join(AUD, 'durations.json'), 'utf8'));
const scenes = NAR[ROLE].filter(s => s.text);
const BUF = 0.7;

async function doAct(page, act) {
  if (!act) return;
  const k = act[0];
  if (k === 'floor') await L.clickTab(page, '[data-floor]', act[1]);
  else if (k === 'disc') await L.clickTab(page, '[data-disc]', act[1]);
  else if (k === 'zone') await L.safeClick(page, '#page [data-zone]');
  else if (k === 'sel') await L.safeClick(page, act[1]);
  else if (k === 'tab') { await L.clickTab(page, act[1], act[2]); if (act[3] === 'atab0') await L.clickTab(page, '[data-atab]', 0); }
}

(async () => {
  const launchOpts = { args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--hide-scrollbars'] };
  if (L.CHROME) launchOpts.executablePath = L.CHROME;
  const browser = await L.chromium.launch(launchOpts);
  const context = await browser.newContext({ viewport: L.SIZE, recordVideo: { dir: L.TMP, size: L.SIZE }, deviceScaleFactor: 1 });
  const page = await context.newPage();
  page.on('dialog', d => d.accept());
  await L.serve(page);
  await page.goto('http://bassir.test/', { waitUntil: 'networkidle' });
  await page.fill('#lg-user', R.user[0]); await page.fill('#lg-pass', R.user[1]); await page.click('#lg-go');
  await page.waitForSelector('.sidebar .nav-item', { timeout: 12000 });
  await page.waitForTimeout(400);
  await L.injectOverlay(page, R.roleAr, R.color);

  const t0 = Date.now();
  const timeline = [];
  let prevPage = null;
  for (let i = 0; i < scenes.length; i++) {
    const sc = scenes[i];
    // الصوت قد يكون وُلّد في بيئة أخرى بمسار مطلق مختلف — نحلّه محليًا بالاسم داخل مجلد الدور
    let clip = durs[i].file;
    if (!fs.existsSync(clip)) clip = path.join(AUD, path.basename(durs[i].file));
    if (!fs.existsSync(clip)) clip = path.join(AUD, 'a' + String(i).padStart(2, '0') + '.wav');
    const clipDur = durs[i].dur;
    if (sc.step === 'افتتاح') await L.card(page, R.intro[0], R.intro[1], R.roleAr, 50);
    if (sc.page && sc.page !== prevPage) { await L.nav(page, sc.page); prevPage = sc.page; }
    if (sc.act) await doAct(page, sc.act);
    if (sc.step === 'خاتمة') await L.card(page, 'بصير — عيون المالك', R.outroLine, R.roleAr, 50);
    const start = (Date.now() - t0) / 1000;
    timeline.push({ start, clip, clipDur });
    if (sc.step === 'افتتاح' || sc.step === 'خاتمة') {
      await page.waitForTimeout(Math.round((clipDur + BUF) * 1000));
      if (sc.step === 'افتتاح') await L.hideCard(page);
    } else {
      await L.say(page, R.roleAr, sc.text, sc.step, Math.round((clipDur + BUF) * 1000));
    }
    if (sc.act && (sc.act[0] === 'sel' || sc.act[0] === 'zone')) await L.closeModal(page);
  }
  await page.waitForTimeout(300);
  await context.close();
  const webm = await page.video().path();
  await browser.close();

  const inputs = []; const filters = [];
  timeline.forEach((t, idx) => { inputs.push('-i', t.clip); filters.push('[' + idx + ':a]adelay=' + Math.round(t.start * 1000) + '|' + Math.round(t.start * 1000) + '[a' + idx + ']'); });
  const mixIns = timeline.map((_, idx) => '[a' + idx + ']').join('');
  const filterComplex = filters.join(';') + ';' + mixIns + 'amix=inputs=' + timeline.length + ':normalize=0:dropout_transition=0[aout]';
  const voice = path.join(L.TMP, ROLE + '-voice.m4a');
  execFileSync(L.FFMPEG, ['-y', ...inputs, '-filter_complex', filterComplex, '-map', '[aout]', '-c:a', 'aac', '-b:a', '160k', voice], { stdio: 'inherit' });

  const out = path.join(L.OUTDIR, 'Bassir-Guide-' + ROLE + '-voiced.mp4');
  execFileSync(L.FFMPEG, ['-y', '-i', webm, '-i', voice,
    '-vf', 'scale=1280:720:force_original_aspect_ratio=decrease,pad=1280:720:(ow-iw)/2:(oh-ih)/2,fps=30,format=yuv420p',
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '23', '-c:a', 'aac', '-b:a', '160k',
    '-map', '0:v:0', '-map', '1:a:0', '-shortest', '-movflags', '+faststart', out], { stdio: 'inherit' });
  console.log('DONE ' + out + ' (' + Math.round(fs.statSync(out).size / 1024) + ' KB)');
})().catch(e => { console.error('FAIL', e); process.exit(1); });
