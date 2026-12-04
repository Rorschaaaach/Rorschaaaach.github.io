'use strict';
// js/00-util.js
const TAU = Math.PI * 2;
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const lerp = (a, b, t) => a + (b - a) * t;
const rand = (a = 1, b) => (b === undefined ? Math.random() * a : a + Math.random() * (b - a));
const pick = (arr) => arr[(Math.random() * arr.length) | 0];
const easeOut = (t) => 1 - Math.pow(1 - clamp(t, 0, 1), 3);
const easeBack = (t) => { t = clamp(t, 0, 1); const c = 1.70158; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };

// Small seeded PRNG: daily puzzles and journey levels must be reproducible.
function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function hashStr(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
function fmtNum(n) {
  n = Math.floor(n);
  const s = String(Math.abs(n));
  let out = '';
  for (let i = 0; i < s.length; i++) {
    if (i && (s.length - i) % 3 === 0) out += ',';
    out += s[i];
  }
  return (n < 0 ? '-' : '') + out;
}
const pad2 = (n) => (n < 10 ? '0' : '') + n;
function dayKey(d) {
  d = d || new Date();
  return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
}
function prevDayKey(key) {
  const p = key.split('-').map(Number);
  const d = new Date(p[0], p[1] - 1, p[2]);
  d.setDate(d.getDate() - 1);
  return dayKey(d);
}
function hexA(hex, a) {
  const n = parseInt(hex.slice(1), 16);
  return 'rgba(' + ((n >> 16) & 255) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a + ')';
}
// Mix a hex color toward white (k>0) or black (k<0).
function shade(hex, k) {
  const n = parseInt(hex.slice(1), 16);
  let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  const tgt = k > 0 ? 255 : 0, a = Math.abs(k);
  r = Math.round(r + (tgt - r) * a); g = Math.round(g + (tgt - g) * a); b = Math.round(b + (tgt - b) * a);
  return '#' + ((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1);
}

// js/01-i18n.js
const I18N = {
  en: {
    tagline: 'Fit blocks. Clear lines. Shatter colors.',
    play: 'Play',
    continueGame: 'Continue',
    newGame: 'New game',
    classic: 'Classic',
    journey: 'Journey',
    daily: 'Daily Puzzle',
    themes: 'Themes',
    back: 'Back',
    best: 'Best {0}',
    levelN: 'Level {0}',
    score: 'Score',
    movesLeft: 'Moves',
    piecesLeft: 'Pieces',
    paused: 'Paused',
    resume: 'Resume',
    restart: 'Restart',
    menu: 'Menu',
    music: 'Music',
    sfx: 'Sound',
    on: 'On',
    off: 'Off',
    outOfSpace: 'Out of space!',
    outOfMoves: 'Out of moves!',
    continueAd: 'Continue (watch ad)',
    continueShards: 'Continue',
    reviveNote: 'Clears two rows and two columns',
    moreMovesAd: '+5 moves (watch ad)',
    moreMoves: '+5 moves',
    useBooster: 'Use a booster',
    noThanks: 'No thanks',
    giveUp: 'Give up',
    gameOver: 'Game over',
    newBest: 'New best!',
    lines: 'Lines',
    maxCombo: 'Best combo',
    chainBlocks: 'Chain blocks',
    shards: 'Shards',
    doubleAd: 'Double shards (watch ad)',
    doubled: 'Shards doubled!',
    playAgain: 'Play again',
    levelDone: 'Level {0} complete!',
    levelFailed: 'Level failed',
    next: 'Next level',
    levels: 'Levels',
    retry: 'Retry',
    start: 'Start',
    goals: 'Goals',
    allDone: 'You finished the whole journey!',
    dailyDone: 'Daily puzzle complete',
    todayBest: "Today's best: {0}",
    streak: '{0}-day streak',
    dailyPlayed: 'Done today ✓',
    dailyRule: 'Everyone gets the same {0} pieces today. Score as high as you can!',
    dailyAgain: 'Play again (no reward)',
    goal_gems: 'Collect gems',
    goal_color: 'Clear blocks',
    goal_lines: 'Clear lines',
    goal_score: 'Reach score',
    goal_chain: 'Chain-shatter',
    goal_stone: 'Break stones',
    hintDrag: 'Drag a piece into the gap to fill the line',
    hintChain: '<b>Chain!</b> A cleared line with 4+ blocks of one color also shatters every block of that color touching it.',
    hintRules: 'Fill a row or column to clear it. Group colors together for chains!',
    combo: 'Combo ×{0}',
    chain: 'Chain ×{0}',
    boardClear: 'Board clear!',
    tapCell: 'Tap the board to drop the bomb',
    tapPiece: 'Tap a piece to rotate it',
    have: 'You have {0}',
    watchAd: 'Watch ad: +1',
    buy: 'Buy',
    cancel: 'Cancel',
    notEnough: 'Not enough shards',
    adUnavailable: 'Ad not available right now',
    adblockOn: 'Ad blocker detected: ad bonuses are unavailable.',
    noBoostersDaily: 'Boosters are off in the daily puzzle',
    select: 'Select',
    selected: 'Selected',
    unlock: 'Unlock',
    saved: 'Your game is saved',
    language: 'Language',
    noSpaceShort: 'No space!',
  },
  zh: {
    tagline: '拼方块，消整行，同色连锁碎裂',
    play: '开始游戏',
    continueGame: '继续上局',
    newGame: '新游戏',
    classic: '经典模式',
    journey: '闯关',
    daily: '每日挑战',
    themes: '主题',
    back: '返回',
    best: '最高 {0}',
    levelN: '第 {0} 关',
    score: '得分',
    movesLeft: '剩余步数',
    piecesLeft: '剩余方块',
    paused: '已暂停',
    resume: '继续',
    restart: '重新开始',
    menu: '主菜单',
    music: '音乐',
    sfx: '音效',
    on: '开',
    off: '关',
    outOfSpace: '没有空位了！',
    outOfMoves: '步数用完了！',
    continueAd: '继续（看广告）',
    continueShards: '继续',
    reviveNote: '清除两行两列',
    moreMovesAd: '+5 步（看广告）',
    moreMoves: '+5 步',
    useBooster: '使用道具',
    noThanks: '不用了',
    giveUp: '放弃',
    gameOver: '游戏结束',
    newBest: '新纪录！',
    lines: '消除行数',
    maxCombo: '最高连击',
    chainBlocks: '连锁碎裂',
    shards: '碎晶',
    doubleAd: '碎晶翻倍（看广告）',
    doubled: '碎晶已翻倍！',
    playAgain: '再来一局',
    levelDone: '第 {0} 关完成！',
    levelFailed: '闯关失败',
    next: '下一关',
    levels: '关卡',
    retry: '重试',
    start: '开始',
    goals: '目标',
    allDone: '你已经通关全部关卡！',
    dailyDone: '今日挑战完成',
    todayBest: '今日最佳：{0}',
    streak: '连续 {0} 天',
    dailyPlayed: '今日已完成 ✓',
    dailyRule: '今天所有人拿到的 {0} 个方块都一样，尽量拿高分！',
    dailyAgain: '再玩一次（无奖励）',
    goal_gems: '收集宝石',
    goal_color: '消除方块',
    goal_lines: '消除整行',
    goal_score: '达到分数',
    goal_chain: '连锁碎裂',
    goal_stone: '击碎石块',
    hintDrag: '把方块拖进空位，填满这一行',
    hintChain: '<b>连锁！</b>被消除的一行里有 4 个以上同色方块时，和它相连的同色方块也会一起碎裂。',
    hintRules: '填满一整行或一整列就能消除。把同色方块放在一起，触发连锁！',
    combo: '连击 ×{0}',
    chain: '连锁 ×{0}',
    boardClear: '全部清空！',
    tapCell: '点击棋盘放下炸弹',
    tapPiece: '点击要旋转的方块',
    have: '剩余 {0}',
    watchAd: '看广告 +1',
    buy: '购买',
    cancel: '取消',
    notEnough: '碎晶不足',
    adUnavailable: '暂时没有可用广告',
    adblockOn: '检测到广告拦截，广告奖励不可用。',
    noBoostersDaily: '每日挑战不能使用道具',
    select: '选择',
    selected: '使用中',
    unlock: '解锁',
    saved: '进度已保存',
    language: '语言',
    noSpaceShort: '没有空位！',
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
function tr(o) { return (o && (o[LANG] || o.en)) || ''; }

// js/02-platform.js
// Thin adapter over portal SDKs. Build sets window.__SL_TARGET__ ('web' | 'crazygames' | 'itch').
function withTimeout(p, ms) {
  return Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms))]);
}
const Platform = (() => {
  const target = (typeof window !== 'undefined' && window.__SL_TARGET__) || 'web';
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

// js/05-data.js
const N = 8;            // board is N x N
const STONE = 6;        // cell value for stone (journey obstacles)
const COLORS = 5;       // gem colors 1..5
// A cleared line "resonates" in a color when it holds at least CHAIN_MIN blocks of it:
// then every block of that color connected to the line shatters too.
const CHAIN_MIN = 4;

// ---------- Pieces ----------
// [family, cells, weight early, weight late, mirror?]
const FAMILIES = [
  ['dot', [[0, 0]], 3, 1],
  ['i2', [[0, 0], [1, 0]], 6, 2.5],
  ['i3', [[0, 0], [1, 0], [2, 0]], 7, 4],
  ['v3', [[0, 0], [1, 0], [0, 1]], 7, 4],
  ['o2', [[0, 0], [1, 0], [0, 1], [1, 1]], 6, 5],
  ['i4', [[0, 0], [1, 0], [2, 0], [3, 0]], 5, 5.5],
  ['l4', [[0, 0], [0, 1], [0, 2], [1, 2]], 6, 7, true],
  ['t4', [[0, 0], [1, 0], [2, 0], [1, 1]], 4, 6],
  ['s4', [[1, 0], [2, 0], [0, 1], [1, 1]], 2.5, 5, true],
  ['i5', [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0]], 2, 4],
  ['r23', [[0, 0], [1, 0], [0, 1], [1, 1], [0, 2], [1, 2]], 2, 4],
  ['o3', [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1], [0, 2], [1, 2], [2, 2]], 1, 3],
  ['l5', [[0, 0], [0, 1], [0, 2], [1, 2], [2, 2]], 2, 4],
];
function normCells(cells) {
  let mx = Infinity, my = Infinity;
  for (const [x, y] of cells) { if (x < mx) mx = x; if (y < my) my = y; }
  return cells.map(([x, y]) => [x - mx, y - my]).sort((a, b) => a[1] - b[1] || a[0] - b[0]);
}
function makePiece(fam, cells) {
  cells = normCells(cells);
  let w = 0, h = 0;
  for (const [x, y] of cells) { if (x + 1 > w) w = x + 1; if (y + 1 > h) h = y + 1; }
  return { fam, cells, w, h, n: cells.length, key: fam + ':' + cells.map((c) => c.join('.')).join('|') };
}
function rotateCells(cells) { return cells.map(([x, y]) => [-y, x]); }
const PIECES = [];
const PIECE_BY_KEY = {};
const FAMILY_PIECES = {};
for (const [fam, base, , , mirror] of FAMILIES) {
  const seen = new Set();
  const variants = [base];
  if (mirror) variants.push(base.map(([x, y]) => [-x, y]));
  FAMILY_PIECES[fam] = [];
  for (let v of variants) {
    for (let r = 0; r < 4; r++) {
      const p = makePiece(fam, v);
      if (!seen.has(p.key)) { seen.add(p.key); PIECES.push(p); PIECE_BY_KEY[p.key] = p; FAMILY_PIECES[fam].push(p); }
      v = rotateCells(v);
    }
  }
}
function rotatePiece(p) {
  const r = makePiece(p.fam, rotateCells(p.cells));
  return PIECE_BY_KEY[r.key] || r;
}

// ---------- Scoring ----------
const SCORE = {
  cell: 1,           // per placed cell
  line: 10,          // a single line; n lines give line * n*(n+1)/2
  chain: 4,          // per chained block
  boardClear: 300,
  comboStep: 0.5,    // multiplier grows by this per consecutive clearing move
  comboGrace: 3,     // combo survives this many moves without a clear
};

// ---------- Themes (cosmetic, bought with shards) ----------
const THEMES = {
  midnight: { name: { en: 'Midnight', zh: '午夜' }, cost: 0, bg: ['#1d1850', '#07061a'], board: '#100d2c', slot: '#1c1846', edge: '#5d4fd6', gems: ['#ff4d6d', '#ffb42e', '#2fdc8c', '#3d8eff', '#b36bff'] },
  aurora: { name: { en: 'Aurora', zh: '极光' }, cost: 500, bg: ['#073444', '#020c14'], board: '#041b26', slot: '#0a2c3b', edge: '#2fd6c0', gems: ['#ff6fb5', '#ffe45c', '#4dffc3', '#49c6ff', '#9a8cff'] },
  ember: { name: { en: 'Ember', zh: '余烬' }, cost: 900, bg: ['#40160a', '#120502'], board: '#220b05', slot: '#36150a', edge: '#ff7a3d', gems: ['#ff3d4f', '#ffcf3a', '#8be35a', '#4fc3ff', '#ff7ad9'] },
  sakura: { name: { en: 'Sakura', zh: '樱' }, cost: 1400, bg: ['#45163a', '#14040f'], board: '#260a20', slot: '#3a1232', edge: '#ff8fc8', gems: ['#ff7f9e', '#ffd27a', '#8ff0b8', '#86bdff', '#d29bff'] },
  frost: { name: { en: 'Frost', zh: '霜' }, cost: 2000, bg: ['#183052', '#060b16'], board: '#0c1a30', slot: '#163052', edge: '#9fd8ff', gems: ['#ff6b8a', '#f6d365', '#6ff0cf', '#79a8ff', '#c3a6ff'] },
  royal: { name: { en: 'Royal', zh: '皇家' }, cost: 3000, bg: ['#2d2106', '#0c0802'], board: '#1a1304', slot: '#2b2008', edge: '#ffcf4d', gems: ['#e8175d', '#ffbf00', '#00b874', '#2a6cff', '#9b5cff'] },
};

// ---------- Boosters ----------
const BOOSTERS = {
  bomb: { cost: 60, icon: 'bomb', name: { en: 'Bomb', zh: '炸弹' }, desc: { en: 'Clear a 3×3 area', zh: '清除 3×3 区域' } },
  rotate: { cost: 40, icon: 'rotate', name: { en: 'Rotate', zh: '旋转' }, desc: { en: 'Turn a piece 90°', zh: '把一个方块转 90°' } },
  swap: { cost: 40, icon: 'swap', name: { en: 'Swap', zh: '换一批' }, desc: { en: 'Get three new pieces', zh: '换三个新方块' } },
};
const REVIVE_COST = 80;     // shards to continue a classic game
const MOVES_COST = 60;      // shards for +5 moves in journey
const DAILY_PIECES = 36;    // pieces in the daily puzzle

