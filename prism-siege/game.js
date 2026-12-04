'use strict';
// js/00-util.js
const TAU = Math.PI * 2;
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const lerp = (a, b, t) => a + (b - a) * t;
const rand = (a = 1, b) => (b === undefined ? Math.random() * a : a + Math.random() * (b - a));
const randInt = (a, b) => Math.floor(rand(a, b + 1));
const pick = (arr) => arr[(Math.random() * arr.length) | 0];
function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = (Math.random() * (i + 1)) | 0;
    const t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}
function fmtTime(s) {
  s = Math.max(0, Math.floor(s));
  const m = Math.floor(s / 60), r = s % 60;
  return m + ':' + (r < 10 ? '0' : '') + r;
}
function removeAt(arr, i) {
  const last = arr.length - 1;
  if (i !== last) arr[i] = arr[last];
  arr.pop();
}
// Distance from point to segment, squared.
function segDist2(px, py, ax, ay, bx, by) {
  const abx = bx - ax, aby = by - ay;
  const len2 = abx * abx + aby * aby || 1;
  let t = ((px - ax) * abx + (py - ay) * aby) / len2;
  t = t < 0 ? 0 : t > 1 ? 1 : t;
  const dx = ax + abx * t - px, dy = ay + aby * t - py;
  return dx * dx + dy * dy;
}

// Uniform spatial hash used for enemy lookups.
class Grid {
  constructor(cell) { this.cell = cell; this.map = new Map(); this.pool = []; this.used = []; }
  clear() {
    for (let i = 0; i < this.used.length; i++) { this.used[i].length = 0; this.pool.push(this.used[i]); }
    this.used.length = 0;
    this.map.clear();
  }
  insert(o) {
    const c = this.cell;
    const k = (Math.floor(o.x / c) + 32768) * 65536 + (Math.floor(o.y / c) + 32768);
    let b = this.map.get(k);
    if (!b) { b = this.pool.pop() || []; this.used.push(b); this.map.set(k, b); }
    b.push(o);
  }
  query(x, y, r, out) {
    out.length = 0;
    const c = this.cell;
    const x0 = Math.floor((x - r) / c), x1 = Math.floor((x + r) / c);
    const y0 = Math.floor((y - r) / c), y1 = Math.floor((y + r) / c);
    for (let cx = x0; cx <= x1; cx++) {
      for (let cy = y0; cy <= y1; cy++) {
        const b = this.map.get((cx + 32768) * 65536 + (cy + 32768));
        if (b) for (let i = 0; i < b.length; i++) out.push(b[i]);
      }
    }
    return out;
  }
}

// js/01-i18n.js
const I18N = {
  en: {
    title: 'PRISM SIEGE',
    tagline: 'Survive the polygon swarm',
    play: 'Play',
    prisms: 'Prisms',
    upgrades: 'Upgrades',
    back: 'Back',
    best: 'Best: {0}',
    wins: 'Victories: {0}',
    levelUp: 'LEVEL UP!',
    chestUp: 'CHEST! Free upgrade',
    pickOne: 'Choose one',
    reroll: 'Reroll ({0})',
    newItem: 'NEW',
    lv: 'Lv {0}',
    paused: 'Paused',
    resume: 'Resume',
    quit: 'End run',
    music: 'Music',
    sfx: 'Sound',
    dmgNums: 'Damage numbers',
    on: 'On',
    off: 'Off',
    youDied: 'You were overrun',
    reviveFree: 'Revive ({0} left)',
    reviveAd: 'Revive (watch ad)',
    giveUp: 'Give up',
    runOver: 'Run over',
    victory: 'Victory!',
    victorySub: 'You broke the siege.',
    endless: 'Keep going (endless)',
    finish: 'Finish run',
    time: 'Time survived',
    level: 'Level',
    kills: 'Kills',
    crystals: 'Crystals',
    newRecord: 'New record!',
    playAgain: 'Play again',
    menu: 'Menu',
    doubleAd: 'Double crystals (watch ad)',
    doubled: 'Crystals doubled!',
    adUnavailable: 'Ad not available right now',
    adblockOn: 'Ad blocker detected: ad bonuses are unavailable.',
    select: 'Select',
    selected: 'Selected',
    unlock: 'Unlock',
    max: 'MAX',
    startsWith: 'Starts with {0}',
    hintKeys: 'Move with WASD or arrow keys',
    hintTouch: 'Drag anywhere to move',
    hintAuto: 'Your weapons fire automatically. Collect green shards to level up.',
    swarm: 'SWARM INCOMING',
    elite: 'An elite approaches',
    bossWarn: 'WARNING: {0} approaches',
    bossDown: '{0} destroyed!',
    finalWave: 'Final boss!',
    heal: 'Repair',
    healDesc: 'Restore 30 HP.',
    gold: 'Crystal cache',
    goldDesc: '+10 crystals.',
    language: 'Language',
    langName: 'English',
    loading: 'Loading…',
    lockedChar: 'Locked',
  },
  zh: {
    title: 'PRISM SIEGE',
    tagline: '在几何虫群中活下来',
    play: '开始',
    prisms: '棱镜',
    upgrades: '强化',
    back: '返回',
    best: '最佳：{0}',
    wins: '胜利次数：{0}',
    levelUp: '升级！',
    chestUp: '宝箱！免费强化',
    pickOne: '选择一项',
    reroll: '重抽（{0}）',
    newItem: '新',
    lv: '等级 {0}',
    paused: '已暂停',
    resume: '继续',
    quit: '结束本局',
    music: '音乐',
    sfx: '音效',
    dmgNums: '伤害数字',
    on: '开',
    off: '关',
    youDied: '你被包围了',
    reviveFree: '复活（剩余 {0}）',
    reviveAd: '复活（看广告）',
    giveUp: '放弃',
    runOver: '本局结束',
    victory: '胜利！',
    victorySub: '你击破了围攻。',
    endless: '继续挑战（无尽模式）',
    finish: '结束本局',
    time: '存活时间',
    level: '等级',
    kills: '击杀',
    crystals: '水晶',
    newRecord: '新纪录！',
    playAgain: '再来一局',
    menu: '主菜单',
    doubleAd: '水晶翻倍（看广告）',
    doubled: '水晶已翻倍！',
    adUnavailable: '暂时没有可用广告',
    adblockOn: '检测到广告拦截，广告奖励不可用。',
    select: '选择',
    selected: '已选择',
    unlock: '解锁',
    max: '已满级',
    startsWith: '初始武器：{0}',
    hintKeys: '用 WASD 或方向键移动',
    hintTouch: '在屏幕任意位置拖动来移动',
    hintAuto: '武器会自动攻击。收集绿色碎片来升级。',
    swarm: '虫群来袭',
    elite: '精英敌人出现',
    bossWarn: '警告：{0} 正在接近',
    bossDown: '{0} 已被摧毁！',
    finalWave: '最终首领！',
    heal: '修复',
    healDesc: '恢复 30 点生命。',
    gold: '水晶补给',
    goldDesc: '+10 水晶。',
    language: '语言',
    langName: '中文',
    loading: '加载中…',
    lockedChar: '未解锁',
  },
};
let LANG = 'en';
function setLang(l) { LANG = I18N[l] ? l : 'en'; }
function t(key, ...args) {
  let s = I18N[LANG][key];
  if (s === undefined) s = I18N.en[key];
  if (s === undefined) s = key;
  for (let i = 0; i < args.length; i++) s = s.replace('{' + i + '}', args[i]);
  return s;
}
// Translate an inline {en, zh} object.
function tr(o) { return (o && (o[LANG] || o.en)) || ''; }

// js/02-platform.js
// Thin adapter over portal SDKs. Build sets window.__PS_TARGET__ ('web' | 'crazygames' | 'itch').
function withTimeout(p, ms) {
  return Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms))]);
}
const Platform = (() => {
  const target = (typeof window !== 'undefined' && window.__PS_TARGET__) || 'web';
  let sdk = null;
  let adPlaying = false;
  let inGameplay = false;
  const P = {
    target,
    isMobile: false,
    locale: (typeof navigator !== 'undefined' && navigator.language) || 'en',
    hasAds: false,
    adblock: false,
    muteBySdk: false,
    onMuteChange: null,
    async init() {
      const CG = typeof window !== 'undefined' && window.CrazyGames && window.CrazyGames.SDK;
      if (target === 'crazygames' && CG) {
        try {
          await withTimeout(CG.init(), 6000);
          if (CG.environment === 'crazygames' || CG.environment === 'local') {
            sdk = CG;
            P.hasAds = true;
            try {
              const info = sdk.user && sdk.user.systemInfo;
              if (info) {
                const dt = info.device && info.device.type;
                P.isMobile = dt === 'mobile' || dt === 'tablet';
                if (info.locale) P.locale = info.locale;
              }
            } catch (e) { /* ignore */ }
            try { P.adblock = !!(await withTimeout(sdk.ad.hasAdblock(), 2500)); } catch (e) { P.adblock = false; }
            try {
              P.muteBySdk = !!(sdk.game.settings && sdk.game.settings.muteAudio);
              sdk.game.addSettingsChangeListener((s) => {
                P.muteBySdk = !!(s && s.muteAudio);
                if (P.onMuteChange) P.onMuteChange();
              });
            } catch (e) { /* ignore */ }
            return;
          }
        } catch (e) { sdk = null; }
      }
      // No SDK: detect touch devices ourselves.
      try {
        P.isMobile = matchMedia('(pointer: coarse)').matches || /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
      } catch (e) { P.isMobile = false; }
    },
    loadingStart() { try { sdk && sdk.game.loadingStart(); } catch (e) { /* ignore */ } },
    loadingStop() { try { sdk && sdk.game.loadingStop(); } catch (e) { /* ignore */ } },
    gameplayStart() {
      if (inGameplay) return;
      inGameplay = true;
      try { sdk && sdk.game.gameplayStart(); } catch (e) { /* ignore */ }
    },
    gameplayStop() {
      if (!inGameplay) return;
      inGameplay = false;
      try { sdk && sdk.game.gameplayStop(); } catch (e) { /* ignore */ }
    },
    happytime() { try { sdk && sdk.game.happytime(); } catch (e) { /* ignore */ } },
    canRewarded() { return !!(sdk && P.hasAds && !P.adblock); },
    isAdPlaying() { return adPlaying; },
    midgameAd(done) {
      if (!sdk || !P.hasAds) { done(); return; }
      request('midgame', done, done);
    },
    rewardedAd(onReward, onFail) {
      if (!sdk || !P.hasAds) { if (onFail) onFail(); return; }
      request('rewarded', onReward, onFail);
    },
    storageGet(k) {
      if (sdk && sdk.data) { try { return sdk.data.getItem(k); } catch (e) { /* fall through */ } }
      try { return localStorage.getItem(k); } catch (e) { return null; }
    },
    storageSet(k, v) {
      if (sdk && sdk.data) { try { sdk.data.setItem(k, v); return; } catch (e) { /* fall through */ } }
      try { localStorage.setItem(k, v); } catch (e) { /* ignore */ }
    },
    onAdStart: null,
    onAdEnd: null,
  };
  function request(type, ok, fail) {
    if (adPlaying) { if (fail) fail(); return; }
    let settled = false, started = false;
    const finish = (good) => {
      if (settled) return;
      settled = true;
      if (started) { adPlaying = false; if (P.onAdEnd) P.onAdEnd(); }
      if (good) { if (ok) ok(); } else if (fail) fail();
    };
    // If the ad never starts, do not leave the player stuck.
    const guard = setTimeout(() => { if (!started) finish(false); }, 8000);
    try {
      sdk.ad.requestAd(type, {
        adStarted: () => {
          if (settled) return;
          started = true; adPlaying = true;
          if (P.onAdStart) P.onAdStart();
        },
        adFinished: () => { clearTimeout(guard); finish(true); },
        adError: () => { clearTimeout(guard); finish(false); },
      });
    } catch (e) { clearTimeout(guard); finish(false); }
  }
  return P;
})();

// js/03-save.js
const SAVE_KEY = 'prismsiege.save.v1';
function defaultSave() {
  return {
    crystals: 0,
    meta: {},
    chars: { tri: true },
    char: 'tri',
    best: { time: 0, kills: 0, level: 0, wins: 0 },
    runs: 0,
    settings: { music: true, sfx: true, dmgNums: true },
    lang: null,
  };
}
let SAVE = defaultSave();
function loadSave() {
  try {
    const raw = Platform.storageGet(SAVE_KEY);
    if (!raw) return;
    const s = JSON.parse(raw);
    const d = defaultSave();
    SAVE = Object.assign(d, s);
    SAVE.meta = Object.assign({}, s.meta || {});
    SAVE.chars = Object.assign({ tri: true }, s.chars || {});
    SAVE.best = Object.assign(defaultSave().best, s.best || {});
    SAVE.settings = Object.assign(defaultSave().settings, s.settings || {});
    if (!SAVE.chars[SAVE.char]) SAVE.char = 'tri';
  } catch (e) { SAVE = defaultSave(); }
}
function writeSave() {
  try { Platform.storageSet(SAVE_KEY, JSON.stringify(SAVE)); } catch (e) { /* ignore */ }
}
function metaLvl(id) { return SAVE.meta[id] || 0; }

