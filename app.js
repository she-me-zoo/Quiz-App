function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t.return && (u = t.return(), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
/* ═══════════════════════════════════════════════
   STYLES
═══════════════════════════════════════════════ */
var S = "\n@import url('https://fonts.googleapis.com/css2?family=Noto+Serif+JP:wght@400;700&family=Noto+Sans+JP:wght@400;500;700&display=swap');\n*{box-sizing:border-box;margin:0;padding:0;}\nbody{font-family:'Noto Sans JP',sans-serif;background:#FAFAF5;color:#1A2E1A;min-height:100vh;}\n\n/* TOP */\n.hero{background:linear-gradient(160deg,#1A2E1A 0%,#2E4A2E 60%,#4A7C59 100%);padding:44px 24px 56px;text-align:center;position:relative;overflow:hidden;}\n.hero::before{content:'';position:absolute;bottom:-2px;left:0;right:0;height:36px;background:#FAFAF5;clip-path:ellipse(55% 100% at 50% 100%);}\n.cow{margin:0 auto 18px;display:block;opacity:0;transform:translateY(10px);animation:fu .8s ease forwards .1s;}\n@keyframes fu{to{opacity:1;transform:translateY(0);}}\n.hero-title{font-family:'Noto Serif JP',serif;font-size:clamp(20px,5vw,30px);color:#F5E6C8;line-height:1.4;animation:fu .8s ease forwards .3s;opacity:0;}\n.hero-sub{color:#9DBF9E;font-size:12px;margin-top:8px;letter-spacing:.08em;animation:fu .8s ease forwards .5s;opacity:0;}\n\n/* SECTION */\n.section{max-width:560px;margin:0 auto;padding:28px 14px 20px;}\n.sec-label{font-size:11px;font-weight:700;letter-spacing:.12em;color:#4A7C59;margin-bottom:14px;text-transform:uppercase;}\n\n/* CATEGORY CARDS */\n.cat-grid{display:grid;gap:10px;}\n.cat-card{background:#fff;border:2px solid #E8EDDF;border-radius:14px;padding:14px 16px;cursor:pointer;transition:all .2s;display:flex;align-items:center;gap:14px;}\n.cat-card:hover{border-color:var(--acc);transform:translateY(-2px);box-shadow:0 6px 18px rgba(26,46,26,.10);}\n.cat-card.beef{--acc:#D4832A;} .cat-card.dairy{--acc:#4A7C59;} .cat-card.calf{--acc:#B85C38;}\n.c-icon{font-size:28px;width:48px;height:48px;display:flex;align-items:center;justify-content:center;border-radius:10px;background:#F5F0E8;flex-shrink:0;}\n.c-info{flex:1;}\n.c-name{font-family:'Noto Serif JP',serif;font-size:16px;font-weight:700;}\n.c-desc{font-size:11px;color:#6B8068;margin-top:2px;}\n.c-right{display:flex;flex-direction:column;align-items:flex-end;gap:3px;flex-shrink:0;}\n.c-cnt{font-size:11px;color:var(--acc);font-weight:700;background:#FDF6EE;padding:2px 8px;border-radius:99px;border:1px solid currentColor;white-space:nowrap;}\n.cat-card.dairy .c-cnt{background:#EEF5EE;} .cat-card.calf .c-cnt{background:#FEF0EC;}\n.c-best{font-size:10px;color:#999;}\n\n/* LEVEL SELECT */\n.level-page{max-width:560px;margin:0 auto;padding:0 14px 60px;}\n.lpage-header{background:linear-gradient(90deg,#1A2E1A,#2E4A2E);padding:14px 16px;display:flex;align-items:center;gap:12px;position:sticky;top:0;z-index:10;}\n.back-btn{background:rgba(255,255,255,.12);border:none;color:#F5E6C8;font-size:16px;width:34px;height:34px;border-radius:8px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:background .15s;flex-shrink:0;}\n.back-btn:hover{background:rgba(255,255,255,.22);}\n.lpage-title{font-family:'Noto Serif JP',serif;color:#F5E6C8;font-size:15px;font-weight:700;}\n.level-cards{display:grid;gap:12px;padding-top:24px;}\n.level-card{border-radius:14px;padding:20px 18px;cursor:pointer;border:2px solid transparent;transition:all .2s;display:flex;align-items:center;gap:16px;}\n.level-card:hover{transform:translateY(-2px);box-shadow:0 6px 20px rgba(0,0,0,.10);}\n.level-card.easy{background:#EEF5EE;border-color:#4A7C59;}\n.level-card.mid{background:#FDF6EE;border-color:#D4832A;}\n.level-card.hard{background:#FEF0EC;border-color:#B85C38;}\n.lv-icon{font-size:32px;flex-shrink:0;}\n.lv-info{flex:1;}\n.lv-name{font-family:'Noto Serif JP',serif;font-size:17px;font-weight:700;}\n.lv-desc{font-size:12px;color:#6B8068;margin-top:4px;line-height:1.5;}\n.lv-best{font-size:11px;margin-top:6px;font-weight:700;}\n.lv-badge{font-size:12px;font-weight:700;padding:4px 10px;border-radius:99px;border:1.5px solid;flex-shrink:0;}\n.level-card.easy .lv-badge{color:#4A7C59;border-color:#4A7C59;}\n.level-card.mid .lv-badge{color:#D4832A;border-color:#D4832A;}\n.level-card.hard .lv-badge{color:#B85C38;border-color:#B85C38;}\n\n/* QUIZ */\n.qheader{background:linear-gradient(90deg,#1A2E1A,#2E4A2E);padding:13px 14px;display:flex;align-items:center;gap:11px;position:sticky;top:0;z-index:10;}\n.qh-info{flex:1;}\n.qh-title{font-family:'Noto Serif JP',serif;color:#F5E6C8;font-size:13px;font-weight:700;}\n.qh-prog{color:#9DBF9E;font-size:11px;margin-top:1px;}\n.streak-badge{background:rgba(212,131,42,.3);border:1px solid #D4832A;border-radius:7px;padding:3px 9px;color:#F5E6C8;font-size:12px;font-weight:700;}\n.prog-bar{height:3px;background:rgba(255,255,255,.15);}\n.prog-fill{height:100%;background:#D4832A;transition:width .35s ease;}\n.quiz-body{max-width:600px;margin:0 auto;padding:14px 12px 60px;}\n.q-card{background:#fff;border-radius:15px;padding:20px 16px;border:1.5px solid #E8EDDF;box-shadow:0 2px 8px rgba(26,46,26,.05);}\n.q-meta{display:flex;align-items:center;gap:7px;margin-bottom:12px;flex-wrap:wrap;}\n.q-num{background:#1A2E1A;color:#F5E6C8;font-size:10px;font-weight:700;padding:2px 8px;border-radius:99px;}\n.q-tag{font-size:10px;padding:2px 8px;border-radius:99px;border:1.5px solid;font-weight:700;}\n.q-tag.beef{color:#D4832A;border-color:#D4832A;background:#FDF6EE;}\n.q-tag.dairy{color:#4A7C59;border-color:#4A7C59;background:#EEF5EE;}\n.q-tag.calf{color:#B85C38;border-color:#B85C38;background:#FEF0EC;}\n.q-lv{font-size:10px;padding:2px 8px;border-radius:99px;font-weight:700;}\n.q-lv.easy{background:#EEF5EE;color:#4A7C59;}\n.q-lv.mid{background:#FDF6EE;color:#D4832A;}\n.q-lv.hard{background:#FEF0EC;color:#B85C38;}\n.q-text{font-family:'Noto Serif JP',serif;font-size:clamp(13px,3vw,16px);line-height:1.8;color:#1A2E1A;}\n.choices{display:grid;gap:8px;margin-top:18px;}\n.ch-btn{background:#FAFAF5;border:2px solid #E8EDDF;border-radius:10px;padding:11px 13px;text-align:left;font-family:'Noto Sans JP',sans-serif;font-size:13px;color:#1A2E1A;cursor:pointer;transition:all .15s;display:flex;align-items:center;gap:9px;line-height:1.5;}\n.ch-btn:hover:not(:disabled){border-color:#4A7C59;background:#F0F5F0;}\n.ch-btn:disabled{cursor:default;}\n.ch-btn.correct{border-color:#4A7C59;background:#EEF5EE;}\n.ch-btn.wrong{border-color:#C0392B;background:#FDEEEE;color:#7A1A1A;}\n.ch-btn.dimmed{opacity:.4;}\n.ch-lbl{width:22px;height:22px;border-radius:5px;background:#E8EDDF;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:11px;flex-shrink:0;transition:background .15s;}\n.ch-btn.correct .ch-lbl{background:#4A7C59;color:#fff;}\n.ch-btn.wrong .ch-lbl{background:#C0392B;color:#fff;}\n.exp-box{margin-top:12px;background:#F5F0E8;border-left:3px solid #D4832A;border-radius:0 10px 10px 0;padding:11px 13px;font-size:12px;line-height:1.75;color:#3A3020;animation:fu .3s ease;}\n.exp-box strong{display:block;color:#D4832A;font-size:10px;letter-spacing:.08em;margin-bottom:4px;}\n.next-btn{margin-top:12px;width:100%;background:#1A2E1A;color:#F5E6C8;border:none;border-radius:10px;padding:13px;font-family:'Noto Serif JP',serif;font-size:14px;font-weight:700;cursor:pointer;transition:all .2s;display:flex;align-items:center;justify-content:center;gap:6px;}\n.next-btn:hover{background:#2E4A2E;transform:translateY(-1px);}\n\n/* RESULT */\n.res-hero{background:linear-gradient(160deg,#1A2E1A,#4A7C59);padding:44px 24px 68px;border-radius:0 0 34px 34px;text-align:center;}\n.res-lbl{color:#9DBF9E;font-size:11px;letter-spacing:.1em;}\n.res-score{font-family:'Noto Serif JP',serif;font-size:clamp(52px,13vw,76px);color:#F5E6C8;line-height:1;font-weight:700;}\n.res-score span{font-size:.35em;color:#9DBF9E;vertical-align:super;}\n.res-pct{color:#9DBF9E;font-size:13px;margin-top:5px;}\n.res-msg{font-size:13px;color:#F5E6C8;margin-top:14px;line-height:1.6;white-space:pre-line;}\n.res-body{max-width:520px;margin:0 auto;padding:24px 14px 60px;}\n.new-trophy{background:linear-gradient(90deg,#D4832A,#E8A844);border-radius:11px;padding:12px 16px;margin-bottom:14px;display:flex;align-items:center;gap:11px;animation:fu .5s ease;}\n.nt-icon{font-size:26px;}\n.nt-text{color:#fff;font-size:13px;font-weight:700;}\n.nt-sub{font-size:11px;opacity:.85;margin-top:1px;}\n.breakdown{background:#fff;border:1.5px solid #E8EDDF;border-radius:13px;padding:14px;margin-bottom:16px;}\n.br-row{display:flex;align-items:center;justify-content:space-between;padding:7px 0;border-bottom:1px solid #F0F0EE;font-size:13px;}\n.br-row:last-child{border-bottom:none;}\n.br-ok{color:#4A7C59;font-weight:700;font-size:14px;}\n.br-ng{color:#C0392B;font-weight:700;font-size:14px;}\n.res-actions{display:grid;gap:9px;}\n.act-btn{padding:13px;border-radius:10px;font-family:'Noto Serif JP',serif;font-size:14px;font-weight:700;cursor:pointer;border:2px solid;transition:all .2s;}\n.act-btn.primary{background:#1A2E1A;color:#F5E6C8;border-color:#1A2E1A;}\n.act-btn.primary:hover{background:#2E4A2E;}\n.act-btn.secondary{background:transparent;color:#1A2E1A;border-color:#C8D5C8;}\n.act-btn.secondary:hover{border-color:#4A7C59;background:#F0F5F0;}\n\n/* TROPHY PAGE */\n.trophy-section{max-width:560px;margin:0 auto;padding:0 14px 60px;}\n.trophy-page-header{background:linear-gradient(90deg,#1A2E1A,#2E4A2E);padding:13px 14px;display:flex;align-items:center;gap:11px;position:sticky;top:0;z-index:10;}\n.trophy-page-title{font-family:'Noto Serif JP',serif;color:#F5E6C8;font-size:15px;font-weight:700;}\n.stats-grid{background:#fff;border:1.5px solid #E8EDDF;border-radius:13px;padding:14px;margin:18px 0 14px;display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;text-align:center;}\n.stat-val{font-size:21px;font-weight:700;color:#1A2E1A;}\n.stat-lbl{font-size:10px;color:#888;margin-top:2px;}\n.trophy-list{display:grid;gap:9px;}\n.t-item{background:#fff;border:2px solid #E8EDDF;border-radius:13px;padding:14px 16px;display:flex;align-items:center;gap:12px;transition:all .2s;}\n.t-item.earned{border-color:var(--tc);}\n.t-icon-wrap{font-size:28px;width:46px;text-align:center;flex-shrink:0;filter:grayscale(1) opacity(.25);transition:filter .3s;}\n.t-item.earned .t-icon-wrap{filter:none;}\n.t-info{flex:1;}\n.t-name{font-weight:700;font-size:13px;color:#999;}\n.t-item.earned .t-name{color:#1A2E1A;}\n.t-cond{font-size:11px;color:#BBB;margin-top:2px;line-height:1.5;}\n.t-item.earned .t-cond{color:#6B8068;}\n.t-badge{font-size:10px;font-weight:700;padding:2px 8px;border-radius:99px;background:#F0F0EE;color:#BBB;flex-shrink:0;}\n.t-item.earned .t-badge{background:var(--tb);color:var(--tc);}\n\n/* TOP TROPHY CHIPS */\n.trophy-chips{display:flex;flex-wrap:wrap;gap:7px;}\n.t-chip{display:flex;align-items:center;gap:5px;background:#fff;border:1.5px solid #E8EDDF;border-radius:99px;padding:4px 10px;font-size:11px;transition:all .2s;}\n.t-chip.earned{border-color:var(--tc);background:var(--tb);font-weight:700;}\n.t-chip-icon{font-size:14px;}\n.t-chip-name{color:#999;}\n.t-chip.earned .t-chip-name{color:#1A2E1A;}\n";

/* ═══════════════════════════════════════════════
   TROPHY DEFINITIONS
═══════════════════════════════════════════════ */
var TROPHIES = [{
  id: "first",
  icon: "🎯",
  name: "初陣",
  cond: "はじめてクイズを完了する",
  color: "#4A7C59",
  bg: "#EEF5EE",
  check: function check(s) {
    return s.totalGames >= 1;
  }
}, {
  id: "perfect",
  icon: "🏆",
  name: "パーフェクト",
  cond: "1回のクイズで全問正解",
  color: "#D4832A",
  bg: "#FDF6EE",
  check: function check(s) {
    return s.perfectCount >= 1;
  }
}, {
  id: "streak3",
  icon: "🔥",
  name: "3連続正解",
  cond: "1回のクイズ中に3問連続正解",
  color: "#E74C3C",
  bg: "#FDEEEE",
  check: function check(s) {
    return s.maxStreak >= 3;
  }
}, {
  id: "streak6",
  icon: "⚡",
  name: "6連続正解",
  cond: "1回のクイズ中に6問連続正解",
  color: "#F39C12",
  bg: "#FEF9EE",
  check: function check(s) {
    return s.maxStreak >= 6;
  }
}, {
  id: "streak8",
  icon: "💥",
  name: "全問コンボ",
  cond: "8問全て連続正解",
  color: "#8E44AD",
  bg: "#F5EEFB",
  check: function check(s) {
    return s.maxStreak >= 8;
  }
}, {
  id: "easy_clear",
  icon: "🌱",
  name: "基礎固め",
  cond: "初級を3回クリア",
  color: "#27AE60",
  bg: "#EAFAF1",
  check: function check(s) {
    var _s$lvGames;
    return (((_s$lvGames = s.lvGames) === null || _s$lvGames === void 0 ? void 0 : _s$lvGames.easy) || 0) >= 3;
  }
}, {
  id: "mid_clear",
  icon: "📋",
  name: "中級クリア",
  cond: "中級を3回クリア",
  color: "#D4832A",
  bg: "#FDF6EE",
  check: function check(s) {
    var _s$lvGames2;
    return (((_s$lvGames2 = s.lvGames) === null || _s$lvGames2 === void 0 ? void 0 : _s$lvGames2.mid) || 0) >= 3;
  }
}, {
  id: "hard_clear",
  icon: "💎",
  name: "上級クリア",
  cond: "上級を3回クリア",
  color: "#B85C38",
  bg: "#FEF0EC",
  check: function check(s) {
    var _s$lvGames3;
    return (((_s$lvGames3 = s.lvGames) === null || _s$lvGames3 === void 0 ? void 0 : _s$lvGames3.hard) || 0) >= 3;
  }
}, {
  id: "hard_perfect",
  icon: "👑",
  name: "上級パーフェクト",
  cond: "上級で全問正解",
  color: "#8E44AD",
  bg: "#F5EEFB",
  check: function check(s) {
    return s.hardPerfect >= 1;
  }
}, {
  id: "beef_m",
  icon: "🐂",
  name: "肥育マスター",
  cond: "肥育牛カテゴリで5回以上クリア",
  color: "#D4832A",
  bg: "#FDF6EE",
  check: function check(s) {
    var _s$catGames;
    return (((_s$catGames = s.catGames) === null || _s$catGames === void 0 ? void 0 : _s$catGames.beef) || 0) >= 5;
  }
}, {
  id: "dairy_m",
  icon: "🐄",
  name: "酪農マスター",
  cond: "酪農カテゴリで5回以上クリア",
  color: "#4A7C59",
  bg: "#EEF5EE",
  check: function check(s) {
    var _s$catGames2;
    return (((_s$catGames2 = s.catGames) === null || _s$catGames2 === void 0 ? void 0 : _s$catGames2.dairy) || 0) >= 5;
  }
}, {
  id: "calf_m",
  icon: "🐮",
  name: "哺育マスター",
  cond: "哺育・育成カテゴリで5回以上クリア",
  color: "#B85C38",
  bg: "#FEF0EC",
  check: function check(s) {
    var _s$catGames3;
    return (((_s$catGames3 = s.catGames) === null || _s$catGames3 === void 0 ? void 0 : _s$catGames3.calf) || 0) >= 5;
  }
}, {
  id: "all_round",
  icon: "🌾",
  name: "オールラウンダー",
  cond: "全3分野でそれぞれ1回以上クリア",
  color: "#27AE60",
  bg: "#EAFAF1",
  check: function check(s) {
    var _s$catGames4, _s$catGames5, _s$catGames6;
    return (((_s$catGames4 = s.catGames) === null || _s$catGames4 === void 0 ? void 0 : _s$catGames4.beef) || 0) >= 1 && (((_s$catGames5 = s.catGames) === null || _s$catGames5 === void 0 ? void 0 : _s$catGames5.dairy) || 0) >= 1 && (((_s$catGames6 = s.catGames) === null || _s$catGames6 === void 0 ? void 0 : _s$catGames6.calf) || 0) >= 1;
  }
}, {
  id: "level_all",
  icon: "🎓",
  name: "全レベル制覇",
  cond: "初級・中級・上級をそれぞれ1回以上クリア",
  color: "#2980B9",
  bg: "#EBF5FB",
  check: function check(s) {
    var _s$lvGames4, _s$lvGames5, _s$lvGames6;
    return (((_s$lvGames4 = s.lvGames) === null || _s$lvGames4 === void 0 ? void 0 : _s$lvGames4.easy) || 0) >= 1 && (((_s$lvGames5 = s.lvGames) === null || _s$lvGames5 === void 0 ? void 0 : _s$lvGames5.mid) || 0) >= 1 && (((_s$lvGames6 = s.lvGames) === null || _s$lvGames6 === void 0 ? void 0 : _s$lvGames6.hard) || 0) >= 1;
  }
}, {
  id: "tenacious",
  icon: "📚",
  name: "研鑽",
  cond: "合計10回クイズを完了する",
  color: "#2980B9",
  bg: "#EBF5FB",
  check: function check(s) {
    return s.totalGames >= 10;
  }
}, {
  id: "high3",
  icon: "⭐",
  name: "優等生",
  cond: "正答率75%以上を3回達成",
  color: "#F1C40F",
  bg: "#FEFDE7",
  check: function check(s) {
    return s.highScoreCount >= 3;
  }
}, {
  id: "century",
  icon: "💯",
  name: "センチュリー",
  cond: "合計100問以上正解する",
  color: "#1ABC9C",
  bg: "#E8F8F5",
  check: function check(s) {
    return s.totalCorrect >= 100;
  }
}];

/* ═══════════════════════════════════════════════
   QUIZ DATA  3分野 × 3レベル × 50問
   easy=基本用語・定義  mid=仕組み・判断  hard=数値・応用・鑑別
═══════════════════════════════════════════════ */
var QPQ = 8;

/* セッション中はメモリに統計を保持（このアーティファクト環境では
   ブラウザストレージが使えないため、変数で保持する） */
var MEMORY_STORE = null;
function shuffle(arr) {
  var a = _toConsumableArray(arr);
  for (var i = a.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var _ref = [a[j], a[i]];
    a[i] = _ref[0];
    a[j] = _ref[1];
  }
  return a;
}

/* 1問の選択肢をシャッフルし、正解インデックス(a)を並べ替え後の位置に追従させる。
   元データは変更せず、出題用の新しいオブジェクトを返す。 */
function shuffleChoices(q) {
  var idxs = shuffle(q.c.map(function (_, i) {
    return i;
  })); // 選択肢の表示順
  var c = idxs.map(function (i) {
    return q.c[i];
  }); // 並べ替えた選択肢
  var a = idxs.indexOf(q.a); // 正解の新しい位置
  return _objectSpread(_objectSpread({}, q), {}, {
    c: c,
    a: a
  });
}
function loadStats() {
  return MEMORY_STORE ? _objectSpread({}, MEMORY_STORE) : defaultStats();
}
function defaultStats() {
  return {
    totalGames: 0,
    totalCorrect: 0,
    perfectCount: 0,
    hardPerfect: 0,
    highScoreCount: 0,
    maxStreak: 0,
    catGames: {
      beef: 0,
      dairy: 0,
      calf: 0
    },
    lvGames: {
      easy: 0,
      mid: 0,
      hard: 0
    },
    earnedTrophies: [],
    catLvBest: {}
  };
}
function saveStats(s) {
  MEMORY_STORE = s;
}
function computeNewTrophies(oldStats, newStats) {
  return TROPHIES.filter(function (t) {
    return !oldStats.earnedTrophies.includes(t.id) && t.check(newStats);
  }).map(function (t) {
    return t.id;
  });
}

/* ═══════════════════════════════════════════════
   TOP PAGE
═══════════════════════════════════════════════ */
function TopPage(_ref2) {
  var onSelectCat = _ref2.onSelectCat,
    onTrophies = _ref2.onTrophies,
    stats = _ref2.stats;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: "#FAFAF5",
      minHeight: "100vh"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "hero"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "hero-title"
  }, "\u755C\u7523\u696D\u52D9", /*#__PURE__*/React.createElement("br", null), "\u30AF\u30A4\u30BA\u30A2\u30D7\u30EA"), /*#__PURE__*/React.createElement("p", {
    className: "hero-sub"
  }, "LIVESTOCK KNOWLEDGE QUIZ")), /*#__PURE__*/React.createElement("div", {
    className: "section"
  }, /*#__PURE__*/React.createElement("p", {
    className: "sec-label"
  }, "\u5206\u91CE\u3092\u9078\u629E"), /*#__PURE__*/React.createElement("div", {
    className: "cat-grid"
  }, Object.entries(QUIZ_DATA).map(function (_ref3) {
    var _ref4 = _slicedToArray(_ref3, 2),
      key = _ref4[0],
      cat = _ref4[1];
    return /*#__PURE__*/React.createElement("button", {
      key: key,
      className: "cat-card ".concat(cat.color),
      onClick: function onClick() {
        return onSelectCat(key);
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "c-icon"
    }, cat.icon), /*#__PURE__*/React.createElement("div", {
      className: "c-info"
    }, /*#__PURE__*/React.createElement("div", {
      className: "c-name"
    }, cat.label), /*#__PURE__*/React.createElement("div", {
      className: "c-desc"
    }, cat.desc)), /*#__PURE__*/React.createElement("div", {
      className: "c-right"
    }, /*#__PURE__*/React.createElement("span", {
      className: "c-cnt"
    }, Object.values(cat).filter(function (v) {
      return Array.isArray(v);
    }).reduce(function (s, a) {
      return s + a.length;
    }, 0), "\u554F\u53CE\u9332")));
  }))), /*#__PURE__*/React.createElement("div", {
    className: "section",
    style: {
      paddingTop: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement("p", {
    className: "sec-label",
    style: {
      marginBottom: 0
    }
  }, "\u30C8\u30ED\u30D5\u30A3\u30FC ", stats.earnedTrophies.length, "/", TROPHIES.length), /*#__PURE__*/React.createElement("button", {
    onClick: onTrophies,
    style: {
      background: "none",
      border: "1.5px solid #C8D5C8",
      borderRadius: 8,
      padding: "3px 11px",
      fontSize: 11,
      cursor: "pointer",
      color: "#4A7C59",
      fontWeight: 700
    }
  }, "\u4E00\u89A7 \u2192")), /*#__PURE__*/React.createElement("div", {
    className: "trophy-chips"
  }, TROPHIES.map(function (t) {
    var e = stats.earnedTrophies.includes(t.id);
    return /*#__PURE__*/React.createElement("div", {
      key: t.id,
      className: "t-chip".concat(e ? " earned" : ""),
      style: e ? {
        "--tc": t.color,
        "--tb": t.bg
      } : {}
    }, /*#__PURE__*/React.createElement("span", {
      className: "t-chip-icon"
    }, e ? t.icon : "🔒"), /*#__PURE__*/React.createElement("span", {
      className: "t-chip-name"
    }, t.name));
  }))));
}

