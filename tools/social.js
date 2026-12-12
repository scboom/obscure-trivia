const fs = require('fs');
const { chromium } = require('playwright');
const [,, texPath, outDir] = process.argv;
const T = JSON.parse(fs.readFileSync(texPath, 'utf8'));
const MONO = 'data:font/woff2;base64,' + fs.readFileSync(require('path').join(require('path').dirname(texPath), 'fonts', 'Monocraft.woff2')).toString('base64');
const EMBLEM = 'data:image/svg+xml;base64,' + fs.readFileSync(outDir + '/hearthstone/emblem.svg').toString('base64');
const VINYL = 'data:image/svg+xml;base64,' + fs.readFileSync(outDir + '/music/vinyl.svg').toString('base64');
const SHEEP = 'data:image/png;base64,' + fs.readFileSync(outDir + '/minecraft/sheep.png').toString('base64');
const PEELY = 'data:image/png;base64,' + fs.readFileSync(outDir + '/fortnite/peely.png').toString('base64');
const CROWN = 'data:image/svg+xml;base64,' + fs.readFileSync(outDir + '/clash-royale/crown.svg').toString('base64');
const PAW = 'data:image/svg+xml;base64,' + fs.readFileSync(outDir + '/animals/paw.svg').toString('base64');
const HOOK = 'data:image/svg+xml;base64,' + fs.readFileSync(outDir + '/dead-by-daylight/hook.svg').toString('base64');
const T100 = 'data:image/svg+xml;base64,' + fs.readFileSync(outDir + '/top-100-games/icon.svg').toString('base64');
const EARTH = 'data:image/jpeg;base64,' + fs.readFileSync(require('path').join(require('path').dirname(texPath), 'world', 'earth-social.jpg')).toString('base64');
const fonts = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,800&family=Abril+Fatface&family=Pixelify+Sans:wght@700&family=Libre+Franklin:wght@500;800&family=Fredoka:wght@700&family=Lexend:wght@400&family=Bungee&family=Plus+Jakarta+Sans:wght@600&family=Eater&family=Spectral:wght@600;700&family=Titan+One&family=Baloo+2:wght@600&family=Inter:wght@500;700&family=Bree+Serif&family=Outfit:wght@500;800&family=Oswald:wght@700&family=Lilita+One&family=Rubik:wght@500&family=Chakra+Petch:ital,wght@1,700&family=Titillium+Web:wght@600&family=Unbounded:wght@700&family=DM+Sans:wght@500&family=Anton&family=Nunito:wght@700&display=swap">';
const base = '@font-face{font-family:Monocraft;src:url(' + MONO + ')}html,body{margin:0;width:1200px;height:630px;overflow:hidden}body{box-sizing:border-box;padding:70px 80px;display:flex;flex-direction:column;justify-content:flex-end;gap:22px;font-family:Inter,system-ui,sans-serif}';
const pages = {
  'hub': `<style>${base}body{background:radial-gradient(ellipse at 20% -10%,#2a2636 0%,transparent 55%),#121117;color:#f2efe6;justify-content:center}
    .mark{width:84px;height:84px;border-radius:20px;background:#f2efe6;color:#121117;display:grid;place-items:center;font:800 56px 'Bricolage Grotesque';transform:rotate(-6deg)}
    h1{font:800 104px/1 'Bricolage Grotesque',sans-serif;letter-spacing:-.03em;margin:0}p{font-size:34px;color:#a7a3b5;margin:0}
    .tiles{display:flex;gap:18px}.t{height:70px;padding:0 26px;display:flex;align-items:center;font-size:28px;font-weight:700}
    .hs{border-radius:14px;background:url(${EMBLEM}) right 10px center/auto 76% no-repeat,radial-gradient(circle at 85% 20%,rgba(255,196,96,.45),transparent 50%),linear-gradient(180deg,#4b2e19,#2a190e);padding-right:70px!important;color:#f6e7cf;font-family:'Bree Serif';font-weight:400;box-shadow:inset 0 0 0 1px rgba(232,180,80,.5)}
    .fb{border-radius:10px;background:repeating-linear-gradient(90deg,#1d6a35 0 20px,#22783c 20px 40px);color:#fff;font-family:Oswald,sans-serif;text-transform:uppercase}
    .gk{border-radius:999px;background:linear-gradient(90deg,#123f8a,#2f7fd0);color:#fff;font-family:Outfit,sans-serif;font-weight:800}
    .mc{background:linear-gradient(180deg,#70b540,#4a8627);image-rendering:pixelated;color:#fff;font-family:Monocraft;text-shadow:2px 2px 0 #1f1f1f;box-shadow:inset 0 0 0 3px #0f0f10}
    .wb{border-radius:14px;background:linear-gradient(115deg,#ff8a78 0 50%,#6d9bff 50% 100%);color:#1b1b2f;font-family:'Lilita One';font-weight:400;border:3px solid #1b1b2f}
    .cr{border-radius:10px;background:linear-gradient(100deg,#202227 0 74%,#e10600 74% 84%,#202227 84% 88%,#f3f4f6 88% 92%,#202227 92%);color:#fff;font-family:'Chakra Petch';font-style:italic;font-weight:700;text-transform:uppercase}
    .mu{border-radius:14px;background:radial-gradient(ellipse at 0% 0%,rgba(255,79,163,.55),transparent 65%),linear-gradient(180deg,#2a1650,#160d2c);color:#fff;font-family:Unbounded;font-weight:700;box-shadow:inset 0 0 0 1px rgba(255,122,192,.5)}
    .fn{border-radius:12px;background:linear-gradient(180deg,#4b95ff,#2a6cf0 55%,#3b2bb8);color:#fff;font-family:Anton;font-weight:400;text-transform:uppercase;letter-spacing:.02em;box-shadow:inset 0 0 0 2px rgba(255,226,58,.7)}
    .roy{border-radius:14px;background:radial-gradient(circle at 90% 10%,rgba(255,201,40,.45),transparent 50%),linear-gradient(180deg,#2a5fd6,#163d99);color:#fff;font-family:'Titan One';font-weight:400;box-shadow:inset 0 0 0 3px rgba(255,201,40,.8)}
    .dbd{border-radius:10px;background:radial-gradient(circle at 90% 10%,rgba(200,22,30,.5),transparent 55%),linear-gradient(180deg,#24151a,#0c0a0b);color:#ece6dd;font-family:Eater,serif;font-weight:400;letter-spacing:.03em;box-shadow:inset 0 0 0 2px rgba(222,36,44,.75)}
    .an{border-radius:14px;background:radial-gradient(ellipse at 0% 0%,rgba(140,210,100,.45),transparent 65%),linear-gradient(180deg,#1d5139,#0e2a1e);color:#f4f1e6;font-family:Fredoka,sans-serif;font-weight:700;box-shadow:inset 0 0 0 2px rgba(255,178,56,.6)}
    .odd{border-radius:14px;background:linear-gradient(180deg,#24204a,#131129);color:#f3f1ff;font-family:Bungee,sans-serif;font-weight:400;box-shadow:inset 0 0 0 2px rgba(55,214,195,.6)}
    .tl{border-radius:10px;background:linear-gradient(180deg,#f8f0dc,#efe1c2);color:#2e2414;font-family:'Abril Fatface',serif;font-weight:400;box-shadow:inset 0 0 0 2px #b5452b}
    .tiles{flex-wrap:wrap;max-width:1080px;gap:14px!important}.t{height:62px!important;font-size:25px!important}</style>
    <div class="mark">?</div><h1>Obscure Trivia</h1><p>Trivia for the details only real players know.</p>
    <div class="tiles"><div class="t gk">General Knowledge</div><div class="t hs">Hearthstone Battlegrounds</div><div class="t mc">Minecraft</div><div class="t fn">OG Fortnite</div><div class="t roy">Clash Royale</div><div class="t dbd">Dead by Daylight</div><div class="t an">Animals</div><div class="t odd">Odd One Out</div><div class="t tl">Timeline</div><div class="t fb">Football</div><div class="t cr">Cars</div><div class="t mu">Music</div><div class="t wb">This or That</div></div>`,
  'hearthstone': `<style>${base}body{background:radial-gradient(circle at 84% 26%,rgba(255,196,96,.5) 0,rgba(255,150,50,.18) 22%,transparent 46%),radial-gradient(ellipse at 8% 115%,rgba(255,120,40,.25),transparent 55%),repeating-linear-gradient(180deg,transparent 0 102px,rgba(0,0,0,.22) 102px 106px),linear-gradient(180deg,#4b2e19,#301d10 55%,#1b100a);color:#f6e7cf;box-shadow:inset 0 0 0 3px rgba(232,180,80,.45)}
    .coin{background:url(${EMBLEM}) center/100% 100% !important;filter:drop-shadow(0 0 40px rgba(255,170,70,.55));position:absolute;top:60px;right:100px;box-shadow:inset 0 -5px 0 rgba(0,0,0,.25),0 0 0 10px rgba(232,180,80,.16),0 0 80px rgba(255,180,80,.6);width:250px;height:250px;font-size:84px!important;border-radius:50%;display:grid;place-items:center;background:radial-gradient(circle at 35% 30%,#fff3c4 0 12%,#e8b450 38%,#a8721f 100%);color:#2a1b08;font:400 64px 'Bree Serif'}
    h1{font:400 92px/1.02 'Bree Serif',serif;margin:0}p{font-size:34px;color:#e3cfb2;margin:0}.by{font:800 26px 'Bricolage Grotesque';color:#e8b450;letter-spacing:.02em}</style>
    <div class="coin"></div><h1>Hearthstone Battlegrounds Quiz</h1><p>20 questions · solo or party mode</p><div class="by">OBSCURE TRIVIA</div>`,
  'general-knowledge': `<style>${base}body{background:linear-gradient(90deg,rgba(5,10,24,.85) 0%,rgba(5,10,24,.35) 55%,rgba(5,10,24,0) 75%),url(${EARTH}) center/cover;color:#f2f7ff;justify-content:center}
    h1{font:800 96px/1 Outfit,sans-serif;margin:0;letter-spacing:-.02em;max-width:9ch}p{font-size:34px;margin:0;color:#cfe0f5}
    .by{font:800 26px 'Bricolage Grotesque';color:#8edbff;letter-spacing:.02em}</style>
    <h1>General Knowledge Quiz</h1><p>20 questions · solo or party</p><div class="by">OBSCURE TRIVIA</div>`,
  'football': `<style>${base}body{background:linear-gradient(180deg,rgba(0,0,0,0) 20%,rgba(4,18,9,.85)),radial-gradient(circle at 78% 42%,transparent 0 120px,rgba(255,255,255,.6) 121px 126px,transparent 127px),linear-gradient(90deg,transparent calc(78% - 3px),rgba(255,255,255,.6) calc(78% - 3px) calc(78% + 3px),transparent calc(78% + 3px)),repeating-linear-gradient(90deg,#1d6a35 0 80px,#22783c 80px 160px);color:#fff}
    h1{font:700 120px/1 Oswald,sans-serif;margin:0;text-transform:uppercase;letter-spacing:.01em}p{font-size:34px;margin:0}
    .by{font:800 26px 'Bricolage Grotesque';color:#ffd84a;letter-spacing:.02em}</style>
    <h1>Football Quiz</h1><p>Premier League · World Cup · 20 questions · solo or party</p><div class="by">OBSCURE TRIVIA</div>`,
  'this-or-that': `<style>${base}body{background:radial-gradient(circle,rgba(27,27,47,.12) 2px,transparent 2.6px) 0 0/28px 28px,linear-gradient(115deg,#ffb4a6 0 50%,#a9c4ff 50% 100%);color:#1b1b2f;justify-content:center}
    .vs{position:absolute;bottom:80px;right:110px;width:170px;height:170px;border-radius:50%;background:#1b1b2f;color:#ffcd29;display:grid;place-items:center;font:400 76px 'Lilita One';transform:rotate(-8deg);box-shadow:10px 10px 0 #c2410c}
    h1{font:400 128px/1 'Lilita One',sans-serif;margin:0}p{font:500 34px Rubik,sans-serif;margin:0;max-width:20ch}
    .by{font:800 26px 'Bricolage Grotesque';color:#1b1b2f;letter-spacing:.02em}</style>
    <div class="vs">VS</div><h1>This or That</h1><p>Two things go head to head. Pick the right one.</p><div class="by">OBSCURE TRIVIA</div>`,
  'cars': `<style>${base}body{background:radial-gradient(ellipse at 30% -10%,rgba(225,6,0,.45),transparent 60%),linear-gradient(100deg,transparent 0 70%,#e10600 70% 77%,transparent 77% 79.5%,#f3f4f6 79.5% 82%,transparent 82%),linear-gradient(45deg,#111215 25%,transparent 25%,transparent 75%,#111215 75%) 0 0/16px 16px,linear-gradient(45deg,#111215 25%,transparent 25%,transparent 75%,#111215 75%) 8px 8px/16px 16px,linear-gradient(#202227,#16171a);color:#fff}
    h1{font:italic 700 132px/1 'Chakra Petch',sans-serif;margin:0;text-transform:uppercase;letter-spacing:.01em}p{font:600 36px 'Titillium Web',sans-serif;margin:0;color:#d4d7dd}
    .by{font:800 26px 'Bricolage Grotesque';color:#ff5a4d;letter-spacing:.02em}</style>
    <h1>Car Quiz</h1><p>Horsepower · top speeds · badges · 20 questions · solo or party</p><div class="by">OBSCURE TRIVIA</div>`,
  'music': `<style>${base}body{background:url(${VINYL}) right 90px top 50px/auto 52% no-repeat,radial-gradient(ellipse 60% 80% at 0% -10%,rgba(255,79,163,.55),transparent 60%),radial-gradient(ellipse 60% 80% at 100% 0%,rgba(77,227,255,.35),transparent 55%),linear-gradient(180deg,#2a1650,#160d2c 60%,#0e0a1c);color:#fff}
    h1{font:700 110px/1 Unbounded,sans-serif;margin:0;letter-spacing:-.02em}p{font:500 34px 'DM Sans',sans-serif;margin:0;color:#ddd2f5}
    .by{font:800 26px 'Bricolage Grotesque';color:#ff8ac6;letter-spacing:.02em}</style>
    <h1>Music Quiz</h1><p>Hits from the 60s to now · 20 questions · solo or party</p><div class="by">OBSCURE TRIVIA</div>`,
  'fortnite': `<style>${base}body{background:url(${PEELY}) right 130px top 40px/auto 86% no-repeat,radial-gradient(circle at 72% 40%,transparent 38%,rgba(136,52,240,.4) 60%,rgba(80,20,180,.9) 100%),linear-gradient(180deg,rgba(10,20,80,0) 35%,rgba(10,20,80,.7) 100%),linear-gradient(180deg,#4b95ff 0%,#2a6cf0 55%,#3b2bb8 100%);color:#fff;box-shadow:inset 0 0 0 4px rgba(255,226,58,.6)}
    h1{font:400 120px/.98 Anton,Impact,sans-serif;margin:0;text-transform:uppercase;letter-spacing:.02em;text-shadow:0 6px 0 rgba(10,20,80,.45);max-width:680px}p{font:700 34px Nunito,sans-serif;margin:0;color:#e6ecff;max-width:24ch}
    .by{font:800 26px 'Bricolage Grotesque';color:#ffe23a;letter-spacing:.02em}</style>
    <h1>OG Fortnite Quiz</h1><p>Chapter 1 only · Season 1 to Season X · 20 questions · solo or party</p><div class="by">OBSCURE TRIVIA</div>`,
  'clash-royale': `<style>${base}body{background:url(${CROWN}) right 90px top 64px/auto 50% no-repeat,radial-gradient(ellipse at 80% 10%,rgba(255,201,40,.4),transparent 40%),radial-gradient(ellipse at 0% 100%,rgba(230,74,216,.3),transparent 45%),linear-gradient(180deg,#2a5fd6,#163d99 55%,#0b1f5c);color:#fff;box-shadow:inset 0 0 0 10px #ffc928,inset 0 0 0 18px rgba(10,28,82,.6)}
    h1{font:400 108px/1.02 'Titan One',sans-serif;margin:0;max-width:7ch;text-shadow:0 6px 0 rgba(6,16,60,.6)}p{font:600 34px 'Baloo 2',sans-serif;margin:0;color:#dce5ff;max-width:26ch}
    .by{font:400 26px 'Titan One';color:#ffc928;letter-spacing:.04em}</style>
    <h1>Clash Royale Quiz</h1><p>Elixir, rarities, arenas, Evolutions, Heroes and Champions</p><div class="by">OBSCURE TRIVIA</div>`,
  'dead-by-daylight': `<style>${base}body{background:url(${HOOK}) right 110px top 60px/auto 62% no-repeat,radial-gradient(ellipse 50% 40% at 15% 112%,rgba(200,205,212,.3),transparent 70%),radial-gradient(ellipse 50% 36% at 75% 110%,rgba(200,205,212,.24),transparent 70%),radial-gradient(circle at 80% 18%,rgba(200,22,30,.55),transparent 42%),linear-gradient(180deg,#24151a,#140e11 55%,#0c0a0b);color:#ece6dd;box-shadow:inset 0 0 0 3px rgba(222,36,44,.6),inset 0 0 120px rgba(0,0,0,.7)}
    h1{font:400 78px/1.08 Eater,serif;margin:0;max-width:680px;letter-spacing:.03em;text-shadow:0 0 30px rgba(200,22,30,.6),0 6px 0 rgba(0,0,0,.7)}p{font:600 34px Spectral,serif;margin:0;color:#cfc5bb;max-width:26ch}
    .by{font:700 26px Spectral,serif;color:#ff6166;letter-spacing:.12em}</style>
    <h1>Dead by Daylight Quiz</h1><p>Killers, Survivors, perks and lore · 20 questions · solo or party</p><div class="by">OBSCURE TRIVIA</div>`,
  'animals': `<style>${base}body{background:url(${PAW}) right 110px top 70px/auto 52% no-repeat,radial-gradient(ellipse 60% 70% at 0% 0%,rgba(140,210,100,.4),transparent 60%),radial-gradient(circle at 82% 22%,rgba(255,190,70,.35),transparent 42%),linear-gradient(180deg,#1d5139,#143a29 55%,#0e2a1e);color:#f4f1e6;box-shadow:inset 0 0 0 3px rgba(255,178,56,.5)}
    h1{font:700 112px/1.02 Fredoka,sans-serif;margin:0}p{font:400 34px Lexend,sans-serif;margin:0;color:#d5e3d0;max-width:24ch}
    .by{font:700 26px Fredoka,sans-serif;color:#ffc861;letter-spacing:.06em}</style>
    <h1>Animals Quiz</h1><p>Baby names, records, amazing bodies, breeds · 20 questions · solo or party</p><div class="by">OBSCURE TRIVIA</div>`,
  'odd-one-out': `<style>${base}body{background:radial-gradient(ellipse 60% 60% at 100% 0%,rgba(255,107,91,.32),transparent 60%),radial-gradient(ellipse 60% 60% at 0% 100%,rgba(55,214,195,.25),transparent 60%),linear-gradient(180deg,#24204a,#1a1738 60%,#131129);color:#f3f1ff}
    .g{position:absolute;top:70px;right:110px;display:grid;grid-template-columns:150px 150px;gap:30px}.g i{width:150px;height:150px;border-radius:50%;background:#37d6c3;box-shadow:0 0 40px rgba(55,214,195,.4)}
    .g b{width:0;height:0;margin:6px auto 0;border-left:82px solid transparent;border-right:82px solid transparent;border-bottom:142px solid #ff6b5b;filter:drop-shadow(0 0 26px rgba(255,107,91,.5))}
    h1{font:400 92px/1.05 Bungee,sans-serif;margin:0;max-width:7ch}p{font:600 34px 'Plus Jakarta Sans',sans-serif;margin:0;color:#d6d2f5;max-width:22ch}
    .by{font:400 26px Bungee,sans-serif;color:#ff8c7f;letter-spacing:.04em}</style>
    <div class="g"><i></i><i></i><i></i><b></b></div><h1>Odd One Out</h1><p>Spot the one that doesn't belong · 20 rounds · solo or party</p><div class="by">OBSCURE TRIVIA</div>`,
  'top-100-games': `<style>${base}body{background:url(${T100}) right 90px top 70px/auto 46% no-repeat,linear-gradient(rgba(255,255,255,.035) 1px,transparent 1px) 0 0/12px 12px,linear-gradient(90deg,rgba(255,255,255,.035) 1px,transparent 1px) 0 0/12px 12px,radial-gradient(circle at 82% 20%,rgba(62,232,255,.35),transparent 45%),radial-gradient(ellipse 55% 50% at 6% 110%,rgba(255,79,216,.35),transparent 70%),linear-gradient(180deg,#1f1947,#151132 60%,#0f0c24);color:#eeecff;box-shadow:inset 0 0 0 3px rgba(62,232,255,.5)}
    h1{font:700 116px/1 'Pixelify Sans',monospace;margin:0;text-shadow:6px 6px 0 rgba(255,79,216,.6)}p{font:500 34px Outfit,sans-serif;margin:0;color:#c9c4ee;max-width:28ch}
    .by{font:700 28px 'Pixelify Sans',monospace;color:#ffd23f;letter-spacing:.06em}</style>
    <h1>Top 100 Games</h1><p>Three best-sellers each round: which sold the most? · 20 rounds · solo or party</p><div class="by">OBSCURE TRIVIA</div>`,
  'timeline': `<style>${base}body{background:repeating-linear-gradient(0deg,rgba(122,74,36,.05) 0 1px,transparent 1px 34px),linear-gradient(180deg,#f8f0dc,#efe1c2);color:#2e2414;box-shadow:inset 0 0 0 3px #d9c7a2}
    .line{position:absolute;top:130px;right:100px;width:420px;height:8px;border-radius:4px;background:linear-gradient(90deg,#b5452b,#e2a33a);display:flex;justify-content:space-between;align-items:center}
    .line i{width:38px;height:38px;border-radius:50%;background:#fffaf0;border:7px solid #b5452b;box-sizing:border-box}.line i:nth-child(2),.line i:nth-child(4){transform:translateY(-40px)}
    h1{font:400 128px/1 'Abril Fatface',serif;margin:0}p{font:500 34px 'Libre Franklin',sans-serif;margin:0;color:#5d4a2f;max-width:26ch}
    .by{font:800 26px 'Libre Franklin',sans-serif;color:#9c3820;letter-spacing:.12em}</style>
    <div class="line"><i></i><i></i><i></i><i></i></div><h1>Timeline</h1><p>Which came first? Put history in order · 20 rounds · solo or party</p><div class="by">OBSCURE TRIVIA</div>`,
  'minecraft': `<style>${base}body{background:linear-gradient(180deg,rgba(0,0,0,0) 50%,rgba(14,34,8,.6)),url(${SHEEP}) right 80px top 40px/auto 44% no-repeat,repeating-conic-gradient(rgba(255,255,255,.05) 0 25%,rgba(0,0,0,0) 0 50%) 0 0/52px 52px,linear-gradient(180deg,#70b540,#5b9d32 60%,#4a8627);color:#fff}
    h1{font:400 110px/1 Monocraft,monospace;margin:0;text-shadow:6px 6px 0 #1f1f1f}p{font-size:34px;margin:0;text-shadow:2px 2px 0 #000}
    .by{font:800 26px 'Bricolage Grotesque';color:#7ad155;letter-spacing:.02em;text-shadow:2px 2px 0 #000}</style>
    <h1>Minecraft Quiz</h1><p>Bedrock Edition · 20 questions · solo or party</p><div class="by">OBSCURE TRIVIA</div>`,
};
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
  for (const [name, body] of Object.entries(pages)) {
    await p.setContent('<!doctype html><meta charset="utf-8">' + fonts + body, { waitUntil: 'load', timeout: 15000 }).catch(() => {});
    await p.waitForTimeout(600);
    const out = name === 'hub' ? `${outDir}/social.png` : `${outDir}/${name}/social.png`;
    await p.screenshot({ path: out, type: 'png' });
    console.log('wrote', out);
  }
  await b.close();
})();