// js/04-audio.js
// All sound is synthesized with WebAudio: no audio files to download.
const Sound = (() => {
  let ctx = null, master = null, sfxBus = null, musicBus = null, noiseBuf = null;
  let adMute = false;
  const last = {};
  function ensure() {
    if (ctx) {
      if (ctx.state === 'suspended') { try { ctx.resume(); } catch (e) { /* ignore */ } }
      return true;
    }
    const AC = typeof window !== 'undefined' && (window.AudioContext || window.webkitAudioContext);
    if (!AC) return false;
    try { ctx = new AC(); } catch (e) { return false; }
    master = ctx.createGain();
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -14; comp.ratio.value = 4;
    sfxBus = ctx.createGain(); musicBus = ctx.createGain();
    sfxBus.connect(comp); musicBus.connect(comp); comp.connect(master); master.connect(ctx.destination);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 0.5, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    applyMute();
    startMusic();
    return true;
  }
  function applyMute() {
    if (!ctx) return;
    const muted = adMute || Platform.muteBySdk;
    const now = ctx.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setTargetAtTime(muted ? 0 : 0.9, now, 0.03);
    sfxBus.gain.setTargetAtTime(SAVE.settings.sfx ? 0.55 : 0, now, 0.03);
    musicBus.gain.setTargetAtTime(SAVE.settings.music ? 0.22 : 0, now, 0.05);
  }
  function tone(o) {
    const now = ctx.currentTime + (o.delay || 0);
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = o.type || 'sine';
    osc.frequency.setValueAtTime(o.f, now);
    if (o.f2) osc.frequency.exponentialRampToValueAtTime(Math.max(20, o.f2), now + o.dur);
    const vol = o.vol || 0.2;
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(vol, now + (o.attack || 0.005));
    g.gain.exponentialRampToValueAtTime(0.0001, now + o.dur);
    osc.connect(g); g.connect(o.bus || sfxBus);
    osc.start(now); osc.stop(now + o.dur + 0.02);
  }
  function noise(o) {
    const now = ctx.currentTime + (o.delay || 0);
    const src = ctx.createBufferSource();
    src.buffer = noiseBuf;
    const f = ctx.createBiquadFilter();
    f.type = o.ftype || 'bandpass';
    f.frequency.setValueAtTime(o.f || 1000, now);
    if (o.f2) f.frequency.exponentialRampToValueAtTime(o.f2, now + o.dur);
    f.Q.value = o.q || 1;
    const g = ctx.createGain();
    g.gain.setValueAtTime(o.vol || 0.2, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + o.dur);
    src.connect(f); f.connect(g); g.connect(o.bus || sfxBus);
    src.start(now); src.stop(now + o.dur + 0.02);
  }
  const SFX = {
    shoot: () => tone({ type: 'square', f: 1400, f2: 700, dur: 0.05, vol: 0.025 }),
    hit: () => noise({ f: 2400, dur: 0.04, vol: 0.06, q: 2 }),
    kill: () => tone({ type: 'triangle', f: 420, f2: 90, dur: 0.1, vol: 0.08 }),
    xp: () => tone({ type: 'sine', f: 1500 + Math.random() * 500, f2: 2400, dur: 0.05, vol: 0.035 }),
    crystal: () => { tone({ type: 'sine', f: 1760, dur: 0.12, vol: 0.06 }); tone({ type: 'sine', f: 2637, dur: 0.18, vol: 0.05, delay: 0.06 }); },
    heal: () => { tone({ type: 'triangle', f: 523, f2: 1046, dur: 0.25, vol: 0.12 }); },
    level: () => { [523, 659, 784, 1047].forEach((f, i) => tone({ type: 'triangle', f, dur: 0.18, vol: 0.12, delay: i * 0.06 })); },
    pickup: () => { tone({ type: 'square', f: 660, dur: 0.06, vol: 0.05 }); tone({ type: 'square', f: 990, dur: 0.08, vol: 0.05, delay: 0.05 }); },
    hurt: () => { tone({ type: 'sawtooth', f: 220, f2: 55, dur: 0.22, vol: 0.14 }); noise({ f: 600, dur: 0.15, vol: 0.12 }); },
    nova: () => { tone({ type: 'sine', f: 160, f2: 520, dur: 0.25, vol: 0.09 }); },
    zap: () => noise({ f: 5200, f2: 1500, dur: 0.12, vol: 0.06, q: 3 }),
    lance: () => { tone({ type: 'sawtooth', f: 1800, f2: 300, dur: 0.18, vol: 0.04 }); },
    boom: () => { noise({ ftype: 'lowpass', f: 1600, f2: 120, dur: 0.35, vol: 0.18 }); tone({ type: 'sine', f: 120, f2: 40, dur: 0.3, vol: 0.18 }); },
    mine: () => { noise({ ftype: 'lowpass', f: 2200, f2: 200, dur: 0.2, vol: 0.09 }); },
    throw: () => tone({ type: 'triangle', f: 500, f2: 900, dur: 0.08, vol: 0.03 }),
    click: () => tone({ type: 'square', f: 880, dur: 0.04, vol: 0.04 }),
    boss: () => { [0, 0.35, 0.7].forEach((d) => tone({ type: 'sawtooth', f: 110, f2: 104, dur: 0.3, vol: 0.12, delay: d })); },
    shot: () => tone({ type: 'sine', f: 380, f2: 240, dur: 0.08, vol: 0.03 }),
    victory: () => { [523, 659, 784, 1047, 1319].forEach((f, i) => tone({ type: 'triangle', f, dur: 0.3, vol: 0.12, delay: i * 0.1 })); },
  };
  function play(name, gap) {
    if (!ctx || !SAVE.settings.sfx || adMute) return;
    const now = ctx.currentTime;
    const minGap = gap === undefined ? 0.035 : gap;
    if (last[name] !== undefined && now - last[name] < minGap) return;
    last[name] = now;
    const fn = SFX[name];
    if (fn) { try { fn(); } catch (e) { /* ignore */ } }
  }

  // --- Music: small step sequencer, A minor, 112 BPM ---
  const BPM = 112, STEP = 60 / BPM / 4;
  const midi = (n) => 440 * Math.pow(2, (n - 69) / 12);
  // chord roots (midi) and chord tones
  const PROG = [
    [57, [57, 60, 64, 69]], // Am
    [53, [57, 60, 65, 69]], // F
    [48, [55, 60, 64, 67]], // C
    [55, [55, 59, 62, 67]], // G
  ];
  const ARP = [0, 1, 2, 3, 2, 1, 2, 3, 0, 2, 1, 3, 2, 1, 3, 2];
  let musicOn = false, nextTime = 0, step = 0, timer = null, intensity = 0;
  function scheduleStep(time) {
    const bar = Math.floor(step / 16) % 4, s = step % 16;
    const [root, tones] = PROG[bar];
    if (s === 0 || s === 8 || (intensity >= 1 && (s === 6 || s === 14))) {
      tone({ type: 'triangle', f: midi(root - 12), dur: STEP * 3, vol: 0.32, bus: musicBus, delay: time - ctx.currentTime });
    }
    if (s % 2 === 0 || intensity >= 2) {
      const n = tones[ARP[s] % tones.length] + (intensity >= 2 && s % 4 === 3 ? 12 : 0);
      tone({ type: 'square', f: midi(n + 12), dur: STEP * 0.9, vol: 0.05, bus: musicBus, delay: time - ctx.currentTime });
    }
    if (intensity >= 1 && s % 4 === 2) noise({ ftype: 'highpass', f: 7000, dur: 0.04, vol: 0.05, bus: musicBus, delay: time - ctx.currentTime });
    if (intensity >= 2 && s % 4 === 0) tone({ type: 'sine', f: 140, f2: 45, dur: 0.12, vol: 0.35, bus: musicBus, delay: time - ctx.currentTime });
    step++;
  }
  function tick() {
    if (!ctx || !musicOn) return;
    while (nextTime < ctx.currentTime + 0.12) {
      if (nextTime < ctx.currentTime) nextTime = ctx.currentTime + 0.01;
      scheduleStep(nextTime);
      nextTime += STEP;
    }
  }
  function startMusic() {
    if (!ctx || musicOn) return;
    musicOn = true; nextTime = ctx.currentTime + 0.05; step = 0;
    timer = setInterval(tick, 30);
  }
  function stopMusic() { musicOn = false; if (timer) clearInterval(timer); timer = null; }
  function setIntensity(i) { intensity = i; }
  function setAdMute(v) { adMute = v; applyMute(); }
  function suspend() { if (ctx && ctx.state === 'running') { try { ctx.suspend(); } catch (e) { /* ignore */ } } }
  function resume() { if (ctx && ctx.state === 'suspended') { try { ctx.resume(); } catch (e) { /* ignore */ } } }
  return { ensure, play, applyMute, startMusic, stopMusic, setIntensity, setAdMute, suspend, resume, get ready() { return !!ctx; } };
})();

// js/05-data.js
const MAX_WEAPONS = 5;
const MAX_PASSIVES = 5;
const MAX_LVL = 5;

const ENEMIES = {
  drone: { sides: 3, r: 11, hp: 9, spd: 74, dmg: 8, xp: 1, color: '#ff4d6d' },
  dart: { sides: 3, r: 8, hp: 5, spd: 138, dmg: 6, xp: 1, color: '#ffb020', thin: true },
  block: { sides: 4, r: 15, hp: 32, spd: 54, dmg: 12, xp: 3, color: '#ff7a2e' },
  splitter: { sides: 5, r: 16, hp: 26, spd: 62, dmg: 10, xp: 3, color: '#ff4dd2', split: 'mini' },
  mini: { sides: 3, r: 7, hp: 5, spd: 98, dmg: 5, xp: 0, color: '#ff9de8' },
  spitter: { sides: 6, r: 15, hp: 24, spd: 66, dmg: 10, xp: 4, color: '#b56cff', ranged: true },
  charger: { sides: 4, r: 14, hp: 38, spd: 62, dmg: 14, xp: 4, color: '#ffe14d', rhombus: true, charge: true },
  brute: { sides: 8, r: 26, hp: 140, spd: 46, dmg: 20, xp: 12, color: '#ff3b3b' },
  warden: { star: 6, r: 46, hp: 1700, spd: 56, dmg: 26, xp: 80, color: '#ff2e88', boss: true, name: { en: 'The Warden', zh: '守望者' } },
  overmind: { star: 9, r: 62, hp: 4200, spd: 50, dmg: 34, xp: 200, color: '#ff3355', boss: true, name: { en: 'The Overmind', zh: '主宰' } },
};

// Spawn weights by minute.
function enemyWeights(m) {
  const w = [['drone', m < 6 ? 10 : 6]];
  if (m >= 0.75) w.push(['dart', 4]);
  if (m >= 1.75) w.push(['block', 3]);
  if (m >= 2.75) w.push(['splitter', 2.5]);
  if (m >= 3.5) w.push(['spitter', 1.6]);
  if (m >= 4.5) w.push(['charger', 2]);
  if (m >= 6) w.push(['brute', m >= 8 ? 2.4 : 1.4]);
  return w;
}

const WEAPONS = {
  bolt: {
    color: '#7df9ff',
    name: { en: 'Prism Bolt', zh: '棱光弹' },
    L: [
      { dmg: 10, cd: 0.62, n: 1, pierce: 0 },
      { dmg: 10, cd: 0.62, n: 2, pierce: 0 },
      { dmg: 15, cd: 0.62, n: 2, pierce: 1 },
      { dmg: 15, cd: 0.53, n: 3, pierce: 1 },
      { dmg: 20, cd: 0.53, n: 4, pierce: 2 },
    ],
    desc: [
      { en: 'Fires light bolts at the nearest enemy.', zh: '向最近的敌人发射光弹。' },
      { en: '+1 bolt.', zh: '光弹 +1。' },
      { en: '+5 damage. Bolts pierce 1 enemy.', zh: '伤害 +5，光弹可穿透 1 个敌人。' },
      { en: '+1 bolt. Fires 15% faster.', zh: '光弹 +1，射速提高 15%。' },
      { en: '+1 bolt, +5 damage, +1 pierce.', zh: '光弹 +1，伤害 +5，穿透 +1。' },
    ],
  },
  orbit: {
    color: '#b4ff6b',
    name: { en: 'Halo Shards', zh: '光环碎片' },
    L: [
      { dmg: 8, n: 2, radius: 72, spd: 2.8 },
      { dmg: 8, n: 3, radius: 72, spd: 2.8 },
      { dmg: 12, n: 3, radius: 86, spd: 3.1 },
      { dmg: 12, n: 4, radius: 86, spd: 3.1 },
      { dmg: 16, n: 5, radius: 96, spd: 3.6 },
    ],
    desc: [
      { en: '2 shards orbit you, cutting enemies they touch.', zh: '2 枚碎片环绕你旋转，切割碰到的敌人。' },
      { en: '+1 shard.', zh: '碎片 +1。' },
      { en: '+4 damage, wider orbit.', zh: '伤害 +4，环绕范围扩大。' },
      { en: '+1 shard.', zh: '碎片 +1。' },
      { en: '+1 shard, +4 damage, spins faster.', zh: '碎片 +1，伤害 +4，转速加快。' },
    ],
  },
  nova: {
    color: '#ffd34d',
    name: { en: 'Pulse Nova', zh: '脉冲新星' },
    L: [
      { dmg: 14, cd: 2.8, radius: 120 },
      { dmg: 20, cd: 2.8, radius: 120 },
      { dmg: 20, cd: 2.4, radius: 150 },
      { dmg: 26, cd: 2.4, radius: 150 },
      { dmg: 34, cd: 2.0, radius: 170 },
    ],
    desc: [
      { en: 'Emits a shockwave that damages and pushes enemies back.', zh: '释放冲击波，伤害并击退周围敌人。' },
      { en: '+6 damage.', zh: '伤害 +6。' },
      { en: 'Bigger radius. Pulses 15% faster.', zh: '范围扩大，频率提高 15%。' },
      { en: '+6 damage.', zh: '伤害 +6。' },
      { en: '+8 damage, bigger, pulses faster.', zh: '伤害 +8，范围更大，频率更快。' },
    ],
  },
  arc: {
    color: '#c58bff',
    name: { en: 'Chain Arc', zh: '连锁电弧' },
    L: [
      { dmg: 12, cd: 1.5, chains: 3, arcs: 1 },
      { dmg: 12, cd: 1.5, chains: 4, arcs: 1 },
      { dmg: 18, cd: 1.3, chains: 4, arcs: 1 },
      { dmg: 18, cd: 1.3, chains: 5, arcs: 2 },
      { dmg: 24, cd: 1.1, chains: 6, arcs: 2 },
    ],
    desc: [
      { en: 'Lightning strikes an enemy and jumps to 3 more.', zh: '闪电击中一个敌人，并跳向另外 3 个。' },
      { en: '+1 jump.', zh: '跳跃次数 +1。' },
      { en: '+6 damage. Strikes faster.', zh: '伤害 +6，释放更快。' },
      { en: '+1 jump. Casts 2 bolts of lightning.', zh: '跳跃 +1，同时释放 2 道闪电。' },
      { en: '+1 jump, +6 damage, strikes faster.', zh: '跳跃 +1，伤害 +6，释放更快。' },
    ],
  },
  lance: {
    color: '#e8fbff',
    name: { en: 'Light Lance', zh: '光之长枪' },
    L: [
      { dmg: 24, cd: 2.4, beams: 1 },
      { dmg: 34, cd: 2.4, beams: 1 },
      { dmg: 34, cd: 2.0, beams: 2 },
      { dmg: 44, cd: 2.0, beams: 2 },
      { dmg: 54, cd: 1.6, beams: 4 },
    ],
    desc: [
      { en: 'Fires a beam that pierces every enemy in a line.', zh: '发射一道光束，贯穿直线上的所有敌人。' },
      { en: '+10 damage.', zh: '伤害 +10。' },
      { en: 'Adds a beam behind you. Fires faster.', zh: '向身后追加一道光束，发射更快。' },
      { en: '+10 damage.', zh: '伤害 +10。' },
      { en: '4 beams in a cross, +10 damage, faster.', zh: '十字形 4 道光束，伤害 +10，更快。' },
    ],
  },
  mine: {
    color: '#ff9f43',
    name: { en: 'Glow Mines', zh: '辉光地雷' },
    L: [
      { dmg: 30, cd: 1.8, radius: 62, n: 1 },
      { dmg: 30, cd: 1.8, radius: 78, n: 1 },
      { dmg: 40, cd: 1.4, radius: 78, n: 1 },
      { dmg: 40, cd: 1.4, radius: 90, n: 2 },
      { dmg: 55, cd: 1.1, radius: 100, n: 2 },
    ],
    desc: [
      { en: 'Drops mines that explode when enemies touch them.', zh: '布下地雷，敌人碰到时爆炸。' },
      { en: 'Bigger explosions.', zh: '爆炸范围扩大。' },
      { en: '+10 damage. Drops faster.', zh: '伤害 +10，布雷更快。' },
      { en: 'Drops 2 mines at once. Bigger explosions.', zh: '一次布下 2 枚地雷，爆炸更大。' },
      { en: '+15 damage, bigger, faster.', zh: '伤害 +15，范围更大，布雷更快。' },
    ],
  },
  boomer: {
    color: '#5effc8',
    name: { en: 'Prism Boomerang', zh: '棱镜回旋镖' },
    L: [
      { dmg: 16, cd: 1.7, n: 1, size: 12 },
      { dmg: 16, cd: 1.7, n: 2, size: 12 },
      { dmg: 24, cd: 1.7, n: 2, size: 12 },
      { dmg: 24, cd: 1.4, n: 2, size: 16 },
      { dmg: 32, cd: 1.4, n: 3, size: 18 },
    ],
    desc: [
      { en: 'Throws a spinning prism that cuts through enemies and returns.', zh: '掷出旋转的棱镜，穿过敌人后飞回。' },
      { en: '+1 prism.', zh: '棱镜 +1。' },
      { en: '+8 damage.', zh: '伤害 +8。' },
      { en: 'Bigger prisms, thrown faster.', zh: '棱镜更大，投掷更快。' },
      { en: '+1 prism, +8 damage.', zh: '棱镜 +1，伤害 +8。' },
    ],
  },
};

const PASSIVES = {
  might: { name: { en: 'Might', zh: '力量' }, desc: { en: '+10% damage.', zh: '伤害 +10%。' }, color: '#ff6b6b' },
  haste: { name: { en: 'Haste', zh: '急速' }, desc: { en: 'Weapons recharge 8% faster.', zh: '武器冷却缩短 8%。' }, color: '#7df9ff' },
  swift: { name: { en: 'Swift', zh: '迅捷' }, desc: { en: '+10% move speed.', zh: '移动速度 +10%。' }, color: '#5effc8' },
  vital: { name: { en: 'Vitality', zh: '活力' }, desc: { en: '+20 max HP.', zh: '生命上限 +20。' }, color: '#ff4d6d' },
  regen: { name: { en: 'Regen', zh: '再生' }, desc: { en: 'Recover 0.5 HP per second.', zh: '每秒恢复 0.5 点生命。' }, color: '#9dff5e' },
  magnet: { name: { en: 'Magnet', zh: '磁力' }, desc: { en: '+35% pickup range.', zh: '拾取范围 +35%。' }, color: '#4dc9ff' },
  focus: { name: { en: 'Focus', zh: '聚焦' }, desc: { en: '+12% weapon area.', zh: '武器范围 +12%。' }, color: '#ffd34d' },
  wisdom: { name: { en: 'Wisdom', zh: '智慧' }, desc: { en: '+10% experience.', zh: '经验获取 +10%。' }, color: '#c58bff' },
  armor: { name: { en: 'Armor', zh: '护甲' }, desc: { en: 'Take 1 less damage per hit.', zh: '每次受到的伤害 -1。' }, color: '#b8c4d6' },
};

