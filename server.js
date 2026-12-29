const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');
const fs = require('fs');

const app = express();
const server = http.createServer(app);
const io = new Server(server, { maxHttpBufferSize: 10e6 });

app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.redirect('/player.html');
});

const content = JSON.parse(fs.readFileSync(path.join(__dirname, 'content.json'), 'utf-8'));
const rooms = new Map();

function generateRoomCode() {
  return Math.floor(1000 + Math.random() * 9000).toString();
}

io.on('connection', (socket) => {
  socket.on('create_room', () => {
    const code = generateRoomCode();
    rooms.set(code, {
      hostId: socket.id,
      mode: 'fairytale_6plus',
      actNumber: 0,
      currentPrompt: '',
      players: [],
      submissions: { art: [], audio: [], rule: [] },
      hybrids: [],
      history: [],
      votes: 0
    });
    socket.join(code);
    socket.emit('room_created', code);
  });

  const isMedia = d => typeof d === 'string' && /^data:(image|audio)\/[\w.+-]+;base64,[A-Za-z0-9+/=]*$/.test(d);
  const hostRoom = code => { const r = rooms.get(code); return r && r.hostId === socket.id ? r : null; };
  const progress = room => io.to(room.hostId).emit('submission_progress', { count: room.total - room.pending.size, total: room.total });

  // --- этапы после показа: «Но…» Скептика → защита → голосование ---
  const DECK = 6;
  const stopTimer = room => clearTimeout(room.timer);
  function stage(code, room, phase, seconds, onTimeout) {
    stopTimer(room);
    room.phase = phase;
    if (onTimeout) room.timer = setTimeout(onTimeout, seconds * 1000);
    io.to(code).emit('stage', { phase, seconds, skeptic: room.skeptic, but: room.history.at(-1).but, solo: room.players.length === 1, guesses: phase === 'rule' ? room.history.at(-1).guesses : undefined, author: room.history.at(-1).hybrids[0].rule.author, art: phase === 'guess' ? room.history.at(-1).hybrids[0].art.data : undefined });
    // секретные идеи видит только Скептик
    if (phase === 'but' && room.skeptic) io.to(room.skeptic.id).emit('ideas', [...room.secret.values()]);
  }
  function setBut(code, room, but) {
    if (room.phase !== 'but') return;
    room.history.at(-1).but = but;
    if (room.players.length < 2) judge(code, room);
    else stage(code, room, 'defend', 30, () => judge(code, room));
  }
  const deckBut = () => ({ n: Math.floor(Math.random() * DECK) });
  function judge(code, room) {
    room.votes = new Map();
    const solo = room.players.length < 2;
    stage(code, room, 'judge', solo ? 60 : 30, () => verdict(code, room));
  }
  function verdict(code, room) {
    if (room.phase !== 'judge') return;
    stopTimer(room);
    room.phase = 'done';
    const act = room.history.at(-1);
    const yes = [...room.votes.values()].filter(Boolean).length, no = room.votes.size - yes;
    const coin = yes === no;
    act.alive = coin ? Math.random() < .5 : yes > no;
    if (act.alive && Math.random() < .5) act.twist = Math.floor(Math.random() * 4);
    const right = room.players.filter(p => room.bets.get(p.id) === act.alive).map(p => p.name);
    io.to(code).emit('verdict', { alive: act.alive, yes, no, coin, twist: act.twist, right });
  }
  const allVoted = (code, room) => { if (room.players.length && room.players.every(p => room.votes.has(p.id))) verdict(code, room); };

  // показ по шагам: рисунок и догадки → звук → правило
  function stepGuess(code, room) {
    stage(code, room, 'guess', 30, () => stepSound(code, room));
  }
  function stepSound(code, room) {
    if (room.phase !== 'guess') return;
    if (room.history.at(-1).hybrids.some(h => h.audio.data)) stage(code, room, 'sound', 10, () => stepRule(code, room));
    else stepRule(code, room, true);
  }
  function stepRule(code, room, skipped) {
    if (room.phase !== (skipped ? 'guess' : 'sound')) return;
    stage(code, room, 'rule', 12, () => challenge(code, room));
  }
  function challenge(code, room) {
    if (room.phase !== 'rule') return;
    const n = room.players.length;
    const skeptic = n > 1 ? room.players[room.actNumber % n] : null;
    room.skeptic = skeptic && { id: skeptic.id, name: skeptic.name };
    const ideas = [...room.secret.values()];
    const fallback = () => ideas.length ? { text: ideas[Math.floor(Math.random() * ideas.length)] } : deckBut();
    if (skeptic) stage(code, room, 'but', 45, () => setBut(code, room, fallback()));
    else { room.phase = 'but'; setBut(code, room, fallback()); }
  }

  function reveal(code, room) {
    stopTimer(room);
    room.pending.clear();
    const { art, audio, rule } = room.submissions;
    const hybrids = [];
    for (let i = 0; i < Math.max(art.length, audio.length, rule.length, 1); i++) {
      hybrids.push({
        art: art[i % art.length] || { data: null, author: null },
        audio: audio[i % audio.length] || { data: null, author: null },
        rule: rule[i % rule.length] || { data: null, author: null }
      });
    }
    room.history.push({ guesses: [], act: room.actNumber, prompt: room.currentPrompt, legacy: room.currentLegacy, hybrids });
    io.to(room.hostId).emit('reveal_hybrids', hybrids);
    stepGuess(code, room);
  }

  socket.on('set_mode', ({ code, mode } = {}) => {
    const room = hostRoom(code);
    if (room && Object.hasOwn(content.modes, mode)) room.mode = mode;
  });

  socket.on('join_room', ({ code, name } = {}) => {
    const room = rooms.get(code);
    if (!room) return socket.emit('error_msg', 'notFound');
    if (room.players.some(p => p.id === socket.id)) return;
    const player = { id: socket.id, name: String(name || '?').slice(0, 30) };
    room.players.push(player);
    socket.join(code);
    socket.emit('joined_success', { code, name: player.name });
    io.to(room.hostId).emit('players_updated', room.players);
  });

  socket.on('start_round', (code) => {
    const room = hostRoom(code);
    if (!room || room.players.length === 0 || (room.phase && !['lobby', 'done'].includes(room.phase))) return;
    room.actNumber += 1;
    room.phase = 'creating';
    room.submissions = { art: [], audio: [], rule: [] };
    room.bets = new Map();
    room.secret = new Map();

    const pick = list => list[Math.floor(Math.random() * list.length)];
    const modeObj = content.modes[room.mode];
    let prompt = { ...pick(modeObj.prompts) };
    // «Наследие»: существо из прошлого акта возвращается, показываем какое именно
    let legacy = null;
    const friend = room.friend;
    room.friend = null;
    const last = room.history.at(-1)?.hybrids[0];
    if (last && (last.art.data || last.rule.data)) {
      legacy = { name: last.art.name, art: last.art.data, cut: last.art.cut, rule: last.rule.data, change: room.history.at(-1).twist ?? null, failed: room.history.at(-1).alive === false ? room.history.at(-1).but : null, mutation: pick(content.legacyMutations) };
    }
    if (legacy) legacy.change = legacy.failed ? { fail: legacy.failed } : legacy.change === null ? legacy.mutation : { n: legacy.change };
    // друг из зоопарка приходит вместо вернувшегося существа
    if (friend) legacy = { ...friend, zoo: true, change: pick(content.legacyMutations) };
    room.currentLegacy = legacy;
    room.currentPrompt = prompt;

    // 3+ игроков: по одной роли каждому; 1–2 игрока: три роли делятся между ними
    const roles = ['artist', 'sound', 'lawmaker'];
    const n = room.players.length, shift = room.actNumber - 1;
    const tasks = room.players.map(() => []);
    if (n >= 3) room.players.forEach((p, i) => tasks[i].push(roles[(i + shift) % 3]));
    else roles.forEach((r, i) => tasks[(i + shift) % n].push(r));

    room.pending = new Set();
    let longest = 0;
    room.players.forEach((player, i) => {
      const list = tasks[i].map(role => {
        room.pending.add(`${player.id}:${role}`);
        const pool = content.sparkHints[role === 'sound' ? 'soundDesigner' : role];
        // на рисунок вдвое больше времени, чем на звук или правило
        return { role, hint: pick(pool), seconds: modeObj.timerSeconds * (role === 'artist' ? 2 : 1) };
      });
      longest = Math.max(longest, list.reduce((s, x) => s + x.seconds, 0));
      player.tasks = list;
    });
    room.players.forEach(player => io.to(player.id).emit('your_turn', { tasks: player.tasks, prompt, legacy, seconds: longest }));
    room.total = room.pending.size;
    io.to(room.hostId).emit('round_started', { actNumber: room.actNumber, prompt, legacy, total: room.total, seconds: longest });
    // страховка: если телефон уснул, раунд не зависает
    stopTimer(room);
    room.timer = setTimeout(() => reveal(code, room), (longest + 8) * 1000);
  });

  socket.on('submit_creation', ({ code, type, data, happy, cut, name, because } = {}) => {
    const room = rooms.get(code);
    const role = { art: 'artist', audio: 'sound', rule: 'lawmaker' }[type];
    if (!room || room.phase !== 'creating' || !role) return;
    if (!room.pending.delete(`${socket.id}:${role}`)) return;
    const author = room.players.find(p => p.id === socket.id).name;
    let clean = null;
    if (type === 'rule') clean = String(data || '').slice(0, 100);
    else if (isMedia(data)) clean = data;
    const short = (s, n) => String(s || '').trim().slice(0, n);
    room.submissions[type].push({ name: short(name, 30), because: short(because, 100), data: clean, author, happy: type === 'art' && isMedia(happy) ? happy : null, cut: type === 'art' && isMedia(cut) ? cut : null });
    progress(room);
    if (room.pending.size === 0) reveal(code, room);
  });

  socket.on('submit_but', ({ code, text } = {}) => {
    const room = rooms.get(code);
    if (!room || room.phase !== 'but' || room.skeptic?.id !== socket.id) return;
    const clean = String(text || '').trim().slice(0, 100);
    setBut(code, room, clean ? { text: clean } : deckBut());
  });

  const playerIn = (code, phase) => { const r = rooms.get(code); const p = r && r.phase === phase && r.players.find(x => x.id === socket.id); return p ? [r, p] : []; };
  // пока другие творят: тайное «Но…» и ставка на успех
  socket.on('secret_but', ({ code, text } = {}) => {
    const [room] = playerIn(code, 'creating');
    if (!room) return;
    const clean = String(text || '').trim().slice(0, 100);
    if (clean) room.secret.set(socket.id, clean); else room.secret.delete(socket.id);
  });
  socket.on('bet', ({ code, yes } = {}) => {
    const [room] = playerIn(code, 'creating');
    if (room) room.bets.set(socket.id, !!yes);
  });
  socket.on('guess', ({ code, text, done } = {}) => {
    const [room, player] = playerIn(code, 'guess');
    if (!room) return;
    const act = room.history.at(-1), clean = String(text || '').trim().slice(0, 100);
    if (act.hybrids[0].rule.author === player.name) return;
    let g = act.guesses.find(x => x.id === socket.id);
    if (!g) act.guesses.push(g = { id: socket.id, name: player.name });
    Object.assign(g, { text: clean, done: !!done });
    const waiting = room.players.filter(p => p.name !== act.hybrids[0].rule.author);
    if (waiting.every(p => act.guesses.some(x => x.id === p.id && x.done))) stepSound(code, room);
  });
  // кнопка «Дальше» на общем экране
  socket.on('next_step', (code) => {
    const room = hostRoom(code);
    if (!room) return;
    if (room.phase === 'guess') stepSound(code, room);
    else if (room.phase === 'sound') stepRule(code, room);
    else if (room.phase === 'rule') challenge(code, room);
  });

  socket.on('vote', ({ code, yes } = {}) => {
    const room = rooms.get(code);
    if (!room || room.phase !== 'judge' || !room.players.some(p => p.id === socket.id) || room.votes.has(socket.id)) return;
    room.votes.set(socket.id, !!yes);
    io.to(room.hostId).emit('vote_updated', { voted: room.votes.size, total: room.players.length });
    allVoted(code, room);
  });

  // ответ команды Скептику, его вводят на общем экране
  socket.on('set_answer', ({ code, text } = {}) => {
    const room = hostRoom(code);
    if (room && ['defend', 'judge'].includes(room.phase)) room.history.at(-1).answer = String(text || '').trim().slice(0, 120);
  });

  socket.on('set_friend', ({ code, friend } = {}) => {
    const room = hostRoom(code);
    if (!room || !friend) return;
    const img = d => isMedia(d) ? d : null;
    room.friend = { name: String(friend.name || '').slice(0, 30), art: img(friend.art), cut: img(friend.cut), rule: String(friend.rule || '').slice(0, 100) };
  });

  socket.on('finish_game', (code) => {
    const room = hostRoom(code);
    if (!room || room.phase !== 'done') return;
    io.to(room.hostId).emit('show_album', {
      modeTitle: content.modes[room.mode].title,
      players: room.players.map(p => p.name),
      history: room.history
    });
    io.to(code).emit('game_finished');
  });

  socket.on('disconnect', () => {
    for (const [code, room] of rooms) {
      if (room.hostId === socket.id) { stopTimer(room); io.to(code).emit('host_gone'); rooms.delete(code); continue; }
      const i = room.players.findIndex(p => p.id === socket.id);
      if (i < 0) continue;
      room.players.splice(i, 1);
      io.to(room.hostId).emit('players_updated', room.players);
      if (!room.players.length) { stopTimer(room); room.phase = 'lobby'; continue; }
      if (room.phase === 'but' && room.skeptic?.id === socket.id) setBut(code, room, deckBut());
      if (room.phase === 'judge') { room.votes.delete(socket.id); allVoted(code, room); }
      if (room.phase !== 'creating') continue;
      for (const key of room.pending) if (key.startsWith(socket.id + ':')) { room.pending.delete(key); room.total--; }
      progress(room);
      if (room.pending.size === 0) reveal(code, room);
    }
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Сервер запущен на порту ${PORT}`);
});