// js/06-levels.js
// Generated by tools/levels.mjs: do not edit by hand.
const LEVELS = [
  {"fill":"................................................................","goals":[{"t":"lines","n":3}],"diff":0.111,"help":0.35,"moves":19,"star2":0.32,"star3":0.42},
  {"fill":".................44..d4.4d....44................................","goals":[{"t":"gems","n":2}],"diff":0.122,"help":0.35,"moves":14,"star2":0.71,"star3":0.79},
  {"fill":"........................4......441....14411..114.1....1.........","goals":[{"t":"color","c":4,"n":10}],"diff":0.133,"help":0.35,"moves":20,"star2":0.5,"star3":0.8},
  {"fill":".................22..22..22..22.55....555......5................","goals":[{"t":"chain","n":6}],"diff":0.144,"help":0.35,"moves":14,"star2":0.36,"star3":0.5},
  {"fill":"..................4..33...4..333..4..333..4..33.................","goals":[{"t":"score","n":250}],"diff":0.155,"help":0.35,"moves":28,"star2":0.31,"star3":0.36},
  {"fill":"................................e5....5555....55.22b222...2..2..","goals":[{"t":"gems","n":2}],"diff":0.166,"help":0.35,"moves":18,"star2":0.5,"star3":0.72},
  {"fill":"..........................1111....1..1...21..12.22....22........","goals":[{"t":"color","c":2,"n":11}],"diff":0.177,"help":0.35,"moves":23,"star2":0.39,"star3":0.61},
  {"fill":".........3....3..333333.........222..222.S2..2S...........S..S..","goals":[{"t":"lines","n":4}],"diff":0.188,"help":0.35,"moves":16,"star2":0.25,"star3":0.38},
  {"fill":"...........b2....b2b222.S......S..........1..1...S1..1S.........","goals":[{"t":"chain","n":8},{"t":"gems","n":3}],"diff":0.199,"help":0.35,"moves":27,"star2":0.52,"star3":0.74},
  {"fill":"........333..3331.3..3.11......111....11S......S...........SS...","goals":[{"t":"lines","n":4},{"t":"stone","n":4}],"diff":0.21,"help":0.35,"moves":43,"star2":0.28,"star3":0.51},
  {"fill":".................33..33..3....3..3....3.5......5e5....ee.5S..S5.","goals":[{"t":"gems","n":3},{"t":"chain","n":8}],"diff":0.221,"help":0.35,"moves":22,"star2":0.45,"star3":0.68},
  {"fill":".....S.....S......52..5..552..5..552..5...52..5....S.........S..","goals":[{"t":"color","c":4,"n":13},{"t":"lines","n":4}],"diff":0.232,"help":0.35,"moves":42,"star2":0.4,"star3":0.52},
  {"fill":"...........SS.....4..4...4d4444.........4d4..4444......d........","goals":[{"t":"chain","n":9},{"t":"gems","n":3}],"diff":0.243,"help":0.35,"moves":17,"star2":0.41,"star3":0.76},
  {"fill":"..........S..S...2a.....22a.55e.221.555..21.......S..S..........","goals":[{"t":"score","n":300},{"t":"gems","n":3}],"diff":0.254,"help":0.35,"moves":32,"star2":0.31,"star3":0.41},
  {"fill":".................1....a.11....11SS....SS........5......555e..55e","goals":[{"t":"gems","n":3},{"t":"chain","n":10}],"diff":0.265,"help":0.35,"moves":22,"star2":0.41,"star3":0.59},
  {"fill":"...S.............4444.....S222....S222...4444..............S....","goals":[{"t":"stone","n":4},{"t":"lines","n":5}],"diff":0.276,"help":0.35,"moves":33,"star2":0.48,"star3":0.61},
  {"fill":"...................SS....................44SS44....33....333333.","goals":[{"t":"color","c":3,"n":14},{"t":"lines","n":5}],"diff":0.287,"help":0.35,"moves":23,"star2":0.3,"star3":0.35},
  {"fill":"..................5SS5...55..55.........S......S..4..4...444444.","goals":[{"t":"lines","n":5},{"t":"color","c":4,"n":14}],"diff":0.298,"help":0.35,"moves":26,"star2":0.37,"star3":0.42},
  {"fill":"..........1..1...11..11..1....1.22....2222....22S......S.S....S.","goals":[{"t":"chain","n":11},{"t":"score","n":350}],"diff":0.309,"help":0.35,"moves":33,"star2":0.3,"star3":0.42},
  {"fill":"..........S..S....4444.....44...55.44.55SS....SS.5....5..555555.","goals":[{"t":"lines","n":5},{"t":"score","n":350}],"diff":0.32,"help":0.35,"moves":29,"star2":0.28,"star3":0.38},
  {"fill":".........b2222b....22.....1..1...Sa..aS.S......S..S..S..........","goals":[{"t":"gems","n":4},{"t":"color","c":2,"n":15}],"diff":0.331,"help":0.35,"moves":38,"star2":0.47,"star3":0.58},
  {"fill":"........555..5e55d.SS.454d....44.d....4.SS....SS...........SS...","goals":[{"t":"color","c":5,"n":16},{"t":"gems","n":4}],"diff":0.342,"help":0.35,"moves":29,"star2":0.34,"star3":0.55},
  {"fill":".........S....S..S5..5S...5555....5..5..S.4444.S..4..4.....SS...","goals":[{"t":"chain","n":12},{"t":"color","c":5,"n":16}],"diff":0.353,"help":0.35,"moves":32,"star2":0.38,"star3":0.59},
  {"fill":".....S...S......444....3.4S..443.4S..443444....3.S...........S..","goals":[{"t":"score","n":400},{"t":"stone","n":6}],"diff":0.364,"help":0.35,"moves":45,"star2":0.31,"star3":0.44},
  {"fill":"........e55..555S......S.S.SS.S.5......55..2b..e55.2b.55...SS...","goals":[{"t":"gems","n":4},{"t":"color","c":2,"n":17}],"diff":0.375,"help":0.35,"moves":37,"star2":0.43,"star3":0.59},
  {"fill":"..........4..4....4444...S4444S.1.4444.1114..411SS....SS........","goals":[{"t":"stone","n":6},{"t":"color","c":4,"n":17}],"diff":0.386,"help":0.35,"moves":35,"star2":0.54,"star3":0.71},
  {"fill":".........2....2..22SS22.S22..22S22.SS.22.S5..5S...5555.....55...","goals":[{"t":"color","c":2,"n":17},{"t":"chain","n":13}],"diff":0.397,"help":0.35,"moves":22,"star2":0.5,"star3":0.68},
  {"fill":".........11..11...1..1..S.1..1.S.SS..SS..444444...1441...111111.","goals":[{"t":"lines","n":6},{"t":"score","n":400}],"diff":0.408,"help":0.35,"moves":32,"star2":0.31,"star3":0.38},
  {"fill":".................S.S555S555S222.555S222..S.S555S................","goals":[{"t":"chain","n":14},{"t":"lines","n":6}],"diff":0.419,"help":0.35,"moves":26,"star2":0.27,"star3":0.38},
  {"fill":"..........3..3..5S3..3S55S3..3S55S3..3S55..SS..5..1SS1...111111.","goals":[{"t":"lines","n":7},{"t":"stone","n":10}],"diff":0.43,"help":0.35,"moves":39,"star2":0.36,"star3":0.64},
  {"fill":"..S....S..S.S......d44d.222b21.Sbb2221.S...4444...S.S.....S....S","goals":[{"t":"gems","n":5},{"t":"lines","n":7}],"diff":0.441,"help":0.35,"moves":31,"star2":0.43,"star3":0.48},
  {"fill":"........S.5SS5.S..5555...S....S.33....333......33..SS..3.55..55.","goals":[{"t":"color","c":4,"n":19},{"t":"score","n":450}],"diff":0.452,"help":0.35,"moves":48,"star2":0.35,"star3":0.44},
  {"fill":"........3S.SS.S33S1..1S3..1..1....1SS1....1111....1111..........","goals":[{"t":"chain","n":15},{"t":"stone","n":8}],"diff":0.463,"help":0.35,"moves":38,"star2":0.32,"star3":0.5},
  {"fill":"..S..S.......S...55S..225S5..5555S5..555.55S..22.....S....S..S..","goals":[{"t":"score","n":450},{"t":"chain","n":15}],"diff":0.474,"help":0.35,"moves":32,"star2":0.16,"star3":0.31},
  {"fill":"..S.............5e5..2SS111S3bS.1a1Sc2S.e55..2SS..........S.....","goals":[{"t":"gems","n":5},{"t":"color","c":1,"n":20}],"diff":0.485,"help":0.35,"moves":31,"star2":0.19,"star3":0.39},
  {"fill":".................4d4444..dSSSS4.4.S..S.4445..edd.555e55...SSSS..","goals":[{"t":"stone","n":10},{"t":"gems","n":6}],"diff":0.496,"help":0.35,"moves":44,"star2":0.45,"star3":0.59},
  {"fill":".........555555..54..45.5S4..4S55S4..4S5..1SS1..S.1111.S..1SS1..","goals":[{"t":"color","c":5,"n":20},{"t":"score","n":500}],"diff":0.507,"help":0.35,"moves":34,"star2":0.18,"star3":0.29},
  {"fill":".S........S.......S45223.S.45S23.S.45S23..S45223..S......S......","goals":[{"t":"lines","n":8},{"t":"chain","n":16}],"diff":0.518,"help":0.35,"moves":28,"star2":0.21,"star3":0.32},
  {"fill":"..S....S.........SS4225533342SS.33342SS..SS42255..........S....S","goals":[{"t":"chain","n":17},{"t":"lines","n":8}],"diff":0.529,"help":0.35,"moves":30,"star2":0.27,"star3":0.37},
  {"fill":"........S.1111.SS.3333.S..3SS3..S.1..1.S.111111.553..355.S3..3S.","goals":[{"t":"lines","n":8},{"t":"chain","n":17}],"diff":0.54,"help":0.35,"moves":28,"star2":0.31,"star3":0.36},
  {"fill":"..S.......S...SS...S1aa122c33.aab2333.11...S1111..S...SS..S.....","goals":[{"t":"gems","n":6},{"t":"color","c":1,"n":21}],"diff":0.551,"help":0.35,"moves":24,"star2":0.33,"star3":0.58},
  {"fill":"...S.............34S33S2334S3S.2334S3S.2.34S33S2...........S....","goals":[{"t":"color","c":3,"n":22},{"t":"stone","n":10}],"diff":0.562,"help":0.35,"moves":37,"star2":0.24,"star3":0.41},
  {"fill":"........55....55S5.SS.5S333..333111..111.S1..1S..SS55SS..S.55.S.","goals":[{"t":"chain","n":18},{"t":"score","n":550}],"diff":0.573,"help":0.35,"moves":34,"star2":0.15,"star3":0.24},
  {"fill":".......S...S....4441c3...SSa3bSS.SS1cbSSd44133.....S...........S","goals":[{"t":"score","n":550},{"t":"gems","n":6}],"diff":0.584,"help":0.35,"moves":36,"star2":0.14,"star3":0.33},
  {"fill":"...........S....11SS2.ee1aSS2S.baaSS2S.21aSS2.55...S............","goals":[{"t":"gems","n":7},{"t":"lines","n":8}],"diff":0.595,"help":0.35,"moves":19,"star2":0.11,"star3":0.16},
  {"fill":".S.....S........2224..S.22S44S.S22S44S.S2224..S..........S.....S","goals":[{"t":"stone","n":12},{"t":"score","n":550}],"diff":0.606,"help":0.35,"moves":47,"star2":0.28,"star3":0.36},
  {"fill":"........111..111122..221.44..44.S4S..S4S.4.SS.4..SS..SS..S2222S.","goals":[{"t":"color","c":4,"n":23},{"t":"score","n":600}],"diff":0.617,"help":0.35,"moves":37,"star2":0.16,"star3":0.32},
  {"fill":".........33SS33.S.3333.SS33..33S........SS.SS.SS.244442..224422.","goals":[{"t":"lines","n":9},{"t":"chain","n":19}],"diff":0.628,"help":0.35,"moves":27,"star2":0.19,"star3":0.3},
  {"fill":".....S.S...S.....S233554222SS.54222SS.54.S233554...S.........S.S","goals":[{"t":"chain","n":20},{"t":"score","n":600}],"diff":0.639,"help":0.35,"moves":37,"star2":0.16,"star3":0.3},
  {"fill":".........222222..SS22SS.S.S55S.SS.5555.S44S..S44244..442255..552","goals":[{"t":"lines","n":9},{"t":"chain","n":20}],"diff":0.65,"help":0.35,"moves":28,"star2":0.21,"star3":0.32},
  {"fill":"........cS....Sc3S5..5S3.3eSS53..333c3c..S3SS3S.3c3..33333S..S3c","goals":[{"t":"gems","n":7},{"t":"chain","n":20}],"diff":0.661,"help":0.35,"moves":19,"star2":0.26,"star3":0.47},
  {"fill":"........SS....SSS.cSSc.S.33c3c3.3.3333.3c11..11c33S..S33S.c333.S","goals":[{"t":"color","c":1,"n":25},{"t":"gems","n":7}],"diff":0.672,"help":0.35,"moves":39,"star2":0.26,"star3":0.36},
  {"fill":"....SS..........311111.S34.SS1S234.SS1S2311111.S............SS..","goals":[{"t":"chain","n":21},{"t":"color","c":3,"n":25}],"diff":0.683,"help":0.35,"moves":43,"star2":0.21,"star3":0.42},
  {"fill":"........SSb..2SS3.2SS2.33.1SSa.33S1..1Sc.3c..33.S.3..c.S5e3..3e5","goals":[{"t":"score","n":650},{"t":"gems","n":7}],"diff":0.694,"help":0.35,"moves":41,"star2":0.2,"star3":0.37},
  {"fill":"........3c.SS.33c3e..533S55..55SSSe..5SSc.S..S.33S2..2Sc.222b22.","goals":[{"t":"gems","n":7},{"t":"chain","n":22}],"diff":0.7,"help":0.35,"moves":26,"star2":0.15,"star3":0.35},
  {"fill":"................11S.221S11SSSS1.11SSSS1.11S.221S................","goals":[{"t":"stone","n":12},{"t":"lines","n":10}],"diff":0.7,"help":0.35,"moves":26,"star2":0.15,"star3":0.23},
  {"fill":"....S....S......333..1S3.3SSS113.3SSS113333..1S3.S..........S...","goals":[{"t":"color","c":3,"n":26},{"t":"score","n":650}],"diff":0.7,"help":0.35,"moves":39,"star2":0.15,"star3":0.23},
  {"fill":".S.....S........baaS.2552.1SS22Sb.1SSb2Sb11S.2e5.........S.....S","goals":[{"t":"lines","n":10},{"t":"gems","n":7}],"diff":0.7,"help":0.35,"moves":25,"star2":0.16,"star3":0.24},
  {"fill":".S....S..S......5Sc324S.5.c22dS.e.322dS.eS332dS..S.......S....S.","goals":[{"t":"chain","n":23},{"t":"gems","n":7}],"diff":0.7,"help":0.35,"moves":34,"star2":0.21,"star3":0.38},
  {"fill":"..S......S.....S333.22333S3S2S.33S3S2S.3333.2233.S.....S..S.....","goals":[{"t":"lines","n":10},{"t":"color","c":3,"n":27}],"diff":0.7,"help":0.35,"moves":31,"star2":0.19,"star3":0.29},
];