/* ═══════════════════════════════════════════════
   LEVEL SELECT
═══════════════════════════════════════════════ */
var LEVELS = [{
  key: "easy",
  icon: "🌱",
  name: "初級",
  desc: "基本用語・定義・しくみの理解",
  badge: "BEGINNER"
}, {
  key: "mid",
  icon: "📋",
  name: "中級",
  desc: "メカニズム・判断・管理の応用",
  badge: "INTERMEDIATE"
}, {
  key: "hard",
  icon: "💎",
  name: "上級",
  desc: "数値・鑑別・専門応用知識",
  badge: "ADVANCED"
}];
function LevelPage(_ref5) {
  var catKey = _ref5.catKey,
    stats = _ref5.stats,
    onSelectLevel = _ref5.onSelectLevel,
    onBack = _ref5.onBack;
  var cat = QUIZ_DATA[catKey];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: "#FAFAF5",
      minHeight: "100vh"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "lpage-header"
  }, /*#__PURE__*/React.createElement("button", {
    className: "back-btn",
    onClick: onBack
  }, "\u2190"), /*#__PURE__*/React.createElement("span", {
    className: "lpage-title"
  }, cat.icon, " ", cat.label, " \u2014 \u30EC\u30D9\u30EB\u9078\u629E")), /*#__PURE__*/React.createElement("div", {
    className: "level-page"
  }, /*#__PURE__*/React.createElement("div", {
    className: "level-cards"
  }, LEVELS.map(function (lv) {
    var bestKey = "".concat(catKey, "_").concat(lv.key);
    var best = stats.catLvBest[bestKey] || 0;
    return /*#__PURE__*/React.createElement("button", {
      key: lv.key,
      className: "level-card ".concat(lv.key),
      onClick: function onClick() {
        return onSelectLevel(catKey, lv.key);
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "lv-icon"
    }, lv.icon), /*#__PURE__*/React.createElement("div", {
      className: "lv-info"
    }, /*#__PURE__*/React.createElement("div", {
      className: "lv-name"
    }, lv.name), /*#__PURE__*/React.createElement("div", {
      className: "lv-desc"
    }, lv.desc), best > 0 && /*#__PURE__*/React.createElement("div", {
      className: "lv-best"
    }, "\u6700\u9AD8 ", best, "/", QPQ, " \u554F\u6B63\u89E3")), /*#__PURE__*/React.createElement("span", {
      className: "lv-badge"
    }, lv.badge));
  }))));
}

