/* Cutaway World: comfort. Settings, night colours, battery saver, lying on the side, the automatic tour.
   XS.comfort.early() runs before the page is built, XS.comfort.init() after it; XS.comfort.get(key) / .set(key, value) are the settings:
   night auto|1|0, saver auto|1|0, side auto|1, tour one|all. A change is announced with XS.comfort.on(function (key) {...}). */
(function () {
'use strict';
var XS = window.XS, rt = XS.rt, T = XS.tr, C = XS.comfort = {}, root = document.documentElement, V = { night: 'auto', saver: 'auto', side: 'auto', tour: 'one', quality: 'auto', pen: '1', blood: '' }, subs = [], battery = null, coarse = !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
function $(id) { return document.getElementById(id); }
try { Object.keys(V).forEach(function (k) { var v = localStorage.getItem('lc-set-' + k); if (v) V[k] = v; }); } catch (e) {}
C.get = function (k) { return V[k]; };
C.on = function (f) { subs.push(f); };
C.set = function (k, v) { V[k] = v; try { localStorage.setItem('lc-set-' + k, v); } catch (e) {} apply(k); paint(); subs.forEach(function (f) { f(k); }); };
function apply(k) { if (k === 'night') night(); if (k === 'saver') saver(); if (k === 'side') side(true); }

/* ---------- night colours ---------- */
var dark = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
C.isNight = function () { return V.night === '1' || (V.night === 'auto' && !!dark && dark.matches); };
function night() { var n = C.isNight(); root.setAttribute('data-night', n ? '1' : '0'); var m = document.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute('content', n ? '#221e27' : '#f2e8d2'); }
if (dark && dark.addEventListener) dark.addEventListener('change', night);

/* ---------- battery saver ---------- */
function low() { return !!battery && !battery.charging && battery.level <= 0.25; }
function saver() { var s = V.saver === '1' || (V.saver === 'auto' && low()); if (!!rt.saver === s) return; rt.saver = s; rt.idle = false; root.classList.toggle('xs-saving', s); if (rt.canvas) rt.resize(); }
C.isSaving = function () { return !!rt.saver; };
if (navigator.getBattery) navigator.getBattery().then(function (b) { battery = b; ['levelchange', 'chargingchange'].forEach(function (e) { b.addEventListener(e, function () { saver(); paint(); }); }); saver(); paint(); }).catch(function () {});
/* nobody has touched the page for 40 seconds and nothing is being shown: even fewer pictures */
var lastTouch = Date.now(); function touched() { lastTouch = Date.now(); rt.idle = false; }
['pointerdown', 'pointermove', 'wheel', 'keydown', 'touchstart'].forEach(function (e) { document.addEventListener(e, touched, { passive: true, capture: true }); });
function idleTick() { if (rt.saver) rt.idle = Date.now() - lastTouch > 40000 && !rt.follow && rt.tourIdx < 0 && !(rt.showing && rt.showing()) && !rt.cam.moving; }

/* ---------- lying on the side ---------- */
/* first the phone is asked to turn its screen (installed on Android this works, even against the rotation lock); where that is refused, on the iPhone for one,
   the page itself is turned by a quarter: html.xs-side. The style rules that ask for the width and height of the window are then answered here,
   with the width and height of the turned page */
var rules = null, locked = false;
function media() { var list = [], i; function walk(L) { for (var k = 0; k < L.length; k++) { var r = L[k]; if (r.media && r.cssRules && r.type === 4) { if (/(min|max)-(width|height)/.test(r.media.mediaText)) list.push({ r: r, m: r.media.mediaText }); walk(r.cssRules); } } } for (i = 0; i < document.styleSheets.length; i++) { try { walk(document.styleSheets[i].cssRules); } catch (e) {} } return list; }
function answer(W, H) { if (!rules) rules = media(); rules.forEach(function (o) { var want = o.m; if (W) { var ok = true, rest = []; o.m.split(/\s+and\s+/).forEach(function (p) { var q = /\((min|max)-(width|height):\s*([\d.]+)px\)/.exec(p); if (!q) { rest.push(p); return; } var v = q[2] === 'width' ? W : H; if (q[1] === 'min' ? v < +q[3] : v > +q[3]) ok = false; }); want = ok ? rest.join(' and ') || 'all' : 'not all'; } if (o.r.media.mediaText !== want) o.r.media.mediaText = want; }); }
function upright() { return window.innerHeight > window.innerWidth; }
function lay(on) { var W = window.innerHeight, H = window.innerWidth;
  if (on) { root.style.setProperty('--VW', W + 'px'); root.style.setProperty('--VH', H + 'px'); }
  if (XS.side === on && (!on || (lay.w === W && lay.h === H))) return;
  var g = $('xs-gallery'), y = g ? (XS.side ? g.scrollTop : window.scrollY || 0) : 0; XS.side = on; lay.w = W; lay.h = H; root.classList.toggle('xs-side', on);
  if (!on) { root.style.removeProperty('--VW'); root.style.removeProperty('--VH'); } answer(on ? W : 0, H);
  if (g && !g.hidden) { if (on) { window.scrollTo(0, 0); g.scrollTop = y; } else window.scrollTo(0, y); }
  if (rt.canvas) rt.resize(); window.dispatchEvent(new Event('xs-turned')); }
function side(asked) { var want = V.side === '1';
  if (!want) { if (locked) { locked = false; try { screen.orientation.unlock(); } catch (e) {} } lay(false); paint(); return; }
  if (!upright()) { lay(false); paint(); return; }
  if (asked !== 'late' && window.screen && screen.orientation && screen.orientation.lock) { var p; try { p = screen.orientation.lock('landscape'); } catch (e) { p = Promise.reject(e); } p.then(function () { locked = true; setTimeout(function () { if (V.side === '1') lay(upright()); paint(); }, 450); }).catch(function () { if (V.side === '1') lay(upright()); paint(); }); }
  else { lay(true); paint(); } }
window.addEventListener('resize', function () { rules && XS.side && answer(window.innerHeight, window.innerWidth); if (V.side === '1' && (!locked || XS.side)) lay(upright()); turnBtn(); });
function turnBtn() { root.classList.toggle('xs-canturn', coarse && (upright() || V.side === '1')); var b = $('xs-btn-turn'); if (b) b.setAttribute('aria-pressed', V.side === '1' ? 'true' : 'false'); }

/* ---------- the automatic tour ---------- */
var A = { on: false, i: -1, t: 0, need: 9, step: '', want: false }, wake = null;
function awake(on) { if (on && !wake && navigator.wakeLock) navigator.wakeLock.request('screen').then(function (w) { if (!A.on) { w.release(); return; } wake = w; w.addEventListener('release', function () { wake = null; }); }).catch(function () {}); if (!on && wake) { wake.release().catch(function () {}); wake = null; } }
document.addEventListener('visibilitychange', function () { if (!document.hidden && A.on) awake(true); });
function auto(on) { A.on = on; A.t = 0; A.i = -1; A.step = on ? 'tour' : ''; var b = $('xs-tour-auto'); b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.firstChild.textContent = on ? '❚❚ Auto' : '▶ Auto'; bar(0); awake(on); }
C.auto = auto; C.autoState = A;
function bar(u) { $('xs-tour-auto').lastChild.style.transform = 'scaleX(' + Math.max(0, Math.min(1, u)).toFixed(3) + ')'; }
function order() { return (XS.manifest || []).filter(function (m) { return !m.hidden; }).slice().sort(function (a, b) { return (a.rank == null ? 1e9 : a.rank) - (b.rank == null ? 1e9 : b.rank); }).map(function (m) { return m.id; }); }
var REST = 0.25;
function tick() { idleTick(); if (!A.on) return; if (document.hidden) return; var S = rt.S;
  if (A.step === 'open') { if (S && S.id === A.want && !rt.loading) { A.t += REST; if (A.t > 2.5) { A.step = 'tour'; A.t = 0; A.i = -1; rt.tourGo(0); } } return; }
  if (!S) { auto(false); return; }
  if (A.step === 'show') { A.t += REST; var a = rt.showing(); if ((!a && A.t > 1.5) || A.t > 170) next(); return; }
  if (rt.tourIdx < 0) { auto(false); return; } /* the card was closed */
  if (rt.speed === 0) return; /* paused */
  if (rt.tourIdx !== A.i) { A.i = rt.tourIdx; A.t = 0; var s = S.tour[A.i] || {}; A.need = Math.max(7, 3.4 + (T(s.title || '').length + T(s.text || '').length) / 13); }
  A.t += REST; bar(A.t / A.need); if (A.t < A.need) return;
  if (A.i < S.tour.length - 1) { rt.tourGo(A.i + 1); return; }
  if (V.tour !== 'all') { auto(false); rt.tourStop(); rt.home(false); return; }
  /* all pictures: after the tour one of the big shows, then the next scene */
  var show = S.actions.filter(function (q) { return !q.toggle && q.duration >= 12 && q.camera; })[0] || S.actions.filter(function (q) { return !q.toggle && q.duration >= 12; })[0]; A.step = 'show'; A.t = 0; rt.tourStop(); rt.home(false); if (show) S.fire(show.id); }
function next() { var L = order(), i = L.indexOf(rt.S.id), id = L[(i + 1) % L.length]; A.step = 'open'; A.want = id; A.t = 0; location.hash = '#' + id; }

/* ---------- the settings page ---------- */
var back = null;
function open() { back = document.activeElement; paint(); $('xs-set').hidden = false; $('xs-set-x').focus({ preventScroll: true }); }
function close() { $('xs-set').hidden = true; if (back && back.focus) back.focus({ preventScroll: true }); }
C.open = open; C.close = close;
function paint() { var p = $('xs-set'); if (!p) return; Array.prototype.forEach.call(p.querySelectorAll('[data-set]'), function (g) { var k = g.getAttribute('data-set'), v = k === 'snd' ? (XS.snd && XS.snd.on ? '1' : '0') : V[k]; Array.prototype.forEach.call(g.children, function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-v') === v ? 'true' : 'false'); }); });
  var b = $('xs-set-bat'), s = T('Calmer movement and a slightly softer picture. Automatic switches it on when the battery falls below a quarter.'); if (!navigator.getBattery) s = T('Calmer movement and a slightly softer picture. This browser does not tell pages how full the battery is, so switch it on yourself.'); else if (V.saver === 'auto' && battery) s += ' ' + T('Battery now:') + ' ' + Math.round(battery.level * 100) + '%.'; b.textContent = s;
  $('xs-set-turn').hidden = !coarse; var v = XS.VER; if (v) { var d = v.d.split('-'), M = XS.lang === 'ms' ? ['Januari', 'Februari', 'Mac', 'April', 'Mei', 'Jun', 'Julai', 'Ogos', 'September', 'Oktober', 'November', 'Disember'] : ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']; $('xs-set-ver').textContent = v.n + ' · ' + +d[2] + ' ' + M[d[1] - 1] + ' ' + d[0]; var u = $('xs-set-new'); u.textContent = ''; (v[XS.lang] || v.en).forEach(function (t) { var li = document.createElement('li'); li.textContent = t; u.appendChild(li); }); }
  turnBtn(); }
C.paint = paint;

C.early = function () { night(); if (V.side === '1' && upright()) side(); turnBtn(); };
C.init = function () {
  var p = $('xs-set'); [$('xs-btn-set'), $('xs-btn-set2'), $('xs-btn-set3')].forEach(function (b) { if (b) b.addEventListener('click', open); }); $('xs-set-x').onclick = close;
  p.addEventListener('click', function (e) { if (e.target === p) { close(); return; } var b = e.target.closest ? e.target.closest('[data-v]') : null; if (!b) return; var k = b.parentNode.getAttribute('data-set'), v = b.getAttribute('data-v'); if (k === 'snd') { XS.snd.choose ? XS.snd.choose(v === '1') : XS.snd.set(v === '1'); paint(); } else C.set(k, v); });
  document.addEventListener('keydown', function (e) { if (p.hidden) return; if (e.key === 'Escape') { close(); e.stopImmediatePropagation(); } else if (e.key === 'Tab') { var f = Array.prototype.filter.call(p.querySelectorAll('button, input, summary'), function (q) { return !q.hidden && q.offsetParent; }), a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { z.focus(); e.preventDefault(); } else if (!e.shiftKey && document.activeElement === z) { a.focus(); e.preventDefault(); } } }, true);
  Array.prototype.forEach.call(document.querySelectorAll('[data-lang]'), function (b) { b.addEventListener('click', function () { setTimeout(paint, 80); setTimeout(paint, 500); }); });
  $('xs-btn-turn').onclick = function () { C.set('side', V.side === '1' ? 'auto' : '1'); };
  $('xs-tour-auto').onclick = function () { auto(!A.on); };
  rt.canvas.addEventListener('pointerdown', function () { if (A.on) { if (A.step === 'tour') auto(false); else auto(false); } }); /* whoever takes the picture in hand leads the tour from here on */
  setInterval(tick, REST * 1000); saver(); paint();
};
})();