// js/03-save.js
const SAVE_KEY = 'shardline.save.v1';
function defaultSave() {
  return {
    shards: 0,
    best: 0,
    games: 0,
    tut: false,
    boosters: { bomb: 1, rotate: 2, swap: 1 },
    themes: { midnight: true },
    theme: 'midnight',
    stars: {},            // journey level -> best stars
    daily: { day: '', best: 0, done: false, last: '', streak: 0 },
    classic: null,        // classic game in progress
    settings: { music: true, sfx: true },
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
    SAVE.boosters = Object.assign(defaultSave().boosters, s.boosters || {});
    SAVE.themes = Object.assign({ midnight: true }, s.themes || {});
    SAVE.stars = Object.assign({}, s.stars || {});
    SAVE.daily = Object.assign(defaultSave().daily, s.daily || {});
    SAVE.settings = Object.assign(defaultSave().settings, s.settings || {});
    if (!THEMES[SAVE.theme] || !SAVE.themes[SAVE.theme]) SAVE.theme = 'midnight';
  } catch (e) { SAVE = defaultSave(); }
}
function writeSave() {
  try { Platform.storageSet(SAVE_KEY, JSON.stringify(SAVE)); } catch (e) { /* ignore */ }
}
// Highest unlocked journey level (1-based).
function journeyUnlocked() {
  let n = 1;
  while (SAVE.stars[n]) n++;
  return Math.min(n, LEVELS.length || 1);
}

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
    comp.threshold.value = -16; comp.ratio.value = 4;
    sfxBus = ctx.createGain(); musicBus = ctx.createGain();
    // a little echo makes the glass sounds shimmer
    const delay = ctx.createDelay(1); delay.delayTime.value = 0.19;
    const fb = ctx.createGain(); fb.gain.value = 0.28;
    const wet = ctx.createGain(); wet.gain.value = 0.22;
    sfxBus.connect(comp); sfxBus.connect(delay); delay.connect(fb); fb.connect(delay); delay.connect(wet); wet.connect(comp);
    musicBus.connect(comp); comp.connect(master); master.connect(ctx.destination);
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
    sfxBus.gain.setTargetAtTime(SAVE.settings.sfx ? 0.6 : 0, now, 0.03);
    musicBus.gain.setTargetAtTime(SAVE.settings.music ? 0.2 : 0, now, 0.05);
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
  const midi = (n) => 440 * Math.pow(2, (n - 69) / 12);
  const PENTA = [0, 2, 4, 7, 9];
  const SFX = {
    pick: () => tone({ type: 'sine', f: 520, f2: 780, dur: 0.07, vol: 0.06 }),
    place: () => { tone({ type: 'triangle', f: 190, f2: 95, dur: 0.12, vol: 0.2 }); noise({ ftype: 'lowpass', f: 900, dur: 0.06, vol: 0.08 }); },
    bad: () => tone({ type: 'square', f: 150, f2: 120, dur: 0.12, vol: 0.04 }),
    clear: (n, combo) => {
      const base = 72 + Math.min(12, (combo || 1) - 1) * 2;
      const notes = 2 + Math.min(4, n || 1);
      for (let i = 0; i < notes; i++) {
        const nn = base + PENTA[i % 5] + 12 * Math.floor(i / 5);
        tone({ type: 'triangle', f: midi(nn), dur: 0.35, vol: 0.09, delay: i * 0.05 });
        tone({ type: 'sine', f: midi(nn + 12), dur: 0.25, vol: 0.04, delay: i * 0.05 + 0.01 });
      }
      noise({ ftype: 'highpass', f: 3000, f2: 9000, dur: 0.25, vol: 0.05 });
    },
    shatter: () => {
      for (let i = 0; i < 3; i++) tone({ type: 'sine', f: midi(84 + PENTA[(Math.random() * 5) | 0] + (Math.random() < 0.4 ? 12 : 0)), dur: 0.18, vol: 0.05, delay: i * 0.03 });
      noise({ ftype: 'highpass', f: 5000, dur: 0.08, vol: 0.06 });
    },
    chainBig: () => { tone({ type: 'sawtooth', f: 220, f2: 880, dur: 0.4, vol: 0.05 }); noise({ f: 800, f2: 6000, dur: 0.45, vol: 0.08, q: 0.7 }); },
    boardClear: () => { [60, 64, 67, 72, 76, 79, 84].forEach((n, i) => tone({ type: 'triangle', f: midi(n + 12), dur: 0.5, vol: 0.08, delay: i * 0.06 })); },
    stuck: () => { [67, 63, 60, 55].forEach((n, i) => tone({ type: 'triangle', f: midi(n), dur: 0.3, vol: 0.1, delay: i * 0.12 })); },
    win: () => { [72, 76, 79, 84, 88].forEach((n, i) => tone({ type: 'triangle', f: midi(n), dur: 0.4, vol: 0.1, delay: i * 0.09 })); },
    star: () => { tone({ type: 'sine', f: 1568, dur: 0.2, vol: 0.08 }); tone({ type: 'sine', f: 2349, dur: 0.3, vol: 0.06, delay: 0.05 }); },
    coin: () => { tone({ type: 'sine', f: 1760, dur: 0.12, vol: 0.06 }); tone({ type: 'sine', f: 2637, dur: 0.18, vol: 0.05, delay: 0.06 }); },
    bomb: () => { noise({ ftype: 'lowpass', f: 1800, f2: 100, dur: 0.45, vol: 0.22 }); tone({ type: 'sine', f: 110, f2: 35, dur: 0.4, vol: 0.2 }); },
    rotate: () => tone({ type: 'triangle', f: 400, f2: 900, dur: 0.12, vol: 0.06 }),
    swap: () => { for (let i = 0; i < 3; i++) tone({ type: 'square', f: 500 + i * 180, dur: 0.05, vol: 0.03, delay: i * 0.05 }); },
    click: () => tone({ type: 'square', f: 880, dur: 0.04, vol: 0.035 }),
    gem: () => { tone({ type: 'sine', f: 2093, dur: 0.25, vol: 0.07 }); tone({ type: 'sine', f: 3136, dur: 0.3, vol: 0.05, delay: 0.07 }); },
  };
  function play(name, gap, a, b) {
    if (!ctx || !SAVE.settings.sfx || adMute) return;
    const now = ctx.currentTime;
    const minGap = gap === undefined ? 0.03 : gap;
    if (last[name] !== undefined && now - last[name] < minGap) return;
    last[name] = now;
    const fn = SFX[name];
    if (fn) { try { fn(a, b); } catch (e) { /* ignore */ } }
  }

  // --- Music: calm pentatonic arpeggios over a slow pad, 84 BPM ---
  const BPM = 84, STEP = 60 / BPM / 2;
  const PROG = [[57, [64, 67, 69, 72, 76]], [53, [65, 69, 72, 74, 77]], [48, [64, 67, 72, 74, 76]], [55, [62, 67, 71, 74, 79]]];
  const PAT = [0, 2, 4, 3, 1, 3, 2, 4];
  let musicOn = false, nextTime = 0, step = 0, timer = null, intensity = 0;
  function scheduleStep(time) {
    const bar = Math.floor(step / 8) % 4, s = step % 8;
    const [root, tones] = PROG[bar];
    const d = time - ctx.currentTime;
    if (s === 0) {
      tone({ type: 'sine', f: midi(root - 12), dur: STEP * 7.5, vol: 0.3, attack: 0.3, bus: musicBus, delay: d });
      tone({ type: 'triangle', f: midi(root), dur: STEP * 7, vol: 0.08, attack: 0.4, bus: musicBus, delay: d });
    }
    if (s % 2 === 0 || intensity >= 1) {
      const n = tones[PAT[s]] + (intensity >= 2 && s % 4 === 3 ? 12 : 0);
      tone({ type: 'triangle', f: midi(n), dur: STEP * 1.8, vol: 0.07, bus: musicBus, delay: d });
    }
    if (intensity >= 1 && s % 2 === 1) noise({ ftype: 'highpass', f: 8000, dur: 0.03, vol: 0.025, bus: musicBus, delay: d });
    step++;
  }
  function tick() {
    if (!ctx || !musicOn) return;
    while (nextTime < ctx.currentTime + 0.15) {
      if (nextTime < ctx.currentTime) nextTime = ctx.currentTime + 0.01;
      scheduleStep(nextTime);
      nextTime += STEP;
    }
  }
  function startMusic() {
    if (!ctx || musicOn) return;
    musicOn = true; nextTime = ctx.currentTime + 0.05; step = 0;
    timer = setInterval(tick, 40);
  }
  function setIntensity(i) { intensity = i; }
  function setAdMute(v) { adMute = v; applyMute(); }
  function suspend() { if (ctx && ctx.state === 'running') { try { ctx.suspend(); } catch (e) { /* ignore */ } } }
  function resume() { if (ctx && ctx.state === 'suspended') { try { ctx.resume(); } catch (e) { /* ignore */ } } }
  return { ensure, play, applyMute, startMusic, setIntensity, setAdMute, suspend, resume, get ready() { return !!ctx; } };
})();

// js/07-board.js
// Pure board logic: no DOM, so the simulator and level tools can run it in Node.
// Cell values: 0 empty, 1..5 gem colors, STONE (6) stone. g[i] = 1 marks a gem core (journey).
const Board = (() => {
  const NN = N * N;
  function create() { return { c: new Int8Array(NN), g: new Uint8Array(NN) }; }
  function clone(b) { return { c: new Int8Array(b.c), g: new Uint8Array(b.g) }; }
  function fits(b, p, x, y) {
    if (x < 0 || y < 0 || x + p.w > N || y + p.h > N) return false;
    const c = b.c, cells = p.cells;
    for (let k = 0; k < cells.length; k++) if (c[(y + cells[k][1]) * N + x + cells[k][0]]) return false;
    return true;
  }
  function canFit(b, p) {
    for (let y = 0; y + p.h <= N; y++) for (let x = 0; x + p.w <= N; x++) if (fits(b, p, x, y)) return true;
    return false;
  }
  function filled(b) { let n = 0; for (let i = 0; i < NN; i++) if (b.c[i]) n++; return n; }
  const ZERO_RES = () => ({ placed: [], lines: [], removed: [], chain: 0, gems: 0, colors: [0, 0, 0, 0, 0, 0, 0] });

  function place(b, p, x, y, color) {
    const placed = [];
    for (const [dx, dy] of p.cells) { const i = (y + dy) * N + x + dx; b.c[i] = color; placed.push(i); }
    const res = resolve(b);
    res.placed = placed;
    return res;
  }
  const mark = new Int16Array(NN), visited = new Uint8Array(NN), queue = new Int16Array(NN * 2);
  // Clears full lines, then shatters same-color blocks connected to resonant lines.
  function resolve(b) {
    const c = b.c, res = ZERO_RES();
    for (let r = 0; r < N; r++) {
      let full = true;
      for (let k = 0; k < N; k++) if (!c[r * N + k]) { full = false; break; }
      if (full) res.lines.push({ row: true, i: r });
    }
    for (let q = 0; q < N; q++) {
      let full = true;
      for (let k = 0; k < N; k++) if (!c[k * N + q]) { full = false; break; }
      if (full) res.lines.push({ row: false, i: q });
    }
    if (!res.lines.length) return res;
    mark.fill(-1); visited.fill(0);
    let qh = 0, qt = 0;
    const cnt = [0, 0, 0, 0, 0, 0, 0];
    for (const L of res.lines) {
      cnt.fill(0);
      for (let k = 0; k < N; k++) { const i = L.row ? L.i * N + k : k * N + L.i; mark[i] = 0; cnt[c[i]]++; }
      for (let k = 0; k < N; k++) {
        const i = L.row ? L.i * N + k : k * N + L.i;
        const col = c[i];
        if (col >= 1 && col <= COLORS && cnt[col] >= CHAIN_MIN && !visited[i]) {
          visited[i] = 1; queue[qt++] = i; queue[qt++] = 0;
        }
      }
    }
    // BFS through same-color neighbors; depth drives the cascade animation.
    while (qh < qt) {
      const i = queue[qh++], d = queue[qh++];
      const col = c[i], x = i % N, y = (i / N) | 0;
      for (let k = 0; k < 4; k++) {
        const nx = x + (k === 0 ? 1 : k === 1 ? -1 : 0), ny = y + (k === 2 ? 1 : k === 3 ? -1 : 0);
        if (nx < 0 || ny < 0 || nx >= N || ny >= N) continue;
        const n = ny * N + nx;
        if (visited[n] || c[n] !== col) continue;
        visited[n] = 1;
        if (mark[n] < 0) { mark[n] = d + 1; res.chain++; }
        queue[qt++] = n; queue[qt++] = d + 1;
      }
    }
    for (let i = 0; i < NN; i++) {
      if (mark[i] < 0) continue;
      res.removed.push({ i, c: c[i], g: b.g[i], d: mark[i] });
      res.colors[c[i]]++;
      res.gems += b.g[i];
      c[i] = 0; b.g[i] = 0;
    }
    return res;
  }
  function preview(b, p, x, y, color) { return place(clone(b), p, x, y, color); }
  // Booster: remove every block in the 3x3 around (cx, cy).
  function bomb(b, cx, cy) {
    const res = ZERO_RES();
    for (let y = cy - 1; y <= cy + 1; y++) for (let x = cx - 1; x <= cx + 1; x++) {
      if (x < 0 || y < 0 || x >= N || y >= N) continue;
      const i = y * N + x;
      if (!b.c[i]) continue;
      res.removed.push({ i, c: b.c[i], g: b.g[i], d: Math.abs(x - cx) + Math.abs(y - cy) });
      res.colors[b.c[i]]++; res.gems += b.g[i];
      b.c[i] = 0; b.g[i] = 0;
    }
    return res;
  }
  // Revive: clear the two fullest rows and the two fullest columns.
  function clearCross(b) {
    const rows = [], cols = [];
    for (let k = 0; k < N; k++) {
      let r = 0, q = 0;
      for (let j = 0; j < N; j++) { if (b.c[k * N + j]) r++; if (b.c[j * N + k]) q++; }
      rows.push([r, k]); cols.push([q, k]);
    }
    rows.sort((a, z) => z[0] - a[0]); cols.sort((a, z) => z[0] - a[0]);
    const res = ZERO_RES();
    const take = (i, d) => {
      if (!b.c[i]) return;
      res.removed.push({ i, c: b.c[i], g: b.g[i], d });
      res.colors[b.c[i]]++; res.gems += b.g[i];
      b.c[i] = 0; b.g[i] = 0;
    };
    for (let s = 0; s < 2; s++) for (let j = 0; j < N; j++) { take(rows[s][1] * N + j, j); take(j * N + cols[s][1], j); }
    return res;
  }
  // Does placing p anywhere complete at least one line?
  function canClear(b, p) {
    for (let y = 0; y + p.h <= N; y++) for (let x = 0; x + p.w <= N; x++) {
      if (!fits(b, p, x, y)) continue;
      for (const [dx, dy] of p.cells) {
        const yy = y + dy, xx = x + dx;
        let rowFull = true, colFull = true;
        for (let k = 0; k < N && (rowFull || colFull); k++) {
          if (rowFull && !b.c[yy * N + k] && !inPiece(p, x, y, k, yy)) rowFull = false;
          if (colFull && !b.c[k * N + xx] && !inPiece(p, x, y, xx, k)) colFull = false;
        }
        if (rowFull || colFull) return true;
      }
    }
    return false;
  }
  function inPiece(p, x, y, cx, cy) {
    for (const [dx, dy] of p.cells) if (x + dx === cx && y + dy === cy) return true;
    return false;
  }
  return { create, clone, fits, canFit, filled, place, preview, resolve, bomb, clearCross, canClear };
})();

// ---------- Dealer: picks the next three pieces ----------
const Dealer = (() => {
  // diff 0..1 shifts weights from small to big pieces; help 0..1 is the chance one piece is a line-clearer.
  function pickPiece(rng, diff) {
    let total = 0;
    for (const f of FAMILIES) total += lerp(f[2], f[3], diff);
    let r = rng() * total;
    for (const f of FAMILIES) {
      r -= lerp(f[2], f[3], diff);
      if (r <= 0) { const list = FAMILY_PIECES[f[0]]; return list[(rng() * list.length) | 0]; }
    }
    return PIECES[0];
  }
  function color(rng) { return 1 + ((rng() * COLORS) | 0); }
  function deal(b, rng, diff, help) {
    let pieces = null;
    for (let attempt = 0; attempt < 14; attempt++) {
      const cand = [pickPiece(rng, diff), pickPiece(rng, diff), pickPiece(rng, diff)];
      if (cand.some((p) => Board.canFit(b, p))) { pieces = cand; break; }
    }
    if (!pieces) {
      // Board is nearly full: hand out whatever fits, smallest first.
      const fitting = PIECES.filter((p) => Board.canFit(b, p)).sort((a, z) => a.n - z.n);
      const pool = fitting.slice(0, Math.max(1, Math.min(6, fitting.length)));
      pieces = [0, 1, 2].map(() => (pool.length ? pool[(rng() * pool.length) | 0] : PIECES[0]));
    }
    if (help > 0 && rng() < help && Board.filled(b) > 18 && !pieces.some((p) => Board.canClear(b, p))) {
      for (let attempt = 0; attempt < 24; attempt++) {
        const p = pickPiece(rng, diff * 0.5);
        if (Board.canClear(b, p)) { pieces[(rng() * 3) | 0] = p; break; }
      }
    }
    return pieces.map((p) => ({ p, c: color(rng) }));
  }
  return { deal, pickPiece, color };
})();

// js/08-game.js
// Game state and rules on top of Board. No DOM: the simulator reuses this file.
const Hooks = {
  sfx() {}, placed() {}, dealt() {}, removed() {}, stuck() {}, ended() {}, won() {},
};
const G = {
  state: 'menu',        // menu | play | paused | stuck | end
  mode: 'classic',      // classic | daily | journey
  board: Board.create(),
  tray: [null, null, null],
  rng: Math.random,
  score: 0, combo: 0, miss: 0, maxCombo: 0, moves: 0, lines: 0, chains: 0,
  level: 0, def: null, goals: [], movesLeft: 0, piecesLeft: 0,
  revived: false, adRevived: false, shardRevived: false, tutorial: 0, dayKey: '', endReason: '',
};