const META = {
  power: { max: 10, base: 15, name: { en: 'Power', zh: '威能' }, desc: { en: '+5% damage', zh: '伤害 +5%' } },
  vitality: { max: 10, base: 12, name: { en: 'Toughness', zh: '体魄' }, desc: { en: '+10 max HP', zh: '生命上限 +10' } },
  agility: { max: 5, base: 20, name: { en: 'Agility', zh: '敏捷' }, desc: { en: '+4% move speed', zh: '移动速度 +4%' } },
  reach: { max: 5, base: 10, name: { en: 'Reach', zh: '引力' }, desc: { en: '+12% pickup range', zh: '拾取范围 +12%' } },
  growth: { max: 5, base: 20, name: { en: 'Growth', zh: '成长' }, desc: { en: '+5% experience', zh: '经验获取 +5%' } },
  greed: { max: 5, base: 25, name: { en: 'Greed', zh: '贪婪' }, desc: { en: '+10% crystals', zh: '水晶获取 +10%' } },
  recovery: { max: 5, base: 25, name: { en: 'Recovery', zh: '恢复' }, desc: { en: '+0.15 HP per second', zh: '每秒恢复 +0.15' } },
  reroll: { max: 3, base: 40, name: { en: 'Reroll', zh: '重抽' }, desc: { en: '+1 reroll per run', zh: '每局重抽次数 +1' } },
  revival: { max: 1, base: 220, name: { en: 'Second Chance', zh: '复生' }, desc: { en: 'Revive once per run', zh: '每局可复活一次' } },
};
function metaCost(id) {
  const m = META[id], l = metaLvl(id);
  return Math.round(m.base * Math.pow(l + 1, 1.35));
}

const CHARS = {
  tri: { sides: 3, color: '#5ef6ff', weapon: 'bolt', cost: 0, name: { en: 'Tri', zh: '三棱' }, perk: { en: 'Balanced.', zh: '均衡型。' } },
  quad: { sides: 4, color: '#9dff5e', weapon: 'orbit', cost: 60, hp: 20, speed: -0.05, name: { en: 'Quad', zh: '四方' }, perk: { en: '+20 max HP, 5% slower.', zh: '生命上限 +20，移速 -5%。' } },
  penta: { sides: 5, color: '#ffd34d', weapon: 'nova', cost: 150, area: 0.1, name: { en: 'Penta', zh: '五芒' }, perk: { en: '+10% weapon area.', zh: '武器范围 +10%。' } },
  hexa: { sides: 6, color: '#c58bff', weapon: 'arc', cost: 300, cd: 0.1, name: { en: 'Hexa', zh: '六合' }, perk: { en: 'Weapons recharge 10% faster.', zh: '武器冷却缩短 10%。' } },
};

function xpNeed(level) {
  const l = level - 1;
  return Math.floor(5 + l * 4.5 + Math.pow(l, 1.55));
}
function hpScale(m) { return 1 + 0.22 * m + 0.045 * m * m; }

// js/06-sprites.js
function hexA(hex, a) {
  const n = parseInt(hex.slice(1), 16);
  return 'rgba(' + ((n >> 16) & 255) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a + ')';
}
// Pre-rendered glowing sprites. Drawing shadowBlur every frame is too slow, so shapes are cached.
const Sprites = (() => {
  let RES = 2;
  const cache = new Map();
  function setRes(r) {
    r = clamp(Math.round(r * 2) / 2, 1, 4);
    if (r !== RES) { RES = r; cache.clear(); }
  }
  function make(key, radius, pad, draw) {
    let s = cache.get(key);
    if (s) return s;
    const size = Math.max(2, Math.ceil((radius + pad) * 2 * RES));
    const c = document.createElement('canvas');
    c.width = c.height = size;
    const g = c.getContext('2d');
    g.translate(size / 2, size / 2);
    g.scale(RES, RES);
    g.lineJoin = 'round';
    draw(g);
    s = { img: c, w: size / RES, h: size / RES };
    cache.set(key, s);
    return s;
  }
  function polyPath(g, sides, r, rot) {
    g.beginPath();
    for (let i = 0; i < sides; i++) {
      const a = (rot || 0) + (i * TAU) / sides;
      const x = Math.cos(a) * r, y = Math.sin(a) * r;
      if (i) g.lineTo(x, y); else g.moveTo(x, y);
    }
    g.closePath();
  }
  function starPath(g, pts, r1, r2, rot) {
    g.beginPath();
    for (let i = 0; i < pts * 2; i++) {
      const a = (rot || 0) + (i * Math.PI) / pts;
      const r = i % 2 ? r2 : r1;
      const x = Math.cos(a) * r, y = Math.sin(a) * r;
      if (i) g.lineTo(x, y); else g.moveTo(x, y);
    }
    g.closePath();
  }
  function glow(g, color, lw, fillA, blur) {
    g.shadowColor = color;
    g.shadowBlur = blur * RES;
    g.fillStyle = hexA(color, fillA);
    g.fill();
    g.lineWidth = lw;
    g.strokeStyle = color;
    g.stroke();
    g.stroke();
    g.shadowBlur = 0;
    g.lineWidth = lw * 0.4;
    g.strokeStyle = 'rgba(255,255,255,0.8)';
    g.stroke();
  }
  function enemyPath(g, d, r) {
    if (d.star) { starPath(g, d.star, r, r * 0.55, -Math.PI / 2); return; }
    if (d.thin) {
      g.beginPath(); g.moveTo(r * 1.35, 0); g.lineTo(-r * 0.8, r * 0.75); g.lineTo(-r * 0.4, 0); g.lineTo(-r * 0.8, -r * 0.75); g.closePath();
      return;
    }
    if (d.rhombus) {
      g.beginPath(); g.moveTo(r * 1.25, 0); g.lineTo(0, r * 0.7); g.lineTo(-r * 1.0, 0); g.lineTo(0, -r * 0.7); g.closePath();
      return;
    }
    polyPath(g, d.sides, r, d.sides === 4 ? Math.PI / 4 : 0);
  }
  function enemy(type, flash, elite, r) {
    const d = ENEMIES[type];
    const key = 'e:' + type + (flash ? ':f' : '') + (elite ? ':el' : '') + ':' + r;
    return make(key, r * 1.35, 14, (g) => {
      const col = flash ? '#ffffff' : d.color;
      if (elite) {
        polyPath(g, 24, r * 1.3, 0);
        g.lineWidth = 2; g.strokeStyle = 'rgba(255,215,90,0.9)'; g.shadowColor = '#ffd75a'; g.shadowBlur = 10 * RES; g.stroke();
        g.shadowBlur = 0;
      }
      enemyPath(g, d, r);
      glow(g, col, d.boss ? 3.5 : 2.4, flash ? 0.7 : 0.2, d.boss ? 18 : 10);
      if (d.boss) {
        polyPath(g, d.star === 6 ? 6 : 3, r * 0.38, 0);
        glow(g, flash ? '#fff' : '#ffffff', 2, 0.25, 12);
      } else if (d.ranged) {
        g.beginPath(); g.arc(0, 0, r * 0.32, 0, TAU);
        glow(g, col, 1.6, 0.6, 6);
      }
    });
  }
  function player(sides, color) {
    return make('p:' + sides + color, 16, 16, (g) => {
      if (sides === 3) {
        g.beginPath(); g.moveTo(17, 0); g.lineTo(-10, 12); g.lineTo(-5, 0); g.lineTo(-10, -12); g.closePath();
      } else polyPath(g, sides, 14, 0);
      glow(g, color, 2.8, 0.3, 16);
      g.beginPath(); g.arc(0, 0, 3.2, 0, TAU);
      g.fillStyle = '#fff'; g.shadowColor = color; g.shadowBlur = 10 * RES; g.fill(); g.shadowBlur = 0;
    });
  }
  function dot(color, r) {
    return make('d:' + color + r, r, r * 2.2, (g) => {
      const R = r * 3;
      const gr = g.createRadialGradient(0, 0, 0, 0, 0, R);
      gr.addColorStop(0, 'rgba(255,255,255,1)');
      gr.addColorStop(0.22, hexA(color, 1));
      gr.addColorStop(0.5, hexA(color, 0.35));
      gr.addColorStop(1, hexA(color, 0));
      g.fillStyle = gr;
      g.beginPath(); g.arc(0, 0, R, 0, TAU); g.fill();
    });
  }
  function gem(color, r) {
    return make('g:' + color + r, r, 8, (g) => {
      g.beginPath(); g.moveTo(0, -r * 1.3); g.lineTo(r, 0); g.lineTo(0, r * 1.3); g.lineTo(-r, 0); g.closePath();
      glow(g, color, 1.6, 0.6, 8);
    });
  }
  function shape(key, r, pathFn, color, lw, fillA, blur) {
    return make('s:' + key + color + r, r, blur + 4, (g) => { pathFn(g, r); glow(g, color, lw, fillA, blur); });
  }
  return { setRes, enemy, player, dot, gem, shape, polyPath, starPath, get res() { return RES; } };
})();

// Small icons for upgrades, drawn once into data URLs.
const Icons = (() => {
  const cache = {};
  function draw(id, color) {
    const key = id + color;
    if (cache[key]) return cache[key];
    const S = 96;
    const c = document.createElement('canvas');
    c.width = c.height = S;
    const g = c.getContext('2d');
    g.translate(S / 2, S / 2);
    g.scale(S / 48, S / 48);
    g.lineJoin = 'round'; g.lineCap = 'round';
    g.strokeStyle = color; g.fillStyle = hexA(color, 0.25); g.lineWidth = 2.6;
    g.shadowColor = color; g.shadowBlur = 10;
    const P = Sprites.polyPath;
    const stroke = () => { g.fill(); g.stroke(); };
    switch (id) {
      case 'bolt':
        g.beginPath(); g.moveTo(-14, 10); g.lineTo(6, -4); g.stroke();
        g.beginPath(); g.arc(9, -6, 6, 0, TAU); g.fillStyle = '#fff'; g.fill(); g.stroke();
        break;
      case 'orbit':
        g.beginPath(); g.arc(0, 0, 13, 0, TAU); g.globalAlpha = 0.4; g.stroke(); g.globalAlpha = 1;
        for (let i = 0; i < 3; i++) { const a = i * TAU / 3 - 0.5; g.beginPath(); g.arc(Math.cos(a) * 13, Math.sin(a) * 13, 4.5, 0, TAU); stroke(); }
        g.beginPath(); g.arc(0, 0, 3, 0, TAU); g.fillStyle = '#fff'; g.fill();
        break;
      case 'nova':
        for (const r of [5, 11, 17]) { g.beginPath(); g.arc(0, 0, r, 0, TAU); g.globalAlpha = 1 - r / 26; g.stroke(); }
        g.globalAlpha = 1;
        break;
      case 'arc':
        g.beginPath(); g.moveTo(-14, -12); g.lineTo(-2, -4); g.lineTo(-8, 2); g.lineTo(6, 8); g.lineTo(2, 12); g.lineTo(15, 14); g.stroke();
        break;
      case 'lance':
        g.lineWidth = 4; g.beginPath(); g.moveTo(-17, 0); g.lineTo(17, 0); g.stroke();
        g.lineWidth = 1.5; g.strokeStyle = '#fff'; g.stroke();
        break;
      case 'mine':
        g.beginPath(); g.arc(0, 0, 9, 0, TAU); stroke();
        for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + Math.PI / 4; g.beginPath(); g.moveTo(Math.cos(a) * 11, Math.sin(a) * 11); g.lineTo(Math.cos(a) * 17, Math.sin(a) * 17); g.stroke(); }
        break;
      case 'boomer':
        P(g, 3, 13, -Math.PI / 2); stroke();
        g.beginPath(); g.arc(0, 2, 18, -2.6, -0.5); g.globalAlpha = 0.5; g.stroke(); g.globalAlpha = 1;
        break;
      case 'might':
        g.beginPath(); g.moveTo(0, -16); g.lineTo(11, 4); g.lineTo(4, 4); g.lineTo(4, 15); g.lineTo(-4, 15); g.lineTo(-4, 4); g.lineTo(-11, 4); g.closePath(); stroke();
        break;
      case 'haste':
        g.beginPath(); g.arc(0, 0, 14, 0, TAU); stroke();
        g.beginPath(); g.moveTo(0, -8); g.lineTo(0, 0); g.lineTo(7, 5); g.stroke();
        break;
      case 'swift':
        for (const o of [-7, 5]) { g.beginPath(); g.moveTo(o - 5, -11); g.lineTo(o + 6, 0); g.lineTo(o - 5, 11); g.stroke(); }
        break;
      case 'vital':
        g.beginPath(); g.moveTo(0, 14);
        g.bezierCurveTo(-20, 0, -12, -16, 0, -6); g.bezierCurveTo(12, -16, 20, 0, 0, 14); stroke();
        break;
      case 'regen':
        g.beginPath(); g.moveTo(-4, -14); g.lineTo(4, -14); g.lineTo(4, -4); g.lineTo(14, -4); g.lineTo(14, 4); g.lineTo(4, 4); g.lineTo(4, 14); g.lineTo(-4, 14); g.lineTo(-4, 4); g.lineTo(-14, 4); g.lineTo(-14, -4); g.lineTo(-4, -4); g.closePath(); stroke();
        break;
      case 'magnet':
        g.lineWidth = 5; g.beginPath(); g.arc(0, 0, 11, Math.PI, 0, true); g.moveTo(-11, 0); g.lineTo(-11, -12); g.moveTo(11, 0); g.lineTo(11, -12); g.stroke();
        g.lineWidth = 5; g.strokeStyle = '#fff'; g.beginPath(); g.moveTo(-11, -9); g.lineTo(-11, -13); g.moveTo(11, -9); g.lineTo(11, -13); g.stroke();
        break;
      case 'focus':
        g.beginPath(); g.arc(0, 0, 6, 0, TAU); stroke();
        for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2; g.beginPath(); g.moveTo(Math.cos(a) * 11, Math.sin(a) * 11); g.lineTo(Math.cos(a) * 18, Math.sin(a) * 18); g.stroke(); }
        break;
      case 'wisdom':
        g.beginPath(); g.moveTo(0, -16); g.lineTo(12, -2); g.lineTo(0, 16); g.lineTo(-12, -2); g.closePath(); stroke();
        g.beginPath(); g.moveTo(-12, -2); g.lineTo(12, -2); g.stroke();
        break;
      case 'armor':
        P(g, 6, 15, Math.PI / 6); stroke();
        P(g, 6, 8, Math.PI / 6); g.stroke();
        break;
      case 'heal':
        g.beginPath(); g.moveTo(0, 14); g.bezierCurveTo(-20, 0, -12, -16, 0, -6); g.bezierCurveTo(12, -16, 20, 0, 0, 14); stroke();
        break;
      case 'gold':
      case 'crystal':
        g.beginPath(); g.moveTo(0, -16); g.lineTo(11, 0); g.lineTo(0, 16); g.lineTo(-11, 0); g.closePath(); stroke();
        break;
      default: {
        // character shapes: 'char3', 'char4', ...
        const n = parseInt(id.slice(4), 10) || 3;
        if (n === 3) { g.beginPath(); g.moveTo(17, 0); g.lineTo(-10, 12); g.lineTo(-5, 0); g.lineTo(-10, -12); g.closePath(); }
        else P(g, n, 15, 0);
        stroke();
        g.beginPath(); g.arc(0, 0, 3, 0, TAU); g.fillStyle = '#fff'; g.fill();
      }
    }
    const url = c.toDataURL();
    cache[key] = url;
    return url;
  }
  return { get: draw };
})();