/* ═══════════════════════════════════════════════
   QUIZ PAGE
═══════════════════════════════════════════════ */
function QuizPage(_ref6) {
  var catKey = _ref6.catKey,
    lvKey = _ref6.lvKey,
    onBack = _ref6.onBack,
    onFinish = _ref6.onFinish;
  var cat = QUIZ_DATA[catKey];
  var lv = LEVELS.find(function (l) {
    return l.key === lvKey;
  });
  var _useState = useState(function () {
      return shuffle(cat[lvKey]).slice(0, QPQ).map(shuffleChoices);
    }),
    _useState2 = _slicedToArray(_useState, 1),
    questions = _useState2[0];
  var _useState3 = useState(0),
    _useState4 = _slicedToArray(_useState3, 2),
    cur = _useState4[0],
    setCur = _useState4[1];
  var _useState5 = useState(null),
    _useState6 = _slicedToArray(_useState5, 2),
    sel = _useState6[0],
    setSel = _useState6[1];
  var _useState7 = useState([]),
    _useState8 = _slicedToArray(_useState7, 2),
    answers = _useState8[0],
    setAnswers = _useState8[1];
  var _useState9 = useState(0),
    _useState0 = _slicedToArray(_useState9, 2),
    streak = _useState0[0],
    setStreak = _useState0[1];
  var _useState1 = useState(0),
    _useState10 = _slicedToArray(_useState1, 2),
    maxStreak = _useState10[0],
    setMaxStreak = _useState10[1];
  var q = questions[cur];
  var pct = cur / questions.length * 100;
  function pick(idx) {
    if (sel !== null) return;
    var ok = idx === q.a;
    var ns = ok ? streak + 1 : 0;
    var nm = Math.max(maxStreak, ns);
    setSel(idx);
    setStreak(ns);
    setMaxStreak(nm);
    setAnswers(function (prev) {
      return [].concat(_toConsumableArray(prev), [{
        correct: ok
      }]);
    });
  }
  function next() {
    if (cur + 1 >= questions.length) {
      onFinish(_toConsumableArray(answers), catKey, lvKey, maxStreak);
    } else {
      setCur(function (c) {
        return c + 1;
      });
      setSel(null);
    }
  }
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: "#FAFAF5",
      minHeight: "100vh"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "qheader"
  }, /*#__PURE__*/React.createElement("button", {
    className: "back-btn",
    onClick: onBack
  }, "\u2190"), /*#__PURE__*/React.createElement("div", {
    className: "qh-info"
  }, /*#__PURE__*/React.createElement("div", {
    className: "qh-title"
  }, cat.icon, " ", cat.label, " / ", lv.icon, " ", lv.name), /*#__PURE__*/React.createElement("div", {
    className: "qh-prog"
  }, cur + 1, " / ", questions.length, " \u554F")), streak >= 2 && /*#__PURE__*/React.createElement("div", {
    className: "streak-badge"
  }, "\uD83D\uDD25 ", streak, "\u9023\u7D9A")), /*#__PURE__*/React.createElement("div", {
    className: "prog-bar"
  }, /*#__PURE__*/React.createElement("div", {
    className: "prog-fill",
    style: {
      width: "".concat(pct, "%")
    }
  })), /*#__PURE__*/React.createElement("div", {
    className: "quiz-body"
  }, /*#__PURE__*/React.createElement("div", {
    className: "q-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "q-meta"
  }, /*#__PURE__*/React.createElement("span", {
    className: "q-num"
  }, "Q", cur + 1), /*#__PURE__*/React.createElement("span", {
    className: "q-tag ".concat(cat.color)
  }, cat.label), /*#__PURE__*/React.createElement("span", {
    className: "q-lv ".concat(lvKey)
  }, lv.name)), /*#__PURE__*/React.createElement("p", {
    className: "q-text"
  }, q.q), /*#__PURE__*/React.createElement("div", {
    className: "choices"
  }, q.c.map(function (ch, idx) {
    var cls = "ch-btn";
    if (sel !== null) {
      if (idx === q.a) cls += " correct";else if (idx === sel) cls += " wrong";else cls += " dimmed";
    }
    return /*#__PURE__*/React.createElement("button", {
      key: idx,
      className: cls,
      onClick: function onClick() {
        return pick(idx);
      },
      disabled: sel !== null
    }, /*#__PURE__*/React.createElement("span", {
      className: "ch-lbl"
    }, sel !== null ? idx === q.a ? "✓" : idx === sel ? "✗" : ["A", "B", "C", "D"][idx] : ["A", "B", "C", "D"][idx]), ch);
  })), sel !== null && /*#__PURE__*/React.createElement("div", {
    className: "exp-box"
  }, /*#__PURE__*/React.createElement("strong", null, "\u89E3\u8AAC"), q.e)), sel !== null && /*#__PURE__*/React.createElement("button", {
    className: "next-btn",
    onClick: next
  }, cur + 1 >= questions.length ? "結果を見る →" : "次の問題 →")));
}