function fillFrom(str) {
  const b = Board.create();
  for (let i = 0; i < N * N && i < str.length; i++) {
    const ch = str[i];
    if (ch >= '1' && ch <= '5') b.c[i] = +ch;
    else if (ch === 'S') b.c[i] = STONE;
    else if (ch >= 'a' && ch <= 'e') { b.c[i] = ch.charCodeAt(0) - 96; b.g[i] = 1; }
  }
  return b;
}
const TUTORIAL = {
  fill:
    '........' +
    '........' +
    '........' +
    '........' +
    '33......' +
    '3...44.1' +
    '3.2.44.1' +
    '3333.111',
  tray: [['dot', 1], ['i2', 5], ['v3', 4]],
};
// A symmetric starting pattern so each daily puzzle looks different.
function dailyFill(rng) {
  const b = Board.create();
  const n = 4 + ((rng() * 4) | 0);
  for (let k = 0; k < n; k++) {
    const x = (rng() * 4) | 0, y = 2 + ((rng() * 6) | 0), col = Dealer.color(rng);
    b.c[y * N + x] = col; b.c[y * N + (N - 1 - x)] = col;
  }
  return b;
}

function newGame(mode, opts) {
  opts = opts || {};
  G.mode = mode;
  G.score = 0; G.combo = 0; G.miss = 0; G.maxCombo = 0; G.moves = 0; G.lines = 0; G.chains = 0;
  G.revived = false; G.adRevived = false; G.shardRevived = false; G.endReason = ''; G.tutorial = 0;
  G.level = 0; G.def = null; G.goals = []; G.movesLeft = 0; G.piecesLeft = 0;
  G.tray = [null, null, null];
  if (mode === 'daily') {
    G.dayKey = opts.day || dayKey();
    G.rng = mulberry32(hashStr('shardline-daily-' + G.dayKey));
    G.board = dailyFill(G.rng);
    G.piecesLeft = DAILY_PIECES;
    // The whole piece sequence is fixed up front so every player gets the same pieces.
    G.seq = [];
    for (let k = 0; k < DAILY_PIECES; k++) G.seq.push({ p: Dealer.pickPiece(G.rng, 0.55), c: Dealer.color(G.rng) });
  } else if (mode === 'journey') {
    G.level = opts.level;
    G.def = LEVELS[opts.level - 1];
    G.rng = opts.rng || Math.random;
    G.board = fillFrom(G.def.fill);
    G.goals = G.def.goals.map((g) => Object.assign({ have: 0 }, g));
    G.movesLeft = G.def.moves;
  } else {
    G.rng = opts.rng || Math.random;
    G.board = Board.create();
    if (opts.tutorial) {
      G.tutorial = 1;
      G.board = fillFrom(TUTORIAL.fill);
      G.tray = TUTORIAL.tray.map(([f, c]) => ({ p: FAMILY_PIECES[f][0], c }));
    }
  }
  if (!G.tray[0]) deal();
  G.state = 'play';
}

function dealParams() {
  if (G.mode === 'daily') return [0.6, 0.3];
  if (G.mode === 'journey') return [G.def.diff, G.def.help];
  const d = clamp(G.moves / 260, 0, 1);
  return [d, lerp(0.5, 0.18, d)];
}
function deal() {
  if (G.mode === 'daily') {
    const next = G.seq.splice(0, 3);
    G.tray = [next[0] || null, next[1] || null, next[2] || null];
    Hooks.dealt();
    return;
  }
  const [diff, help] = dealParams();
  G.tray = Dealer.deal(G.board, G.rng, diff, help);
  Hooks.dealt();
}
function trayEmpty() { return !G.tray[0] && !G.tray[1] && !G.tray[2]; }
function isStuck() {
  for (const t of G.tray) if (t && Board.canFit(G.board, t.p)) return false;
  return true;
}
function comboMult(c) { return 1 + Math.max(0, c - 1) * SCORE.comboStep; }

// Score a placement result and advance the combo.
function scoreResult(res, cells) {
  let pts = cells * SCORE.cell;
  const nl = res.lines.length;
  if (nl) {
    G.combo = G.combo > 0 && G.miss < SCORE.comboGrace ? G.combo + 1 : 1;
    G.miss = 0;
    if (G.combo > G.maxCombo) G.maxCombo = G.combo;
    const mult = comboMult(G.combo);
    let clear = SCORE.line * nl * (nl + 1) / 2 + SCORE.chain * res.chain;
    res.boardClear = Board.filled(G.board) === 0;
    if (res.boardClear) clear += SCORE.boardClear;
    pts += Math.round(clear * mult);
    res.mult = mult;
  } else {
    G.miss++;
    if (G.miss >= SCORE.comboGrace) G.combo = 0;
  }
  res.combo = G.combo;
  res.points = pts;
  G.score += pts;
  G.lines += nl;
  G.chains += res.chain;
  return pts;
}
function updateGoals(res) {
  for (const g of G.goals) {
    const before = g.have;
    if (g.t === 'gems') g.have += res.gems;
    else if (g.t === 'color') g.have += res.colors[g.c];
    else if (g.t === 'stone') g.have += res.colors[STONE];
    else if (g.t === 'lines') g.have += res.lines.length;
    else if (g.t === 'chain') g.have += res.chain;
    else if (g.t === 'score') g.have = G.score;
    if (g.have > g.n) g.have = g.n;
    if (g.have !== before) res.goalHit = true;
  }
}
function goalsDone() { return G.goals.length > 0 && G.goals.every((g) => g.have >= g.n); }

function placePiece(slot, x, y) {
  if (G.state !== 'play') return null;
  const t = G.tray[slot];
  if (!t || !Board.fits(G.board, t.p, x, y)) return null;
  const res = Board.place(G.board, t.p, x, y, t.c);
  G.tray[slot] = null;
  G.moves++;
  if (G.tutorial === 1) G.tutorial = 2;
  scoreResult(res, t.p.n);
  updateGoals(res);
  if (G.mode === 'journey') G.movesLeft--;
  if (G.mode === 'daily') G.piecesLeft--;
  Hooks.placed(res, t, x, y);
  if (trayEmpty() && !(G.mode === 'daily' && G.piecesLeft <= 0)) deal();
  checkEnd();
  return res;
}
function checkEnd() {
  if (G.state !== 'play') return;
  if (G.mode === 'journey') {
    if (goalsDone()) { G.state = 'end'; G.endReason = 'win'; Hooks.won(); return; }
    if (G.movesLeft <= 0) { G.state = 'stuck'; G.endReason = 'moves'; Hooks.stuck('moves'); return; }
  }
  if (G.mode === 'daily' && G.piecesLeft <= 0) { G.state = 'end'; G.endReason = 'done'; Hooks.ended('done'); return; }
  if (isStuck()) {
    G.endReason = 'stuck';
    if (G.mode === 'daily') { G.state = 'end'; Hooks.ended('stuck'); return; }
    G.state = 'stuck';
    Hooks.stuck('stuck');
  }
}
// Called when the player declines to continue.
function endGame() {
  if (G.state === 'end') return;
  G.state = 'end';
  Hooks.ended(G.endReason || 'quit');
}

// ---------- Boosters ----------
function boostBomb(cx, cy) {
  const res = Board.bomb(G.board, cx, cy);
  if (!res.removed.length) return null;
  const pts = res.removed.length * 2;
  G.score += pts; res.points = pts;
  updateGoals(res);
  Hooks.removed(res, 'bomb', cx, cy);
  checkEnd();
  return res;
}
function boostRotate(slot) {
  const t = G.tray[slot];
  if (!t || t.p.fam === 'dot' || t.p.fam === 'o2' || t.p.fam === 'o3') return false;
  t.p = rotatePiece(t.p);
  return true;
}
function boostSwap() {
  const fresh = Dealer.deal(G.board, Math.random, dealParams()[0], 0.5);
  let k = 0;
  for (let i = 0; i < 3; i++) if (G.tray[i]) G.tray[i] = fresh[k++];
  Hooks.dealt();
  return true;
}
// Continue after getting stuck: clears a cross of rows/columns and deals fresh pieces.
function revive(extraMoves) {
  if (G.state !== 'stuck') return;
  G.revived = true;
  if (extraMoves) G.movesLeft += extraMoves;
  if (G.endReason === 'stuck' || isStuck()) {
    const res = Board.clearCross(G.board);
    updateGoals(res);
    Hooks.removed(res, 'revive');
    if (isStuck()) deal();
  }
  G.endReason = '';
  G.state = 'play';
  checkEnd();
}
function resumeFromStuck() { if (G.state === 'stuck') { G.state = 'play'; } }

// Journey stars: share of the move budget left over.
function journeyStars() {
  const left = G.movesLeft / G.def.moves;
  return left >= G.def.star3 ? 3 : left >= G.def.star2 ? 2 : 1;
}

// ---------- Classic save / resume ----------
function serializeGame() {
  return {
    c: Array.from(G.board.c), g: Array.from(G.board.g),
    tray: G.tray.map((t) => (t ? [t.p.key, t.c] : null)),
    score: G.score, combo: G.combo, miss: G.miss, maxCombo: G.maxCombo, moves: G.moves, lines: G.lines, chains: G.chains,
    revived: G.revived, adRevived: G.adRevived, shardRevived: G.shardRevived,
  };
}
function restoreGame(s) {
  try {
    newGame('classic');
    G.board = { c: Int8Array.from(s.c), g: Uint8Array.from(s.g) };
    G.tray = s.tray.map((t) => (t && PIECE_BY_KEY[t[0]] ? { p: PIECE_BY_KEY[t[0]], c: t[1] } : null));
    if (trayEmpty()) deal();
    for (const k of ['score', 'combo', 'miss', 'maxCombo', 'moves', 'lines', 'chains', 'revived', 'adRevived', 'shardRevived']) if (s[k] !== undefined) G[k] = s[k];
    G.state = 'play';
    checkEnd();
    return true;
  } catch (e) { return false; }
}