// js/07-game.js
// Core simulation. No DOM access here, so it can also run headless for balancing.
const Hooks = {
  sfx() {}, levelUp() {}, died() {}, victory() {}, banner() {}, boss() {}, bossDown() {},
};
const MAX_ENEMIES = 420;
const MAX_PARTICLES = 700;
const MAX_TEXTS = 36;

const G = {
  state: 'menu', // menu | play | levelup | dead | over
  t: 0,
  view: { hw: 500, hh: 281 }, // half view size in world units (set by renderer)
  player: null,
  stats: null,
  enemies: [], bullets: [], ebullets: [], pickups: [], particles: [], texts: [], fx: [], mines: [], boomers: [],
  weapons: [], passives: [],
  grid: new Grid(64),
  cam: { x: 0, y: 0, shake: 0 },
  input: { x: 0, y: 0 },
  uid: 0,
};
const _q = [];

function newRun(charId) {
  const ch = CHARS[charId] || CHARS.tri;
  G.t = 0; G.kills = 0; G.level = 1; G.xp = 0; G.xpNext = xpNeed(1);
  G.crystalsRun = 0; G.pendingLevels = 0; G.chestLevels = 0;
  for (const k of ['enemies', 'bullets', 'ebullets', 'pickups', 'particles', 'texts', 'fx', 'mines', 'boomers']) G[k].length = 0;
  G.weapons = []; G.passives = [];
  G.player = { x: 0, y: 0, r: 12, hp: 1, maxHp: 1, inv: 0, face: 0, char: charId, sides: ch.sides, color: ch.color, moving: false };
  G.stats = null;
  addWeapon(ch.weapon);
  recalcStats();
  G.player.hp = G.player.maxHp;
  G.rerolls = metaLvl('reroll');
  G.revives = metaLvl('revival');
  G.adReviveUsed = false;
  G.spawnAcc = 0; G.nextRing = 45; G.flags = {}; G.boss = null; G.won = false; G.endless = false; G.nextEndlessBoss = 0;
  G.victoryTimer = 0; G.hurtFlash = 0; G.gemCount = 0; G.finished = false;
  G.cam.x = 0; G.cam.y = 0; G.cam.shake = 0;
  G.state = 'play';
}

function passiveLvl(id) { for (const p of G.passives) if (p.id === id) return p.lvl; return 0; }
function weaponOf(id) { for (const w of G.weapons) if (w.id === id) return w; return null; }
function addWeapon(id) { G.weapons.push({ id, lvl: 1, timer: 0.35, ang: 0, uid: ++G.uid }); }

function recalcStats() {
  const p = G.player, ch = CHARS[p.char];
  const s = {
    dmg: 1 + 0.05 * metaLvl('power') + 0.1 * passiveLvl('might'),
    cd: Math.max(0.4, (1 - (ch.cd || 0)) * (1 - 0.08 * passiveLvl('haste'))),
    speed: 168 * (1 + 0.04 * metaLvl('agility') + 0.1 * passiveLvl('swift') + (ch.speed || 0)),
    maxHp: 100 + (ch.hp || 0) + 10 * metaLvl('vitality') + 20 * passiveLvl('vital'),
    regen: 0.15 * metaLvl('recovery') + 0.5 * passiveLvl('regen'),
    magnet: 72 * (1 + 0.12 * metaLvl('reach') + 0.35 * passiveLvl('magnet')),
    area: 1 + (ch.area || 0) + 0.12 * passiveLvl('focus'),
    xp: 1 + 0.05 * metaLvl('growth') + 0.1 * passiveLvl('wisdom'),
    armor: passiveLvl('armor'),
    greed: 1 + 0.1 * metaLvl('greed'),
  };
  const oldMax = p.maxHp;
  p.maxHp = s.maxHp;
  if (G.stats && s.maxHp > oldMax) p.hp += s.maxHp - oldMax;
  p.hp = Math.min(p.hp, p.maxHp);
  G.stats = s;
}

// ---------- Spawning ----------
function spawnRadius() { return Math.hypot(G.view.hw, G.view.hh) + 50; }
function spawnEnemy(type, x, y, opts) {
  const d = ENEMIES[type];
  const p = G.player;
  if (x === undefined) {
    const a = rand(TAU), R = spawnRadius() + rand(0, 60);
    x = p.x + Math.cos(a) * R; y = p.y + Math.sin(a) * R;
  }
  const m = G.t / 60;
  const mul = (opts && opts.hpMul) || 1;
  const hp = Math.round(d.hp * (d.boss ? 1 + 0.06 * m : hpScale(m)) * mul);
  const size = (opts && opts.size) || 1;
  const e = {
    type, d, x, y, kx: 0, ky: 0, vx: 0, vy: 0, r: d.r * size, hp, maxHp: hp,
    rot: rand(TAU), spin: rand(-1.6, 1.6), flash: 0, t: 0, st: 0, timer: rand(0.8, 2.4), timer2: 4,
    elite: !!(opts && opts.elite), dead: false, hits: null, dashX: 0, dashY: 0,
    dmgMul: (opts && opts.dmgMul) || 1, spiral: 0,
  };
  G.enemies.push(e);
  return e;
}
function pickType(m) {
  const w = enemyWeights(m);
  let total = 0;
  for (const x of w) total += x[1];
  let r = Math.random() * total;
  for (const x of w) { r -= x[1]; if (r <= 0) return x[0]; }
  return 'drone';
}
function swarmRing(m) {
  const p = G.player;
  const n = Math.min(70, 22 + Math.floor(m * 5));
  const R = spawnRadius() * 0.92;
  const type = m >= 4 && Math.random() < 0.5 ? 'dart' : 'drone';
  for (let i = 0; i < n; i++) {
    if (G.enemies.length >= MAX_ENEMIES + 40) break;
    const a = (i / n) * TAU;
    spawnEnemy(type, p.x + Math.cos(a) * R, p.y + Math.sin(a) * R);
  }
  Hooks.banner(t('swarm'), '#ff4d6d');
}
function spawnElite() {
  const types = G.t < 300 ? ['block', 'splitter'] : ['brute', 'charger'];
  spawnEnemy(pick(types), undefined, undefined, { elite: true, hpMul: 9, size: 1.7, dmgMul: 1.4 });
  Hooks.banner(t('elite'), '#ffd75a');
}
function spawnBoss(type) {
  const e = spawnEnemy(type);
  e.timer = 2.5; e.timer2 = 6; e.phase = 0; e.phaseT = 0;
  G.boss = e;
  Hooks.boss(e);
  Hooks.sfx('boss');
  Hooks.banner(t('bossWarn', tr(e.d.name)), '#ff2e88');
}

function director(dt) {
  const m = G.t / 60;
  const bossAlive = G.boss && !G.boss.dead;
  let rate = 2.2 + 1.6 * m + 0.12 * m * m;
  if (bossAlive) rate *= 0.5;
  rate = Math.min(rate, 34);
  G.spawnAcc += rate * dt;
  while (G.spawnAcc >= 1) {
    G.spawnAcc -= 1;
    if (G.enemies.length < MAX_ENEMIES) spawnEnemy(pickType(m));
  }
  if (G.t >= G.nextRing) { G.nextRing += 60; if (!bossAlive) swarmRing(m); }
  const f = G.flags;
  if (!f.e1 && G.t >= 150) { f.e1 = 1; spawnElite(); }
  if (!f.b1 && G.t >= 300) { f.b1 = 1; spawnBoss('warden'); }
  if (!f.e2 && G.t >= 450) { f.e2 = 1; spawnElite(); }
  if (!f.b2 && G.t >= 600) { f.b2 = 1; spawnBoss('overmind'); Hooks.banner(t('finalWave'), '#ff3355'); }
  if (G.endless && G.t >= G.nextEndlessBoss) {
    G.nextEndlessBoss = G.t + 90;
    if (!bossAlive) spawnBoss(Math.random() < 0.5 ? 'warden' : 'overmind');
  }
}

// ---------- Damage ----------
function damageEnemy(e, dmg, kx, ky) {
  if (e.dead) return;
  e.hp -= dmg;
  e.flash = 0.07;
  if (kx || ky) {
    const k = e.d.boss ? 0.05 : e.elite ? 0.25 : 1;
    e.kx += kx * k; e.ky += ky * k;
  }
  if (G.texts.length < MAX_TEXTS && SAVE.settings.dmgNums) {
    G.texts.push({ x: e.x + rand(-6, 6), y: e.y - e.r, v: Math.round(dmg), life: 0.6, max: 0.6 });
  }
  Hooks.sfx('hit');
  if (e.hp <= 0) killEnemy(e);
}
function killEnemy(e) {
  e.dead = true;
  G.kills++;
  const d = e.d;
  burst(e.x, e.y, d.color, d.boss ? 70 : e.elite ? 30 : 9, d.boss ? 380 : 180, d.boss ? 1.1 : 0.45, d.boss ? 5 : 3);
  if (d.boss) { Hooks.sfx('boom'); G.cam.shake = 18; } else Hooks.sfx('kill');
  if (d.split) {
    for (let i = 0; i < 3; i++) {
      if (G.enemies.length < MAX_ENEMIES + 60) spawnEnemy(d.split, e.x + rand(-10, 10), e.y + rand(-10, 10));
    }
  }
  if (d.xp) dropXp(e.x, e.y, d.xp * (e.elite ? 6 : 1));
  if (d.boss) {
    for (let i = 0; i < (e.type === 'overmind' ? 30 : 15); i++) addPickup('crystal', e.x + rand(-50, 50), e.y + rand(-50, 50), 1);
    addPickup('chest', e.x, e.y, 1);
    addPickup('heart', e.x + 30, e.y, 1);
    Hooks.bossDown(e);
    if (G.boss === e) G.boss = null;
    if (e.type === 'overmind' && !G.won && !G.endless) { G.won = true; G.victoryTimer = 2.2; }
  } else if (e.elite) {
    for (let i = 0; i < 6; i++) addPickup('crystal', e.x + rand(-30, 30), e.y + rand(-30, 30), 1);
    addPickup('chest', e.x, e.y, 1);
  } else {
    const r = Math.random();
    if (r < 0.028) addPickup('crystal', e.x, e.y, 1);
    else if (r < 0.036) addPickup('heart', e.x, e.y, 1);
    else if (r < 0.0385) addPickup('magnet', e.x, e.y, 1);
  }
}
function hurtPlayer(raw) {
  const p = G.player;
  if (p.inv > 0 || G.state !== 'play') return;
  const dmg = Math.max(1, Math.round(raw - G.stats.armor));
  p.hp -= dmg;
  p.inv = 0.5;
  G.cam.shake = Math.min(14, G.cam.shake + 7);
  G.hurtFlash = 0.3;
  Hooks.sfx('hurt', 0.1);
  if (p.hp <= 0) {
    p.hp = 0;
    G.state = 'dead';
    burst(p.x, p.y, p.color, 40, 300, 1, 4);
    Hooks.died();
  }
}
function revivePlayer() {
  const p = G.player;
  p.hp = Math.ceil(p.maxHp * 0.6);
  p.inv = 2.5;
  // Clear the area so the player can breathe.
  for (const e of G.enemies) {
    if (e.dead || e.d.boss) continue;
    const dx = e.x - p.x, dy = e.y - p.y;
    if (dx * dx + dy * dy < 260 * 260) killEnemyQuiet(e);
  }
  G.ebullets.length = 0;
  G.fx.push({ k: 'ring', x: p.x, y: p.y, r0: 10, r1: 280, life: 0.6, max: 0.6, color: p.color, w: 8 });
  G.state = 'play';
}
function killEnemyQuiet(e) {
  e.dead = true;
  burst(e.x, e.y, e.d.color, 4, 160, 0.4, 3);
}

// ---------- Pickups ----------
function dropXp(x, y, v) {
  // Merge into a nearby gem when there are too many on the field.
  if (G.gemCount > 300) {
    let best = null, bd = 1e12;
    for (const g of G.pickups) {
      if (g.type !== 'xp') continue;
      const d = (g.x - x) * (g.x - x) + (g.y - y) * (g.y - y);
      if (d < bd) { bd = d; best = g; }
    }
    if (best) { best.v += v; return; }
  }
  addPickup('xp', x, y, v);
}
function addPickup(type, x, y, v) {
  G.pickups.push({ type, x, y, v, pulled: false, sp: 0, t: 0 });
  if (type === 'xp') G.gemCount++;
}
function collect(pk) {
  const p = G.player;
  switch (pk.type) {
    case 'xp': gainXp(pk.v); Hooks.sfx('xp', 0.03); G.gemCount--; break;
    case 'crystal': G.crystalsRun += G.stats.greed; Hooks.sfx('crystal', 0.05); break;
    case 'heart': p.hp = Math.min(p.maxHp, p.hp + 30); Hooks.sfx('heal'); textAt(p.x, p.y - 20, '+30', '#9dff5e'); break;
    case 'magnet':
      for (const g of G.pickups) if (g.type === 'xp' || g.type === 'crystal') g.pulled = true;
      Hooks.sfx('pickup');
      break;
    case 'chest':
      G.pendingLevels++; G.chestLevels++;
      G.crystalsRun += 5 * G.stats.greed;
      Hooks.sfx('pickup');
      break;
  }
}
function gainXp(v) {
  G.xp += v * G.stats.xp;
  while (G.xp >= G.xpNext) {
    G.xp -= G.xpNext;
    G.level++;
    G.xpNext = xpNeed(G.level);
    G.pendingLevels++;
  }
}
function textAt(x, y, s, color) {
  if (G.texts.length < MAX_TEXTS) G.texts.push({ x, y, v: s, life: 0.9, max: 0.9, color });
}

// ---------- Level-up choices ----------
function rollChoices() {
  const opts = [];
  for (const w of G.weapons) if (w.lvl < MAX_LVL) opts.push({ kind: 'w', id: w.id, lvl: w.lvl + 1, wt: 1.25 });
  if (G.weapons.length < MAX_WEAPONS) {
    for (const id in WEAPONS) if (!weaponOf(id)) opts.push({ kind: 'w', id, lvl: 1, wt: G.weapons.length < 3 ? 1.3 : 0.9 });
  }
  for (const pa of G.passives) if (pa.lvl < MAX_LVL) opts.push({ kind: 'p', id: pa.id, lvl: pa.lvl + 1, wt: 0.9 });
  if (G.passives.length < MAX_PASSIVES) {
    for (const id in PASSIVES) if (!passiveLvl(id)) opts.push({ kind: 'p', id, lvl: 1, wt: 0.75 });
  }
  const out = [];
  while (out.length < 3 && opts.length) {
    let total = 0;
    for (const o of opts) total += o.wt;
    let r = Math.random() * total, idx = 0;
    for (; idx < opts.length; idx++) { r -= opts[idx].wt; if (r <= 0) break; }
    idx = Math.min(idx, opts.length - 1);
    out.push(opts[idx]);
    opts.splice(idx, 1);
  }
  if (out.length === 0) { out.push({ kind: 'heal' }, { kind: 'gold' }); }
  return out;
}
function applyChoice(c) {
  if (c.kind === 'w') {
    const w = weaponOf(c.id);
    if (w) w.lvl = c.lvl; else addWeapon(c.id);
  } else if (c.kind === 'p') {
    const pa = G.passives.find((x) => x.id === c.id);
    if (pa) pa.lvl = c.lvl; else G.passives.push({ id: c.id, lvl: 1 });
  } else if (c.kind === 'heal') {
    G.player.hp = Math.min(G.player.maxHp, G.player.hp + 30);
  } else if (c.kind === 'gold') {
    G.crystalsRun += 10;
  }
  recalcStats();
  G.pendingLevels = Math.max(0, G.pendingLevels - 1);
  if (G.chestLevels > 0) G.chestLevels--;
  if (G.pendingLevels <= 0 && G.state === 'levelup') G.state = 'play';
}

