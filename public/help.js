// Руководство и озвучка инструкций (озвучивает голос самого устройства)
const HELP = {
 en: { listen:'🔊 Listen', stopL:'⏹ Stop', help:'❓ Help', close:'Close', host:'For the host', player:'For the player',
  noVoice:'This device has no English voice installed. Add one in the text-to-speech settings of the device.',
  hostDoc:[['Before you start',['You need one shared screen (computer or TV) and a phone for each player. 1 to 8 players works well.','Open the game address followed by /host.html on the shared screen. On a free server the first load can take about a minute.']],
   ['Starting a game',['Choose a mode: Fairytale (6+), Expedition (12+) or Absurd (16+).','Players open /player.html on their phones and enter the 4-digit code.','When everyone is in the list, press “Start Act 1”.','Do not reload or close the host page. That creates a new code and the game is lost.']],
   ['During an act',['The reveal goes in steps: drawing and guesses, then sound, then rule. Press “Next” to move on sooner.','Read the story aloud, or press Listen.','Each player makes a drawing, a sound or a rule. With one or two players, the three roles are shared between them.','When everyone has sent their part, the creatures appear. Look, listen and discuss.','One player is the Skeptic and throws in a “But…” problem. Defend your creature out loud, then everyone votes. If it fails, the trouble comes back worse. A tie is decided by a coin. Each task has a countdown.']],
   ['Finishing',['Press “Next act” to continue, or “Make the final comic”.','Download the comic as a picture (PNG), or as a page with sound (HTML). It shows one creature from each act.']],
   ['Playing alone',['Press “Play alone on this device”. No code or second screen is needed.']]],
  playerDoc:[['Joining',['Open the game address followed by /player.html.','Enter the 4-digit code from the shared screen and your name, then press “Enter the world”.','“Room not found” means the code is wrong or old, or nobody has opened the host screen yet.']],
   ["Artist", ["Build a creature from parts (body, eyes, mouth and more), or press “Surprise creature”.", "Or draw: brush, fill, eraser, undo and redo. You can draw on top of the parts.", "From the second act, you can put the returned creature on your picture, drag it and resize it.", "When you are happy with it, press “Send drawing”."]],
   ["Sound", ["Record your voice: press “Start recording”, choose a filter and send.", "No microphone, or shy? Tap up to 8 ready-made sounds to make a melody, listen and send it.", "If the plan works, the creature comes alive and its sound plays."]],
   ['Rule',['Type one property of the object, or press “Dictate by voice” if your browser supports it. Then send.']],
   ['Tips',['Press “Spark” if you have no idea what to make.','Do not show others your work before the reveal.','After the reveal, the Skeptic adds a problem. Argue, then vote honestly. When the countdown ends, whatever you have is sent.']]] },
 he: { listen:'🔊 השמעה', stopL:'⏹ עצירה', help:'❓ עזרה', close:'סגירה', host:'למארח', player:'לשחקן',
  noVoice:'במכשיר הזה לא מותקן קול בעברית. אפשר להוסיף קול בהגדרות ההקראה (טקסט לדיבור) של המכשיר.',
  hostDoc:[['לפני שמתחילים',['צריך מסך משותף אחד (מחשב או טלוויזיה) וטלפון לכל שחקן. מתאים ל-1 עד 8 שחקנים.','פתחו במסך המשותף את כתובת המשחק ואחריה ‎/host.html. בשרת חינמי הטעינה הראשונה יכולה להימשך כדקה.']],
   ['איך מתחילים',['בחרו מצב: אגדה (6+), משלחת (12+) או אבסורד (16+).','השחקנים פותחים בטלפון את ‎/player.html ומקלידים את הקוד בן 4 הספרות.','כשכולם מופיעים ברשימה, לחצו על „התחלת מערכה 1”.','אל תרעננו ואל תסגרו את מסך המארח. זה יוצר קוד חדש והמשחק אובד.']],
   ['במהלך מערכה',['החשיפה בשלבים: ציור וניחושים, אחר כך צליל ואז החוק. „הבא” מקדם מוקדם יותר.','הקריאו את הסיפור בקול, או לחצו על „השמעה”.','כל שחקן מכין ציור, צליל או חוק. כשיש שחקן אחד או שניים, שלושת התפקידים מתחלקים ביניהם.','כשכולם שלחו, היצורים מופיעים. הסתכלו, הקשיבו ודברו.','אחד השחקנים הוא הספקן וזורק בעיה שמתחילה ב„אבל…”. הגנו על היצור בקול ואז כולם מצביעים. אם התוכנית נכשלת, הצרה חוזרת גרועה יותר. תיקו מוכרע בהטלת מטבע. לכל משימה יש ספירה לאחור.']],
   ['סיום',['לחצו „למערכה הבאה” כדי להמשיך, או „הרכבת הקומיקס הסופי”.','אפשר להוריד את הקומיקס כתמונה (PNG) או כדף עם קול (HTML). מופיע בו יצור אחד מכל מערכה.']],
   ['משחק לבד',['לחצו „משחק לבד במכשיר הזה”. לא צריך קוד או מסך נוסף.']]],
  playerDoc:[['הצטרפות',['פתחו את כתובת המשחק ואחריה ‎/player.html.','הקלידו את הקוד מהמסך המשותף ואת השם שלכם, ולחצו „כניסה לעולם”.','„החדר לא נמצא” אומר שהקוד שגוי או ישן, או שעדיין לא פתחו את מסך המארח.']],
   ["ציור", ["הרכיבו יצור מחלקים (גוף, עיניים, פה ועוד), או לחצו „יצור בהפתעה”.", "או ציירו: מכחול, מילוי, מחק, ביטול והחזרה. אפשר לצייר גם על החלקים.", "מהמערכה השנייה אפשר להוסיף לציור את היצור שחזר, לגרור אותו ולשנות את גודלו.", "כשאתם מרוצים, לחצו „שליחת הציור”."]],
   ["צליל", ["הקליטו את הקול: לחצו „התחלת הקלטה”, בחרו מסנן ושלחו.", "אין מיקרופון, או שמתביישים? לחצו על עד 8 צלילים מוכנים, האזינו למנגינה ושלחו.", "אם התוכנית מצליחה, היצור מתעורר לחיים והצליל שלו נשמע."]],
   ['חוק',['כתבו תכונה אחת של החפץ, או לחצו „הכתבה בקול” אם הדפדפן תומך בזה. אחר כך שלחו.']],
   ['טיפים',['אין רעיון? לחצו „ניצוץ”.','אל תראו לאחרים את מה שהכנתם לפני החשיפה.','אחרי החשיפה הספקן מוסיף בעיה. התווכחו, ואז הצביעו בכנות. כשהספירה נגמרת, נשלח מה שכבר מוכן.']]] },
 ru: { listen:'🔊 Слушать', stopL:'⏹ Стоп', help:'❓ Помощь', close:'Закрыть', host:'Ведущему', player:'Игроку',
  noVoice:'На этом устройстве нет русского голоса. Добавьте его в настройках синтеза речи.',
  hostDoc:[['Перед началом',['Нужны один общий экран (компьютер или ТВ) и по телефону на каждого игрока. Подходит для 1–8 игроков.','Откройте на общем экране адрес игры с /host.html в конце. На бесплатном сервере первая загрузка может занять около минуты.']],
   ['Запуск игры',['Выберите режим: Сказка (6+), Экспедиция (12+) или Абсурд (16+).','Игроки открывают на телефонах /player.html и вводят 4-значный код.','Когда все появились в списке, нажмите «Начать Акт 1».','Не обновляйте и не закрывайте экран ведущего: появится новый код, и игра пропадет.']],
   ['Во время акта',['Показ идёт по шагам: рисунок и догадки, затем звук, затем правило. «Дальше» ускоряет.','Прочитайте завязку вслух или нажмите «Слушать».','Каждый игрок делает рисунок, звук или правило. Если игроков один или два, три роли делятся между ними.','Когда все отправили, появляются существа. Смотрите, слушайте и обсуждайте.','Один из игроков становится Скептиком и подкидывает «Но…». Защитите своё существо вслух, затем все голосуют. Если план провалится, беда вернётся в худшем виде. Ничью решает монетка. На каждое задание идёт обратный отсчёт.']],
   ['Завершение',['Нажмите «Следующий акт» или «Собрать финальный комикс».','Комикс можно скачать картинкой (PNG) или страницей со звуком (HTML). В нем по одному существу из каждого акта.']],
   ['Игра в одиночку',['Нажмите «Играть одному на этом устройстве». Код и второй экран не нужны.']]],
  playerDoc:[['Вход',['Откройте адрес игры с /player.html в конце.','Введите код с общего экрана и свое имя, нажмите «Войти в мир».','«Комната не найдена» значит, что код неверный или старый либо экран ведущего еще не открыт.']],
   ["Художник", ["Собери существо из частей (тело, глаза, рот и другое) или нажми «Случайное существо».", "Или рисуй: кисть, заливка, ластик, «Отменить» и «Вернуть». Можно рисовать поверх частей.", "Со второго акта вернувшееся существо можно поставить на картинку, перетащить и изменить его размер.", "Когда всё готово, нажми «Отправить рисунок»."]],
   ["Звук", ["Запиши голос: нажми «Начать запись», выбери фильтр и отправь.", "Нет микрофона или стесняешься? Нажми до 8 готовых звуков, послушай мелодию и отправь.", "Если план сработает, существо оживет и прозвучит его звук."]],
   ['Правило',['Напишите одно свойство предмета или нажмите «Надиктовать голосом», если браузер это умеет. Затем отправьте.']],
   ['Советы',['Нет идей? Нажмите «Искра».','Не показывайте другим свою работу до раскрытия.','После раскрытия Скептик добавляет проблему. Поспорьте и проголосуйте честно. Когда отсчёт закончится, отправится то, что уже есть.']]] }
};
(function(){
  const isHost = !!document.getElementById('lobby');
  let tab = isHost ? 'host' : 'player', speaking = false, run = 0;
  const h = () => HELP[lang];
  const synth = window.speechSynthesis;

  document.head.insertAdjacentHTML('beforeend', `<style>
    #toolbar { display:flex; gap:8px; justify-content:center; align-items:center; flex-wrap:wrap; margin-bottom:6px; }
    #toolbar button, #helpBox .row button { width:auto; margin:0; padding:8px 14px; font-size:15px; border:0; border-radius:10px; background:#e2e6ea; color:#222; cursor:pointer; }
    #helpBox { position:fixed; inset:0; z-index:10; background:#faf8f5; overflow:auto; padding:16px; text-align:start; display:none; }
    #helpBox .inner { max-width:640px; margin:auto; line-height:1.5; }
    #helpBox .row { display:flex; gap:8px; flex-wrap:wrap; position:sticky; top:0; background:#faf8f5; padding:6px 0; }
    #helpBox .row button.on { background:#2b5876; color:#fff; }
  </style>`);
  const bar = document.createElement('div'); bar.id = 'toolbar';
  bar.innerHTML = '<button type="button" id="listenBtn"></button><button type="button" id="helpBtn"></button>';
  const sel = document.getElementById('langSelect');
  sel.before(bar); bar.prepend(sel);
  const box = document.createElement('div'); box.id = 'helpBox';
  box.innerHTML = '<div class="inner"><div class="row"><button type="button" data-tab="host"></button><button type="button" data-tab="player"></button><button type="button" id="helpListen"></button><button type="button" id="helpClose"></button></div><div id="helpText"></div></div>';
  document.body.append(box);
  const $ = id => document.getElementById(id);

  function stop(){ run++; speaking = false; if (synth) synth.cancel(); labels(); }
  function labels(){
    $('listenBtn').textContent = $('helpListen').textContent = speaking ? h().stopL : h().listen;
    $('helpBtn').textContent = h().help; $('helpClose').textContent = h().close;
    box.querySelectorAll('[data-tab]').forEach(b => { b.textContent = h()[b.dataset.tab]; b.classList.toggle('on', b.dataset.tab === tab); });
  }
  function draw(){
    $('helpText').innerHTML = h()[tab + 'Doc'].map(([title, items]) => `<h3>${title}</h3><ul>${items.map(i => `<li>${i}</li>`).join('')}</ul>`).join('');
    labels();
  }
  const visible = el => el && el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden';
  // то, что сейчас видно на экране
  function screenText(){
    const sel = isHost
      ? '#joinInfo p, #roomCode, #actBadge, #promptText .ln, #progressText, .hybrid-card h3, .hybrid-card p, #voteStatus, #albumView h2, .comic-panel h4, .comic-panel .prompt, .speech-bubble'
      : '#loginView h2, #loginView input, #waitView h3, #waitView p, #artistView .ln, #artistView .hint-box, #artistView h3, #artistView .hint-box, #soundView .ln, #soundView h3, #soundView .hint-box, #lawView .ln, #lawView h3, #lawView .hint-box, #voteView h3, #voteView button';
    return [...document.querySelectorAll(sel)].filter(visible)
      .map(e => e.id === 'roomCode' ? e.textContent.split('').join(' ') : (e.placeholder || e.textContent));
  }
  function speak(parts){
    if (speaking) return stop();
    if (!synth) return alert(h().noVoice);
    const voices = synth.getVoices();
    const codes = lang === 'he' ? ['he', 'iw'] : [lang];
    const voice = voices.find(v => codes.includes(v.lang.slice(0, 2).toLowerCase()));
    if (voices.length && !voice) return alert(h().noVoice);
    // короткие фрагменты: длинный текст некоторые браузеры обрывают
    const chunks = parts.flatMap(p => p.replace(/\p{Extended_Pictographic}|\uFE0F/gu, '').split(/(?<=[.!?:])\s+/)).map(s => s.trim()).filter(Boolean);
    if (!chunks.length) return;
    synth.cancel(); speaking = true; const id = ++run; labels();
    chunks.forEach((text, i) => {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = { en:'en-US', he:'he-IL', ru:'ru-RU' }[lang]; if (voice) u.voice = voice; u.rate = 0.95;
      u.onend = u.onerror = () => { if (id === run && i === chunks.length - 1) { speaking = false; labels(); } };
      synth.speak(u);
    });
  }
  $('listenBtn').onclick = () => speak(screenText());
  $('helpListen').onclick = () => speak([...$('helpText').querySelectorAll('h3, li')].map(e => /[.!?]$/.test(e.textContent) ? e.textContent : e.textContent + '.'));
  $('helpBtn').onclick = () => { stop(); box.style.display = 'block'; draw(); };
  $('helpClose').onclick = () => { stop(); box.style.display = 'none'; };
  box.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { stop(); tab = b.dataset.tab; draw(); });
  window.stopSpeech = stop;
  window.addEventListener('pagehide', stop);
  const oldApply = window.applyLang;
  window.applyLang = function(){ oldApply(); stop(); draw(); };
})();
