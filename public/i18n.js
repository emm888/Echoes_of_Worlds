const TEXT = {
 en: { title:'Echoes of Worlds', code:'4-digit code', name:'Your name', join:'Enter the world', alone:'🎮 Play alone on this device',
  waitRound:'Waiting for the round to start...', watch:'Watch the shared screen', notFound:'Room not found. Check the code, and make sure the host screen (/host.html) is open.', hostGone:'The shared screen was closed. Reload to join a new room.',
  draw:'🎨 Draw an object or a creature!', spark:'💡 Spark (hint)', clear:'Clear', sendArt:'Send drawing', sound:'🎙️ Record a sound (up to 3 sec)',
  rec:'Start recording', stop:'⏹ Stop (recording...)', rerec:'Record again', filter:'Choose a voice filter:', normal:'🎤 Normal', chipmunk:'🐿️ Chipmunk', robot:'🤖 Robot', echo:'🏔️ Echo',
  sendSound:'Send sound', skipSound:'Skip the sound', noMic:'The microphone is not available. You can skip this step.', law:'📜 Invent a property or rule', rulePh:'Type or dictate a rule...',
  dictate:'🗣️ Dictate by voice', speak:'🎙️ Speak now...', noSpeech:'This browser does not support voice input. Please type the rule.', sendRule:'Send rule', defRule:'Works by the power of thought',
  sent:'Sent! Waiting for the others...', discuss:'Discuss the result on the shared screen!', believe:'✨ I believe! It will work', voted:'Your vote is counted!', over:'Game over! See the final comic on the shared screen.',
  open:'On your phones, open', andCode:'and enter the code:', mode:'Mode:', joined:'Joined', waiting:'Waiting for creators...', start:'Start Act 1', act:'Act', creating:'Players are creating...',
  ready:'Ready', of:'of', revealed:'The mix is done! Look what came out:', entity:'Creature', noArt:'[No drawing]', noSound:'[No sound]', artist:'Artist', sounder:'Sound', ruleBy:'Rule by', rule:'Rule',
  voteNow:'Vote on your phones: “I believe! It will work”', voteSolo:'Do you believe it will work?', votes:'“I believe” votes', need:'needed', alive:'🎉 The world came alive! The idea worked!',
  next:'Next act ➡️', finish:'📖 Make the final comic', album:'📖 World Chronicles: The Final Comic', creators:'Creators', frame:'Frame', authors:'Authors',
  png:'🖼️ Download comic (PNG)', html:'🎧 Download with sound (HTML)', again:'New game', nobody:'Nobody', fate:'Fate', honest:'Works on an honor system' },
 he: { title:'הדי עולמות', code:'קוד בן 4 ספרות', name:'השם שלך', join:'כניסה לעולם', alone:'🎮 משחק לבד במכשיר הזה',
  waitRound:'ממתינים לתחילת הסבב...', watch:'הסתכלו על המסך המשותף', notFound:'החדר לא נמצא. בדקו את הקוד וודאו שמסך המארח (‎/host.html) פתוח.', hostGone:'המסך המשותף נסגר. רעננו את הדף כדי להצטרף לחדר חדש.',
  draw:'🎨 ציירו חפץ או יצור!', spark:'💡 ניצוץ (רמז)', clear:'ניקוי', sendArt:'שליחת הציור', sound:'🎙️ הקליטו צליל (עד 3 שניות)',
  rec:'התחלת הקלטה', stop:'⏹ עצירה (מקליט...)', rerec:'הקלטה מחדש', filter:'בחרו מסנן קול:', normal:'🎤 רגיל', chipmunk:'🐿️ סנאי', robot:'🤖 רובוט', echo:'🏔️ הד',
  sendSound:'שליחת הצליל', skipSound:'דילוג על הצליל', noMic:'המיקרופון לא זמין. אפשר לדלג על השלב.', law:'📜 המציאו תכונה או חוק', rulePh:'כתבו או הכתיבו חוק...',
  dictate:'🗣️ הכתבה בקול', speak:'🎙️ דברו עכשיו...', noSpeech:'הדפדפן לא תומך בהקלדה קולית. כתבו את החוק.', sendRule:'שליחת החוק', defRule:'פועל בכוח המחשבה',
  sent:'נשלח! ממתינים לשאר...', discuss:'דברו על התוצאה שעל המסך המשותף!', believe:'✨ אני מאמין! זה יעבוד', voted:'ההצבעה נקלטה!', over:'המשחק נגמר! הקומיקס הסופי על המסך המשותף.',
  open:'פתחו בטלפונים את', andCode:'והקלידו את הקוד:', mode:'מצב:', joined:'הצטרפו', waiting:'ממתינים ליוצרים...', start:'התחלת מערכה 1', act:'מערכה', creating:'השחקנים יוצרים...',
  ready:'מוכנים', of:'מתוך', revealed:'הערבוב הושלם! תראו מה יצא:', entity:'יצור', noArt:'[אין ציור]', noSound:'[אין צליל]', artist:'ציור', sounder:'צליל', ruleBy:'חוק מאת', rule:'חוק',
  voteNow:'הצביעו בטלפונים: „אני מאמין! זה יעבוד”', voteSolo:'מאמינים שזה יעבוד?', votes:'קולות „אני מאמין”', need:'נדרשים', alive:'🎉 העולם התעורר לחיים! הרעיון עבד!',
  next:'למערכה הבאה ⬅️', finish:'📖 הרכבת הקומיקס הסופי', album:'📖 דברי ימי העולם: הקומיקס הסופי', creators:'יוצרים', frame:'תמונה', authors:'יוצרים',
  png:'🖼️ הורדת הקומיקס (PNG)', html:'🎧 הורדה עם קול (HTML)', again:'משחק חדש', nobody:'אף אחד', fate:'הגורל', honest:'עובד על מילת כבוד' },
 ru: { title:'Эхо Миров', code:'4-значный код', name:'Ваше имя', join:'Войти в мир', alone:'🎮 Играть одному на этом устройстве',
  waitRound:'Ожидаем начала раунда...', watch:'Смотрите на общий экран', notFound:'Комната не найдена. Проверьте код и убедитесь, что открыт экран ведущего (/host.html).', hostGone:'Общий экран закрыт. Обновите страницу, чтобы войти в новую комнату.',
  draw:'🎨 Нарисуй предмет или существо!', spark:'💡 Искра (подсказка)', clear:'Очистить', sendArt:'Отправить рисунок', sound:'🎙️ Запиши звук (до 3 сек)',
  rec:'Начать запись', stop:'⏹ Остановить (идет запись...)', rerec:'Перезаписать', filter:'Выбери фильтр голоса:', normal:'🎤 Обычный', chipmunk:'🐿️ Бурундук', robot:'🤖 Робот', echo:'🏔️ Эхо',
  sendSound:'Отправить звук', skipSound:'Пропустить звук', noMic:'Микрофон недоступен. Этот шаг можно пропустить.', law:'📜 Придумай свойство или правило', rulePh:'Напиши или надиктуй правило...',
  dictate:'🗣️ Надиктовать голосом', speak:'🎙️ Говорите сейчас...', noSpeech:'Ваш браузер не поддерживает голосовой ввод. Напишите правило текстом.', sendRule:'Отправить правило', defRule:'Работает силой мысли',
  sent:'Отправлено! Ждем остальных...', discuss:'Обсудите результат на общем экране!', believe:'✨ Верю! Это сработает', voted:'Ваш голос учтен!', over:'Игра завершена! Смотрите финальный комикс на общем экране.',
  open:'Откройте на телефонах', andCode:'и введите код:', mode:'Режим:', joined:'Подключились', waiting:'Ожидаем творцов...', start:'Начать Акт 1', act:'Акт', creating:'Игроки творят...',
  ready:'Готово', of:'из', revealed:'Скрещивание завершено! Посмотрите, что получилось:', entity:'Сущность', noArt:'[Без рисунка]', noSound:'[Без звука]', artist:'Художник', sounder:'Звук', ruleBy:'Автор правила', rule:'Правило',
  voteNow:'Голосуйте на телефонах: «Верю! Это сработает»', voteSolo:'Веришь, что это сработает?', votes:'Голосов «Верю!»', need:'нужно', alive:'🎉 Мир ожил! Идея сработала!',
  next:'Следующий акт ➡️', finish:'📖 Собрать финальный комикс', album:'📖 Хроники Мира: Финальный Комикс', creators:'Творцы', frame:'Кадр', authors:'Авторы',
  png:'🖼️ Скачать комикс (PNG)', html:'🎧 Скачать со звуком (HTML)', again:'Новая игра', nobody:'Пустота', fate:'Судьба', honest:'Работает на честном слове' }
};
const params = new URLSearchParams(location.search);
function store(v){ try { if (v) localStorage.setItem('lang', v); return localStorage.getItem('lang'); } catch (e) { return null; } }
let lang = [params.get('lang'), store(), (navigator.language || '').slice(0,2).replace('iw','he'), 'en'].find(l => TEXT[l]);
const t = k => TEXT[lang][k];
const tr = o => o ? o[lang] : '';
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
Object.assign(TEXT.en, { story:'What happened:', goal:'Your task: help! Together, invent something that solves this problem.', back:'A creature from the last act is back!', its:'Its rule was:', now:'What changed:', optional:'The artist can put it on the new picture and use it in the solution. This is optional.' });
Object.assign(TEXT.he, { story:'מה קרה:', goal:'המשימה שלכם: לעזור! המציאו יחד משהו שיפתור את הבעיה.', back:'יצור מהמערכה הקודמת חזר!', its:'החוק שלו היה:', now:'מה השתנה:', optional:'הצייר יכול להוסיף אותו לציור החדש ולהשתמש בו בפתרון. לא חייבים.' });
Object.assign(TEXT.ru, { story:'Что случилось:', goal:'Ваша задача: помочь! Придумайте вместе то, что решит эту проблему.', back:'Вернулось существо из прошлого акта!', its:'Его правило было:', now:'Что изменилось:', optional:'Художник может поставить его на новую картинку и использовать в решении. Это по желанию.' });
Object.assign(TEXT.en, { timeLeft:'⏱', skeptic:'The Skeptic', youSkeptic:'You are the Skeptic! Spoil their plan:', butPh:'But…', idea:'🎲 Give me an idea', sendBut:'Throw it in!', thinking:'is inventing a problem…', defend:'Defend your creature out loud!', ask:'Will it still work?', yes:'👍 It still works', no:'👎 It fails', failed:'💥 It didn\'t work! The trouble got worse.', coin:'It was a tie, so a coin decided.', votedN:'Voted', worse:'Last time the plan failed, and now it is worse:', buts:['But your creature is afraid of water!','But it fell asleep and nobody can wake it!','But it only works when nobody is looking!','But someone ate half of it!','But it is now as small as a pea!','But it understands everything backwards!'] });
Object.assign(TEXT.he, { timeLeft:'⏱', skeptic:'הספקן', youSkeptic:'אתם הספקן! קלקלו להם את התוכנית:', butPh:'אבל…', idea:'🎲 תנו לי רעיון', sendBut:'לזרוק פנימה!', thinking:'ממציא בעיה…', defend:'הגנו על היצור שלכם בקול!', ask:'זה עדיין יעבוד?', yes:'👍 עדיין עובד', no:'👎 נכשל', failed:'💥 זה לא עבד! הצרה החמירה.', coin:'היה תיקו, אז מטבע הכריע.', votedN:'הצביעו', worse:'בפעם הקודמת התוכנית נכשלה, ועכשיו זה גרוע יותר:', buts:['אבל היצור שלכם פוחד ממים!','אבל הוא נרדם ואף אחד לא מצליח להעיר אותו!','אבל הוא עובד רק כשאף אחד לא מסתכל!','אבל מישהו אכל חצי ממנו!','אבל עכשיו הוא קטן כמו אפונה!','אבל הוא מבין הכול הפוך!'] });
Object.assign(TEXT.ru, { timeLeft:'⏱', skeptic:'Скептик', youSkeptic:'Ты Скептик! Испорти им план:', butPh:'Но…', idea:'🎲 Подкинь идею', sendBut:'Подкинуть!', thinking:'придумывает проблему…', defend:'Защищайте своё существо вслух!', ask:'Всё равно сработает?', yes:'👍 Всё равно сработает', no:'👎 Провал', failed:'💥 Не получилось! Беда стала хуже.', coin:'Ничья, поэтому решила монетка.', votedN:'Проголосовали', worse:'В прошлый раз план провалился, и теперь всё хуже:', buts:['Но ваше существо боится воды!','Но оно уснуло, и его никто не может разбудить!','Но оно работает, только когда никто не смотрит!','Но кто-то съел половину!','Но теперь оно размером с горошину!','Но оно всё понимает наоборот!'] });
Object.assign(TEXT.en, { guessAsk:'What do you think it does?', guessPh:'I think it…', sendGuess:'Send guess', yours:'This is your rule. Keep it secret!', listen2:'Now listen!', ruleWas:'And the rule is…', nextStep:'Next ▶', guessed:'guessed', whileWait:'While you wait…', secretPh:'A secret “But…” to spoil the plan', secretNote:'Saved as you type. The Skeptic may use it.', betAsk:'Bet: will the plan work?', betYes:'👍 It will', betNo:'👎 It won\'t', ideasFrom:'Secret ideas from the team:', rightBet:'Guessed the result:' });
Object.assign(TEXT.he, { guessAsk:'מה לדעתכם הוא עושה?', guessPh:'לדעתי הוא…', sendGuess:'שליחת הניחוש', yours:'זה החוק שלכם. שמרו בסוד!', listen2:'עכשיו תקשיבו!', ruleWas:'והחוק הוא…', nextStep:'הבא ◀', guessed:'ניחוש', whileWait:'בזמן שמחכים…', secretPh:'„אבל…” סודי שיקלקל את התוכנית', secretNote:'נשמר תוך כדי כתיבה. הספקן יכול להשתמש בו.', betAsk:'הימור: התוכנית תצליח?', betYes:'👍 תצליח', betNo:'👎 תיכשל', ideasFrom:'רעיונות סודיים מהקבוצה:', rightBet:'ניחשו נכון את התוצאה:' });
Object.assign(TEXT.ru, { guessAsk:'Как думаешь, что оно умеет?', guessPh:'Мне кажется, оно…', sendGuess:'Отправить догадку', yours:'Это твоё правило. Не выдавай!', listen2:'А теперь слушаем!', ruleWas:'А правило такое…', nextStep:'Дальше ▶', guessed:'догадка', whileWait:'Пока ждёшь…', secretPh:'Тайное «Но…», чтобы испортить план', secretNote:'Сохраняется, пока пишешь. Скептик может это использовать.', betAsk:'Ставка: сработает ли план?', betYes:'👍 Сработает', betNo:'👎 Провалится', ideasFrom:'Тайные идеи команды:', rightBet:'Угадали исход:' });
document.head.insertAdjacentHTML('beforeend', '<style>#timer{position:fixed;top:0;left:50%;transform:translateX(-50%);z-index:20;margin:0!important;padding:4px 22px;background:#fff;border-radius:0 0 14px 14px;box-shadow:0 3px 10px rgba(0,0,0,.2);white-space:nowrap}body{padding-top:48px!important}</style>');
const butText = b => !b ? '' : b.n !== undefined ? t('buts')[b.n] : b.text;
const taskHTML = (prompt, legacy) => `<p class="ln"><b>${t('story')}</b> ${esc(tr(prompt))}</p><p class="ln"><b>${t('goal')}</b></p>` + (legacy ? `<div class="legacy">
  <p class="ln"><b>🔁 ${t(legacy.zoo ? 'zooBack' : 'back')} ${esc(legacy.name)}</b></p>${legacy.art ? `<img src="${legacy.art}" alt="" />` : ''}
  ${legacy.rule ? `<p class="ln">${t('its')} <bdi>«${esc(legacy.rule)}»</bdi></p>` : ''}
  <p class="ln">${esc(legacy.change.fail ? t('worse') + ' ' + butText(legacy.change.fail) : t('now') + ' ' + (legacy.change.n !== undefined ? t('twists')[legacy.change.n] : tr(legacy.change)))}</p><p class="ln"><small>${t('optional')}</small></p></div>` : '');
document.head.insertAdjacentHTML('beforeend', '<style>.legacy{background:#eef3fb;border-radius:10px;padding:6px 12px;margin:8px auto;max-width:420px}.legacy img{width:120px;height:120px;object-fit:contain;background:#fff;border-radius:8px}.ln{margin:6px 0}</style>');
function applyLang(){
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'he' ? 'rtl' : 'ltr';
  document.title = t('title');
  document.querySelectorAll('[data-t]').forEach(e => e.textContent = t(e.dataset.t));
  document.querySelectorAll('[data-ph]').forEach(e => e.placeholder = t(e.dataset.ph));
  const s = document.getElementById('langSelect'); if (s) s.value = lang;
  if (window.render) window.render();
}
function setLang(l){ if (!TEXT[l]) return; lang = l; store(l); applyLang(); }