// ---------- Helpers ----------
function nearestEnemies(x, y, k, range, out) {
  out.length = 0;
  const r2 = range * range;
  const ds = [];
  for (const e of G.enemies) {
    if (e.dead) continue;
    const dx = e.x - x, dy = e.y - y, d = dx * dx + dy * dy;
    if (d > r2) continue;
    if (out.length < k) { out.push(e); ds.push(d); continue; }
    let wi = 0;
    for (let i = 1; i < ds.length; i++) if (ds[i] > ds[wi]) wi = i;
    if (d < ds[wi]) { out[wi] = e; ds[wi] = d; }
  }
  // sort by distance
  const idx = out.map((e, i) => i).sort((a, b) => ds[a] - ds[b]);
  const sorted = idx.map((i) => out[i]);
  out.length = 0;
  for (const e of sorted) out.push(e);
  return out;
}
const _near = [];
// Some weapons prioritise the boss so fights do not drag on while kiting.
function bossInRange(x, y, range) {
  const b = G.boss;
  if (!b || b.dead) return null;
  const dx = b.x - x, dy = b.y - y;
  return dx * dx + dy * dy <= (range + b.r) * (range + b.r) ? b : null;
}
function hitCooldown(e, key, cd) {
  if (!e.hits) e.hits = {};
  const last = e.hits[key];
  if (last !== undefined && G.t - last < cd) return false;
  e.hits[key] = G.t;
  return true;
}
function burst(x, y, color, n, speed, life, size) {
  for (let i = 0; i < n; i++) {
    if (G.particles.length >= MAX_PARTICLES) G.particles.shift();
    const a = rand(TAU), s = rand(0.25, 1) * speed;
    G.particles.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: life * rand(0.6, 1), max: life, color, size: size * rand(0.6, 1.2) });
  }
}

// ---------- Weapons ----------
function updateWeapons(dt) {
  const p = G.player, S = G.stats;
  for (const w of G.weapons) {
    const def = WEAPONS[w.id], s = def.L[w.lvl - 1];
    w.timer -= dt;
    switch (w.id) {
      case 'bolt': {
        if (w.timer > 0) break;
        const tg = nearestEnemies(p.x, p.y, s.n, 560, _near);
        const bb = bossInRange(p.x, p.y, 560);
        if (bb && tg.indexOf(bb) < 0) { if (tg.length >= s.n) tg.pop(); tg.unshift(bb); }
        if (!tg.length) { w.timer = 0.1; break; }
        w.timer = s.cd * S.cd;
        for (let i = 0; i < s.n; i++) {
          const e = tg[i % tg.length];
          let a = Math.atan2(e.y - p.y, e.x - p.x);
          if (i >= tg.length) a += ((i - tg.length + 1) * 0.16) * (i % 2 ? 1 : -1);
          G.bullets.push({ x: p.x, y: p.y, vx: Math.cos(a) * 560, vy: Math.sin(a) * 560, r: 5 * Math.sqrt(S.area), dmg: s.dmg * S.dmg, pierce: s.pierce, life: 1.1, color: def.color, hit: [] });
        }
        Hooks.sfx('shoot', 0.06);
        break;
      }
      case 'orbit': {
        w.ang += s.spd * dt;
        const R = s.radius * S.area, sr = 9 * Math.sqrt(S.area);
        for (let i = 0; i < s.n; i++) {
          const a = w.ang + (i * TAU) / s.n;
          const ox = p.x + Math.cos(a) * R, oy = p.y + Math.sin(a) * R;
          G.grid.query(ox, oy, sr + 70, _q);
          for (const e of _q) {
            if (e.dead) continue;
            const rr = sr + e.r;
            if ((e.x - ox) * (e.x - ox) + (e.y - oy) * (e.y - oy) > rr * rr) continue;
            if (!hitCooldown(e, w.uid, 0.45)) continue;
            const dx = e.x - p.x, dy = e.y - p.y, dl = Math.hypot(dx, dy) || 1;
            damageEnemy(e, s.dmg * S.dmg, (dx / dl) * 140, (dy / dl) * 140);
          }
        }
        break;
      }
      case 'nova': {
        if (w.timer > 0) break;
        w.timer = s.cd * S.cd;
        const R = s.radius * S.area;
        G.grid.query(p.x, p.y, R + 70, _q);
        for (const e of _q) {
          if (e.dead) continue;
          const dx = e.x - p.x, dy = e.y - p.y, dl = Math.hypot(dx, dy) || 1;
          if (dl > R + e.r) continue;
          damageEnemy(e, s.dmg * S.dmg, (dx / dl) * 320, (dy / dl) * 320);
        }
        G.fx.push({ k: 'ring', x: p.x, y: p.y, r0: 12, r1: R, life: 0.4, max: 0.4, color: def.color, w: 6, follow: true });
        Hooks.sfx('nova', 0.1);
        break;
      }
      case 'arc': {
        if (w.timer > 0) break;
        const first = nearestEnemies(p.x, p.y, s.arcs, 320 * S.area, _near).slice();
        const ab = bossInRange(p.x, p.y, 380 * S.area);
        if (ab && first.indexOf(ab) < 0) { if (first.length >= s.arcs) first.pop(); first.unshift(ab); }
        if (!first.length) { w.timer = 0.15; break; }
        w.timer = s.cd * S.cd;
        const used = new Set();
        for (const start of first) {
          let cur = start, px = p.x, py = p.y;
          const pts = [px, py];
          for (let j = 0; j <= s.chains && cur; j++) {
            used.add(cur);
            pts.push(cur.x, cur.y);
            damageEnemy(cur, s.dmg * S.dmg, 0, 0);
            px = cur.x; py = cur.y;
            // next target
            let best = null, bd = (150 * S.area) * (150 * S.area);
            G.grid.query(px, py, 150 * S.area, _q);
            for (const e of _q) {
              if (e.dead || used.has(e)) continue;
              const d = (e.x - px) * (e.x - px) + (e.y - py) * (e.y - py);
              if (d < bd) { bd = d; best = e; }
            }
            cur = best;
          }
          G.fx.push({ k: 'arc', pts, life: 0.18, max: 0.18, color: def.color, seed: Math.random() * 1000 });
        }
        Hooks.sfx('zap', 0.08);
        break;
      }
      case 'lance': {
        if (w.timer > 0) break;
        w.timer = s.cd * S.cd;
        const tg = nearestEnemies(p.x, p.y, 1, 700, _near);
        const lb = bossInRange(p.x, p.y, 680);
        const aim = lb || tg[0];
        const base = aim ? Math.atan2(aim.y - p.y, aim.x - p.x) : p.face;
        const len = 680, width = 11 * S.area;
        for (let b = 0; b < s.beams; b++) {
          const a = base + (b * TAU) / s.beams;
          const x2 = p.x + Math.cos(a) * len, y2 = p.y + Math.sin(a) * len;
          for (const e of G.enemies) {
            if (e.dead) continue;
            const rr = width + e.r;
            if (segDist2(e.x, e.y, p.x, p.y, x2, y2) <= rr * rr) damageEnemy(e, s.dmg * S.dmg, Math.cos(a) * 90, Math.sin(a) * 90);
          }
          G.fx.push({ k: 'beam', x1: p.x, y1: p.y, x2, y2, life: 0.28, max: 0.28, color: def.color, w: width });
        }
        Hooks.sfx('lance', 0.1);
        break;
      }
      case 'mine': {
        if (w.timer > 0) break;
        w.timer = s.cd * S.cd;
        for (let i = 0; i < s.n; i++) {
          if (G.mines.length >= 26) G.mines.shift();
          const a = rand(TAU), off = s.n > 1 ? 26 : 0;
          G.mines.push({ x: p.x + Math.cos(a) * off, y: p.y + Math.sin(a) * off, arm: 0.35, life: 9, R: s.radius * S.area, dmg: s.dmg * S.dmg, t: 0 });
        }
        break;
      }
      case 'boomer': {
        if (w.timer > 0) break;
        w.timer = s.cd * S.cd;
        const tg = nearestEnemies(p.x, p.y, s.n, 420, _near);
        const ob = bossInRange(p.x, p.y, 420);
        if (ob && tg.indexOf(ob) < 0) { if (tg.length >= s.n) tg.pop(); tg.unshift(ob); }
        for (let i = 0; i < s.n; i++) {
          const a = tg.length ? Math.atan2(tg[i % tg.length].y - p.y, tg[i % tg.length].x - p.x) + (i >= tg.length ? 0.5 * i : 0) : p.face + (i * TAU) / s.n;
          G.boomers.push({ x: p.x, y: p.y, vx: Math.cos(a) * 470, vy: Math.sin(a) * 470, back: false, t: 0, size: s.size * Math.sqrt(S.area), dmg: s.dmg * S.dmg, rot: 0, uid: ++G.uid, color: def.color });
        }
        Hooks.sfx('throw', 0.08);
        break;
      }
    }
  }
}

function updateProjectiles(dt) {
  const B = G.bullets;
  for (let i = B.length - 1; i >= 0; i--) {
    const b = B[i];
    b.x += b.vx * dt; b.y += b.vy * dt; b.life -= dt;
    let dead = b.life <= 0;
    if (!dead) {
      G.grid.query(b.x, b.y, b.r + 70, _q);
      for (const e of _q) {
        if (e.dead || b.hit.indexOf(e) >= 0) continue;
        const rr = b.r + e.r;
        if ((e.x - b.x) * (e.x - b.x) + (e.y - b.y) * (e.y - b.y) > rr * rr) continue;
        b.hit.push(e);
        const sp = Math.hypot(b.vx, b.vy) || 1;
        damageEnemy(e, b.dmg, (b.vx / sp) * 60, (b.vy / sp) * 60);
        burst(b.x, b.y, b.color, 2, 120, 0.2, 2);
        if (--b.pierce < 0) { dead = true; break; }
      }
    }
    if (dead) removeAt(B, i);
  }
  // boomerangs
  const p = G.player;
  for (let i = G.boomers.length - 1; i >= 0; i--) {
    const o = G.boomers[i];
    o.t += dt; o.rot += 14 * dt;
    if (!o.back) {
      o.vx *= Math.pow(0.18, dt); o.vy *= Math.pow(0.18, dt);
      if (o.t > 0.75) o.back = true;
    } else {
      const dx = p.x - o.x, dy = p.y - o.y, dl = Math.hypot(dx, dy) || 1;
      const sp = Math.min(900, 250 + (o.t - 0.75) * 900);
      o.vx = (dx / dl) * sp; o.vy = (dy / dl) * sp;
      if (dl < 18 || o.t > 4) { removeAt(G.boomers, i); continue; }
    }
    o.x += o.vx * dt; o.y += o.vy * dt;
    G.grid.query(o.x, o.y, o.size + 70, _q);
    for (const e of _q) {
      if (e.dead) continue;
      const rr = o.size + e.r;
      if ((e.x - o.x) * (e.x - o.x) + (e.y - o.y) * (e.y - o.y) > rr * rr) continue;
      if (!hitCooldown(e, o.uid, 0.3)) continue;
      damageEnemy(e, o.dmg, o.vx * 0.15, o.vy * 0.15);
    }
  }
  // mines
  for (let i = G.mines.length - 1; i >= 0; i--) {
    const m = G.mines[i];
    m.t += dt; m.arm -= dt; m.life -= dt;
    let boom = false;
    if (m.arm <= 0) {
      G.grid.query(m.x, m.y, 80, _q);
      for (const e of _q) {
        if (e.dead) continue;
        const rr = 12 + e.r;
        if ((e.x - m.x) * (e.x - m.x) + (e.y - m.y) * (e.y - m.y) <= rr * rr) { boom = true; break; }
      }
    }
    if (boom) {
      G.grid.query(m.x, m.y, m.R + 70, _q);
      for (const e of _q) {
        if (e.dead) continue;
        const dx = e.x - m.x, dy = e.y - m.y, dl = Math.hypot(dx, dy) || 1;
        if (dl <= m.R + e.r) damageEnemy(e, m.dmg, (dx / dl) * 200, (dy / dl) * 200);
      }
      G.fx.push({ k: 'ring', x: m.x, y: m.y, r0: 8, r1: m.R, life: 0.35, max: 0.35, color: WEAPONS.mine.color, w: 10 });
      burst(m.x, m.y, WEAPONS.mine.color, 14, 260, 0.45, 3);
      Hooks.sfx('mine', 0.06);
      G.cam.shake = Math.min(8, G.cam.shake + 1.5);
      removeAt(G.mines, i);
    } else if (m.life <= 0) removeAt(G.mines, i);
  }
}

// ---------- Enemies ----------
function enemyShoot(e, a, speed, dmg, r) {
  G.ebullets.push({ x: e.x + Math.cos(a) * e.r, y: e.y + Math.sin(a) * e.r, vx: Math.cos(a) * speed, vy: Math.sin(a) * speed, r: r || 6, dmg, life: 6 });
}
function radial(e, n, speed, off, dmg) {
  for (let i = 0; i < n; i++) enemyShoot(e, off + (i * TAU) / n, speed, dmg, 7);
  Hooks.sfx('shot', 0.1);
}
function updateBoss(e, dt, ux, uy, dist) {
  const m = G.t / 60;
  const dmg = 10 + m * 0.8;
  e.timer -= dt; e.timer2 -= dt;
  const catchUp = dist > 380 ? 2.6 : 1;
  if (e.type === 'warden') {
    e.vx = ux * e.d.spd * catchUp; e.vy = uy * e.d.spd * catchUp;
    if (e.timer <= 0) {
      radial(e, e.hp < e.maxHp * 0.5 ? 20 : 14, 165, e.rot, dmg);
      e.timer = e.hp < e.maxHp * 0.5 ? 2.0 : 2.7;
    }
    if (e.timer2 <= 0) {
      e.timer2 = 7;
      for (let i = 0; i < 6; i++) { const a = (i * TAU) / 6; spawnEnemy('drone', e.x + Math.cos(a) * 70, e.y + Math.sin(a) * 70); }
    }
  } else {
    // Overmind: cycles through spiral, dash and burst phases.
    e.phaseT += dt;
    const ph = e.phase;
    if (ph === 0) { // spiral
      e.vx = ux * e.d.spd * 0.4 * catchUp; e.vy = uy * e.d.spd * 0.4 * catchUp;
      if (e.timer <= 0) {
        e.timer = 0.11;
        e.spiral += 0.33;
        enemyShoot(e, e.spiral, 150, dmg, 7);
        enemyShoot(e, e.spiral + Math.PI, 150, dmg, 7);
        Hooks.sfx('shot', 0.12);
      }
      if (e.phaseT > 3.2) { e.phase = 1; e.phaseT = 0; e.dashX = ux; e.dashY = uy; }
    } else if (ph === 1) { // windup + dash
      if (e.phaseT < 0.7) { e.vx = 0; e.vy = 0; } else { e.vx = e.dashX * 380; e.vy = e.dashY * 380; }
      if (e.phaseT > 1.5) { e.phase = 2; e.phaseT = 0; e.timer = 0; }
    } else { // bursts + summons
      e.vx = ux * e.d.spd * catchUp; e.vy = uy * e.d.spd * catchUp;
      if (e.timer <= 0) { e.timer = 1.1; radial(e, 22, 175, rand(TAU), dmg); }
      if (e.timer2 <= 0) {
        e.timer2 = 9;
        for (let i = 0; i < 4; i++) { const a = (i * TAU) / 4; spawnEnemy('splitter', e.x + Math.cos(a) * 90, e.y + Math.sin(a) * 90); }
      }
      if (e.phaseT > 3.4) { e.phase = 0; e.phaseT = 0; e.timer = 0; }
    }
  }
}