// js/09-render.js
const Render = (() => {
  let cv, ctx, W = 0, H = 0, DPR = 1, time = 0;
  let theme = THEMES.midnight;
  let bgCanvas = null, boardCanvas = null;
  const tiles = new Map();
  const L = { portrait: false, top: 60, board: { x: 0, y: 0, size: 0, pad: 0, cell: 0, ox: 0, oy: 0 }, slots: [], tcell: 0, boost: { x: 0, y: 0, w: 0, h: 0, vertical: false } };
  const fx = { dying: [], parts: [], texts: [], beams: [], pops: new Float32Array(N * N), shake: 0, deal: [0, 0, 0], ret: null, flash: 0, gray: 0 };
  const motes = [];

  function init(canvas) {
    cv = canvas;
    ctx = cv.getContext('2d');
    for (let i = 0; i < 18; i++) motes.push({ x: Math.random(), y: Math.random(), s: rand(0.5, 1.2), v: rand(0.006, 0.02), r: rand(TAU), vr: rand(-0.4, 0.4), c: 1 + (i % COLORS) });
  }
  function setTheme(id) { theme = THEMES[id] || THEMES.midnight; tiles.clear(); buildStatic(); }

  // ---------- Layout ----------
  function resize(w, h) {
    DPR = Math.min(2, (typeof window !== 'undefined' && window.devicePixelRatio) || 1);
    W = w; H = h;
    cv.width = Math.round(w * DPR); cv.height = Math.round(h * DPR);
    computeLayout();
    tiles.clear();
    buildStatic();
  }
  function computeLayout() {
    const portrait = H >= W * 1.05;
    L.portrait = portrait;
    let size, bx, by;
    L.slots = [];
    if (portrait) {
      const top = clamp(H * 0.105, 58, 104);
      const boostH = clamp(H * 0.07, 50, 70);
      const trayH = clamp(H * 0.17, 92, 200);
      const avail = H - top - trayH - boostH - 22;
      size = Math.min(W - 14, avail, 900);
      const total = size + 6 + trayH + boostH;
      by = top + Math.max(0, (H - top - total - 8) * 0.35);
      bx = (W - size) / 2;
      const tw = Math.min(W - 8, size * 1.12), sw = tw / 3;
      const ty = by + size + 6;
      for (let i = 0; i < 3; i++) L.slots.push({ x: (W - tw) / 2 + i * sw, y: ty, w: sw, h: trayH });
      const bw = Math.min(W * 0.8, 320);
      L.boost = { x: (W - bw) / 2, y: ty + trayH + 4, w: bw, h: boostH - 4, vertical: false };
      L.top = top;
    } else {
      const top = clamp(H * 0.115, 50, 92);
      const boostW = clamp(H * 0.13, 56, 86);
      size = Math.min(H - top - 12, (W - boostW - 60) / 1.45, 1100);
      const trayW = size * 0.42;
      const total = boostW + 16 + size + 20 + trayW;
      const sx = (W - total) / 2;
      bx = sx + boostW + 16;
      by = top + Math.max(0, (H - top - size - 10) / 2);
      for (let i = 0; i < 3; i++) L.slots.push({ x: bx + size + 20, y: by + (i * size) / 3, w: trayW, h: size / 3 });
      L.boost = { x: sx, y: by + size * 0.12, w: boostW, h: size * 0.76, vertical: true };
      L.top = top;
    }
    const pad = Math.round(size * 0.028);
    const cell = (size - 2 * pad) / N;
    L.board = { x: bx, y: by, size, pad, cell, ox: bx + pad, oy: by + pad };
    let tc = cell * 0.56;
    for (const s of L.slots) tc = Math.min(tc, s.w / 5.4, s.h / 5.4);
    L.tcell = tc;
  }

  // ---------- Static layers ----------
  function rr(g, x, y, w, h, r) {
    g.beginPath();
    g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
    g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
  }
  function poly(g, pts) { g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) g.lineTo(pts[i][0], pts[i][1]); g.closePath(); }
  function glyph(g, col, cx, cy, r) {
    g.beginPath();
    if (col === 1) { g.moveTo(cx, cy - r); g.lineTo(cx + r * 0.8, cy); g.lineTo(cx, cy + r); g.lineTo(cx - r * 0.8, cy); g.closePath(); }
    else if (col === 2) g.arc(cx, cy, r * 0.78, 0, TAU);
    else if (col === 3) { g.moveTo(cx, cy - r); g.lineTo(cx + r * 0.95, cy + r * 0.7); g.lineTo(cx - r * 0.95, cy + r * 0.7); g.closePath(); }
    else if (col === 4) g.rect(cx - r * 0.7, cy - r * 0.7, r * 1.4, r * 1.4);
    else if (col === 5) { for (let k = 0; k < 8; k++) { const a = -Math.PI / 2 + (k * Math.PI) / 4, rr2 = k % 2 ? r * 0.42 : r; k ? g.lineTo(cx + Math.cos(a) * rr2, cy + Math.sin(a) * rr2) : g.moveTo(cx + Math.cos(a) * rr2, cy + Math.sin(a) * rr2); } g.closePath(); }
  }
  // col: 1..5 gems, STONE, 7 = greyed-out piece
  function makeTile(col, s, pal) {
    const c = document.createElement('canvas');
    c.width = c.height = s;
    const g = c.getContext('2d');
    const base = col === STONE ? '#7c8196' : col === 7 ? '#4b4e66' : pal[col - 1];
    const m = Math.max(1, s * 0.045), w = s - 2 * m, r = s * 0.17, b = s * 0.15;
    rr(g, m, m, w, w, r);
    const grad = g.createLinearGradient(0, m, 0, m + w);
    grad.addColorStop(0, shade(base, 0.3)); grad.addColorStop(1, shade(base, -0.32));
    g.fillStyle = grad; g.fill();
    g.save(); g.clip();
    poly(g, [[m, m], [m + w, m], [m + w - b, m + b], [m + b, m + b]]); g.fillStyle = 'rgba(255,255,255,0.34)'; g.fill();
    poly(g, [[m, m], [m + b, m + b], [m + b, m + w - b], [m, m + w]]); g.fillStyle = 'rgba(255,255,255,0.15)'; g.fill();
    poly(g, [[m, m + w], [m + b, m + w - b], [m + w - b, m + w - b], [m + w, m + w]]); g.fillStyle = 'rgba(0,0,0,0.3)'; g.fill();
    poly(g, [[m + w, m], [m + w, m + w], [m + w - b, m + w - b], [m + w - b, m + b]]); g.fillStyle = 'rgba(0,0,0,0.17)'; g.fill();
    g.restore();
    const f0 = m + b, fw = w - 2 * b;
    const fg = g.createLinearGradient(f0, f0, f0 + fw, f0 + fw);
    fg.addColorStop(0, shade(base, 0.14)); fg.addColorStop(1, shade(base, -0.1));
    rr(g, f0, f0, fw, fw, r * 0.45); g.fillStyle = fg; g.fill();
    if (col >= 1 && col <= COLORS) {
      glyph(g, col, s / 2, s / 2 + s * 0.01, s * 0.15);
      g.fillStyle = 'rgba(255,255,255,0.3)'; g.fill();
      g.lineWidth = Math.max(1, s * 0.018); g.strokeStyle = 'rgba(0,0,0,0.14)'; g.stroke();
    } else if (col === STONE) {
      g.strokeStyle = 'rgba(30,32,44,0.55)'; g.lineWidth = Math.max(1, s * 0.03);
      g.beginPath(); g.moveTo(s * 0.3, s * 0.22); g.lineTo(s * 0.45, s * 0.45); g.lineTo(s * 0.38, s * 0.62); g.moveTo(s * 0.45, s * 0.45); g.lineTo(s * 0.7, s * 0.55); g.lineTo(s * 0.76, s * 0.74); g.stroke();
    }
    g.beginPath(); g.ellipse(m + w * 0.3, m + w * 0.2, w * 0.2, w * 0.075, -0.5, 0, TAU);
    g.fillStyle = 'rgba(255,255,255,0.38)'; g.fill();
    rr(g, m + 0.5, m + 0.5, w - 1, w - 1, r);
    g.strokeStyle = 'rgba(0,0,0,0.35)'; g.lineWidth = Math.max(1, s * 0.02); g.stroke();
    return c;
  }
  function tile(col, cssSize) {
    const s = Math.max(4, Math.round(cssSize * DPR));
    const key = col + '|' + s;
    let c = tiles.get(key);
    if (!c) { c = makeTile(col, s, theme.gems); tiles.set(key, c); }
    return c;
  }
  function buildStatic() {
    if (!cv || !W) return;
    bgCanvas = document.createElement('canvas');
    bgCanvas.width = cv.width; bgCanvas.height = cv.height;
    let g = bgCanvas.getContext('2d');
    g.scale(DPR, DPR);
    const cx = L.board.x + L.board.size / 2, cy = L.board.y + L.board.size / 2;
    const bg = g.createRadialGradient(cx, cy, 0, cx, cy, Math.hypot(W, H) * 0.75);
    bg.addColorStop(0, theme.bg[0]); bg.addColorStop(1, theme.bg[1]);
    g.fillStyle = bg; g.fillRect(0, 0, W, H);
    // faint facet lines
    g.strokeStyle = 'rgba(255,255,255,0.035)'; g.lineWidth = 1;
    const step = Math.max(W, H) / 7;
    g.beginPath();
    for (let k = -8; k < 16; k++) { g.moveTo(k * step, 0); g.lineTo(k * step + H * 0.6, H); g.moveTo(k * step + H * 0.6, 0); g.lineTo(k * step, H); }
    g.stroke();
    const vg = g.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.4, W / 2, H / 2, Math.hypot(W, H) * 0.62);
    vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.45)');
    g.fillStyle = vg; g.fillRect(0, 0, W, H);

    const B = L.board;
    const m = Math.ceil(B.size * 0.08);
    boardCanvas = document.createElement('canvas');
    boardCanvas.width = Math.round((B.size + m * 2) * DPR); boardCanvas.height = boardCanvas.width;
    g = boardCanvas.getContext('2d');
    g.scale(DPR, DPR); g.translate(m, m);
    rr(g, 0, 0, B.size, B.size, B.size * 0.04);
    g.shadowColor = theme.edge; g.shadowBlur = B.size * 0.05;
    g.fillStyle = theme.board; g.fill();
    g.shadowBlur = 0;
    g.lineWidth = Math.max(1.5, B.size * 0.005); g.strokeStyle = hexA(theme.edge, 0.55); g.stroke();
    const cs = B.cell, gap = Math.max(1, cs * 0.06);
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const px = B.pad + x * cs + gap, py = B.pad + y * cs + gap, w = cs - gap * 2;
      rr(g, px, py, w, w, cs * 0.14);
      g.fillStyle = theme.slot; g.fill();
      g.lineWidth = 1; g.strokeStyle = 'rgba(0,0,0,0.25)'; g.stroke();
      g.beginPath(); g.moveTo(px + cs * 0.15, py + w - 1); g.lineTo(px + w - cs * 0.15, py + w - 1);
      g.strokeStyle = 'rgba(255,255,255,0.05)'; g.stroke();
    }
    boardCanvas.m = m;
  }

  // ---------- Effects API ----------
  function cellXY(i) { return [L.board.ox + (i % N) * L.board.cell, L.board.oy + ((i / N) | 0) * L.board.cell]; }
  function onPlaced(res, cells) {
    for (const i of cells) fx.pops[i] = time;
  }
  // origin: [x, y] in cell units where the sweep starts.
  function onRemoved(res, origin, kind) {
    const rows = new Set(), cols = new Set();
    for (const Ln of res.lines) (Ln.row ? rows : cols).add(Ln.i);
    let maxAt = 0;
    for (const r of res.removed) {
      const x = r.i % N, y = (r.i / N) | 0;
      let delay;
      if (kind === 'bomb' || kind === 'revive') delay = r.d * 0.05;
      else if (r.d > 0) delay = 0.22 + r.d * 0.065;
      else {
        let d = 99;
        if (rows.has(y)) d = Math.min(d, Math.abs(x - origin[0]));
        if (cols.has(x)) d = Math.min(d, Math.abs(y - origin[1]));
        delay = (d === 99 ? 0 : d) * 0.028;
      }
      fx.dying.push({ i: r.i, c: r.c, g: r.g, at: time + delay, chain: r.d > 0 });
      if (delay > maxAt) maxAt = delay;
    }
    for (const Ln of res.lines) fx.beams.push({ row: Ln.row, i: Ln.i, t: time });
    return maxAt;
  }
  function burst(i, col, big) {
    const [x, y] = cellXY(i), cs = L.board.cell;
    const color = col === STONE ? '#9aa0b8' : theme.gems[col - 1];
    const n = big ? 7 : 5;
    for (let k = 0; k < n; k++) {
      const a = rand(TAU), sp = rand(60, 260) * (cs / 50);
      fx.parts.push({ x: x + cs / 2 + rand(-cs / 4, cs / 4), y: y + cs / 2 + rand(-cs / 4, cs / 4), vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - rand(80, 220) * (cs / 50), r: rand(TAU), vr: rand(-12, 12), s: rand(0.14, 0.3) * cs, c: color, life: 0, max: rand(0.5, 0.9), k: 0 });
    }
    for (let k = 0; k < 3; k++) {
      const a = rand(TAU), sp = rand(20, 120) * (cs / 50);
      fx.parts.push({ x: x + cs / 2, y: y + cs / 2, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, s: rand(0.05, 0.11) * cs, c: '#ffffff', life: 0, max: rand(0.3, 0.6), k: 1 });
    }
  }
  function floatText(text, x, y, color, size, delay) {
    fx.texts.push({ text, x, y, color: color || '#fff', size: size || 1, life: -(delay || 0), max: 1.1 });
  }
  function shake(a) { fx.shake = Math.max(fx.shake, a); }
  function dealAnim() { fx.deal = [time, time + 0.06, time + 0.12]; }
  function returnPiece(slot, x, y) { fx.ret = { slot, x, y, t: time }; }
  function flash(a) { fx.flash = Math.max(fx.flash, a); }
  function clearFx() { fx.dying.length = 0; fx.parts.length = 0; fx.texts.length = 0; fx.beams.length = 0; fx.ret = null; fx.pops.fill(0); fx.gray = 0; }

  // ---------- Per-frame ----------
  function update(dt) {
    time += dt;
    for (let k = fx.dying.length - 1; k >= 0; k--) {
      const d = fx.dying[k];
      if (time >= d.at) {
        burst(d.i, d.c, d.chain);
        if (d.chain) Sound.play('shatter', 0.045);
        if (d.g) Sound.play('gem', 0.08);
        fx.dying.splice(k, 1);
      }
    }
    const grav = 1100 * (L.board.cell / 50);
    for (let k = fx.parts.length - 1; k >= 0; k--) {
      const p = fx.parts[k];
      p.life += dt;
      if (p.life >= p.max) { fx.parts.splice(k, 1); continue; }
      p.x += p.vx * dt; p.y += p.vy * dt;
      if (!p.k) { p.vy += grav * dt; p.r += p.vr * dt; } else { p.vx *= 0.95; p.vy *= 0.95; }
    }
    for (let k = fx.texts.length - 1; k >= 0; k--) { const tx = fx.texts[k]; tx.life += dt; if (tx.life >= tx.max) fx.texts.splice(k, 1); }
    for (let k = fx.beams.length - 1; k >= 0; k--) if (time - fx.beams[k].t > 0.45) fx.beams.splice(k, 1);
    fx.shake = Math.max(0, fx.shake - dt * 30);
    fx.flash = Math.max(0, fx.flash - dt * 2.5);
    fx.gray = G.state === 'stuck' || (G.state === 'end' && G.endReason !== 'win') ? Math.min(1, fx.gray + dt * 1.5) : Math.max(0, fx.gray - dt * 3);
    for (const m of motes) { m.y -= m.v * dt; m.r += m.vr * dt; if (m.y < -0.08) { m.y = 1.08; m.x = Math.random(); } }
  }

  function drawPiece(p, col, x, y, cs, alpha, dim) {
    const img = tile(dim ? 7 : col, cs);
    if (alpha !== undefined) ctx.globalAlpha = alpha;
    for (const [dx, dy] of p.cells) ctx.drawImage(img, x + dx * cs, y + dy * cs, cs, cs);
    ctx.globalAlpha = 1;
  }
  function trayPos(s, p) {
    const sl = L.slots[s], tc = L.tcell;
    return [sl.x + (sl.w - p.w * tc) / 2, sl.y + (sl.h - p.h * tc) / 2];
  }
  function inGame() { return G.state === 'play' || G.state === 'paused' || G.state === 'stuck' || G.state === 'end'; }

  // view: { drag, ghost, bomb, rotate, hand, hideTray }
  function draw(view) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    if (bgCanvas) ctx.drawImage(bgCanvas, 0, 0);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    // drifting gems in the background
    const ms = Math.min(W, H) * 0.06;
    for (const m of motes) {
      ctx.save();
      ctx.globalAlpha = inGame() ? 0.07 : 0.16;
      ctx.translate(m.x * W, m.y * H); ctx.rotate(m.r);
      const s = ms * m.s;
      ctx.drawImage(tile(m.c, s), -s / 2, -s / 2, s, s);
      ctx.restore();
    }
    if (!inGame()) return;
    const sx = fx.shake ? rand(-fx.shake, fx.shake) : 0, sy = fx.shake ? rand(-fx.shake, fx.shake) : 0;
    ctx.setTransform(DPR, 0, 0, DPR, sx * DPR, sy * DPR);
    const B = L.board, cs = B.cell;
    if (boardCanvas) ctx.drawImage(boardCanvas, B.x - boardCanvas.m, B.y - boardCanvas.m, B.size + boardCanvas.m * 2, B.size + boardCanvas.m * 2);

    // dying cells (already removed from the board) until they burst
    for (const d of fx.dying) {
      const [x, y] = cellXY(d.i);
      const k = clamp((d.at - time) / 0.12, 0, 1);
      const s = cs * (0.92 + 0.08 * k);
      ctx.drawImage(tile(d.c, cs), x + (cs - s) / 2, y + (cs - s) / 2, s, s);
      if (k < 1) { ctx.globalAlpha = (1 - k) * 0.85; ctx.fillStyle = '#fff'; rr(ctx, x + cs * 0.06, y + cs * 0.06, cs * 0.88, cs * 0.88, cs * 0.16); ctx.fill(); ctx.globalAlpha = 1; }
      if (d.g) drawCore(x, y, cs);
    }
    // board cells
    const b = G.board;
    const gray = fx.gray;
    for (let i = 0; i < N * N; i++) {
      const c = b.c[i];
      if (!c) continue;
      const [x, y] = cellXY(i);
      const pt = time - fx.pops[i];
      let s = cs;
      if (pt < 0.18) s = cs * (0.82 + 0.18 * easeBack(pt / 0.18));
      ctx.drawImage(tile(gray > 0.5 ? 7 : c, cs), x + (cs - s) / 2, y + (cs - s) / 2, s, s);
      if (b.g[i]) drawCore(x, y, cs);
    }
    // ghost + what it would clear
    const gh = view.ghost;
    if (gh && G.tray[gh.slot]) {
      const t = G.tray[gh.slot];
      const pulse = 0.5 + 0.5 * Math.sin(time * 9);
      if (gh.prev) {
        for (const r of gh.prev.removed) {
          if (gh.cells.has(r.i)) continue;
          const [x, y] = cellXY(r.i);
          if (r.d > 0) {
            ctx.globalAlpha = 0.45 + 0.4 * pulse;
            ctx.strokeStyle = '#fff'; ctx.lineWidth = Math.max(2, cs * 0.07);
            rr(ctx, x + cs * 0.08, y + cs * 0.08, cs * 0.84, cs * 0.84, cs * 0.16); ctx.stroke();
          } else {
            ctx.globalAlpha = 0.22 + 0.2 * pulse;
            ctx.fillStyle = '#fff'; rr(ctx, x + cs * 0.05, y + cs * 0.05, cs * 0.9, cs * 0.9, cs * 0.16); ctx.fill();
          }
        }
        ctx.globalAlpha = 1;
      }
      drawPiece(t.p, t.c, B.ox + gh.gx * cs, B.oy + gh.gy * cs, cs, 0.42);
    }
    // bomb target
    if (view.bomb) {
      const [cx, cy] = view.bomb;
      const x0 = Math.max(0, cx - 1), y0 = Math.max(0, cy - 1), x1 = Math.min(N - 1, cx + 1), y1 = Math.min(N - 1, cy + 1);
      ctx.globalAlpha = 0.3 + 0.15 * Math.sin(time * 10);
      ctx.fillStyle = '#ff5a3c';
      rr(ctx, B.ox + x0 * cs, B.oy + y0 * cs, (x1 - x0 + 1) * cs, (y1 - y0 + 1) * cs, cs * 0.2); ctx.fill();
      ctx.globalAlpha = 1;
    }
    // line beams
    for (const bm of fx.beams) {
      const k = (time - bm.t) / 0.45;
      ctx.globalAlpha = (1 - k) * 0.7;
      ctx.fillStyle = '#ffffff';
      const grow = cs * 0.25 * (1 - k);
      if (bm.row) rr(ctx, B.ox - grow, B.oy + bm.i * cs + cs * 0.2 - grow * 0.3, N * cs + grow * 2, cs * 0.6 + grow * 0.6, cs * 0.3);
      else rr(ctx, B.ox + bm.i * cs + cs * 0.2 - grow * 0.3, B.oy - grow, cs * 0.6 + grow * 0.6, N * cs + grow * 2, cs * 0.3);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // tray
    for (let s = 0; s < 3; s++) {
      const t = G.tray[s];
      if (!t || view.hideTray) continue;
      if (view.drag && view.drag.slot === s) continue;
      let [x, y] = trayPos(s, t.p);
      let tc = L.tcell;
      const da = time - fx.deal[s];
      let sc = 1;
      if (da < 0.3) sc = easeBack(Math.max(0, da) / 0.3);
      if (fx.ret && fx.ret.slot === s) {
        const k = easeOut((time - fx.ret.t) / 0.16);
        if (k >= 1) fx.ret = null;
        else { tc = lerp(cs, L.tcell, k); x = lerp(fx.ret.x, x, k); y = lerp(fx.ret.y, y, k); }
      }
      const fits = Board.canFit(G.board, t.p);
      const sel = view.selected === s || (view.rotate && t.p.fam !== 'dot' && t.p.fam !== 'o2' && t.p.fam !== 'o3');
      if (sel) {
        const sl = L.slots[s];
        ctx.globalAlpha = 0.18 + 0.1 * Math.sin(time * 6);
        ctx.fillStyle = '#ffffff'; rr(ctx, sl.x + 6, sl.y + 6, sl.w - 12, sl.h - 12, 14); ctx.fill();
        ctx.globalAlpha = 1;
      }
      if (sc !== 1) {
        const cx = x + (t.p.w * tc) / 2, cy = y + (t.p.h * tc) / 2;
        ctx.save(); ctx.translate(cx, cy); ctx.scale(sc, sc); ctx.translate(-cx, -cy);
        drawPiece(t.p, t.c, x, y, tc, fits ? 1 : 0.55, !fits);
        ctx.restore();
      } else drawPiece(t.p, t.c, x, y, tc, fits ? 1 : 0.55, !fits);
    }
    // the dragged piece follows the pointer
    if (view.drag && G.tray[view.drag.slot]) {
      const t = G.tray[view.drag.slot];
      const d = view.drag;
      ctx.globalAlpha = 0.3; ctx.fillStyle = '#000';
      for (const [dx, dy] of t.p.cells) { rr(ctx, d.x + dx * d.cs + d.cs * 0.12, d.y + dy * d.cs + d.cs * 0.16, d.cs * 0.9, d.cs * 0.9, d.cs * 0.16); ctx.fill(); }
      ctx.globalAlpha = 1;
      drawPiece(t.p, t.c, d.x, d.y, d.cs);
    }
    // particles
    for (const p of fx.parts) {
      const a = 1 - p.life / p.max;
      ctx.globalAlpha = a;
      if (p.k) {
        ctx.globalCompositeOperation = 'lighter';
        ctx.fillStyle = p.c; ctx.beginPath(); ctx.arc(p.x, p.y, p.s, 0, TAU); ctx.fill();
        ctx.globalCompositeOperation = 'source-over';
      } else {
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r);
        ctx.fillStyle = p.c;
        ctx.beginPath(); ctx.moveTo(0, -p.s); ctx.lineTo(p.s * 0.8, p.s * 0.6); ctx.lineTo(-p.s * 0.7, p.s * 0.5); ctx.closePath(); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.45)';
        ctx.beginPath(); ctx.moveTo(0, -p.s); ctx.lineTo(p.s * 0.25, 0); ctx.lineTo(-p.s * 0.7, p.s * 0.5); ctx.closePath(); ctx.fill();
        ctx.restore();
      }
    }
    ctx.globalAlpha = 1;
    // floating texts
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    for (const tx of fx.texts) {
      if (tx.life < 0) continue;
      const k = tx.life / tx.max;
      const sc = tx.life < 0.15 ? easeBack(tx.life / 0.15) : 1;
      const fs = Math.round(cs * 0.62 * tx.size * sc);
      if (fs < 2) continue;
      ctx.globalAlpha = k > 0.7 ? (1 - k) / 0.3 : 1;
      ctx.font = '900 ' + fs + 'px system-ui, -apple-system, "Segoe UI", Roboto, "PingFang SC", "Microsoft YaHei", sans-serif';
      const y = tx.y - easeOut(k) * cs * 1.1;
      ctx.lineWidth = Math.max(3, fs * 0.16); ctx.strokeStyle = 'rgba(10,6,30,0.85)'; ctx.lineJoin = 'round';
      ctx.strokeText(tx.text, tx.x, y);
      ctx.fillStyle = tx.color; ctx.fillText(tx.text, tx.x, y);
    }
    ctx.globalAlpha = 1;
    // tutorial hand
    if (view.hand) drawHand(view.hand);
    if (fx.flash > 0) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = fx.flash * 0.35; ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, cv.width, cv.height); ctx.globalAlpha = 1; }
  }
  function drawCore(x, y, cs) {
    const cx = x + cs / 2, cy = y + cs / 2, r = cs * 0.22 * (1 + 0.08 * Math.sin(time * 4));
    ctx.save();
    ctx.shadowColor = '#fff'; ctx.shadowBlur = cs * 0.25;
    ctx.beginPath(); ctx.moveTo(cx, cy - r); ctx.lineTo(cx + r * 0.75, cy); ctx.lineTo(cx, cy + r); ctx.lineTo(cx - r * 0.75, cy); ctx.closePath();
    ctx.fillStyle = '#ffffff'; ctx.fill();
    ctx.shadowBlur = 0;
    ctx.beginPath(); ctx.moveTo(cx, cy - r); ctx.lineTo(cx + r * 0.75, cy); ctx.lineTo(cx, cy); ctx.closePath();
    ctx.fillStyle = 'rgba(160,220,255,0.9)'; ctx.fill();
    ctx.restore();
  }
  // Loops a finger from the tray slot to the target cell.
  function drawHand(h) {
    const k = (time % 1.8) / 1.8;
    const sl = L.slots[h.slot];
    const fx0 = sl.x + sl.w / 2, fy0 = sl.y + sl.h / 2;
    const fx1 = L.board.ox + (h.x + 0.5) * L.board.cell, fy1 = L.board.oy + (h.y + 0.5) * L.board.cell;
    const m = easeOut(clamp((k - 0.15) / 0.6, 0, 1));
    const x = lerp(fx0, fx1, m), y = lerp(fy0, fy1, m);
    const a = k < 0.1 ? k / 0.1 : k > 0.85 ? (1 - k) / 0.15 : 1;
    const r = L.board.cell * 0.32;
    ctx.globalAlpha = a;
    ctx.fillStyle = 'rgba(255,255,255,0.9)'; ctx.strokeStyle = 'rgba(20,10,40,0.8)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(x, y, r * (1.5 + 0.3 * Math.sin(time * 8)), 0, TAU); ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.stroke();
    ctx.globalAlpha = 1;
  }
  // Small preview image for the theme picker.
  function themeThumb(id, size) {
    const th = THEMES[id];
    const c = document.createElement('canvas');
    c.width = c.height = size;
    const g = c.getContext('2d');
    const bg = g.createLinearGradient(0, 0, size, size);
    bg.addColorStop(0, th.bg[0]); bg.addColorStop(1, th.bg[1]);
    g.fillStyle = bg; g.fillRect(0, 0, size, size);
    const cs = size / 4.2, o = (size - cs * 3) / 2;
    const pat = [1, 2, 3, 4, 5, 1, 3, 5, 2];
    for (let k = 0; k < 9; k++) g.drawImage(makeTile(pat[k], Math.round(cs), th.gems), o + (k % 3) * cs, o + ((k / 3) | 0) * cs, cs, cs);
    return c.toDataURL();
  }
  return {
    init, resize, setTheme, update, draw, onPlaced, onRemoved, floatText, shake, dealAnim, returnPiece, flash, clearFx, themeThumb,
    get L() { return L; }, get time() { return time; }, cellXY, trayPos,
  };
})();

