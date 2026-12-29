const add = (l, o) => Object.assign(TEXT[l], o);
add('ru', { namePh:'Как зовут существо?', becausePh:'Оно помогло, потому что…', because:'Оно помогло, потому что', won:'Получилось! Беда позади. Спасибо,', friend:'друг', twists:['Но от радости существо выросло выше домов!','Но праздничный салют разбудил кого-то огромного!','Но теперь все вокруг хотят такое же, и они копируются!','Но от счастья существо чихнуло и всё перемешало!'], end:'Конец', friends:'и друзья', play:'▶ Озвучить весь комикс' });
add('en', { namePh:'What is the creature called?', becausePh:'It helped because…', because:'It helped because', won:'It worked! The trouble is over. Thank you,', friend:'friend', twists:['But the creature was so happy it grew taller than the houses!','But the fireworks woke up someone huge!','But now everyone wants one, and it keeps copying itself!','But it sneezed with joy and mixed everything up!'], end:'The End', friends:'and friends', play:'▶ Play the whole comic' });
add('he', { namePh:'איך קוראים ליצור?', becausePh:'זה עזר כי…', because:'זה עזר כי', won:'הצלחנו! הבעיה נפתרה. תודה,', friend:'חבר', twists:['אבל מרוב שמחה היצור גדל מעל הבתים!','אבל הזיקוקים העירו מישהו ענקי!','אבל עכשיו כולם רוצים כזה, והוא משתכפל!','אבל הוא התעטש משמחה ובלבל הכול!'], end:'הסוף', friends:'וחברים', play:'▶ להשמיע את כל הקומיקס' });
const outcome = (h, twist) => `🎉 ${t('won')} ${h.art.name || t('friend')}!` + (twist === undefined ? '' : ' ' + t('twists')[twist]);