function updateEnemies(dt) {
  const p = G.player;
  const m = G.t / 60;
  const contactScale = 1 + 0.08 * m;
  const spdScale = 1 + 0.025 * Math.min(m, 14);
  const relocate2 = Math.pow(spawnRadius() * 1.55, 2);
  for (const e of G.enemies) {
    if (e.dead) continue;
    e.t += dt; e.flash -= dt;
    const dx = p.x - e.x, dy = p.y - e.y;
    const d2 = dx * dx + dy * dy;
    const dist = Math.sqrt(d2) || 1;
    const ux = dx / dist, uy = dy / dist;
    const d = e.d;
    let face = false;
    if (d.boss) {
      updateBoss(e, dt, ux, uy, dist);
      e.rot += 0.6 * dt;
    } else if (d.ranged) {
      e.timer -= dt;
      const sp = d.spd;
      if (dist > 290) { e.vx = ux * sp; e.vy = uy * sp; } else if (dist < 210) { e.vx = -ux * sp * 0.8; e.vy = -uy * sp * 0.8; } else { e.vx = -uy * sp * 0.6; e.vy = ux * sp * 0.6; }
      if (e.timer <= 0 && dist < 560) { e.timer = 2.7; enemyShoot(e, Math.atan2(dy, dx), 175, 9 + m * 0.6, 6); Hooks.sfx('shot', 0.15); }
      e.rot += e.spin * dt;
    } else if (d.charge) {
      e.timer -= dt;
      if (e.st === 0) {
        e.vx = ux * d.spd * spdScale; e.vy = uy * d.spd * spdScale;
        if (dist < 340 && e.timer <= 0) { e.st = 1; e.stT = 0.65; e.dashX = ux; e.dashY = uy; }
      } else if (e.st === 1) {
        e.vx = 0; e.vy = 0; e.stT -= dt;
        e.flash = Math.sin(e.t * 40) > 0 ? 0.02 : 0;
        if (e.stT <= 0) { e.st = 2; e.stT = 0.55; }
      } else {
        e.vx = e.dashX * 440; e.vy = e.dashY * 440; e.stT -= dt;
        if (e.stT <= 0) { e.st = 0; e.timer = 1.8; }
      }
      e.rot = Math.atan2(e.st === 0 ? e.vy : e.dashY, e.st === 0 ? e.vx : e.dashX);
      face = true;
    } else {
      e.vx = ux * d.spd * spdScale; e.vy = uy * d.spd * spdScale;
      if (d.thin) { e.rot = Math.atan2(uy, ux); face = true; } else e.rot += e.spin * dt;
    }
    // separation
    if (!d.boss) {
      G.grid.query(e.x, e.y, e.r * 2, _q);
      let n = 0;
      for (const o of _q) {
        if (o === e || o.dead) continue;
        const ox = e.x - o.x, oy = e.y - o.y, rr = e.r + o.r;
        const od2 = ox * ox + oy * oy;
        if (od2 >= rr * rr || od2 === 0) continue;
        const od = Math.sqrt(od2), push = (rr - od) / rr;
        e.vx += (ox / od) * push * 90; e.vy += (oy / od) * push * 90;
        if (++n >= 6) break;
      }
    }
    e.x += (e.vx + e.kx) * dt;
    e.y += (e.vy + e.ky) * dt;
    const kd = Math.max(0, 1 - 9 * dt);
    e.kx *= kd; e.ky *= kd;
    // contact damage
    const cr = e.r + p.r * 0.8;
    if (d2 < cr * cr) hurtPlayer(d.dmg * contactScale * e.dmgMul);
    // keep enemies around the player
    if (!d.boss && d2 > relocate2) {
      const a = Math.atan2(-dy, -dx) + Math.PI + rand(-0.6, 0.6);
      const R = spawnRadius() + rand(0, 40);
      e.x = p.x + Math.cos(a) * R; e.y = p.y + Math.sin(a) * R;
    }
  }
}

function updateEBullets(dt) {
  const p = G.player;
  for (let i = G.ebullets.length - 1; i >= 0; i--) {
    const b = G.ebullets[i];
    b.x += b.vx * dt; b.y += b.vy * dt; b.life -= dt;
    const rr = b.r + p.r * 0.7;
    if ((b.x - p.x) * (b.x - p.x) + (b.y - p.y) * (b.y - p.y) < rr * rr) {
      hurtPlayer(b.dmg);
      removeAt(G.ebullets, i);
      continue;
    }
    if (b.life <= 0) removeAt(G.ebullets, i);
  }
}

function updatePickups(dt) {
  const p = G.player, mag = G.stats.magnet;
  const mag2 = mag * mag;
  for (let i = G.pickups.length - 1; i >= 0; i--) {
    const k = G.pickups[i];
    k.t += dt;
    const dx = p.x - k.x, dy = p.y - k.y, d2 = dx * dx + dy * dy;
    const range2 = k.type === 'chest' || k.type === 'heart' || k.type === 'magnet' ? mag2 * 0.6 : mag2;
    if (!k.pulled && d2 < range2) k.pulled = true;
    if (k.pulled) {
      const d = Math.sqrt(d2) || 1;
      k.sp = Math.min(1100, k.sp + 1400 * dt + 60);
      const step = Math.min(d, k.sp * dt);
      k.x += (dx / d) * step; k.y += (dy / d) * step;
      if (d < p.r + 10) { collect(k); removeAt(G.pickups, i); }
    }
  }
}

function updateFx(dt) {
  for (let i = G.fx.length - 1; i >= 0; i--) {
    const f = G.fx[i];
    f.life -= dt;
    if (f.follow) { f.x = G.player.x; f.y = G.player.y; }
    if (f.life <= 0) removeAt(G.fx, i);
  }
  for (let i = G.particles.length - 1; i >= 0; i--) {
    const q = G.particles[i];
    q.x += q.vx * dt; q.y += q.vy * dt;
    q.vx *= 1 - 3 * dt; q.vy *= 1 - 3 * dt;
    q.life -= dt;
    if (q.life <= 0) removeAt(G.particles, i);
  }
  for (let i = G.texts.length - 1; i >= 0; i--) {
    const q = G.texts[i];
    q.y -= 34 * dt; q.life -= dt;
    if (q.life <= 0) removeAt(G.texts, i);
  }
}

function updateGame(dt) {
  if (G.state === 'play') {
    G.t += dt;
    const p = G.player, S = G.stats;
    // movement
    const ix = G.input.x, iy = G.input.y;
    p.moving = ix !== 0 || iy !== 0;
    if (p.moving) {
      p.x += ix * S.speed * dt; p.y += iy * S.speed * dt;
      p.face = Math.atan2(iy, ix);
    }
    p.inv -= dt;
    if (S.regen > 0) p.hp = Math.min(p.maxHp, p.hp + S.regen * dt);
    G.hurtFlash = Math.max(0, G.hurtFlash - dt);

    director(dt);
    G.grid.clear();
    for (const e of G.enemies) if (!e.dead) G.grid.insert(e);
    updateWeapons(dt);
    updateProjectiles(dt);
    updateEnemies(dt);
    updateEBullets(dt);
    updatePickups(dt);
    // sweep dead enemies
    for (let i = G.enemies.length - 1; i >= 0; i--) if (G.enemies[i].dead) removeAt(G.enemies, i);
    if (G.state === 'play' && G.won && G.victoryTimer > 0) {
      G.victoryTimer -= dt;
      if (G.victoryTimer <= 0) { G.state = 'over'; Hooks.victory(); }
    }
    if (G.state === 'play' && G.pendingLevels > 0) {
      G.state = 'levelup';
      Hooks.sfx('level');
      Hooks.levelUp(rollChoices(), G.chestLevels > 0);
    }
  }
  updateFx(dt);
  // camera
  if (G.player) {
    G.cam.x += (G.player.x - G.cam.x) * Math.min(1, dt * 10);
    G.cam.y += (G.player.y - G.cam.y) * Math.min(1, dt * 10);
  }
  G.cam.shake = Math.max(0, G.cam.shake - dt * 40);
}

function continueEndless() {
  G.endless = true;
  G.won = false;
  G.nextEndlessBoss = G.t + 60;
  G.state = 'play';
}

// js/08-render.js
const Render = (() => {
  let cv, ctx, W = 0, H = 0, DPR = 1, ZOOM = 1, S = 1;
  let vignette = null, hurtVig = null;
  const stars = [];
  const deco = [];
  function init(canvas) {
    cv = canvas;
    ctx = cv.getContext('2d', { alpha: false });
    for (let i = 0; i < 90; i++) stars.push({ x: Math.random() * 1400, y: Math.random() * 1400, s: rand(0.6, 1.8), a: rand(0.2, 0.7) });
    const types = ['drone', 'dart', 'block', 'splitter', 'spitter', 'charger', 'brute'];
    for (let i = 0; i < 26; i++) deco.push({ type: pick(types), x: rand(-900, 900), y: rand(-600, 600), vx: rand(-25, 25), vy: rand(-25, 25), rot: rand(TAU), spin: rand(-1, 1) });
  }
  function resize(cssW, cssH) {
    DPR = Math.min(2, (typeof window !== 'undefined' && window.devicePixelRatio) || 1);
    W = Math.round(cssW * DPR); H = Math.round(cssH * DPR);
    cv.width = W; cv.height = H;
    ZOOM = Math.max(Math.min(cssW / 900, cssH / 506), Math.min(cssW, cssH) / 560);
    S = ZOOM * DPR;
    Sprites.setRes(S);
    G.view.hw = W / 2 / S; G.view.hh = H / 2 / S;
    vignette = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.35, W / 2, H / 2, Math.hypot(W, H) * 0.6);
    vignette.addColorStop(0, 'rgba(0,0,0,0)');
    vignette.addColorStop(1, 'rgba(0,0,0,0.55)');
    hurtVig = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.3, W / 2, H / 2, Math.hypot(W, H) * 0.6);
    hurtVig.addColorStop(0, 'rgba(255,30,60,0)');
    hurtVig.addColorStop(1, 'rgba(255,30,60,0.6)');
  }
  function drawSprite(spr, x, y, rot, cx, cy, alpha) {
    const c = Math.cos(rot) * S, s = Math.sin(rot) * S;
    ctx.setTransform(c, s, -s, c, (x - cx) * S + W / 2, (y - cy) * S + H / 2);
    if (alpha !== undefined) ctx.globalAlpha = alpha;
    ctx.drawImage(spr.img, -spr.w / 2, -spr.h / 2, spr.w, spr.h);
    if (alpha !== undefined) ctx.globalAlpha = 1;
  }
  function world(cx, cy) { ctx.setTransform(S, 0, 0, S, W / 2 - cx * S, H / 2 - cy * S); }

  function background(cx, cy) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = '#060914';
    ctx.fillRect(0, 0, W, H);
    // parallax stars
    const hw = G.view.hw, hh = G.view.hh;
    ctx.fillStyle = '#9fb8ff';
    const px = cx * 0.4, py = cy * 0.4, T = 1400;
    for (const st of stars) {
      let sx = ((st.x - px) % T + T) % T - T / 2;
      let sy = ((st.y - py) % T + T) % T - T / 2;
      if (Math.abs(sx) > hw + 5 || Math.abs(sy) > hh + 5) continue;
      ctx.globalAlpha = st.a;
      ctx.fillRect(W / 2 + sx * S, H / 2 + sy * S, st.s * S, st.s * S);
    }
    ctx.globalAlpha = 1;
    // grid
    world(cx, cy);
    const step = 64;
    const x0 = Math.floor((cx - hw) / step) * step, x1 = cx + hw;
    const y0 = Math.floor((cy - hh) / step) * step, y1 = cy + hh;
    ctx.lineWidth = 1 / ZOOM;
    ctx.strokeStyle = 'rgba(70,110,255,0.09)';
    ctx.beginPath();
    for (let x = x0; x <= x1; x += step) { ctx.moveTo(x, cy - hh); ctx.lineTo(x, y1); }
    for (let y = y0; y <= y1; y += step) { ctx.moveTo(cx - hw, y); ctx.lineTo(x1, y); }
    ctx.stroke();
    ctx.strokeStyle = 'rgba(90,140,255,0.16)';
    ctx.beginPath();
    const big = step * 4;
    for (let x = Math.floor((cx - hw) / big) * big; x <= x1; x += big) { ctx.moveTo(x, cy - hh); ctx.lineTo(x, y1); }
    for (let y = Math.floor((cy - hh) / big) * big; y <= y1; y += big) { ctx.moveTo(cx - hw, y); ctx.lineTo(x1, y); }
    ctx.stroke();
  }
  const inView = (x, y, r, cx, cy) => Math.abs(x - cx) < G.view.hw + r && Math.abs(y - cy) < G.view.hh + r;

  function drawMenuBg(dt) {
    const cam = G.cam;
    cam.x += 18 * dt; cam.y += 6 * dt;
    background(cam.x, cam.y);
    for (const d of deco) {
      d.x += d.vx * dt; d.y += d.vy * dt; d.rot += d.spin * dt;
      const ex = d.x - cam.x, ey = d.y - cam.y;
      if (ex < -G.view.hw - 60) d.x += G.view.hw * 2 + 100;
      if (ex > G.view.hw + 60) d.x -= G.view.hw * 2 + 100;
      if (ey < -G.view.hh - 60) d.y += G.view.hh * 2 + 100;
      if (ey > G.view.hh + 60) d.y -= G.view.hh * 2 + 100;
      const def = ENEMIES[d.type];
      drawSprite(Sprites.enemy(d.type, false, false, def.r), d.x, d.y, d.rot, cam.x, cam.y, 0.55);
    }
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = vignette; ctx.fillRect(0, 0, W, H);
  }

  function draw(dt, joy) {
    if (G.state === 'menu' || !G.player) { drawMenuBg(dt); return; }
    const sh = G.cam.shake;
    const cx = G.cam.x + (sh ? rand(-sh, sh) * 0.5 : 0), cy = G.cam.y + (sh ? rand(-sh, sh) * 0.5 : 0);
    background(cx, cy);
    const p = G.player;
    ctx.globalCompositeOperation = 'lighter';
    // mines
    for (const m of G.mines) {
      if (!inView(m.x, m.y, 20, cx, cy)) continue;
      const blink = m.arm > 0 ? 0.4 : 0.6 + 0.4 * Math.sin(m.t * 8);
      drawSprite(Sprites.dot(WEAPONS.mine.color, 6), m.x, m.y, 0, cx, cy, blink);
    }
    // pickups
    for (const k of G.pickups) {
      if (!inView(k.x, k.y, 20, cx, cy)) continue;
      const bob = Math.sin(k.t * 4) * 1.5;
      if (k.type === 'xp') {
        const col = k.v >= 15 ? '#ffd24d' : k.v >= 4 ? '#4dc9ff' : '#6bff8f';
        const r = k.v >= 15 ? 6 : k.v >= 4 ? 5 : 4;
        drawSprite(Sprites.gem(col, r), k.x, k.y + bob, 0, cx, cy);
      } else if (k.type === 'crystal') {
        drawSprite(Sprites.gem('#e0a8ff', 6), k.x, k.y + bob, k.t * 2, cx, cy);
      } else if (k.type === 'heart') {
        drawSprite(Sprites.shape('heart', 9, heartPath, '#ff4d6d', 2, 0.5, 10), k.x, k.y + bob, 0, cx, cy);
      } else if (k.type === 'magnet') {
        drawSprite(Sprites.shape('mag', 10, (g, r) => Sprites.polyPath(g, 4, r, Math.PI / 4), '#4dc9ff', 2, 0.4, 10), k.x, k.y + bob, k.t * 2, cx, cy);
      } else if (k.type === 'chest') {
        drawSprite(Sprites.shape('chest', 14, (g, r) => Sprites.polyPath(g, 6, r, 0), '#ffd75a', 2.6, 0.45, 16), k.x, k.y + bob, k.t, cx, cy);
      }
    }
    ctx.globalCompositeOperation = 'source-over';
    // enemies
    for (const e of G.enemies) {
      if (!inView(e.x, e.y, e.r * 1.6 + 10, cx, cy)) continue;
      drawSprite(Sprites.enemy(e.type, e.flash > 0, e.elite, e.r), e.x, e.y, e.rot, cx, cy);
    }
    ctx.globalCompositeOperation = 'lighter';
    // enemy bullets
    for (const b of G.ebullets) {
      if (!inView(b.x, b.y, 12, cx, cy)) continue;
      drawSprite(Sprites.dot('#ff3a7a', b.r), b.x, b.y, 0, cx, cy);
    }
    // player bullets
    for (const b of G.bullets) {
      if (!inView(b.x, b.y, 12, cx, cy)) continue;
      drawSprite(Sprites.dot(b.color, Math.round(b.r)), b.x, b.y, 0, cx, cy);
    }
    for (const o of G.boomers) {
      drawSprite(Sprites.shape('boom', Math.round(o.size), (g, r) => Sprites.polyPath(g, 3, r, 0), o.color, 2.4, 0.35, 10), o.x, o.y, o.rot, cx, cy);
    }
    // orbit shards
    const ow = weaponOf('orbit');
    if (ow) {
      const s = WEAPONS.orbit.L[ow.lvl - 1];
      const R = s.radius * G.stats.area, sr = Math.round(9 * Math.sqrt(G.stats.area));
      const spr = Sprites.shape('orb', sr, (g, r) => Sprites.polyPath(g, 4, r, 0), WEAPONS.orbit.color, 2.2, 0.5, 10);
      for (let i = 0; i < s.n; i++) {
        const a = ow.ang + (i * TAU) / s.n;
        drawSprite(spr, p.x + Math.cos(a) * R, p.y + Math.sin(a) * R, a * 2, cx, cy);
      }
    }
    // effects
    world(cx, cy);
    for (const f of G.fx) {
      const k = f.life / f.max;
      if (f.k === 'ring') {
        const r = lerp(f.r1, f.r0, k * k);
        ctx.strokeStyle = hexA(f.color, 0.8 * k);
        ctx.lineWidth = f.w * k + 1;
        ctx.beginPath(); ctx.arc(f.x, f.y, r, 0, TAU); ctx.stroke();
        ctx.fillStyle = hexA(f.color, 0.08 * k);
        ctx.fill();
      } else if (f.k === 'beam') {
        ctx.lineCap = 'round';
        ctx.strokeStyle = hexA('#5ef6ff', 0.35 * k);
        ctx.lineWidth = f.w * 2.4 * k;
        ctx.beginPath(); ctx.moveTo(f.x1, f.y1); ctx.lineTo(f.x2, f.y2); ctx.stroke();
        ctx.strokeStyle = hexA('#ffffff', 0.9 * k);
        ctx.lineWidth = f.w * 0.7 * k;
        ctx.stroke();
      } else if (f.k === 'arc') {
        ctx.strokeStyle = hexA(f.color, 0.9 * k);
        ctx.lineWidth = 3;
        ctx.beginPath();
        let seed = f.seed;
        for (let i = 0; i + 3 < f.pts.length; i += 2) {
          const ax = f.pts[i], ay = f.pts[i + 1], bx = f.pts[i + 2], by = f.pts[i + 3];
          ctx.moveTo(ax, ay);
          for (let j = 1; j < 5; j++) {
            seed = (seed * 9301 + 49297) % 233280;
            const jt = j / 5, off = (seed / 233280 - 0.5) * 22;
            ctx.lineTo(lerp(ax, bx, jt) + off, lerp(ay, by, jt) - off);
          }
          ctx.lineTo(bx, by);
        }
        ctx.stroke();
        ctx.strokeStyle = hexA('#ffffff', 0.8 * k);
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }
    }
    // particles
    for (const q of G.particles) {
      if (!inView(q.x, q.y, 4, cx, cy)) continue;
      ctx.globalAlpha = Math.max(0, q.life / q.max);
      ctx.fillStyle = q.color;
      ctx.fillRect(q.x - q.size / 2, q.y - q.size / 2, q.size, q.size);
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
    // player
    if (G.state !== 'dead' || p.hp > 0) {
      const blink = p.inv > 0 && Math.sin(G.t * 40) > 0 ? 0.35 : 1;
      const rot = p.sides === 3 ? p.face : G.t * 1.5;
      drawSprite(Sprites.player(p.sides, p.color), p.x, p.y, rot, cx, cy, blink);
    }
    // magnet hint ring
    world(cx, cy);
    ctx.strokeStyle = 'rgba(94,246,255,0.06)';
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(p.x, p.y, G.stats.magnet, 0, TAU); ctx.stroke();
    // damage numbers
    if (G.texts.length) {
      ctx.textAlign = 'center';
      ctx.font = 'bold 13px system-ui, sans-serif';
      for (const q of G.texts) {
        ctx.globalAlpha = Math.min(1, q.life / q.max * 1.6);
        ctx.fillStyle = q.color || '#ffffff';
        ctx.strokeStyle = 'rgba(0,0,0,0.6)';
        ctx.lineWidth = 3;
        ctx.strokeText(q.v, q.x, q.y);
        ctx.fillText(q.v, q.x, q.y);
      }
      ctx.globalAlpha = 1;
    }
    // boss pointer
    if (G.boss && !G.boss.dead) {
      const b = G.boss;
      if (!inView(b.x, b.y, -10, cx, cy)) {
        const a = Math.atan2(b.y - p.y, b.x - p.x);
        const r = Math.min(G.view.hw, G.view.hh) - 30;
        const ax = cx + Math.cos(a) * r, ay = cy + Math.sin(a) * r;
        ctx.setTransform(Math.cos(a) * S, Math.sin(a) * S, -Math.sin(a) * S, Math.cos(a) * S, (ax - cx) * S + W / 2, (ay - cy) * S + H / 2);
        ctx.fillStyle = '#ff2e88';
        ctx.beginPath(); ctx.moveTo(14, 0); ctx.lineTo(-6, 9); ctx.lineTo(-6, -9); ctx.closePath(); ctx.fill();
      }
    }
    // screen overlays
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = vignette; ctx.fillRect(0, 0, W, H);
    const low = p.hp / p.maxHp;
    const hv = Math.max(G.hurtFlash / 0.3, low < 0.3 ? (0.3 - low) / 0.3 * (0.6 + 0.4 * Math.sin(G.t * 6)) : 0);
    if (hv > 0) { ctx.globalAlpha = Math.min(1, hv); ctx.fillStyle = hurtVig; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
    // joystick
    if (joy && joy.active) {
      ctx.globalAlpha = 0.5;
      ctx.strokeStyle = '#cfe6ff';
      ctx.lineWidth = 2 * DPR;
      ctx.beginPath(); ctx.arc(joy.ox * DPR, joy.oy * DPR, joy.max * DPR, 0, TAU); ctx.stroke();
      ctx.fillStyle = '#cfe6ff';
      ctx.beginPath(); ctx.arc((joy.ox + joy.dx) * DPR, (joy.oy + joy.dy) * DPR, 18 * DPR, 0, TAU); ctx.fill();
      ctx.globalAlpha = 1;
    }
  }
  function heartPath(g, r) {
    g.beginPath(); g.moveTo(0, r * 0.9);
    g.bezierCurveTo(-r * 1.4, 0, -r * 0.8, -r * 1.1, 0, -r * 0.4);
    g.bezierCurveTo(r * 0.8, -r * 1.1, r * 1.4, 0, 0, r * 0.9);
    g.closePath();
  }
  return { init, resize, draw, get canvas() { return cv; } };
})();