/* ═══════════════════════════════════════════════
   RESULT PAGE
═══════════════════════════════════════════════ */
function ResultPage(_ref7) {
  var answers = _ref7.answers,
    catKey = _ref7.catKey,
    lvKey = _ref7.lvKey,
    quizStreak = _ref7.quizStreak,
    newTrophies = _ref7.newTrophies,
    onRetry = _ref7.onRetry,
    onLevelSelect = _ref7.onLevelSelect,
    onTop = _ref7.onTop;
  var cat = QUIZ_DATA[catKey];
  var lv = LEVELS.find(function (l) {
    return l.key === lvKey;
  });
  var total = answers.length;
  var correct = answers.filter(function (a) {
    return a.correct;
  }).length;
  var pct = Math.round(correct / total * 100);
  function getMsg() {
    if (pct === 100) return "満点！\n専門知識の習熟度は完璧です 🏆";
    if (pct >= 75) return "優秀！\n実務レベルの知識が身についています 📋";
    if (pct >= 50) return "合格ライン！\n復習で定着させましょう 📚";
    return "もう一度挑戦して\n知識を強化しましょう 💪";
  }
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: "#FAFAF5",
      minHeight: "100vh"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "res-hero"
  }, /*#__PURE__*/React.createElement("p", {
    className: "res-lbl"
  }, "YOUR SCORE"), /*#__PURE__*/React.createElement("p", {
    className: "res-score"
  }, correct, /*#__PURE__*/React.createElement("span", null, "/", total)), /*#__PURE__*/React.createElement("p", {
    className: "res-pct"
  }, lv.icon, " ", lv.name, " \xB7 ", cat.icon, " ", cat.label, " \xB7 \u6B63\u7B54\u7387 ", pct, "%"), /*#__PURE__*/React.createElement("p", {
    className: "res-msg"
  }, getMsg())), /*#__PURE__*/React.createElement("div", {
    className: "res-body"
  }, newTrophies.map(function (id) {
    var t = TROPHIES.find(function (x) {
      return x.id === id;
    });
    if (!t) return null;
    return /*#__PURE__*/React.createElement("div", {
      key: id,
      className: "new-trophy"
    }, /*#__PURE__*/React.createElement("div", {
      className: "nt-icon"
    }, t.icon), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      className: "nt-text"
    }, "\uD83C\uDF89 \u30C8\u30ED\u30D5\u30A3\u30FC\u7372\u5F97\uFF1A", t.name), /*#__PURE__*/React.createElement("div", {
      className: "nt-sub"
    }, t.cond)));
  }), /*#__PURE__*/React.createElement("div", {
    className: "breakdown"
  }, /*#__PURE__*/React.createElement("div", {
    className: "br-row"
  }, /*#__PURE__*/React.createElement("span", null, "\u5206\u91CE\u30FB\u30EC\u30D9\u30EB"), /*#__PURE__*/React.createElement("span", null, cat.icon, " ", cat.label, " / ", lv.icon, " ", lv.name)), /*#__PURE__*/React.createElement("div", {
    className: "br-row"
  }, /*#__PURE__*/React.createElement("span", null, "\u6B63\u89E3"), /*#__PURE__*/React.createElement("span", {
    className: "br-ok"
  }, correct, " \u554F")), /*#__PURE__*/React.createElement("div", {
    className: "br-row"
  }, /*#__PURE__*/React.createElement("span", null, "\u4E0D\u6B63\u89E3"), /*#__PURE__*/React.createElement("span", {
    className: "br-ng"
  }, total - correct, " \u554F")), /*#__PURE__*/React.createElement("div", {
    className: "br-row"
  }, /*#__PURE__*/React.createElement("span", null, "\u6700\u5927\u9023\u7D9A\u6B63\u89E3"), /*#__PURE__*/React.createElement("span", null, "\uD83D\uDD25 ", quizStreak, "\u554F"))), /*#__PURE__*/React.createElement("div", {
    className: "res-actions"
  }, /*#__PURE__*/React.createElement("button", {
    className: "act-btn primary",
    onClick: onRetry
  }, lv.icon, " \u3082\u3046\u4E00\u5EA6\u6311\u6226\u3059\u308B"), /*#__PURE__*/React.createElement("button", {
    className: "act-btn secondary",
    onClick: onLevelSelect
  }, "\u2191 \u30EC\u30D9\u30EB\u3092\u9078\u3073\u76F4\u3059"), /*#__PURE__*/React.createElement("button", {
    className: "act-btn secondary",
    onClick: onTop
  }, "\u2190 \u5206\u91CE\u9078\u629E\u306B\u623B\u308B"))));
}