// js/10-ui.js
const SVG = {
  shard: '<svg class="ic" viewBox="0 0 24 24"><path d="M12 2 20 9 12 22 4 9Z" fill="#8fd8ff" stroke="#fff" stroke-width="1.3" stroke-linejoin="round"/><path d="M12 2 20 9 12 22Z" fill="#7a5cff" opacity=".75"/><path d="M4 9h16" stroke="rgba(255,255,255,.7)" stroke-width="1"/></svg>',
  bomb: '<svg class="ic" viewBox="0 0 24 24"><circle cx="11" cy="14" r="7" fill="#2a2440" stroke="#ff8a5c" stroke-width="2"/><path d="M15.5 8.5l3-3" stroke="#ff8a5c" stroke-width="2.2" stroke-linecap="round"/><circle cx="19.6" cy="4" r="2" fill="#ffd34d"/><circle cx="8.6" cy="11.4" r="1.8" fill="rgba(255,255,255,.55)"/></svg>',
  rotate: '<svg class="ic" viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-2.6-5.9" fill="none" stroke="#5ef6ff" stroke-width="2.6" stroke-linecap="round"/><path d="M18.6 2.4v5.1h-5.1" fill="none" stroke="#5ef6ff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  swap: '<svg class="ic" viewBox="0 0 24 24"><path d="M4 8h14l-3.5-3.5M20 16H6l3.5 3.5" fill="none" stroke="#9dff5e" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  gem: '<svg class="ic" viewBox="0 0 24 24"><path d="M12 3 19 12 12 21 5 12Z" fill="#fff" stroke="#9fdcff" stroke-width="1.5"/><path d="M12 3 19 12H12Z" fill="#a0dcff"/></svg>',
  star: '<svg class="ic" viewBox="0 0 24 24"><path d="M12 2.5l2.9 6.4 7 .7-5.3 4.7 1.5 6.9L12 17.6l-6.1 3.6 1.5-6.9L2.1 9.6l7-.7z" fill="currentColor"/></svg>',
  lines: '<svg class="ic" viewBox="0 0 24 24"><path d="M3 7h18M3 12h18M3 17h18" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></svg>',
  chain: '<svg class="ic" viewBox="0 0 24 24"><path d="M13 2 5 14h6l-1 8 8-12h-6z" fill="#ffd34d"/></svg>',
  lock: '<svg class="ic" viewBox="0 0 24 24"><rect x="5" y="10" width="14" height="11" rx="2" fill="currentColor"/><path d="M8 10V7a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>',
  stone: '<svg class="ic" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="4" fill="#7c8196"/><path d="M8 6l3 5-1.5 4M11 11l5 2 1 4" stroke="#2c2f3c" stroke-width="1.6" fill="none"/></svg>',
};
function colorSwatch(c) {
  const col = THEMES[SAVE.theme].gems[c - 1];
  return '<i class="sw" style="background:' + col + ';box-shadow:0 0 8px ' + col + '"></i>';
}
function goalIcon(g) {
  if (g.t === 'gems') return SVG.gem;
  if (g.t === 'color') return colorSwatch(g.c);
  if (g.t === 'lines') return SVG.lines;
  if (g.t === 'chain') return SVG.chain;
  if (g.t === 'stone') return SVG.stone;
  return '<span class="ic star">' + SVG.star + '</span>';
}

