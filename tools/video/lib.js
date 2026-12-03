/* أدوات إنتاج فيديوهات الشرح (تسجيل الشاشة + التعليق العربي). محمولة بين البيئات. */
const path = require('path'), fs = require('fs');
let chromium; try { chromium = require('playwright').chromium; } catch (e) { chromium = require('playwright-core').chromium; }

const REPO = path.resolve(__dirname, '..', '..');
const PUB = path.join(REPO, 'public');
const OUTDIR = path.join(REPO, 'docs', 'videos');
const TMP = path.join(__dirname, '.tmp');
const SIZE = { width: 1280, height: 720 };
const FFMPEG = process.env.FFMPEG || 'ffmpeg';
const MIME = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.ifc': 'text/plain' };
fs.mkdirSync(OUTDIR, { recursive: true }); fs.mkdirSync(TMP, { recursive: true });

function findChrome() {
  if (process.env.CHROME_PATH && fs.existsSync(process.env.CHROME_PATH)) return process.env.CHROME_PATH;
  const base = '/opt/pw-browsers';
  try {
    for (const d of fs.readdirSync(base)) {
      if (!/^chromium-\d+/.test(d)) continue;
      for (const sub of ['chrome-linux64/chrome', 'chrome-linux/chrome']) {
        const p = path.join(base, d, sub); if (fs.existsSync(p)) return p;
      }
    }
  } catch (e) {}
  return null; // playwright default
}
const CHROME = findChrome();

function serve(page) {
  return page.route('**/*', route => {
    let p = new URL(route.request().url()).pathname; if (p === '/' || p === '') p = '/index.html';
    const base = p.startsWith('/shared/') ? REPO : PUB; const file = path.join(base, p);
    if (fs.existsSync(file) && fs.statSync(file).isFile()) {
      let body = fs.readFileSync(file);
      if (p === '/index.html') body = body.toString().replace('<body>', '<body>\n<script>window.DEMO_MODE=true;sessionStorage.clear();if(!localStorage.getItem("__v")){localStorage.clear();localStorage.setItem("__v","1");localStorage.setItem("bassir-lang","ar");}</script>');
      return route.fulfill({ status: 200, headers: { 'content-type': MIME[path.extname(file).toLowerCase()] || 'application/octet-stream' }, body });
    }
    return route.fulfill({ status: 404, body: 'nf' });
  });
}

const ROLES = {
  owner: { user: ['owner', 'owner123'], roleAr: 'المالك', color: '#0b6b5e', intro: ['دليل استخدام «بصير — عيون المالك»', 'كيف يرى المالك مشروعه بالكامل من مكتبه'], outroLine: 'بصير — ترى مشروعك كما لو كنت فيه.' },
  owner_rep: { user: ['rep', 'rep123'], roleAr: 'ممثل المالك', color: '#1d4e89', intro: ['دليل استخدام النظام لممثل المالك', 'إدارة المشاريع والحسابات والمحفظة ومراقبة كل شيء'], outroLine: 'ممثل المالك — عين الإدارة على كل المشاريع.' },
  consultant: { user: ['consultant', 'consult123'], roleAr: 'الاستشاري', color: '#7a4ea8', intro: ['دليل استخدام النظام للاستشاري', 'المراجعة والاعتماد، المكتب الفني، إدارة الفريق والمقاولين'], outroLine: 'الاستشاري — مركز المراجعة والاعتماد والحوكمة.' },
  contractor: { user: ['cont-str', 'cont123'], roleAr: 'المقاول', color: '#b5651d', intro: ['دليل استخدام النظام للمقاول', 'رفع التقديمات، متابعة الإنجاز والتحصيل، وإدارة الفريق'], outroLine: 'المقاول — يرفع، يتابع، ويُحصّل بسرعة.' }
};