/* ═══════════════════════════════════════════════
   TROPHY PAGE
═══════════════════════════════════════════════ */
function TrophyPage(_ref8) {
  var stats = _ref8.stats,
    onBack = _ref8.onBack;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: "#FAFAF5",
      minHeight: "100vh"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "trophy-page-header"
  }, /*#__PURE__*/React.createElement("button", {
    className: "back-btn",
    onClick: onBack
  }, "\u2190"), /*#__PURE__*/React.createElement("span", {
    className: "trophy-page-title"
  }, "\uD83C\uDFC6 \u30C8\u30ED\u30D5\u30A3\u30FC\u4E00\u89A7 ", stats.earnedTrophies.length, "/", TROPHIES.length)), /*#__PURE__*/React.createElement("div", {
    className: "trophy-section"
  }, /*#__PURE__*/React.createElement("div", {
    className: "stats-grid"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "stat-val"
  }, stats.totalGames), /*#__PURE__*/React.createElement("div", {
    className: "stat-lbl"
  }, "\u7DCF\u6311\u6226")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "stat-val",
    style: {
      color: "#4A7C59"
    }
  }, stats.totalCorrect), /*#__PURE__*/React.createElement("div", {
    className: "stat-lbl"
  }, "\u7DCF\u6B63\u89E3")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "stat-val",
    style: {
      color: "#D4832A"
    }
  }, stats.maxStreak), /*#__PURE__*/React.createElement("div", {
    className: "stat-lbl"
  }, "\u6700\u5927\u9023\u7D9A"))), /*#__PURE__*/React.createElement("div", {
    className: "trophy-list"
  }, TROPHIES.map(function (t) {
    var e = stats.earnedTrophies.includes(t.id);
    return /*#__PURE__*/React.createElement("div", {
      key: t.id,
      className: "t-item".concat(e ? " earned" : ""),
      style: e ? {
        "--tc": t.color,
        "--tb": t.bg
      } : {}
    }, /*#__PURE__*/React.createElement("div", {
      className: "t-icon-wrap"
    }, t.icon), /*#__PURE__*/React.createElement("div", {
      className: "t-info"
    }, /*#__PURE__*/React.createElement("div", {
      className: "t-name"
    }, t.name), /*#__PURE__*/React.createElement("div", {
      className: "t-cond"
    }, t.cond)), /*#__PURE__*/React.createElement("div", {
      className: "t-badge"
    }, e ? "獲得済" : "未獲得"));
  }))));
}

