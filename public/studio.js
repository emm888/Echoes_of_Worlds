// Мастерская игрока: части тела, рисование и звуки без микрофона
(function(){
  const $ = id => document.getElementById(id);
  const W = 800, H = 600;
  const COLORS = ['#231d52','#e8453c','#ff9a2e','#ffd23f','#2fae60','#2b8ae2','#8a4fd8','#f072b6'];
  const L = {
    en: { guest:'🔁 Put the returned creature on the picture', gBig:'➕ Bigger', gSmall:'➖ Smaller', gOff:'✕ Remove it', gMove:'✋ Move it', gHint:'Drag it with your finger', build:'🧩 Build from parts', draw:'✏️ Draw', random:'🎲 Surprise creature', cats:['Body','Eyes','Mouth','On the head','Arms and wings','Legs','Tail'], thin:'Thin', thick:'Thick', fill:'Fill', eraser:'Eraser', undo:'↩ Undo', redo:'↪ Redo', clear:'Clear', body:'Body colour', pen:'Brush colour', orMake:'🎵 Or make a melody without the microphone', sounds:['Squeak','Boom','Chime','Purr','Bubble','Growl'], play:'▶ Listen', del:'⌫ Remove last', sendMel:'Send melody', quiet:'Tap the sounds, up to 8' },
    he: { guest:'🔁 להוסיף את היצור שחזר לציור', gBig:'➕ להגדיל', gSmall:'➖ להקטין', gOff:'✕ להסיר אותו', gMove:'✋ להזיז אותו', gHint:'גררו אותו עם האצבע', build:'🧩 להרכיב מחלקים', draw:'✏️ לצייר', random:'🎲 יצור בהפתעה', cats:['גוף','עיניים','פה','על הראש','ידיים וכנפיים','רגליים','זנב'], thin:'דק', thick:'עבה', fill:'מילוי', eraser:'מחק', undo:'↩ ביטול', redo:'↪ החזרה', clear:'ניקוי', body:'צבע הגוף', pen:'צבע המכחול', orMake:'🎵 או להרכיב מנגינה בלי מיקרופון', sounds:['ציוץ','בום','צלצול','גרגור','בלופ','נהמה'], play:'▶ להקשיב', del:'⌫ להסיר את האחרון', sendMel:'שליחת המנגינה', quiet:'לחצו על צלילים, עד 8' },
    ru: { guest:'🔁 Поставить вернувшееся существо на картинку', gBig:'➕ Больше', gSmall:'➖ Меньше', gOff:'✕ Убрать его', gMove:'✋ Двигать его', gHint:'Перетащи его пальцем', build:'🧩 Собрать из частей', draw:'✏️ Рисовать', random:'🎲 Случайное существо', cats:['Тело','Глаза','Рот','На голове','Руки и крылья','Ноги','Хвост'], thin:'Тонкая', thick:'Толстая', fill:'Заливка', eraser:'Ластик', undo:'↩ Отменить', redo:'↪ Вернуть', clear:'Очистить', body:'Цвет тела', pen:'Цвет кисти', orMake:'🎵 Или составь мелодию без микрофона', sounds:['Писк','Бум','Звон','Мурр','Бульк','Рык'], play:'▶ Послушать', del:'⌫ Убрать последний', sendMel:'Отправить мелодию', quiet:'Нажимай на звуки, до 8' }
  };
  const tx = () => L[lang];
  document.head.insertAdjacentHTML('beforeend', `<style>
    #pad { width:100%; max-width:380px; height:auto; touch-action:none; }
    .row { display:flex; flex-wrap:wrap; gap:6px; justify-content:center; margin:6px 0; }
    .row button { width:auto; margin:0; padding:8px 11px; font-size:14px; background:#e2e6ea; color:#222; border:2px solid transparent; }
    .row button[aria-pressed=true] { border-color:#2b5876; background:#d0e3f0; }
    .row button.guestAdd { background:#eef3fb; border-color:#2b5876; font-weight:bold; }
    .row button.sw { width:34px; height:34px; border-radius:50%; padding:0; }
    .row button.sw[aria-pressed=true] { border-color:#111; box-shadow:0 0 0 2px #fff inset; }
    .row button.part { padding:2px; background:#fff; } .part canvas { display:block; width:72px; height:54px; border:0; }
    button:disabled { opacity:.4; }
  </style>`);

  const pad = $('pad'), view = pad.getContext('2d', { willReadFrequently:true });
  const ink = document.createElement('canvas'); ink.width = W; ink.height = H;
  const ix = ink.getContext('2d', { willReadFrequently:true });
  let parts, mode = 'build', cat = 'body', color = COLORS[0], size = 6, tool = 'pen', hist = [], pos = 0, inked = false, pid = null, last = null;
  let guest = null, guestImg = null, drag = null;
  const clone = p => ({ ...p, mouths:[...p.mouths] });
  const hasParts = () => CATS.some(k => parts[k] >= 0) || parts.mouths[0] >= 0;

  // существо: before = ждет ответа (удивленный рот), happy = ему поверили
  function compose(g, happy, clear){
    if (clear) g.clearRect(0, 0, W, H); else { g.fillStyle = '#fff'; g.fillRect(0, 0, W, H); }
    if (hasParts()) {
      const p = clone(parts), face = p.body >= 0 || p.eyes >= 0, chosen = p.mouths[0];
      if (face) p.mouths[0] = happy ? (chosen === 1 ? 1 : 0) : (chosen >= 0 ? chosen : 3);
      creature(g, p, 0, happy);
    }
    if (guest && guestImg) g.drawImage(guestImg, guest.x, guest.y, guestImg.width * guest.s, guestImg.height * guest.s);
    g.drawImage(ink, 0, 0);
  }
  // вырезка без белого фона, обрезанная по краям: так существо можно переносить на другие картинки
  function cutout(){
    const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d', { willReadFrequently:true });
    compose(g, false, true);
    const a = g.getImageData(0, 0, W, H).data; let x0 = W, y0 = H, x1 = -1, y1 = -1;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (a[(y*W+x)*4+3] > 20) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    if (x1 < 0) return null;
    const o = document.createElement('canvas'); o.width = x1 - x0 + 1; o.height = y1 - y0 + 1;
    o.getContext('2d').drawImage(c, -x0, -y0);
    return o.toDataURL('image/webp', .8);
  }
  function addGuest(){
    const img = new Image(), turn = queue[0];
    img.onload = () => {
      if (queue[0] !== turn || guest) return;
      guestImg = img; const s = Math.min(280 / img.width, 220 / img.height, 1);
      guest = { x: 20, y: H - img.height * s - 20, s }; if (mode === 'draw') tool = 'move'; commit();
    };
    img.src = legacy.cut;
  }
  function resize(k){
    const w = guestImg.width * guest.s, h = guestImg.height * guest.s, s = Math.max(.1, Math.min(3, guest.s * k));
    guest = { x: guest.x + (w - guestImg.width * s) / 2, y: guest.y + (h - guestImg.height * s) / 2, s }; commit();
  }
  const onGuest = ([x, y]) => guest && x >= guest.x && y >= guest.y && x <= guest.x + guestImg.width * guest.s && y <= guest.y + guestImg.height * guest.s;
  const paint = () => compose(view, false);
  function push(){ hist = hist.slice(0, pos + 1); hist.push({ img: ix.getImageData(0, 0, W, H), parts: clone(parts), inked, guest: guest && { ...guest } }); if (hist.length > 20) hist.shift(); pos = hist.length - 1; ui(); }
  function restore(){ const h = hist[pos]; ix.putImageData(h.img, 0, 0); parts = clone(h.parts); inked = h.inked; guest = h.guest && { ...h.guest }; paint(); ui(); }
  const commit = () => { paint(); push(); };

  function thumb(k, i){
    const c = document.createElement('canvas'); c.width = 160; c.height = 120; const g = c.getContext('2d');
    if (k === 'mouth' || k === 'eyes') g.setTransform(.5, 0, 0, .5, -120, 60 - (k === 'mouth' ? 355 : 265) * .5); else g.scale(.2, .2);
    const p = empty(); p.color = parts.color; p.mouths = [-1,-1,-1,-1,-1];
    if (k !== 'body') { g.globalAlpha = .18; creature(g, { ...p, body:0, color:'#665f94' }, 0, false); g.globalAlpha = 1; }
    if (i >= 0) { if (k === 'mouth') p.mouths[0] = i; else p[k] = i; creature(g, p, 0, false); }
    else { g.strokeStyle = '#665f94'; g.lineWidth = 14; g.beginPath(); g.moveTo(330, 230); g.lineTo(470, 370); g.moveTo(470, 230); g.lineTo(330, 370); g.stroke(); }
    return c;
  }
  function btn(text, pressed, fn, cls){
    const b = document.createElement('button'); b.type = 'button'; b.textContent = text; if (cls) b.className = cls;
    if (pressed !== null) b.setAttribute('aria-pressed', pressed); b.onclick = fn; return b;
  }
  function ui(){
    const t = tx(), building = mode === 'build';
    $('modes').replaceChildren(btn(t.build, building, () => { mode = 'build'; ui(); }), btn(t.draw, !building, () => { mode = 'draw'; ui(); }));
    pad.style.touchAction = building && !guest ? 'auto' : 'none';
    if (!guest && tool === 'move') tool = 'pen';
    const has = legacy && legacy.cut;
    $('guestRow').replaceChildren(...(!has ? [] : !guest ? [btn(t.guest, null, addGuest, 'guestAdd')] : [
      ...(building ? [] : [btn(t.gMove, tool === 'move', () => { tool = 'move'; ui(); })]),
      btn(t.gSmall, null, () => resize(.82)), btn(t.gBig, null, () => resize(1.22)), btn(t.gOff, null, () => { guest = null; commit(); })]));
    $('guestHint').textContent = guest ? t.gHint : '';
    $('colorHint').textContent = building ? t.body : t.pen;
    $('colors').replaceChildren(...COLORS.map(c => { const b = btn('', building ? c === parts.color : tool !== 'eraser' && c === color, () => {
      if (building) { parts.color = c; commit(); } else { color = c; if (tool === 'eraser') tool = 'pen'; ui(); } }, 'sw'); b.style.background = c; b.setAttribute('aria-label', c); return b; }));
    $('cats').style.display = $('partList').style.display = $('randomRow').style.display = building ? 'flex' : 'none';
    $('drawTools').style.display = building ? 'none' : 'flex';
    if (building) {
      const k = CATS.indexOf(cat), chosen = cat === 'mouth' ? parts.mouths[0] : parts[cat];
      $('cats').replaceChildren(...CATS.map((c, i) => btn(t.cats[i], c === cat, () => { cat = c; ui(); })));
      $('partList').replaceChildren(...[-1, ...Array(COUNT[k]).keys()].map(i => {
        const b = btn('', chosen === i || (i === -1 && chosen === -2), () => { if (cat === 'mouth') parts.mouths[0] = i; else parts[cat] = i; commit(); }, 'part');
        b.append(thumb(cat, i)); b.setAttribute('aria-label', `${t.cats[k]} ${i + 1}`); return b; }));
    }
    $('randomRow').replaceChildren(btn(t.random, null, () => {
      const r = n => Math.floor(Math.random() * n);
      CATS.forEach((c, i) => { if (c !== 'mouth') parts[c] = c === 'body' || c === 'eyes' ? r(COUNT[i]) : r(COUNT[i] + 1) - 1; });
      parts.mouths = empty().mouths; parts.color = COLORS[1 + r(COLORS.length - 1)]; commit(); }));
    $('drawTools').replaceChildren(
      btn(t.thin, tool === 'pen' && size === 6, () => { tool = 'pen'; size = 6; ui(); }),
      btn(t.thick, tool === 'pen' && size === 18, () => { tool = 'pen'; size = 18; ui(); }),
      btn(t.fill, tool === 'fill', () => { tool = 'fill'; ui(); }),
      btn(t.eraser, tool === 'eraser', () => { tool = 'eraser'; ui(); }));
    const u = btn(t.undo, null, () => { if (pos > 0) { pos--; restore(); } }), r = btn(t.redo, null, () => { if (pos < hist.length - 1) { pos++; restore(); } });
    u.id = 'undoBtn'; r.id = 'redoBtn'; u.disabled = pos <= 0; r.disabled = pos >= hist.length - 1;
    const cl = btn(t.clear, null, () => { ix.clearRect(0, 0, W, H); guest = null; const col = parts.color; parts = empty(); parts.color = col; inked = false; commit(); }); cl.id = 'clearBtn';
    $('editRow').replaceChildren(u, r, cl);
    soundUI();
  }

  // заливка: область читается по всей картинке, краска ложится в слой рисунка
  function flood(sx, sy){
    sx = Math.min(W-1, Math.max(0, sx|0)); sy = Math.min(H-1, Math.max(0, sy|0));
    const src = view.getImageData(0, 0, W, H).data, o = (sy*W+sx)*4, r = src[o], g = src[o+1], b = src[o+2];
    const rgb = [1,3,5].map(i => parseInt(color.slice(i, i+2), 16));
    if (Math.abs(r-rgb[0]) + Math.abs(g-rgb[1]) + Math.abs(b-rgb[2]) < 8) return false;
    const mask = new Uint8Array(W*H), stack = [sy*W+sx];
    while (stack.length) { const i = stack.pop(); if (mask[i]) continue; const k = i*4;
      if (Math.abs(src[k]-r) + Math.abs(src[k+1]-g) + Math.abs(src[k+2]-b) > 90) continue;
      mask[i] = 1; const px = i % W; if (px > 0) stack.push(i-1); if (px < W-1) stack.push(i+1); if (i >= W) stack.push(i-W); if (i < W*(H-1)) stack.push(i+W); }
    const img = ix.getImageData(0, 0, W, H), d = img.data;
    for (let i = 0; i < W*H; i++) if (mask[i] || (i%W > 0 && mask[i-1]) || (i%W < W-1 && mask[i+1]) || mask[i-W] || mask[i+W]) { d.set(rgb, i*4); d[i*4+3] = 255; }
    ix.putImageData(img, 0, 0); return true;
  }
  const pt = e => { const r = pad.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height]; };
  function line(a, b){
    ix.globalCompositeOperation = tool === 'eraser' ? 'destination-out' : 'source-over';
    ix.strokeStyle = color; ix.lineWidth = tool === 'eraser' ? 40 : size; ix.lineCap = ix.lineJoin = 'round';
    ix.beginPath(); ix.moveTo(...a); ix.lineTo(...b); ix.stroke(); ix.globalCompositeOperation = 'source-over'; paint();
  }
  pad.onpointerdown = e => {
    if (pid !== null) return;
    if (guest && (mode === 'build' || tool === 'move')) {
      const p = pt(e); if (!onGuest(p)) return;
      pid = e.pointerId; pad.setPointerCapture(pid); drag = [p[0] - guest.x, p[1] - guest.y]; return;
    }
    if (mode !== 'draw') return;
    if (tool === 'fill') { if (flood(...pt(e))) { inked = true; commit(); } return; }
    pid = e.pointerId; pad.setPointerCapture(pid); last = pt(e); line(last, [last[0] + .1, last[1]]); if (tool === 'pen') inked = true;
  };
  pad.onpointermove = e => {
    if (e.pointerId !== pid) return; const p = pt(e);
    if (drag) { guest.x = Math.max(-100, Math.min(W - 60, p[0] - drag[0])); guest.y = Math.max(-100, Math.min(H - 60, p[1] - drag[1])); paint(); return; }
    line(last, p); last = p;
  };
  pad.onpointerup = pad.onpointercancel = e => { if (e.pointerId !== pid) return; pid = null; drag = null; push(); };

  // мелодия из готовых звуков, записывается в обычный WAV
  let seq = [], ac = null;
  function audio(){ const A = window.AudioContext || window.webkitAudioContext; ac = ac || new A(); ac.resume(); return ac; }
  async function render(){
    const rate = 44100, off = new OfflineAudioContext(1, Math.ceil((seq.length * MOODS[0][1] + .9) * rate), rate);
    seq.forEach((n, k) => note(off, n, 0, .05 + k * MOODS[0][1]));
    return audioBufferToWav(await off.startRendering());
  }
  function soundUI(){
    const t = tx();
    $('melTitle').textContent = t.orMake;
    $('notes').replaceChildren(...t.sounds.map((n, i) => btn('♪ ' + n, null, () => { if (seq.length >= 8) return; const c = audio(); note(c, i, 0, c.currentTime + .02); seq.push(i); soundUI(); })));
    $('seq').textContent = seq.length ? seq.map(i => t.sounds[i]).join(' · ') : t.quiet;
    const play = btn(t.play, null, () => { const c = audio(); seq.forEach((n, k) => note(c, n, 0, c.currentTime + .05 + k * MOODS[0][1])); });
    const del = btn(t.del, null, () => { seq.pop(); soundUI(); });
    const send_ = btn(t.sendMel, null, async () => {
      send_.disabled = true; const turn = queue[0];
      const reader = new FileReader();
      reader.onloadend = () => { if (queue[0] !== turn) return; stopRecording(); send('audio', reader.result); };
      reader.readAsDataURL(await render());
    });
    send_.id = 'sendMel'; play.disabled = del.disabled = send_.disabled = !seq.length;
    $('melRow').replaceChildren(play, del, send_);
  }

  window.Studio = {
    reset(){ ix.clearRect(0, 0, W, H); parts = empty(); mode = 'build'; cat = 'body'; tool = 'pen'; color = COLORS[0]; size = 6; inked = false; guest = guestImg = drag = null; hist = []; pos = -1; pid = null; paint(); push(); },
    resetSound(){ seq = []; soundUI(); },
    refresh(){ ui(); },
    async melodyData(){
      if (!seq.length) return null;
      const blob = await render();
      return new Promise(done => { const r = new FileReader(); r.onloadend = () => done(r.result); r.readAsDataURL(blob); });
    },
    art(){
      const cut = cutout(); compose(view, false); const data = pad.toDataURL('image/webp', .7); let happy = null;
      if (hasParts()) { compose(view, true); happy = pad.toDataURL('image/webp', .7); paint(); }
      return { data: hasParts() || inked || guest ? data : null, happy, cut };
    }
  };
  parts = empty(); push();
})();
