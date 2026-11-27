const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');

function readText(relPath) {
  return fs.readFileSync(path.join(ROOT, relPath), 'utf8');
}

function readBytes(relPath) {
  return fs.readFileSync(path.join(ROOT, relPath));
}

function countLines(content) {
  return content.split(/\r?\n/).length;
}

const failures = [];
function check(label, condition, detail) {
  console.log(`${condition ? 'PASS' : 'FAIL'} | ${label}${detail ? ` (${detail})` : ''}`);
  if (!condition) failures.push(`${label}${detail ? `: ${detail}` : ''}`);
}

const html = readText('index.html');
const tokensCss = readText('styles/tokens.css');
const mainCss = readText('styles/main.css');
const appJs = readText('scripts/app.js');
const readme = readText('README.md');

console.log('--- PORTFOLIO INTEGRITY, SECURITY & ASSET AUDIT ---');

// 1. Source file maintainability ceiling (< 800 lines)
check('index.html < 800 lines', countLines(html) < 800, `${countLines(html)} lines`);
check('styles/tokens.css < 800 lines', countLines(tokensCss) < 800, `${countLines(tokensCss)} lines`);
check('styles/main.css < 800 lines', countLines(mainCss) < 800, `${countLines(mainCss)} lines`);
check('scripts/app.js < 800 lines', countLines(appJs) < 800, `${countLines(appJs)} lines`);

// 2. Binary PNG verification (og.png 1200x630 and assets/zerobox-preview.png)
const pngSig = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const ogBuf = readBytes('og.png');
const ogIsPng = ogBuf.subarray(0, 8).equals(pngSig);
const ogW = ogIsPng ? ogBuf.readUInt32BE(16) : 0;
const ogH = ogIsPng ? ogBuf.readUInt32BE(20) : 0;
check('og.png is valid binary 1200x630 PNG', ogIsPng && ogW === 1200 && ogH === 630, `${ogW}x${ogH}, ${ogBuf.length}B`);

const zbBuf = readBytes('assets/zerobox-preview.png');
const zbIsPng = zbBuf.subarray(0, 8).equals(pngSig);
const zbW = zbIsPng ? zbBuf.readUInt32BE(16) : 0;
const zbH = zbIsPng ? zbBuf.readUInt32BE(20) : 0;
check('assets/zerobox-preview.png is valid binary PNG', zbIsPng && zbW >= 1280 && zbH >= 760, `${zbW}x${zbH}, ${zbBuf.length}B`);

// 3. Strict CSP & XSS hygiene
check('Strict CSP meta present', /http-equiv="Content-Security-Policy"/.test(html) && html.includes("script-src 'self'"));
check('Zero inline style="..." attributes in index.html', !/\sstyle="/i.test(html));
const inlineScripts = (html.match(/<script(?![^>]*(?:\bsrc=|type="application\/ld\+json"))[^>]*>/gi) || []).length;
check('Zero executable inline <script> blocks', inlineScripts === 0, `${inlineScripts} found`);
check('Zero innerHTML/outerHTML/eval/document.write/console.log in app.js', !/\b(innerHTML|outerHTML|insertAdjacentHTML|eval\s*\(|new\s+Function|document\.write|console\.log)\b/.test(appJs));
check('Zero el.style writes in app.js', !/\.style\./.test(appJs));
check('Zero transition: all in CSS', !/transition\s*:\s*all\b/i.test(mainCss + tokensCss));
check('Zero url("data: in CSS', !/url\(\s*["']?data:/i.test(mainCss + tokensCss));
check('overflow-x: clip on html & body', /html\s*\{[\s\S]*?overflow-x\s*:\s*clip/.test(mainCss) && /body\s*\{[\s\S]*?overflow-x\s*:\s*clip/.test(mainCss));
check(':focus-visible and prefers-reduced-motion defined', mainCss.includes(':focus-visible') && mainCss.includes('prefers-reduced-motion'));

// 4. Link security & relative resume.pdf
const blankLinks = html.match(/<a\b[^>]*target="_blank"[^>]*>/gi) || [];
const unsafeBlank = blankLinks.filter((tag) => !/rel="[^"]*noopener[^"]*noreferrer[^"]*"/i.test(tag));
check('All target="_blank" links enforce rel="noopener noreferrer"', unsafeBlank.length === 0, `${blankLinks.length} links checked`);
check('No hardcoded production resume.pdf URL in index.html', !html.includes('https://0xdnd.github.io/resume.pdf'));
check('Relative resume.pdf link present', html.includes('href="resume.pdf"'));

// 5. Verified content & structural invariants
const tableRows = (html.match(/<tbody>[\s\S]*?<\/tbody>/i)?.[0].match(/<tr>/g) || []).length;
check('Exactly 4 CTF/SOC semantic table rows', tableRows === 4, `${tableRows} rows`);

const webCount = (html.match(/data-module-cat="web"/g) || []).length;
const netCount = (html.match(/data-module-cat="netpentest"/g) || []).length;
const coreCount = (html.match(/data-module-cat="core"/g) || []).length;
const totalModules = webCount + netCount + coreCount;
check('Exactly 32 verified HTB Academy modules (15/10/7)', totalModules === 32 && webCount === 15 && netCount === 10 && coreCount === 7, `${totalModules} (${webCount}/${netCount}/${coreCount})`);

const zonePanels = ['israel', 'fortigate', 'siem', 'usa'].every((z) => html.includes(`data-zone-panel="${z}"`));
check('All 4 ITQ topology zone panels present', zonePanels);

check('Required branding, drawers & metrics present', [
  'data-theme="light"',
  '20,000+',
  '650',
  '60+',
  'ITQ College',
  'Cyber Security Implementer',
  'Israel Defense Forces (IDF)',
  'Defender by',
  'Breaks things',
  'out of curiosity.',
  'id="htb-transcript"',
  'id="itq-lab-details"',
  'https://formspree.io/f/mzeplzva',
  'name="_gotcha"'
].every((token) => html.includes(token)));

// 6. Strictly forbidden strings & PII leak check
const combinedPublic = `${html}\n${readme}\n${appJs}`;
const forbiddenChecks = [
  ['Israel Ministry of Defense', /Israel Ministry of Defense/i],
  ['Standalone MoD', /\bMoD\b/],
  ['Phone PII (054-912-0911)', /054-912-0911/],
  ['Email PII (danieldayan2512@gmail.com)', /danieldayan2512@gmail\.com/i],
  ['Kerberoasting Replication typo', /Kerberoasting Replication/i],
  ['Stale #writeups anchor', /#writeups/i],
  ['Stale writeups section ID', /id="writeups"/i],
  ['Numbered template eyebrows (01 // .. 06 //)', /0[1-6]\s*\/\//]
];
for (const [label, regex] of forbiddenChecks) {
  check(`Forbidden absent: ${label}`, !regex.test(combinedPublic));
}

check('README.md synced to 20,000+ visitors & #labs', readme.includes('20,000+') && readme.includes('#labs') && !readme.includes('#ctf'));

if (failures.length > 0) {
  console.error(`\nAUDIT FAILED (${failures.length} issue(s)):\n- ${failures.join('\n- ')}`);
  process.exit(1);
}
console.log('\nAUDIT PASSED: 100% OF INTEGRITY, SECURITY, AND ASSET CHECKS GREEN.');