/* ═══════════════════════════════════════════════
   APP ROOT
═══════════════════════════════════════════════ */
function App() {
  var _useState11 = useState("top"),
    _useState12 = _slicedToArray(_useState11, 2),
    screen = _useState12[0],
    setScreen = _useState12[1];
  var _useState13 = useState(null),
    _useState14 = _slicedToArray(_useState13, 2),
    catKey = _useState14[0],
    setCatKey = _useState14[1];
  var _useState15 = useState(null),
    _useState16 = _slicedToArray(_useState15, 2),
    lvKey = _useState16[0],
    setLvKey = _useState16[1];
  var _useState17 = useState([]),
    _useState18 = _slicedToArray(_useState17, 2),
    answers = _useState18[0],
    setAnswers = _useState18[1];
  var _useState19 = useState(0),
    _useState20 = _slicedToArray(_useState19, 2),
    quizStreak = _useState20[0],
    setQuizStreak = _useState20[1];
  var _useState21 = useState([]),
    _useState22 = _slicedToArray(_useState21, 2),
    newTrophies = _useState22[0],
    setNewTrophies = _useState22[1];
  var _useState23 = useState(loadStats),
    _useState24 = _slicedToArray(_useState23, 2),
    stats = _useState24[0],
    setStats = _useState24[1];
  function handleSelectCat(k) {
    setCatKey(k);
    setScreen("level");
  }
  function handleSelectLevel(cKey, lKey) {
    setCatKey(cKey);
    setLvKey(lKey);
    setAnswers([]);
    setScreen("quiz");
  }
  function handleFinish(ans, cKey, lKey, maxStrk) {
    var correct = ans.filter(function (a) {
      return a.correct;
    }).length;
    var total = ans.length;
    var pct = Math.round(correct / total * 100);
    var bk = "".concat(cKey, "_").concat(lKey);
    var ns = _objectSpread(_objectSpread({}, stats), {}, {
      totalGames: stats.totalGames + 1,
      totalCorrect: stats.totalCorrect + correct,
      perfectCount: stats.perfectCount + (correct === total ? 1 : 0),
      hardPerfect: stats.hardPerfect + (correct === total && lKey === "hard" ? 1 : 0),
      highScoreCount: stats.highScoreCount + (pct >= 75 ? 1 : 0),
      maxStreak: Math.max(stats.maxStreak, maxStrk),
      catGames: _objectSpread(_objectSpread({}, stats.catGames), {}, _defineProperty({}, cKey, (stats.catGames[cKey] || 0) + 1)),
      lvGames: _objectSpread(_objectSpread({}, stats.lvGames), {}, _defineProperty({}, lKey, (stats.lvGames[lKey] || 0) + 1)),
      catLvBest: _objectSpread(_objectSpread({}, stats.catLvBest), {}, _defineProperty({}, bk, Math.max(stats.catLvBest[bk] || 0, correct))),
      earnedTrophies: stats.earnedTrophies
    });
    var earned = computeNewTrophies(stats, ns);
    ns.earnedTrophies = [].concat(_toConsumableArray(stats.earnedTrophies), _toConsumableArray(earned));
    setStats(ns);
    saveStats(ns);
    setAnswers(ans);
    setQuizStreak(maxStrk);
    setNewTrophies(earned);
    setCatKey(cKey);
    setLvKey(lKey);
    setScreen("result");
  }
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("style", null, S), screen === "top" && /*#__PURE__*/React.createElement(TopPage, {
    onSelectCat: handleSelectCat,
    onTrophies: function onTrophies() {
      return setScreen("trophies");
    },
    stats: stats
  }), screen === "level" && /*#__PURE__*/React.createElement(LevelPage, {
    catKey: catKey,
    stats: stats,
    onSelectLevel: handleSelectLevel,
    onBack: function onBack() {
      return setScreen("top");
    }
  }), screen === "quiz" && /*#__PURE__*/React.createElement(QuizPage, {
    catKey: catKey,
    lvKey: lvKey,
    onBack: function onBack() {
      return setScreen("level");
    },
    onFinish: handleFinish
  }), screen === "result" && /*#__PURE__*/React.createElement(ResultPage, {
    answers: answers,
    catKey: catKey,
    lvKey: lvKey,
    quizStreak: quizStreak,
    newTrophies: newTrophies,
    onRetry: function onRetry() {
      return handleSelectLevel(catKey, lvKey);
    },
    onLevelSelect: function onLevelSelect() {
      return setScreen("level");
    },
    onTop: function onTop() {
      return setScreen("top");
    }
  }), screen === "trophies" && /*#__PURE__*/React.createElement(TrophyPage, {
    stats: stats,
    onBack: function onBack() {
      return setScreen("top");
    }
  }));
}
var root = ReactDOM.createRoot(document.getElementById("root"));
root.render(React.createElement(App));
