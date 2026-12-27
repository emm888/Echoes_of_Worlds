add('ru', { hard:'Испытание! Как существо справится?', answerPh:'Мы придумали…', done:'Готово', solved:'А потом', awards:'Награды', a:['Самое громкое существо','Самое неожиданное правило','Самое доброе объяснение','Самый смелый художник','Главный фантазёр','Душа команды','Лучший помощник','Капитан идей'], zoo:'🦕 Зоопарк миров: позови старого друга на помощь', zooBack:'Из зоопарка пришёл старый друг!', coming:'придёт в следующем акте', ob:['А если пойдёт дождь?','А если все вдруг уснут?','А если поднимется сильный ветер?','А если погаснет свет?','А если помощников станет сто?','А если нельзя шуметь?'] });
add('en', { hard:'Challenge! How will the creature cope?', answerPh:'Our idea is…', done:'Done', solved:'And then', awards:'Awards', a:['Loudest creature','Most surprising rule','Kindest explanation','Bravest artist','Chief dreamer','Heart of the team','Best helper','Captain of ideas'], zoo:'🦕 Zoo of worlds: call an old friend to help', zooBack:'An old friend came from the zoo!', coming:'will come in the next act', ob:['What if it starts to rain?','What if everyone falls asleep?','What if a strong wind blows?','What if the lights go out?','What if there are suddenly a hundred helpers?','What if no noise is allowed?'] });
add('he', { hard:'אתגר! איך היצור יסתדר?', answerPh:'הרעיון שלנו…', done:'סיימנו', solved:'ואז', awards:'פרסים', a:['היצור הכי רועש','החוק הכי מפתיע','ההסבר הכי טוב לב','הצייר הכי אמיץ','אלוף הדמיון','לב הקבוצה','העוזר הטוב ביותר','קפטן הרעיונות'], zoo:'🦕 גן החיות של העולמות: קראו לחבר ותיק לעזרה', zooBack:'חבר ותיק הגיע מגן החיות!', coming:'יגיע במערכה הבאה', ob:['ומה אם יתחיל לרדת גשם?','ומה אם כולם יירדמו?','ומה אם תנשוב רוח חזקה?','ומה אם האור יכבה?','ומה אם יהיו פתאום מאה עוזרים?','ומה אם אסור להרעיש?'] });

// громкость по кусочкам в 50 мс
async function envelope(src){
  try {
    const ctx = new OfflineAudioContext(1, 1, 44100);
    const buf = await ctx.decodeAudioData(await (await fetch(src)).arrayBuffer()), d = buf.getChannelData(0), step = Math.round(buf.sampleRate / 20), out = [];
    for (let i = 0; i < d.length; i += step) { let s = 0; const part = d.subarray(i, i + step); part.forEach(v => s += v * v); out.push(Math.sqrt(s / part.length)); }
    return out;
  } catch (e) { return []; }
}
// существо «говорит»: рот и размер в такт звуку
async function talk(audio, art){
  const env = await envelope(audio.src), peak = Math.max(...env, .01);
  const tick = () => {
    const img = document.querySelector('#hybridsContainer .art-img'), level = audio.paused || audio.ended ? 0 : (env[Math.floor(audio.currentTime * 20)] || 0) / peak;
    if (img) { img.style.scale = `1 ${1 + level * .12}`; if (art.happy) img.src = level > .35 ? art.data : art.happy; }
    if (!audio.paused && !audio.ended) requestAnimationFrame(tick);
  };
  tick();
}
async function awardsPage(data){
  const acts = data.history.map(i => i.hybrids[0]), left = [...data.players], won = [];
  let loud = null, max = 0;
  for (const h of acts) if (h.audio.data) { const v = Math.max(0, ...await envelope(h.audio.data)); if (v > max) { max = v; loud = h.audio.author; } }
  const longest = (part, field) => acts.map(h => h[part]).filter(x => x[field] && left.includes(x.author)).sort((a, b) => b[field].length - a[field].length)[0]?.author;
  const give = (n, who) => { const i = left.indexOf(who); if (i >= 0) { left.splice(i, 1); won.push([who, n]); } };
  give(0, loud); give(1, longest('rule', 'data')); give(2, longest('art', 'because')); give(3, acts.map(h => h.art.author).find(a => left.includes(a)));
  left.forEach((who, i) => won.push([who, 4 + i % 4]));
  const [k, c] = sheet();
  let y = lines(c, `🏆 ${t('awards')}`, 110, 52, '#b23a48'), size = Math.min(30, 330 / won.length);
  for (const [who, n] of won) y = lines(c, `${who}: ${t('a')[n]}`, y + size / 2, size);
  return { k, say: `${t('awards')}. ` + won.map(([who, n]) => `${who}: ${t('a')[n]}`).join('. ') };
}

// зоопарк: хранится в браузере общего экрана
const zooList = () => { try { return JSON.parse(localStorage.getItem('zoo')) || []; } catch (e) { return []; } };
function zooSave(history){
  let list = zooList();
  for (const { hybrids: [h] } of history) if (h.art.name && h.art.data) list = [{ name: h.art.name, art: h.art.data, cut: h.art.cut, rule: h.rule.data }, ...list.filter(z => z.name !== h.art.name)];
  for (list = list.slice(0, 12); list.length; list.pop()) try { localStorage.setItem('zoo', JSON.stringify(list)); return; } catch (e) {}
}