async function injectOverlay(page, roleAr, color) {
  await page.addStyleTag({ content: `
    #vcap{position:fixed;left:0;right:0;bottom:0;z-index:2147483000;direction:rtl;font-family:'Noto Naskh Arabic','Segoe UI',Tahoma,sans-serif;pointer-events:none;padding:14px 22px;display:flex;align-items:center;gap:14px;background:linear-gradient(0deg,rgba(6,20,18,.94),rgba(6,20,18,.78) 70%,rgba(6,20,18,0))}
    #vcap .chip{background:${color};color:#fff;font-weight:800;font-size:16px;padding:7px 15px;border-radius:30px;white-space:nowrap;box-shadow:0 2px 10px rgba(0,0,0,.4)}
    #vcap .txt{color:#fff;font-size:21px;font-weight:600;line-height:1.5;text-shadow:0 1px 4px rgba(0,0,0,.6)}
    #vcap .step{margin-inline-start:auto;color:#9fe6d8;font-size:14px;font-weight:700;white-space:nowrap}
    #vcard{position:fixed;inset:0;z-index:2147483600;direction:rtl;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;text-align:center;font-family:'Noto Naskh Arabic','Segoe UI',Tahoma,sans-serif;background:radial-gradient(circle at 50% 40%, ${color}, #061412 75%);color:#fff;opacity:0;transition:opacity .5s ease}
    #vcard.on{opacity:1}
    #vcard .eye{font-size:72px;filter:drop-shadow(0 4px 20px rgba(0,0,0,.5))}
    #vcard h1{font-size:40px;margin:0;font-weight:800}
    #vcard h2{font-size:22px;margin:0;font-weight:500;opacity:.92;max-width:900px}
    #vcard .role{background:rgba(255,255,255,.16);padding:8px 22px;border-radius:30px;font-size:20px;font-weight:700;margin-top:6px}
  `});
  await ensureOverlay(page, roleAr);
}
function ensureOverlay(page, roleAr) {
  return page.evaluate((roleAr) => {
    if (!document.getElementById('vcap')) {
      const c = document.createElement('div'); c.id = 'vcap';
      c.innerHTML = '<span class="chip">' + roleAr + '</span><span class="txt" id="vcap-t"></span><span class="step" id="vcap-s"></span>';
      document.documentElement.appendChild(c);
    }
  }, roleAr);
}
async function say(page, roleAr, text, step, ms) {
  await ensureOverlay(page, roleAr);
  await page.evaluate(({ text, step }) => { const t = document.getElementById('vcap-t'), s = document.getElementById('vcap-s'); if (t) t.textContent = text; if (s) s.textContent = step || ''; }, { text, step });
  await page.waitForTimeout(ms || 4200);
}
async function card(page, title, sub, role, ms) {
  await page.evaluate(({ title, sub, role }) => {
    let c = document.getElementById('vcard'); if (!c) { c = document.createElement('div'); c.id = 'vcard'; document.documentElement.appendChild(c); }
    c.innerHTML = '<div class="eye">👁</div><h1>' + title + '</h1>' + (sub ? '<h2>' + sub + '</h2>' : '') + (role ? '<div class="role">' + role + '</div>' : '');
    c.classList.add('on');
  }, { title, sub, role });
  await page.waitForTimeout(ms || 3200);
}
async function hideCard(page) {
  await page.evaluate(() => { const c = document.getElementById('vcard'); if (c) c.classList.remove('on'); });
  await page.waitForTimeout(650);
  await page.evaluate(() => { const c = document.getElementById('vcard'); if (c) c.remove(); });
}
async function nav(page, id) { try { await page.click('.sidebar .nav-item[data-page="' + id + '"]', { timeout: 8000 }); await page.waitForTimeout(700); return true; } catch (e) { return false; } }
async function clickTab(page, sel, idx) { try { const els = await page.$$('#page ' + sel); if (els[idx || 0]) { await els[idx || 0].click({ timeout: 2500 }); await page.waitForTimeout(600); } } catch (e) {} }
async function safeClick(page, sel) { try { const el = await page.$(sel); if (el) { await el.click({ timeout: 2500 }); await page.waitForTimeout(700); return true; } } catch (e) {} return false; }
async function closeModal(page) { try { await page.evaluate(() => { document.querySelectorAll('.modal-back').forEach(m => m.remove()); }); } catch (e) {} await page.waitForTimeout(300); }
async function scrollPage(page, y) { try { await page.evaluate((y) => { const el = document.querySelector('#page'); (el || window).scrollTo({ top: y, behavior: 'smooth' }); }, y); } catch (e) {} await page.waitForTimeout(900); }

module.exports = { chromium, serve, ROLES, SIZE, TMP, OUTDIR, CHROME, FFMPEG, REPO, injectOverlay, say, card, hideCard, nav, clickTab, safeClick, closeModal, scrollPage };