function theme(p){
  const s = p.ru.toLowerCase();
  const i = [/лес|дерев|дуб|черепах|улитк/, /подвод|океан|озер|корабл|остров|маяк/, /ущель|пропаст|сугроб|дракон|дирижаб/, /пустын|песчан/, /звезд|луна|инопланет|чёрную|черную|телескоп|гравитац/].findIndex(r => r.test(s));
  return i;
}
function village(c){
  c.fillStyle='#cdeeff'; c.fillRect(0,0,800,600); c.fillStyle='#8fd16f'; c.fillRect(0,450,800,150);
  [[20,'#f4a259'],[150,'#e76f51'],[540,'#e9c46a'],[670,'#8ab6d6']].forEach(([x,col]) => {
    c.fillStyle=col; c.fillRect(x,340,110,130); c.fillStyle='#8a4b38'; c.beginPath(); c.moveTo(x-10,340); c.lineTo(x+55,270); c.lineTo(x+120,340); c.fill();
    c.fillStyle='#fff6c9'; c.fillRect(x+38,375,34,34); });
}
const backdrop = (c, p) => { const n = theme(p); n < 0 ? village(c) : scene(c, n); };
const picture = src => new Promise(res => { if (!src) return res(null); const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = src; });
async function drawHero(c, h, x, y, w, ht){
  const img = await picture(h.art.cut || h.art.data); if (!img) return;
  const k = Math.min(w / img.width, ht / img.height);
  c.save(); if (!h.art.cut) c.globalCompositeOperation = 'multiply';
  c.drawImage(img, x + (w - img.width * k) / 2, y + ht - img.height * k, img.width * k, img.height * k); c.restore();
}
// текст по центру с переносом; возвращает следующую строку
function lines(c, text, y, size, color = '#2c2a29', width = 740){
  c.font = `bold ${size}px sans-serif`; c.fillStyle = color; c.textAlign = 'center'; c.direction = lang === 'he' ? 'rtl' : 'ltr';
  let line = '';
  for (const word of String(text).split(' ')) {
    if (line && c.measureText(line + ' ' + word).width > width) { c.fillText(line, 400, y); y += size * 1.25; line = word; }
    else line = line ? line + ' ' + word : word;
  }
  c.fillText(line, 400, y); return y + size * 1.4;
}
function sheet(){
  const k = document.createElement('canvas'); k.width = 800; k.height = 1080;
  const c = k.getContext('2d'); c.fillStyle = '#fffdf9'; c.fillRect(0,0,800,1080); return [k, c];
}
async function framePage(item){
  const [k, c] = sheet(), h = item.hybrids[0];
  lines(c, `${t('frame')} ${item.act}. ${tr(item.prompt)}`, 45, 26);
  c.save(); c.translate(0,180); backdrop(c, item.prompt); await drawHero(c, h, 150, 190, 500, 390);
  const rule = h.rule.data ?? t('honest');
  c.fillStyle = '#fff'; c.strokeStyle = '#2c2a29'; c.lineWidth = 4;
  c.beginPath(); c.rect(40,20,720,130); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(370,150); c.lineTo(400,195); c.lineTo(430,150); c.fill(); c.stroke();
  lines(c, rule, 65, 28, '#2c2a29', 680); c.restore();
  let y = 825;
  if (h.art.name) y = lines(c, h.art.name, y, 30, '#b23a48');
  if (item.but) y = lines(c, butText(item.but), y, 20, '#8a4fd8');
  if (item.answer) y = lines(c, `${t('solved')}: ${item.answer}`, y, 20, '#2b5876');
  if (h.art.because) y = lines(c, `${t('because')} ${h.art.because}`, y, 21);
  lines(c, item.alive ? outcome(h, item.twist) : t('failed'), y, 20, item.alive ? '#1f7a44' : '#b23a48');
  lines(c, `${t('authors')}: ${[h.art, h.audio, h.rule].map(a => a.author).filter(Boolean).join(', ')}`, 1060, 18, '#777');
  return k;
}
async function drawComic(data){
  const box = document.getElementById('comicContainer'), input = document.getElementById('comicTitle'), run = drawComic.run = (drawComic.run || 0) + 1;
  const first = data.history.map(i => i.hybrids[0].art.name).find(Boolean);
  const auto = first ? `${first} ${t('friends')}` : t('title');
  if (!input.value || input.value === input.dataset.auto) input.value = input.dataset.auto = auto;
  const all = data.history.map(i => i.hybrids[0]), last = data.history.at(-1);
  const parade = async (c, y) => { const n = all.length, cols = Math.min(n, 3), w = 780 / cols, ht = n > 3 ? 560 / Math.ceil(n / 3) : 460;
    for (let i = 0; i < n; i++) await drawHero(c, all[i], 10 + (i % cols) * w, y + Math.floor(i / cols) * ht, w - 10, ht - 10); };
  const page = async (end) => {
    const [k, c] = sheet();
    if (last) { c.save(); c.scale(1, 1.8); backdrop(c, (end ? last : data.history[0]).prompt); c.restore(); }
    await parade(c, 340);
    c.fillStyle = 'rgba(255,255,255,.9)'; c.fillRect(30,40,740,230);
    lines(c, end ? t('end') + ' 🎉' : input.value, 130, 52, '#b23a48', 700);
    if (end) for (let i = 0; i < 120; i++) { c.fillStyle = ['#e63946','#ffb703','#2a9d8f','#8e5cd9'][i % 4]; c.fillRect((i * 173) % 800, 280 + (i * 97) % 780, 12, 18); }
    else { c.fillStyle = '#fff'; c.fillRect(30,950,740,100); lines(c, `${t('creators')}: ${data.players.join(', ')}`, 990, 24); lines(c, new Date().toLocaleDateString(lang), 1030, 22); }
    return k;
  };
  const pages = [{ k: await page(false), say: input.value }];
  for (const item of data.history) { const h = item.hybrids[0];
    pages.push({ k: await framePage(item), audio: h.audio.data, say: [tr(item.prompt), h.art.name, h.rule.data ?? t('honest'), butText(item.but), item.answer && `${t('solved')}: ${item.answer}`, h.art.because && `${t('because')} ${h.art.because}`, item.alive ? outcome(h, item.twist) : t('failed')].filter(Boolean).join('. ') }); }
  if (last) pages.push(await awardsPage(data), { k: await page(true), say: t('end') });
  if (run !== drawComic.run) return;
  drawComic.pages = pages;
  box.innerHTML = pages.map(p => `<figure class="comic-panel"><img alt="${esc(p.say)}" src="${p.k.toDataURL('image/jpeg', .85)}">${p.audio ? `<audio controls src="${p.audio}" style="width:100%"></audio>` : ''}</figure>`).join('');
}
function downloadComicPNG(){
  const p = drawComic.pages; if (!p) return;
  const cols = Math.min(p.length, 3), k = document.createElement('canvas');
  k.width = cols * 820 + 20; k.height = Math.ceil(p.length / cols) * 1100 + 20;
  const c = k.getContext('2d'); c.fillStyle = '#2c2a29'; c.fillRect(0,0,k.width,k.height);
  p.forEach((x, i) => c.drawImage(x.k, 20 + (lang === 'he' ? cols - 1 - i % cols : i % cols) * 820, 20 + Math.floor(i / cols) * 1100));
  const a = document.createElement('a'); a.download = 'Echoes_of_Worlds_Comic.png'; a.href = k.toDataURL('image/png'); a.click();
}
async function playComic(){
  if (playComic.on) return; playComic.on = true;
  const figs = [...document.querySelectorAll('#comicContainer figure')];
  const wait = (start, max) => new Promise(done => { setTimeout(done, max); start(done); });
  for (let i = 0; i < figs.length; i++) {
    const p = drawComic.pages[i];
    figs[i].classList.add('zoom'); figs[i].scrollIntoView({ behavior: 'smooth', block: 'center' });
    await wait(done => { if (!window.speechSynthesis) return; const u = new SpeechSynthesisUtterance(p.say); u.lang = { en:'en-US', he:'he-IL', ru:'ru-RU' }[lang]; u.onend = done; speechSynthesis.speak(u); }, 2000 + p.say.length * 100);
    if (p.audio) await wait(done => { const a = new Audio(p.audio); a.onended = done; a.play().catch(done); }, 5000);
    figs[i].classList.remove('zoom');
  }
  playComic.on = false;
}