const UI = (() => {
  const $ = (id) => document.getElementById(id);
  let overlay, hud, els = {};
  let hintTimer = 0, toastTimer = 0, shownScore = 0;
  let last = {};
  function init() {
    overlay = $('overlay'); hud = $('hud');
    for (const id of ['topbar', 'center', 'right', 'boosters', 'hint', 'toast', 'adblock']) els[id] = $(id);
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
    overlay.scrollTop = 0;
  }
  function hide() { overlay.classList.remove('on'); overlay.innerHTML = ''; }
  function isOpen() { return overlay.classList.contains('on'); }
  function btn(label, act, arg, cls, disabled) {
    return '<button class="btn ' + (cls || '') + '" data-act="' + act + '"' + (arg !== undefined ? ' data-arg="' + arg + '"' : '') + (disabled ? ' disabled' : '') + '>' + label + '</button>';
  }
  const wallet = () => '<div class="wallet">' + SVG.shard + '<b>' + fmtNum(SAVE.shards) + '</b></div>';
  const cost = (n) => '<span class="cost">' + SVG.shard + n + '</span>';
  function logo() {
    return '<h1 class="logo">SHARD<span>LINE</span></h1>';
  }

  // ---------- Menus ----------
  function menu() {
    hud.classList.add('hidden');
    const lvl = journeyUnlocked();
    const d = SAVE.daily, today = dayKey();
    const dailyDone = d.day === today && d.done;
    const streak = d.streak && (d.last === today || d.last === prevDayKey(today)) ? d.streak : 0;
    const cont = SAVE.classic ? btn(t('continueGame'), 'play', undefined, 'primary big') + btn(t('newGame'), 'newGame', undefined, 'ghost') : btn(t('play'), 'play', undefined, 'primary big');
    show(
      logo() + '<div class="tagline">' + t('tagline') + '</div>' +
      (SAVE.best ? '<div class="sub">' + t('best', fmtNum(SAVE.best)) + '</div>' : '') +
      cont +
      '<div class="row">' +
      btn(t('journey') + ' <small>' + t('levelN', lvl) + '</small>', 'levels', undefined, 'mode') +
      btn(t('daily') + ' <small>' + (dailyDone ? t('dailyPlayed') : streak ? '🔥 ' + t('streak', streak) : '★') + '</small>', 'daily', undefined, 'mode' + (dailyDone ? '' : ' hot')) +
      '</div>' +
      '<div class="row">' + btn(t('themes'), 'themes', undefined, 'ghost') + wallet() + '</div>' +
      '<div class="row small">' +
      btn('♪ ' + (SAVE.settings.music ? t('on') : t('off')), 'toggle', 'music', 'ghost') +
      btn('🔊 ' + (SAVE.settings.sfx ? t('on') : t('off')), 'toggle', 'sfx', 'ghost') +
      btn(LANG === 'zh' ? 'English' : '中文', 'lang', undefined, 'ghost') +
      '</div>',
      'menu'
    );
  }
  function levels() {
    const un = journeyUnlocked();
    let grid = '';
    for (let n = 1; n <= LEVELS.length; n++) {
      const st = SAVE.stars[n] || 0;
      const locked = n > un;
      let stars = '';
      for (let k = 0; k < 3; k++) stars += '<i class="' + (k < st ? 'on' : '') + '">' + SVG.star + '</i>';
      grid += '<button class="lvl' + (locked ? ' locked' : '') + (n === un ? ' cur' : '') + '" data-act="level" data-arg="' + n + '"' + (locked ? ' disabled' : '') + '>' +
        (locked ? SVG.lock : '<b>' + n + '</b><span class="stars">' + stars + '</span>') + '</button>';
    }
    show('<h2>' + t('journey') + '</h2><div class="lvlgrid">' + grid + '</div>' + btn(t('back'), 'menu'), 'wide levels');
    const cur = overlay.querySelector('.lvl.cur');
    if (cur && cur.scrollIntoView) cur.scrollIntoView({ block: 'center' });
  }
  function goalLine(g) {
    let label = t('goal_' + g.t);
    return '<div class="goal">' + goalIcon(g) + '<span>' + label + '</span><b>' + fmtNum(g.n) + '</b></div>';
  }
  function levelIntro(n) {
    const def = LEVELS[n - 1];
    show(
      '<h2>' + t('levelN', n) + '</h2><div class="sub">' + t('goals') + '</div>' +
      '<div class="goals-list">' + def.goals.map(goalLine).join('') + '</div>' +
      '<div class="sub">' + t('movesLeft') + ': <b>' + def.moves + '</b></div>' +
      btn(t('start'), 'startLevel', n, 'primary big') + btn(t('back'), 'levels', undefined, 'ghost'),
      'intro'
    );
  }
  function dailyIntro() {
    const d = SAVE.daily, today = dayKey();
    const done = d.day === today && d.done;
    show(
      '<h2>' + t('daily') + '</h2><div class="sub">' + today + '</div>' +
      '<div class="desc-box">' + t('dailyRule', DAILY_PIECES) + '</div>' +
      (done ? '<div class="sub">' + t('todayBest', fmtNum(d.best)) + '</div>' : '') +
      btn(done ? t('dailyAgain') : t('start'), 'startDaily', undefined, 'primary big') + btn(t('back'), 'menu', undefined, 'ghost'),
      'intro'
    );
  }
  function themes() {
    let cards = '';
    for (const id in THEMES) {
      const th = THEMES[id], owned = !!SAVE.themes[id], sel = SAVE.theme === id;
      let action;
      if (sel) action = btn(t('selected'), 'noop', undefined, 'sel', true);
      else if (owned) action = btn(t('select'), 'pickTheme', id, 'primary');
      else action = btn(t('unlock') + ' ' + cost(th.cost), 'buyTheme', id, 'buy', SAVE.shards < th.cost);
      cards += '<div class="card' + (sel ? ' selected' : '') + (owned ? '' : ' locked') + '">' +
        '<img class="thumb" src="' + Render.themeThumb(id, 96) + '" alt="">' +
        '<div class="name">' + tr(th.name) + '</div>' + action + '</div>';
    }
    show('<h2>' + t('themes') + '</h2>' + wallet() + '<div class="cards">' + cards + '</div>' + btn(t('back'), 'menu'), 'wide');
  }

  // ---------- In-game panels ----------
  function pause() {
    show(
      '<h2>' + t('paused') + '</h2>' +
      btn(t('resume'), 'resume', undefined, 'primary big') +
      '<div class="row small">' +
      btn(t('music') + ': ' + (SAVE.settings.music ? t('on') : t('off')), 'toggle', 'music', 'ghost') +
      btn(t('sfx') + ': ' + (SAVE.settings.sfx ? t('on') : t('off')), 'toggle', 'sfx', 'ghost') +
      '</div>' +
      (G.mode !== 'daily' ? btn(t('restart'), 'restart', undefined, '') : '') +
      btn(t('menu'), 'menu', undefined, 'ghost') +
      (G.mode === 'classic' ? '<div class="sub dim">' + t('saved') + '</div>' : ''),
      'pause'
    );
  }
  function hasBooster() { return SAVE.boosters.bomb > 0 || SAVE.boosters.swap > 0 || SAVE.boosters.rotate > 0; }
  function stuck(reason) {
    let opts = '';
    const ad = Platform.canRewarded() && !G.adRevived;
    if (G.mode === 'journey') {
      if (ad) opts += btn('▶ ' + t('moreMovesAd'), 'reviveAd', undefined, 'primary big');
      if (!G.shardRevived) opts += btn(t('moreMoves') + ' ' + cost(MOVES_COST), 'reviveShards', undefined, ad ? '' : 'primary big', SAVE.shards < MOVES_COST);
    } else {
      if (ad) opts += btn('▶ ' + t('continueAd'), 'reviveAd', undefined, 'primary big');
      if (!G.shardRevived) opts += btn(t('continueShards') + ' ' + cost(REVIVE_COST), 'reviveShards', undefined, ad ? '' : 'primary big', SAVE.shards < REVIVE_COST);
      if (opts) opts = '<div class="sub dim">' + t('reviveNote') + '</div>' + opts;
    }
    if (reason === 'stuck' && hasBooster()) opts += btn(t('useBooster'), 'useBooster', undefined, '');
    show(
      '<h2 class="red">' + (reason === 'moves' ? t('outOfMoves') : t('outOfSpace')) + '</h2>' +
      (G.mode === 'journey' ? '<div class="goals-list">' + G.goals.map((g) => '<div class="goal">' + goalIcon(g) + '<span>' + t('goal_' + g.t) + '</span><b>' + fmtNum(g.have) + '/' + fmtNum(g.n) + '</b></div>').join('') + '</div>'
        : '<div class="bigscore">' + fmtNum(G.score) + '</div>') +
      opts + wallet() + btn(G.mode === 'journey' ? t('giveUp') : t('noThanks'), 'giveUp', undefined, 'ghost'),
      'stuck'
    );
  }
  function statRow(label, val) { return '<div><span>' + label + '</span><b>' + val + '</b></div>'; }
  function results(r) {
    const dbl = Platform.canRewarded() && !r.doubled && r.earned > 0 ? btn('▶ ' + t('doubleAd'), 'double', undefined, '') : '';
    show(
      '<h2>' + t('gameOver') + '</h2>' +
      (r.newBest ? '<div class="record">' + t('newBest') + '</div>' : '') +
      '<div class="bigscore">' + fmtNum(r.score) + '</div>' +
      '<div class="sub">' + t('best', fmtNum(SAVE.best)) + '</div>' +
      '<div class="stats">' + statRow(t('lines'), r.lines) + statRow(t('maxCombo'), '×' + r.maxCombo) + statRow(t('chainBlocks'), r.chains) +
      statRow(t('shards'), '<span class="cr">' + SVG.shard + '+' + r.earned + '</span>') + '</div>' +
      (r.doubled ? '<div class="sub">' + t('doubled') + '</div>' : '') + dbl +
      btn(t('playAgain'), 'again', undefined, 'primary big') + btn(t('menu'), 'menu', undefined, 'ghost') +
      (Platform.adblock ? '<div class="sub dim">' + t('adblockOn') + '</div>' : ''),
      'results'
    );
  }
  function dailyResults(r) {
    show(
      '<h2 class="glow">' + t('dailyDone') + '</h2>' +
      '<div class="bigscore">' + fmtNum(r.score) + '</div>' +
      '<div class="sub">' + t('todayBest', fmtNum(SAVE.daily.best)) + '</div>' +
      (SAVE.daily.streak ? '<div class="record">🔥 ' + t('streak', SAVE.daily.streak) + '</div>' : '') +
      '<div class="stats">' + statRow(t('lines'), r.lines) + statRow(t('maxCombo'), '×' + r.maxCombo) + statRow(t('chainBlocks'), r.chains) +
      statRow(t('shards'), '<span class="cr">' + SVG.shard + '+' + r.earned + '</span>') + '</div>' +
      btn(t('menu'), 'menu', undefined, 'primary big'),
      'results'
    );
  }
  function levelWin(r) {
    let stars = '';
    for (let k = 0; k < 3; k++) stars += '<i class="' + (k < r.stars ? 'on' : '') + '" style="animation-delay:' + (0.2 + k * 0.25) + 's">' + SVG.star + '</i>';
    const hasNext = r.n < LEVELS.length;
    show(
      '<h2 class="glow">' + t('levelDone', r.n) + '</h2>' +
      '<div class="bigstars">' + stars + '</div>' +
      '<div class="stats">' + statRow(t('score'), fmtNum(G.score)) + statRow(t('shards'), '<span class="cr">' + SVG.shard + '+' + r.earned + '</span>') + '</div>' +
      (hasNext ? btn(t('next'), 'nextLevel', undefined, 'primary big') : '<div class="record">' + t('allDone') + '</div>') +
      btn(t('levels'), 'levels', undefined, 'ghost'),
      'results'
    );
  }
  function levelFail() {
    show(
      '<h2 class="red">' + t('levelFailed') + '</h2><div class="sub">' + t('levelN', G.level) + '</div>' +
      btn(t('retry'), 'retry', undefined, 'primary big') + btn(t('levels'), 'levels', undefined, 'ghost'),
      'results'
    );
  }
  function boosterOffer(id) {
    const b = BOOSTERS[id];
    const ad = Platform.canRewarded();
    show(
      '<div class="boost-big">' + SVG[b.icon] + '</div>' +
      '<h2>' + tr(b.name) + '</h2><div class="sub">' + tr(b.desc) + '</div>' +
      '<div class="sub dim">' + t('have', SAVE.boosters[id]) + '</div>' +
      (ad ? btn('▶ ' + t('watchAd'), 'boostAd', id, 'primary big') : '') +
      btn(t('buy') + ' ' + cost(b.cost), 'boostBuy', id, ad ? '' : 'primary big', SAVE.shards < b.cost) +
      wallet() + btn(t('cancel'), 'closeOffer', undefined, 'ghost'),
      'offer'
    );
  }

  // ---------- HUD ----------
  function showHud() {
    hud.classList.remove('hidden');
    last = {};
    shownScore = G.score;
    els.boosters.classList.toggle('hidden', G.mode === 'daily');
    refreshBoosters();
    layout();
  }
  function layout() {
    const L = Render.L;
    els.topbar.style.height = L.top + 'px';
    const b = L.boost;
    Object.assign(els.boosters.style, { left: b.x + 'px', top: b.y + 'px', width: b.w + 'px', height: b.h + 'px' });
    els.boosters.classList.toggle('vertical', b.vertical);
    els.hint.style.top = (L.board.y + L.board.size * 0.06) + 'px';
    els.hint.style.width = Math.min(L.board.size * 0.92, 560) + 'px';
  }
  function refreshBoosters() {
    let h = '';
    for (const id in BOOSTERS) {
      const n = SAVE.boosters[id];
      h += '<button class="boost' + (Input.mode === id ? ' active' : '') + '" data-act="booster" data-arg="' + id + '" aria-label="' + tr(BOOSTERS[id].name) + '">' + SVG[BOOSTERS[id].icon] + '<b class="' + (n ? '' : 'plus') + '">' + (n ? n : '+') + '</b></button>';
    }
    els.boosters.innerHTML = h;
  }
  function updateHud(dt) {
    if (hud.classList.contains('hidden')) return;
    shownScore = shownScore < G.score ? Math.min(G.score, shownScore + Math.max(1, (G.score - shownScore) * Math.min(1, dt * 9))) : G.score;
    const sc = Math.floor(shownScore);
    let key;
    if (G.mode === 'journey') {
      key = G.goals.map((g) => g.have).join(',') + '|' + G.movesLeft;
      if (key !== last.c) {
        last.c = key;
        els.center.innerHTML = '<div class="chips">' + G.goals.map((g) => '<div class="chip' + (g.have >= g.n ? ' done' : '') + '">' + goalIcon(g) + '<b>' + (g.have >= g.n ? '✓' : fmtNum(g.n - g.have)) + '</b></div>').join('') + '</div><div class="lbl">' + t('levelN', G.level) + '</div>';
        els.right.innerHTML = '<div class="num' + (G.movesLeft <= 3 ? ' warn' : '') + '">' + G.movesLeft + '</div><div class="lbl">' + t('movesLeft') + '</div>';
      }
    } else {
      key = sc + '|' + G.mode + '|' + G.piecesLeft + '|' + G.combo;
      if (key !== last.c) {
        last.c = key;
        els.center.innerHTML = '<div class="score">' + fmtNum(sc) + '</div><div class="lbl">' + (G.mode === 'daily' ? t('daily') : t('best', fmtNum(Math.max(SAVE.best, G.score)))) + '</div>';
        els.right.innerHTML = G.mode === 'daily' ? '<div class="num' + (G.piecesLeft <= 3 ? ' warn' : '') + '">' + G.piecesLeft + '</div><div class="lbl">' + t('piecesLeft') + '</div>'
          : (G.combo >= 2 ? '<div class="combo">' + t('combo', G.combo) + '</div>' : '');
      }
    }
    if (hintTimer > 0) { hintTimer -= dt; if (hintTimer <= 0) els.hint.classList.remove('on'); }
    if (toastTimer > 0) { toastTimer -= dt; if (toastTimer <= 0) els.toast.classList.remove('on'); }
  }
  function hint(html, dur) {
    els.hint.innerHTML = html;
    els.hint.classList.add('on');
    hintTimer = dur || 0;
  }
  function hideHint() { els.hint.classList.remove('on'); hintTimer = 0; }
  function toast(text) {
    els.toast.textContent = text;
    els.toast.classList.add('on');
    toastTimer = 1.8;
  }
  function adBlocker(on) { els.adblock.classList.toggle('hidden', !on); }
  return {
    init, menu, levels, levelIntro, dailyIntro, themes, pause, stuck, results, dailyResults, levelWin, levelFail, boosterOffer,
    hide, isOpen, showHud, layout, refreshBoosters, updateHud, hint, hideHint, toast, adBlocker,
    hideHud() { hud.classList.add('hidden'); },
  };
})();