// js/09-ui.js
const UI = (() => {
  const $ = (id) => document.getElementById(id);
  let overlay, hud, els = {};
  let bannerTimer = 0, hintTimer = 0;
  let lastHud = { t: -1, kills: -1, crys: -1, lvl: -1 };
  let currentChoices = null;

  function init() {
    overlay = $('overlay'); hud = $('hud');
    for (const id of ['xpfill', 'lvl', 'hpfill', 'hptext', 'timer', 'kills', 'crys', 'bossbar', 'bossname', 'bossfill', 'loadout', 'banner', 'hint', 'adblock']) els[id] = $(id);
    overlay.addEventListener('click', onClick);
    hud.addEventListener('click', onClick);
  }
  function onClick(ev) {
    const b = ev.target.closest('[data-act]');
    if (!b || b.disabled) return;
    ev.preventDefault();
    Sound.ensure();
    Sound.play('click', 0.02);
    const fn = Actions[b.dataset.act];
    if (fn) fn(b.dataset.arg);
  }
  function show(html, cls) {
    overlay.innerHTML = '<div class="panel ' + (cls || '') + '">' + html + '</div>';
    overlay.classList.add('on');
  }
  function hide() { overlay.classList.remove('on'); overlay.innerHTML = ''; currentChoices = null; }
  function crystalIcon() { return '<img class="ci" src="' + Icons.get('crystal', '#e0a8ff') + '" alt="">'; }
  function btn(label, act, arg, cls, disabled) {
    return '<button class="btn ' + (cls || '') + '" data-act="' + act + '"' + (arg !== undefined ? ' data-arg="' + arg + '"' : '') + (disabled ? ' disabled' : '') + '>' + label + '</button>';
  }

  // ---------- Menus ----------
  function menu() {
    hud.classList.add('hidden');
    const ch = CHARS[SAVE.char];
    const best = SAVE.best.time > 0 ? '<div class="sub">' + t('best', fmtTime(SAVE.best.time)) + (SAVE.best.wins ? ' · ' + t('wins', SAVE.best.wins) : '') + '</div>' : '';
    show(
      '<h1 class="logo">PRISM<span>SIEGE</span></h1>' +
      '<div class="tagline">' + t('tagline') + '</div>' +
      '<div class="menu-char"><img src="' + Icons.get('char' + ch.sides, ch.color) + '" alt=""><span>' + tr(ch.name) + '</span></div>' +
      btn(t('play'), 'play', undefined, 'primary big') +
      '<div class="row">' + btn(t('prisms'), 'chars') + btn(t('upgrades'), 'shop') + '</div>' +
      '<div class="wallet">' + crystalIcon() + '<b>' + SAVE.crystals + '</b></div>' + best +
      '<div class="row small">' +
      btn('♪ ' + (SAVE.settings.music ? t('on') : t('off')), 'toggle', 'music', 'ghost') +
      btn('🔊 ' + (SAVE.settings.sfx ? t('on') : t('off')), 'toggle', 'sfx', 'ghost') +
      btn(LANG === 'zh' ? 'English' : '中文', 'lang', undefined, 'ghost') +
      '</div>',
      'menu'
    );
  }
  function chars() {
    let cards = '';
    for (const id in CHARS) {
      const c = CHARS[id];
      const owned = !!SAVE.chars[id];
      const sel = SAVE.char === id;
      let action;
      if (sel) action = btn(t('selected'), 'noop', undefined, 'sel', true);
      else if (owned) action = btn(t('select'), 'pickChar', id, 'primary');
      else action = btn(t('unlock') + ' ' + crystalIcon() + c.cost, 'buyChar', id, 'buy', SAVE.crystals < c.cost);
      cards +=
        '<div class="card' + (sel ? ' selected' : '') + (owned ? '' : ' locked') + '">' +
        '<img class="icon" src="' + Icons.get('char' + c.sides, c.color) + '" alt="">' +
        '<div class="name" style="color:' + c.color + '">' + tr(c.name) + '</div>' +
        '<div class="desc">' + t('startsWith', tr(WEAPONS[c.weapon].name)) + '</div>' +
        '<div class="desc dim">' + tr(c.perk) + '</div>' + action + '</div>';
    }
    show('<h2>' + t('prisms') + '</h2><div class="wallet">' + crystalIcon() + '<b>' + SAVE.crystals + '</b></div><div class="cards chars">' + cards + '</div>' + btn(t('back'), 'menu'), 'wide');
  }
  function shop() {
    let cards = '';
    for (const id in META) {
      const m = META[id], l = metaLvl(id), maxed = l >= m.max, cost = metaCost(id);
      let pips = '';
      for (let i = 0; i < m.max; i++) pips += '<i class="' + (i < l ? 'on' : '') + '"></i>';
      cards +=
        '<div class="card meta">' +
        '<div class="name">' + tr(m.name) + '</div>' +
        '<div class="desc">' + tr(m.desc) + '</div>' +
        '<div class="pips">' + pips + '</div>' +
        (maxed ? btn(t('max'), 'noop', undefined, 'sel', true) : btn(crystalIcon() + cost, 'buyMeta', id, 'buy', SAVE.crystals < cost)) +
        '</div>';
    }
    show('<h2>' + t('upgrades') + '</h2><div class="wallet">' + crystalIcon() + '<b>' + SAVE.crystals + '</b></div><div class="cards metas">' + cards + '</div>' + btn(t('back'), 'menu'), 'wide');
  }

  // ---------- In-run screens ----------
  function choiceInfo(c) {
    if (c.kind === 'w') {
      const d = WEAPONS[c.id];
      return { icon: Icons.get(c.id, d.color), name: tr(d.name), desc: tr(d.desc[c.lvl - 1]), lvl: c.lvl, color: d.color };
    }
    if (c.kind === 'p') {
      const d = PASSIVES[c.id];
      return { icon: Icons.get(c.id, d.color), name: tr(d.name), desc: tr(d.desc), lvl: c.lvl, color: d.color };
    }
    if (c.kind === 'heal') return { icon: Icons.get('heal', '#ff4d6d'), name: t('heal'), desc: t('healDesc'), lvl: 0, color: '#ff4d6d' };
    return { icon: Icons.get('gold', '#e0a8ff'), name: t('gold'), desc: t('goldDesc'), lvl: 0, color: '#e0a8ff' };
  }
  function levelUp(choices, chest) {
    currentChoices = choices;
    let cards = '';
    choices.forEach((c, i) => {
      const info = choiceInfo(c);
      const tag = info.lvl === 1 ? '<span class="tag new">' + t('newItem') + '</span>' : info.lvl > 1 ? '<span class="tag">' + t('lv', info.lvl) + '</span>' : '';
      cards +=
        '<button class="card choice" data-act="pick" data-arg="' + i + '" style="--c:' + info.color + '">' +
        '<span class="key">' + (i + 1) + '</span>' +
        '<img class="icon" src="' + info.icon + '" alt="">' +
        '<span class="name">' + info.name + '</span>' + tag +
        '<span class="desc">' + info.desc + '</span></button>';
    });
    const reroll = G.rerolls > 0 ? btn(t('reroll', G.rerolls), 'reroll', undefined, 'ghost') : '';
    show('<h2 class="glow">' + (chest ? t('chestUp') : t('levelUp')) + '</h2><div class="cards choices">' + cards + '</div>' + reroll, 'levelup');
  }
  function pause() {
    show(
      '<h2>' + t('paused') + '</h2>' +
      btn(t('resume'), 'resume', undefined, 'primary big') +
      '<div class="row small">' +
      btn(t('music') + ': ' + (SAVE.settings.music ? t('on') : t('off')), 'toggle', 'music', 'ghost') +
      btn(t('sfx') + ': ' + (SAVE.settings.sfx ? t('on') : t('off')), 'toggle', 'sfx', 'ghost') +
      btn(t('dmgNums') + ': ' + (SAVE.settings.dmgNums ? t('on') : t('off')), 'toggle', 'dmgNums', 'ghost') +
      '</div>' + loadoutHtml(true) +
      btn(t('quit'), 'quit', undefined, 'danger'),
      'pause'
    );
  }
  function death() {
    let opts = '';
    if (G.revives > 0) opts += btn(t('reviveFree', G.revives), 'reviveFree', undefined, 'primary big');
    if (Platform.canRewarded() && !G.adReviveUsed) opts += btn('▶ ' + t('reviveAd'), 'reviveAd', undefined, G.revives > 0 ? '' : 'primary big');
    if (!opts) { Actions.giveUp(); return; }
    show('<h2 class="red">' + t('youDied') + '</h2>' + statsHtml() + opts + btn(t('giveUp'), 'giveUp', undefined, 'ghost'), 'death');
  }
  function statsHtml(earned) {
    return '<div class="stats">' +
      '<div><span>' + t('time') + '</span><b>' + fmtTime(G.t) + '</b></div>' +
      '<div><span>' + t('level') + '</span><b>' + G.level + '</b></div>' +
      '<div><span>' + t('kills') + '</span><b>' + G.kills + '</b></div>' +
      (earned !== undefined ? '<div><span>' + t('crystals') + '</span><b class="cr">' + crystalIcon() + '+' + earned + '</b></div>' : '') +
      '</div>';
  }
  function results(r) {
    const dbl = Platform.canRewarded() && !r.doubled && r.earned > 0 ? btn('▶ ' + t('doubleAd'), 'double', undefined, '') : '';
    show(
      '<h2 class="' + (r.victory ? 'glow' : '') + '">' + (r.victory ? t('victory') : t('runOver')) + '</h2>' +
      (r.record ? '<div class="record">' + t('newRecord') + '</div>' : '') +
      statsHtml(r.earned) + (r.doubled ? '<div class="sub">' + t('doubled') + '</div>' : '') + dbl +
      btn(t('playAgain'), 'again', undefined, 'primary big') + btn(t('menu'), 'menu', undefined, 'ghost') +
      (Platform.adblock ? '<div class="sub dim">' + t('adblockOn') + '</div>' : ''),
      'results'
    );
  }
  function victory() {
    show(
      '<h2 class="glow">' + t('victory') + '</h2><div class="sub">' + t('victorySub') + '</div>' + statsHtml() +
      btn(t('finish'), 'finish', undefined, 'primary big') + btn(t('endless'), 'endless', undefined, ''),
      'results'
    );
  }

  // ---------- HUD ----------
  function loadoutHtml(big) {
    let h = '<div class="loadout' + (big ? ' big' : '') + '">';
    for (const w of G.weapons) h += '<div class="slot" style="--c:' + WEAPONS[w.id].color + '"><img src="' + Icons.get(w.id, WEAPONS[w.id].color) + '" alt=""><b>' + w.lvl + '</b></div>';
    for (const p of G.passives) h += '<div class="slot pas" style="--c:' + PASSIVES[p.id].color + '"><img src="' + Icons.get(p.id, PASSIVES[p.id].color) + '" alt=""><b>' + p.lvl + '</b></div>';
    return h + '</div>';
  }
  function refreshLoadout() { els.loadout.innerHTML = loadoutHtml(false); }
  function showHud() {
    hud.classList.remove('hidden');
    lastHud = { t: -1, kills: -1, crys: -1, lvl: -1 };
    els.bossbar.classList.add('hidden');
    refreshLoadout();
  }
  function updateHud(dt) {
    if (!G.player || hud.classList.contains('hidden')) return;
    const p = G.player;
    els.hpfill.style.width = (100 * p.hp / p.maxHp).toFixed(1) + '%';
    els.xpfill.style.width = (100 * Math.min(1, G.xp / G.xpNext)).toFixed(1) + '%';
    const sec = Math.floor(G.t);
    if (sec !== lastHud.t) { lastHud.t = sec; els.timer.textContent = fmtTime(sec); els.hptext.textContent = Math.ceil(p.hp) + '/' + p.maxHp; }
    if (G.kills !== lastHud.kills) { lastHud.kills = G.kills; els.kills.textContent = '✕ ' + G.kills; }
    const cr = Math.floor(G.crystalsRun);
    if (cr !== lastHud.crys) { lastHud.crys = cr; els.crys.innerHTML = crystalIcon() + cr; }
    if (G.level !== lastHud.lvl) { lastHud.lvl = G.level; els.lvl.textContent = t('lv', G.level); }
    if (G.boss && !G.boss.dead) {
      els.bossbar.classList.remove('hidden');
      els.bossfill.style.width = (100 * G.boss.hp / G.boss.maxHp).toFixed(1) + '%';
    } else els.bossbar.classList.add('hidden');
    if (bannerTimer > 0) { bannerTimer -= dt; if (bannerTimer <= 0) els.banner.classList.remove('on'); }
    if (hintTimer > 0) { hintTimer -= dt; if (hintTimer <= 0) els.hint.classList.remove('on'); }
  }
  function banner(text, color) {
    els.banner.textContent = text;
    els.banner.style.color = color || '#fff';
    els.banner.classList.remove('on');
    void els.banner.offsetWidth;
    els.banner.classList.add('on');
    bannerTimer = 2.4;
  }
  function bossShow(e) { els.bossname.textContent = tr(e.d.name); }
  function hint() {
    els.hint.innerHTML = '<b>' + (Platform.isMobile ? t('hintTouch') : t('hintKeys')) + '</b><br>' + t('hintAuto');
    els.hint.classList.add('on');
    hintTimer = 8;
  }
  function adBlocker(on) { els.adblock.classList.toggle('hidden', !on); }
  return {
    init, menu, chars, shop, levelUp, pause, death, results, victory, hide, showHud, updateHud, banner, bossShow, hint, refreshLoadout, adBlocker,
    get choices() { return currentChoices; },
    hideHud() { hud.classList.add('hidden'); },
  };
})();

