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

  function reveal(code, room) {
    room.phase = 'challenge';
    const { art, audio, rule } = room.submissions;
    const hybrids = [];
    for (let i = 0; i < Math.max(art.length, audio.length, rule.length, 1); i++) {
      hybrids.push({
        art: art[i % art.length] || { data: null, author: null },
        audio: audio[i % audio.length] || { data: null, author: null },
        rule: rule[i % rule.length] || { data: null, author: null }
      });
    }
    room.history.push({ act: room.actNumber, prompt: room.currentPrompt, legacy: room.currentLegacy, hybrids });
    io.to(room.hostId).emit('reveal_hybrids', hybrids);
  }

  socket.on('challenge_done', ({ code, answer, n } = {}) => {
    const room = hostRoom(code);
    if (!room || room.phase !== 'challenge') return;
    Object.assign(room.history.at(-1), { answer: String(answer || '').slice(0, 120), obstacle: Number(n) || 0 });
    room.phase = 'voting';
    io.to(code).emit('start_voting');
  });

  socket.on('set_friend', ({ code, friend } = {}) => {
    const room = hostRoom(code);
    if (!room || !friend || !isMedia(friend.art)) return;
    room.friend = { zoo: true, name: String(friend.name).slice(0, 30), art: friend.art, cut: isMedia(friend.cut) ? friend.cut : null, rule: String(friend.rule || '').slice(0, 100),
      change: { ru: 'Он соскучился и очень хочет помочь.', en: 'They missed you and really want to help.', he: 'הוא התגעגע ורוצה מאוד לעזור.' } };
  });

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
    if (!room || room.players.length === 0 || room.phase === 'creating') return;
    room.actNumber += 1;
    room.phase = 'creating';
    room.submissions = { art: [], audio: [], rule: [] };
    room.voters = new Set();

    const pick = list => list[Math.floor(Math.random() * list.length)];
    const modeObj = content.modes[room.mode];
    let prompt = { ...pick(modeObj.prompts) };
    // «Наследие»: существо из прошлого акта возвращается, показываем какое именно
    let legacy = null;
    const last = room.history.at(-1)?.hybrids[0];
    if (last && (last.art.data || last.rule.data)) {
      legacy = { name: last.art.name, art: last.art.data, cut: last.art.cut, rule: last.rule.data, change: room.history.at(-1).twist ?? null, mutation: pick(content.legacyMutations) };
    }
    if (legacy) legacy.change = legacy.change === null ? legacy.mutation : { n: legacy.change };
    if (room.friend) { legacy = room.friend; room.friend = null; }
    room.currentLegacy = legacy;
    room.currentPrompt = prompt;

    // 3+ игроков: по одной роли каждому; 1–2 игрока: три роли делятся между ними
    const roles = ['artist', 'sound', 'lawmaker'];
    const n = room.players.length, shift = room.actNumber - 1;
    const tasks = room.players.map(() => []);
    if (n >= 3) room.players.forEach((p, i) => tasks[i].push(roles[(i + shift) % 3]));
    else roles.forEach((r, i) => tasks[(i + shift) % n].push(r));

    room.pending = new Set();
    room.players.forEach((player, i) => {
      const list = tasks[i].map(role => {
        room.pending.add(`${player.id}:${role}`);
        const pool = content.sparkHints[role === 'sound' ? 'soundDesigner' : role];
        return { role, hint: pick(pool) };
      });
      io.to(player.id).emit('your_turn', { tasks: list, prompt, legacy });
    });
    room.total = room.pending.size;
    io.to(room.hostId).emit('round_started', { actNumber: room.actNumber, prompt, legacy, total: room.total });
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

  socket.on('vote_believe', (code) => {
    const room = rooms.get(code);
    if (!room || room.phase !== 'voting' || !room.players.some(p => p.id === socket.id)) return;
    room.voters.add(socket.id);
    const needed = Math.ceil(room.players.length / 2);
    const act = room.history.at(-1);
    if (act && room.voters.size >= needed) {
      if (!act.alive && Math.random() < .5) act.twist = Math.floor(Math.random() * 4);
      act.alive = true;
    }
    io.to(room.hostId).emit('vote_updated', { votes: room.voters.size, needed, twist: act?.twist });
  });

  socket.on('finish_game', (code) => {
    const room = hostRoom(code);
    if (!room) return;
    io.to(room.hostId).emit('show_album', {
      modeTitle: content.modes[room.mode].title,
      players: room.players.map(p => p.name),
      history: room.history
    });
    io.to(code).emit('game_finished');
  });

  socket.on('disconnect', () => {
    for (const [code, room] of rooms) {
      if (room.hostId === socket.id) { io.to(code).emit('host_gone'); rooms.delete(code); continue; }
      const i = room.players.findIndex(p => p.id === socket.id);
      if (i < 0) continue;
      room.players.splice(i, 1);
      io.to(room.hostId).emit('players_updated', room.players);
      if (room.phase !== 'creating') continue;
      for (const key of room.pending) if (key.startsWith(socket.id + ':')) { room.pending.delete(key); room.total--; }
      progress(room);
      if (room.pending.size === 0 && room.players.length) reveal(code, room);
      else if (room.players.length === 0) room.phase = 'lobby';
    }
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Сервер запущен на порту ${PORT}`);
});