// js/11-main.js
// ---------- Input ----------
const Input = (() => {
  let el;
  const st = { drag: null, sel: -1, hover: null, mode: null, ghostKey: '', ghost: null };
  let boardVer = 0;
  function local(e) { const r = el.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
  function slotAt(x, y) {
    const L = Render.L;
    for (let s = 0; s < 3; s++) {
      const sl = L.slots[s];
      if (G.tray[s] && x >= sl.x && x <= sl.x + sl.w && y >= sl.y && y <= sl.y + sl.h) return s;
    }
    return -1;
  }
  function cellAt(x, y) {
    const B = Render.L.board;
    const cx = Math.floor((x - B.ox) / B.cell), cy = Math.floor((y - B.oy) / B.cell);
    return cx >= 0 && cy >= 0 && cx < N && cy < N ? [cx, cy] : null;
  }
  // Where the held piece is drawn, and the board spot it snaps to (if any).
  function geom(slot, x, y, touch) {
    const t = G.tray[slot], B = Render.L.board, cs = B.cell, p = t.p;
    const lift = touch ? cs * (p.h / 2 + 1.1) : 0;
    const tlx = x - (p.w * cs) / 2, tly = y - lift - (p.h * cs) / 2;
    const fx = (tlx - B.ox) / cs, fy = (tly - B.oy) / cs;
    let best = null, bd = 0.62;
    for (let gy = Math.floor(fy) - 1; gy <= Math.ceil(fy) + 1; gy++) {
      for (let gx = Math.floor(fx) - 1; gx <= Math.ceil(fx) + 1; gx++) {
        const d = (gx - fx) * (gx - fx) + (gy - fy) * (gy - fy);
        if (d < bd && Board.fits(G.board, p, gx, gy)) { bd = d; best = [gx, gy]; }
      }
    }
    return { x: tlx, y: tly, cs, ghost: best };
  }
  function ghostInfo(slot, g) {
    const t = G.tray[slot];
    const key = boardVer + ':' + slot + ':' + t.p.key + ':' + t.c + ':' + g[0] + ',' + g[1];
    if (key !== st.ghostKey) {
      st.ghostKey = key;
      const prev = Board.preview(G.board, t.p, g[0], g[1], t.c);
      st.ghost = { slot, gx: g[0], gy: g[1], prev: prev.removed.length ? prev : null, cells: new Set(prev.placed) };
    }
    return st.ghost;
  }
  function init(target) {
    el = target;
    const BLOCK = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'];
    window.addEventListener('keydown', (e) => {
      if (BLOCK.indexOf(e.code) >= 0) e.preventDefault();
      Sound.ensure();
      if (e.repeat) return;
      if (e.code === 'Escape' || e.code === 'KeyP') {
        if (G.state === 'play' && !UI.isOpen()) { if (st.mode || st.sel >= 0) cancel(); else Actions.pause(); }
        else if (G.state === 'paused') Actions.resume();
      } else if (G.state === 'play' && !UI.isOpen() && /^Digit[123]$/.test(e.code)) {
        const s = +e.code.slice(5) - 1;
        if (G.tray[s]) { st.sel = st.sel === s ? -1 : s; Sound.play('pick'); }
      } else if ((e.code === 'Enter' || e.code === 'Space') && App.screen === 'menu' && UI.isOpen()) Actions.play();
    });
    window.addEventListener('blur', () => { st.drag = null; });
    el.addEventListener('pointerdown', down);
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', () => { st.drag = null; });
    el.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') st.hover = null; });
    el.addEventListener('contextmenu', (e) => e.preventDefault());
    window.addEventListener('touchend', () => Sound.ensure(), { passive: true });
  }
  function cancel() { st.mode = null; st.sel = -1; UI.hideHint(); UI.refreshBoosters(); }
  function down(e) {
    Sound.ensure();
    if (G.state !== 'play' || UI.isOpen()) return;
    const [x, y] = local(e);
    const touch = e.pointerType !== 'mouse';
    st.hover = [x, y];
    if (st.mode === 'bomb') { const c = cellAt(x, y); if (c) Actions.bombAt(c); else cancel(); return; }
    if (st.mode === 'rotate') { const s = slotAt(x, y); if (s >= 0) Actions.rotateSlot(s); else cancel(); return; }
    const s = slotAt(x, y);
    if (s >= 0) {
      st.drag = { slot: s, id: e.pointerId, sx: x, sy: y, x, y, t0: performance.now(), moved: false, touch };
      try { el.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
      Sound.play('pick');
      return;
    }
    if (st.sel >= 0 && G.tray[st.sel]) {
      // tap-to-place: put the selected piece where the board was tapped
      const g = geom(st.sel, x, y, false);
      if (g.ghost) { Actions.place(st.sel, g.ghost[0], g.ghost[1]); st.sel = -1; }
      else if (!cellAt(x, y)) st.sel = -1;
      else Sound.play('bad', 0.1);
    }
  }
  function move(e) {
    const [x, y] = local(e);
    if (e.pointerType === 'mouse') st.hover = [x, y];
    const d = st.drag;
    if (!d || e.pointerId !== d.id) return;
    d.x = x; d.y = y;
    if (!d.moved && Math.hypot(x - d.sx, y - d.sy) > 9) { d.moved = true; st.sel = -1; }
  }
  function up(e) {
    const d = st.drag;
    if (!d || e.pointerId !== d.id) return;
    st.drag = null;
    if (!G.tray[d.slot] || G.state !== 'play') return;
    if (!d.moved && performance.now() - d.t0 < 350) { st.sel = st.sel === d.slot ? -1 : d.slot; return; }
    const g = geom(d.slot, d.x, d.y, d.touch);
    if (g.ghost) Actions.place(d.slot, g.ghost[0], g.ghost[1]);
    else {
      Render.returnPiece(d.slot, g.x, g.y);
      if (cellAt(d.x, d.y)) Sound.play('bad', 0.1);
    }
  }
  function view() {
    const v = { drag: null, ghost: null, bomb: null, rotate: st.mode === 'rotate', selected: st.sel, hand: null };
    if (G.state === 'play' && !UI.isOpen()) {
      const d = st.drag;
      if (d && G.tray[d.slot] && (d.moved || d.touch)) {
        const g = geom(d.slot, d.x, d.y, d.touch);
        v.drag = { slot: d.slot, x: g.x, y: g.y, cs: g.cs };
        if (g.ghost) v.ghost = ghostInfo(d.slot, g.ghost);
      } else if (!d && st.sel >= 0 && G.tray[st.sel] && st.hover && cellAt(st.hover[0], st.hover[1])) {
        const g = geom(st.sel, st.hover[0], st.hover[1], false);
        if (g.ghost) v.ghost = ghostInfo(st.sel, g.ghost);
      }
      if (st.mode === 'bomb' && st.hover) v.bomb = cellAt(st.hover[0], st.hover[1]);
      if (G.tutorial === 1 && !d) v.hand = { slot: 0, x: 4, y: 7 };
    }
    if (st.sel >= 0 && !G.tray[st.sel]) st.sel = -1;
    return v;
  }
  return {
    init, view, cancel, cellAt,
    get mode() { return st.mode; },
    setMode(m) { st.mode = m; st.sel = -1; UI.refreshBoosters(); },
    bump() { boardVer++; st.ghostKey = ''; },
    reset() { st.drag = null; st.sel = -1; st.mode = null; st.hover = null; boardVer++; st.ghostKey = ''; },
  };
})();

// ---------- App flow ----------
const App = { screen: 'menu', last: null };

function enterGame() {
  Render.clearFx();
  Input.reset();
  UI.hide();
  App.screen = 'game';
  UI.showHud();
  Render.dealAnim();
  Platform.gameplayStart();
  Sound.setIntensity(1);
  if (G.tutorial === 1) UI.hint(t('hintDrag'));
  else UI.hideHint();
}
function startClassic(fresh) {
  if (!fresh && SAVE.classic && restoreGame(SAVE.classic)) { enterGame(); return; }
  SAVE.classic = null;
  newGame('classic', { tutorial: !SAVE.tut });
  enterGame();
}
function startDaily() { newGame('daily'); enterGame(); }
function startLevel(n) { newGame('journey', { level: n }); enterGame(); }
function saveClassic() {
  if (G.mode !== 'classic') return;
  SAVE.classic = G.state === 'end' ? null : serializeGame();
  writeSave();
}
function goMenu() {
  if (G.mode === 'classic' && (G.state === 'play' || G.state === 'paused' || G.state === 'stuck')) saveClassic();
  G.state = 'menu';
  App.screen = 'menu';
  Platform.gameplayStop();
  Render.clearFx();
  UI.hideHud();
  UI.hideHint();
  Sound.setIntensity(0);
  UI.menu();
}
function withAd(fn) {
  UI.adBlocker(true);
  Platform.midgameAd(() => { UI.adBlocker(false); fn(); });
}
function onStuck(reason) {
  Platform.gameplayStop();
  UI.hideHint();
  App.screen = 'stuck';
  UI.stuck(reason);
}
function finishGame() {
  Platform.gameplayStop();
  Input.reset();
  UI.hideHint();
  Sound.setIntensity(0);
  if (G.mode === 'classic') {
    const newBest = G.score > SAVE.best && SAVE.games > 0;
    if (G.score > SAVE.best) SAVE.best = G.score;
    const earned = Math.floor(G.score / 100) + (newBest ? 10 : 0);
    SAVE.shards += earned; SAVE.games++; SAVE.classic = null; SAVE.tut = true;
    writeSave();
    App.last = { score: G.score, newBest, earned, doubled: false, lines: G.lines, maxCombo: G.maxCombo, chains: G.chains };
    App.screen = 'results';
    UI.results(App.last);
    if (newBest) Platform.happytime();
  } else if (G.mode === 'daily') {
    const d = SAVE.daily, today = G.dayKey;
    if (d.day !== today) { d.day = today; d.best = 0; d.done = false; }
    let earned = 0;
    if (!d.done) {
      d.done = true;
      d.streak = d.last === prevDayKey(today) ? d.streak + 1 : 1;
      d.last = today;
      earned = 30 + Math.min(10, d.streak) * 5;
    }
    d.best = Math.max(d.best, G.score);
    SAVE.shards += earned;
    writeSave();
    App.screen = 'results';
    UI.dailyResults({ score: G.score, earned, lines: G.lines, maxCombo: G.maxCombo, chains: G.chains });
  } else {
    App.screen = 'results';
    UI.levelFail();
  }
}
function finishLevel() {
  Platform.gameplayStop();
  Input.reset();
  const n = G.level, stars = journeyStars(), prev = SAVE.stars[n] || 0;
  const earned = prev ? Math.max(0, stars - prev) * 10 : 20 + stars * 10;
  SAVE.stars[n] = Math.max(prev, stars);
  SAVE.shards += earned;
  writeSave();
  App.screen = 'results';
  Sound.play('win');
  UI.levelWin({ n, stars, earned });
  setTimeout(() => { for (let k = 0; k < stars; k++) setTimeout(() => Sound.play('star', 0), k * 250); }, 200);
  if (stars === 3) Platform.happytime();
}
function useBooster(id) {
  SAVE.boosters[id] = Math.max(0, SAVE.boosters[id] - 1);
  writeSave();
  UI.refreshBoosters();
}
function doRevive(kind) {
  if (kind === 'ad') G.adRevived = true; else G.shardRevived = true;
  UI.hide();
  App.screen = 'game';
  revive(G.mode === 'journey' ? 5 : 0);
  Input.bump();
  Render.dealAnim();
  Sound.play('bomb');
  Render.shake(6);
  Platform.gameplayStart();
  saveClassic();
}

const Actions = {
  noop() {},
  play() { if (G.state === 'menu') startClassic(false); },
  newGame() { SAVE.classic = null; writeSave(); startClassic(true); },
  again() { withAd(() => startClassic(true)); },
  levels() { if (App.screen === 'results') withAd(() => { App.screen = 'levels'; UI.levels(); }); else { App.screen = 'levels'; UI.levels(); } },
  level(n) { App.screen = 'intro'; UI.levelIntro(+n); },
  startLevel(n) { startLevel(+n); },
  nextLevel() { const n = G.level + 1; withAd(() => { App.screen = 'intro'; UI.levelIntro(n); }); },
  retry() { const n = G.level; withAd(() => startLevel(n)); },
  daily() { App.screen = 'intro'; UI.dailyIntro(); },
  startDaily() { startDaily(); },
  themes() { App.screen = 'themes'; UI.themes(); },
  pickTheme(id) { if (SAVE.themes[id]) { SAVE.theme = id; writeSave(); Render.setTheme(id); UI.themes(); } },
  buyTheme(id) {
    const th = THEMES[id];
    if (!th || SAVE.themes[id] || SAVE.shards < th.cost) return;
    SAVE.shards -= th.cost; SAVE.themes[id] = true; SAVE.theme = id;
    writeSave(); Render.setTheme(id); Sound.play('coin'); UI.themes();
  },
  menu() {
    if (App.screen === 'results') withAd(goMenu);
    else goMenu();
  },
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
  pause() {
    if (G.state !== 'play' || UI.isOpen()) return;
    G.state = 'paused';
    Input.reset();
    Platform.gameplayStop();
    saveClassic();
    UI.pause();
  },
  resume() {
    if (G.state !== 'paused') return;
    G.state = 'play';
    UI.hide();
    Platform.gameplayStart();
  },
  restart() {
    if (G.mode === 'journey') startLevel(G.level);
    else { SAVE.classic = null; writeSave(); startClassic(true); }
  },
  place(slot, gx, gy) {
    const tp = G.tray[slot];
    if (!tp) return false;
    const wasTut = G.tutorial === 1;
    const res = placePiece(slot, gx, gy);
    if (!res) return false;
    Input.bump();
    Render.onPlaced(res, res.placed);
    Sound.play('place');
    const B = Render.L.board, cs = B.cell;
    const px = B.ox + (gx + tp.p.w / 2) * cs, py = B.oy + (gy + tp.p.h / 2) * cs;
    if (res.removed.length) {
      Render.onRemoved(res, [gx + tp.p.w / 2 - 0.5, gy + tp.p.h / 2 - 0.5], 'line');
      Sound.play('clear', 0, res.lines.length, res.combo);
      if (res.chain >= 6) Sound.play('chainBig');
      Render.shake(Math.min(9, 1.5 + res.lines.length * 1.5 + res.chain * 0.15));
      Render.floatText('+' + fmtNum(res.points), px, py, '#ffffff', 1);
      let dy = cs * 0.75;
      if (res.chain > 0) { Render.floatText(t_('chain', res.chain), px, py + dy, '#ffd34d', 0.8, 0.15); dy += cs * 0.7; }
      if (res.combo >= 2) Render.floatText(t_('combo', res.combo), px, py + dy, '#7df9ff', 0.75, 0.25);
      if (res.boardClear) { Render.floatText(t('boardClear'), B.x + B.size / 2, B.y + B.size / 2, '#ffd34d', 1.4, 0.3); Render.flash(1); Sound.play('boardClear'); }
      if (res.chain >= 10 || res.boardClear) Platform.happytime();
    }
    if (wasTut) {
      SAVE.tut = true;
      writeSave();
      UI.hint(res.chain ? t('hintChain') : t('hintRules'), 7);
      if (res.chain) setTimeout(() => { if (G.mode === 'classic' && G.state === 'play') UI.hint(t('hintRules'), 5); }, 7600);
    }
    saveClassic();
    return true;
  },
  booster(id) {
    if (G.mode === 'daily') { UI.toast(t('noBoostersDaily')); return; }
    if (G.state !== 'play') return;
    if (Input.mode === id) { Input.cancel(); return; }
    if (SAVE.boosters[id] <= 0) {
      Input.cancel();
      G.state = 'paused';
      Platform.gameplayStop();
      App.offerFrom = 'play';
      UI.boosterOffer(id);
      return;
    }
    if (id === 'swap') {
      boostSwap(); useBooster('swap'); Input.bump(); Sound.play('swap'); Render.dealAnim();
      checkEnd(); saveClassic();
      return;
    }
    Input.setMode(id);
    UI.hint(id === 'bomb' ? t('tapCell') : t('tapPiece'));
  },
  bombAt(c) {
    const res = boostBomb(c[0], c[1]);
    Input.setMode(null);
    UI.hideHint();
    if (!res) return;
    useBooster('bomb');
    Input.bump();
    Sound.play('bomb');
    Render.shake(8);
    saveClassic();
  },
  rotateSlot(s) {
    const ok = boostRotate(s);
    Input.setMode(null);
    UI.hideHint();
    if (!ok) return;
    useBooster('rotate');
    Input.bump();
    Sound.play('rotate');
    checkEnd();
    saveClassic();
  },
  boostAd(id) {
    UI.adBlocker(true);
    Platform.rewardedAd(() => {
      UI.adBlocker(false);
      SAVE.boosters[id]++; writeSave(); Sound.play('coin');
      Actions.closeOffer();
    }, () => { UI.adBlocker(false); UI.toast(t('adUnavailable')); });
  },
  boostBuy(id) {
    const b = BOOSTERS[id];
    if (SAVE.shards < b.cost) { UI.toast(t('notEnough')); return; }
    SAVE.shards -= b.cost; SAVE.boosters[id]++; writeSave(); Sound.play('coin');
    Actions.closeOffer();
  },
  closeOffer() {
    UI.hide();
    UI.refreshBoosters();
    if (G.state === 'paused') { G.state = 'play'; Platform.gameplayStart(); }
    if (App.screen === 'stuck') { onStuck(G.endReason); }
  },
  reviveAd() {
    if (G.state !== 'stuck' || G.adRevived) return;
    UI.adBlocker(true);
    Platform.rewardedAd(() => { UI.adBlocker(false); doRevive('ad'); }, () => {
      UI.adBlocker(false);
      UI.toast(t('adUnavailable'));
    });
  },
  reviveShards() {
    const c = G.mode === 'journey' ? MOVES_COST : REVIVE_COST;
    if (G.state !== 'stuck' || G.shardRevived || SAVE.shards < c) return;
    SAVE.shards -= c;
    writeSave();
    Sound.play('coin');
    doRevive('shards');
  },
  useBooster() {
    if (G.state !== 'stuck') return;
    UI.hide();
    App.screen = 'game';
    resumeFromStuck();
    Platform.gameplayStart();
    UI.hint(t('useBooster') + ' ↓', 4);
  },
  giveUp() {
    if (G.state !== 'stuck') return;
    G.state = 'end';
    finishGame();
  },
  double() {
    const r = App.last;
    if (!r || r.doubled) return;
    UI.adBlocker(true);
    Platform.rewardedAd(() => {
      UI.adBlocker(false);
      SAVE.shards += r.earned;
      r.earned *= 2;
      r.doubled = true;
      writeSave();
      Sound.play('coin');
      UI.results(r);
    }, () => {
      UI.adBlocker(false);
      UI.results(r);
    });
  },
};
// t() with a number formatted the same way everywhere
function t_(key, n) { return t(key, n); }

Hooks.dealt = () => Render.dealAnim();
Hooks.removed = (res, kind, cx, cy) => Render.onRemoved(res, [cx === undefined ? 3.5 : cx, cy === undefined ? 3.5 : cy], kind);
Hooks.stuck = (reason) => {
  Sound.play('stuck');
  Platform.gameplayStop();
  App.screen = 'stuck';
  setTimeout(() => { if (G.state === 'stuck') onStuck(reason); }, 1100);
};
Hooks.ended = () => {
  Sound.play('stuck');
  setTimeout(() => { if (G.state === 'end') finishGame(); }, 1100);
};
Hooks.won = () => {
  Platform.gameplayStop();
  setTimeout(() => { if (G.state === 'end') finishLevel(); }, 1100);
};

// ---------- Boot & loop ----------
function layout() {
  const app = document.getElementById('app');
  const w = app.clientWidth, h = app.clientHeight;
  Render.resize(w, h);
  const u = clamp(w > h ? Math.min(w / 960, h / 540) : Math.min(w / 480, h / 860), 0.62, 1.6);
  document.documentElement.style.setProperty('--u', u.toFixed(3));
  UI.layout();
}
let lastFrame = 0;
function frame(now) {
  requestAnimationFrame(frame);
  let dt = (now - lastFrame) / 1000;
  lastFrame = now;
  if (!(dt > 0)) dt = 0;
  if (dt > 0.1) dt = 0.1;
  if (!Platform.isAdPlaying()) Render.update(dt);
  Render.draw(Input.view());
  UI.updateHud(dt);
}
async function boot() {
  Platform.loadingStart();
  await Platform.init();
  loadSave();
  setLang(SAVE.lang || ((Platform.locale || '').toLowerCase().indexOf('zh') === 0 ? 'zh' : 'en'));
  Platform.onMuteChange = () => Sound.applyMute();
  Platform.onAdStart = () => { Sound.setAdMute(true); Input.reset(); };
  Platform.onAdEnd = () => { Sound.setAdMute(false); };
  Render.init(document.getElementById('cv'));
  Render.setTheme(SAVE.theme);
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
  // First-time players land straight in a game; returning players see the menu.
  if (!SAVE.tut && SAVE.games === 0) startClassic(true);
  else UI.menu();
  requestAnimationFrame((t0) => { lastFrame = t0; requestAnimationFrame(frame); });
}
window.addEventListener('load', boot);