// js/10-main.js
// ---------- Input ----------
const Input = (() => {
  const keys = new Set();
  const joy = { active: false, id: null, ox: 0, oy: 0, dx: 0, dy: 0, max: 56 };
  const BLOCK = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'];
  function init(target) {
    window.addEventListener('keydown', (e) => {
      if (BLOCK.indexOf(e.code) >= 0) e.preventDefault();
      Sound.ensure();
      if (!e.repeat) onKey(e);
      keys.add(e.code);
    });
    window.addEventListener('keyup', (e) => keys.delete(e.code));
    window.addEventListener('blur', () => { keys.clear(); joy.active = false; });
    target.addEventListener('pointerdown', (e) => {
      Sound.ensure();
      if (G.state !== 'play' || joy.active) return;
      joy.active = true; joy.id = e.pointerId; joy.ox = e.clientX; joy.oy = e.clientY; joy.dx = 0; joy.dy = 0;
      try { target.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
    });
    target.addEventListener('pointermove', (e) => {
      if (!joy.active || e.pointerId !== joy.id) return;
      let dx = e.clientX - joy.ox, dy = e.clientY - joy.oy;
      const d = Math.hypot(dx, dy);
      if (d > joy.max) {
        // drag the base along so direction changes feel immediate
        const k = (d - joy.max) / d;
        joy.ox += dx * k; joy.oy += dy * k;
        dx = e.clientX - joy.ox; dy = e.clientY - joy.oy;
      }
      joy.dx = dx; joy.dy = dy;
    });
    const end = (e) => { if (e.pointerId === joy.id) { joy.active = false; joy.id = null; } };
    target.addEventListener('pointerup', end);
    target.addEventListener('pointercancel', end);
    target.addEventListener('contextmenu', (e) => e.preventDefault());
    // iOS needs a resume inside a real gesture after backgrounding.
    window.addEventListener('touchend', () => Sound.ensure(), { passive: true });
  }
  function onKey(e) {
    const c = e.code;
    if (c === 'Escape' || c === 'KeyP') {
      if (G.state === 'play') Actions.pause();
      else if (G.state === 'paused') Actions.resume();
      return;
    }
    if (G.state === 'levelup') {
      if (c === 'Digit1' || c === 'Numpad1') Actions.pick(0);
      else if (c === 'Digit2' || c === 'Numpad2') Actions.pick(1);
      else if (c === 'Digit3' || c === 'Numpad3') Actions.pick(2);
      else if (c === 'KeyR' && G.rerolls > 0) Actions.reroll();
      return;
    }
    if ((c === 'Enter' || c === 'Space') && G.state === 'menu' && App.screen === 'menu') Actions.play();
  }
  function vector() {
    let x = 0, y = 0;
    if (keys.has('KeyA') || keys.has('ArrowLeft') || keys.has('KeyQ')) x -= 1;
    if (keys.has('KeyD') || keys.has('ArrowRight')) x += 1;
    if (keys.has('KeyW') || keys.has('ArrowUp') || keys.has('KeyZ')) y -= 1;
    if (keys.has('KeyS') || keys.has('ArrowDown')) y += 1;
    if (x || y) { const l = Math.hypot(x, y); return [x / l, y / l]; }
    if (joy.active) {
      const d = Math.hypot(joy.dx, joy.dy);
      if (d > 6) { const k = Math.min(1, d / (joy.max * 0.7)) / d; return [joy.dx * k, joy.dy * k]; }
    }
    return [0, 0];
  }
  return { init, vector, joy, keys };
})();

// ---------- App flow ----------
const App = { screen: 'menu', lastResult: null, firstRun: false };

function startRun() {
  // Audio starts on the first real user gesture (see Input / UI handlers).
  UI.hide();
  newRun(SAVE.char);
  App.screen = 'game';
  UI.showHud();
  if (SAVE.runs < 2) UI.hint();
  Platform.gameplayStart();
  Sound.setIntensity(1);
  Sound.startMusic();
}
function finishRun(victory) {
  if (!G.player || G.finished) return;
  G.finished = true;
  Platform.gameplayStop();
  const base = Math.floor(G.crystalsRun + G.t / 20 + G.kills / 150);
  const earned = Math.max(0, Math.round(base * (victory ? 1 : 1)) + (victory ? 40 : 0));
  const record = G.t > SAVE.best.time;
  SAVE.best.time = Math.max(SAVE.best.time, Math.floor(G.t));
  SAVE.best.kills = Math.max(SAVE.best.kills, G.kills);
  SAVE.best.level = Math.max(SAVE.best.level, G.level);
  SAVE.crystals += earned;
  SAVE.runs++;
  writeSave();
  App.lastResult = { victory, earned, record: record && SAVE.runs > 1, doubled: false };
  G.state = 'over';
  App.screen = 'results';
  Sound.setIntensity(0);
  UI.results(App.lastResult);
}
function goMenu() {
  G.state = 'menu';
  App.screen = 'menu';
  G.player = null;
  UI.hideHud();
  Sound.setIntensity(0);
  UI.menu();
}
function withAd(fn) {
  UI.adBlocker(true);
  Platform.midgameAd(() => { UI.adBlocker(false); fn(); });
}

const Actions = {
  noop() {},
  play() { startRun(); },
  menu() {
    if (App.screen === 'results') withAd(goMenu);
    else goMenu();
  },
  again() { withAd(startRun); },
  chars() { App.screen = 'chars'; UI.chars(); },
  shop() { App.screen = 'shop'; UI.shop(); },
  toggle(k) {
    SAVE.settings[k] = !SAVE.settings[k];
    writeSave();
    Sound.applyMute();
    if (G.state === 'paused') UI.pause(); else UI.menu();
  },
  lang() {
    setLang(LANG === 'zh' ? 'en' : 'zh');
    SAVE.lang = LANG;
    writeSave();
    UI.menu();
  },
  pickChar(id) { if (SAVE.chars[id]) { SAVE.char = id; writeSave(); UI.chars(); } },
  buyChar(id) {
    const c = CHARS[id];
    if (!c || SAVE.chars[id] || SAVE.crystals < c.cost) return;
    SAVE.crystals -= c.cost; SAVE.chars[id] = true; SAVE.char = id;
    writeSave(); Sound.play('crystal'); UI.chars();
  },
  buyMeta(id) {
    const m = META[id];
    if (!m || metaLvl(id) >= m.max) return;
    const cost = metaCost(id);
    if (SAVE.crystals < cost) return;
    SAVE.crystals -= cost; SAVE.meta[id] = metaLvl(id) + 1;
    writeSave(); Sound.play('crystal'); UI.shop();
  },
  pick(i) {
    if (G.state !== 'levelup') return;
    const ch = UI.choices;
    if (!ch || !ch[i]) return;
    applyChoice(ch[i]);
    UI.refreshLoadout();
    if (G.pendingLevels > 0) {
      UI.levelUp(rollChoices(), G.chestLevels > 0);
    } else {
      G.state = 'play';
      UI.hide();
    }
  },
  reroll() {
    if (G.state !== 'levelup' || G.rerolls <= 0) return;
    G.rerolls--;
    UI.levelUp(rollChoices(), G.chestLevels > 0);
  },
  pause() {
    if (G.state !== 'play') return;
    G.state = 'paused';
    Platform.gameplayStop();
    UI.pause();
  },
  resume() {
    if (G.state !== 'paused') return;
    G.state = 'play';
    UI.hide();
    Platform.gameplayStart();
  },
  quit() {
    if (G.state !== 'paused') return;
    finishRun(G.flags && G.flags.victoryDone);
  },
  reviveFree() {
    if (G.state !== 'dead' || G.revives <= 0) return;
    G.revives--;
    doRevive();
  },
  reviveAd() {
    if (G.state !== 'dead' || G.adReviveUsed) return;
    UI.adBlocker(true);
    Platform.rewardedAd(() => {
      UI.adBlocker(false);
      G.adReviveUsed = true;
      doRevive();
    }, () => {
      UI.adBlocker(false);
      UI.banner(t('adUnavailable'), '#ffb020');
      UI.death();
    });
  },
  giveUp() { finishRun(!!(G.flags && G.flags.victoryDone)); },
  double() {
    const r = App.lastResult;
    if (!r || r.doubled) return;
    UI.adBlocker(true);
    Platform.rewardedAd(() => {
      UI.adBlocker(false);
      SAVE.crystals += r.earned;
      r.earned *= 2;
      r.doubled = true;
      writeSave();
      Sound.play('crystal');
      UI.results(r);
    }, () => {
      UI.adBlocker(false);
      UI.results(r);
    });
  },
  finish() { finishRun(true); },
  endless() {
    UI.hide();
    continueEndless();
    Platform.gameplayStart();
  },
};
function doRevive() {
  UI.hide();
  revivePlayer();
  Platform.gameplayStart();
}

Hooks.sfx = (n, gap) => Sound.play(n, gap);
Hooks.levelUp = (choices, chest) => UI.levelUp(choices, chest);
Hooks.banner = (s, c) => UI.banner(s, c);
Hooks.boss = (e) => { UI.bossShow(e); Sound.setIntensity(2); };
Hooks.bossDown = (e) => {
  UI.banner(t('bossDown', tr(e.d.name)), '#ffd75a');
  Platform.happytime();
  Sound.setIntensity(1);
};
Hooks.died = () => {
  Platform.gameplayStop();
  setTimeout(() => { if (G.state === 'dead') UI.death(); }, 900);
};
Hooks.victory = () => {
  G.flags.victoryDone = true;
  SAVE.best.wins++;
  writeSave();
  Platform.gameplayStop();
  Platform.happytime();
  Sound.play('victory');
  UI.victory();
};

// ---------- Boot & loop ----------
function layout() {
  const app = document.getElementById('app');
  const w = app.clientWidth, h = app.clientHeight;
  Render.resize(w, h);
  const u = clamp(w > h ? Math.min(w / 960, h / 540) : Math.min(w / 540, h / 960), 0.62, 1.7);
  document.documentElement.style.setProperty('--u', u.toFixed(3));
}
let lastFrame = 0, acc = 0;
const STEP = 1 / 60;
function frame(now) {
  requestAnimationFrame(frame);
  let dt = (now - lastFrame) / 1000;
  lastFrame = now;
  if (!(dt > 0)) dt = 0;
  if (dt > 0.1) dt = 0.1;
  const v = Input.vector();
  G.input.x = v[0]; G.input.y = v[1];
  if (Platform.isAdPlaying()) { acc = 0; }
  else if (G.state === 'play') {
    acc += dt;
    let n = 0;
    while (acc >= STEP && n < 6) { updateGame(STEP); acc -= STEP; n++; }
    if (n >= 6) acc = 0;
  } else {
    acc = 0;
    if (G.state !== 'paused') updateGame(dt); // particles & camera keep moving in menus
  }
  Render.draw(dt, Input.joy);
  UI.updateHud(dt);
}
async function boot() {
  Platform.loadingStart();
  await Platform.init();
  loadSave();
  setLang(SAVE.lang || ((Platform.locale || '').toLowerCase().indexOf('zh') === 0 ? 'zh' : 'en'));
  Platform.onMuteChange = () => Sound.applyMute();
  Platform.onAdStart = () => { Sound.setAdMute(true); Input.keys.clear(); Input.joy.active = false; };
  Platform.onAdEnd = () => { Sound.setAdMute(false); };
  Render.init(document.getElementById('cv'));
  UI.init();
  Input.init(document.getElementById('cv'));
  layout();
  window.addEventListener('resize', layout);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (G.state === 'play') Actions.pause();
      Sound.suspend();
    } else Sound.resume();
  });
  const loader = document.getElementById('loader');
  if (loader) loader.remove();
  Platform.loadingStop();
  // First-time players land straight in gameplay; returning players see the menu.
  if (SAVE.runs === 0) startRun();
  else UI.menu();
  requestAnimationFrame((t0) => { lastFrame = t0; requestAnimationFrame(frame); });
}
window.addEventListener('load', boot);
