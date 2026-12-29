/* Cutaway World: one day with one person of the picture. Five to seven stops: the hour turns, the picture flies there and the person tells what happens
   (texts in play/storydata.js). The people are invented, their work is not. Which days have been read is kept in this browser (lc-story). */
(function () {
'use strict';
var XS = window.XS, rt = XS.rt, T = XS.tr, D = XS.STORY || {}, store = {}, A = XS.story = { store: store }, viewer, box, list, Z = A.Z = { on: false };
try { Object.assign(store, JSON.parse(localStorage.getItem('lc-story') || '{}')); } catch (e) {}
function save() { try { localStorage.setItem('lc-story', JSON.stringify(store)); } catch (e) {} }
function $(id) { return document.getElementById(id); }
function L(en, ms) { return XS.lang === 'en' ? en : ms; }
function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
function btn(text, cls, fn) { var b = el('button', 'xs-btn ' + (cls || ''), text); b.type = 'button'; b.onclick = fn; return b; }
function snd(k, v) { if (XS.snd && XS.snd.play) XS.snd.play(k, { v: v || .6 }); }
function man(id) { return (XS.manifest || []).filter(function (m) { return m.id === id; })[0]; }
function phone() { return viewer.clientWidth <= 640; }
function first(d) { return d.n; }
function who(d) { return d.a + L(', ', ' tahun, ') + L(d.r[0], d.r[1]); }
A.count = function () { return Object.keys(store).filter(function (k) { return D[k]; }).length; };

/* the engine keeps children small; these are ten to thirteen years old */
function dress(w) { if (!w._ok) { XS.personHeight(w); if (w.bb) w.build = w.bb; w._ok = 1; } return w; }
/* a portrait: the same figure as in the picture, head and shoulders */
A.face = function (cv, w, o) { o = o || {}; dress(w); var S = cv.width, H = 1.75 * (w.build || 1), n = o.all ? S / (H * 1.32) : S / (H * .5), G = new XS.G(), x = cv.getContext('2d'); x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, S, S); try { G.begin(x, n, S * .47, o.all ? S * .95 : S * .5 + n * H * .84, 1, o.t || 0, 0); G.view = { x0: -2, y0: -1, x1: 2, y1: 3 }; XS.kit.person(G, 0, 0, { costume: w, pose: o.pose || 'stand', facing: 1, t: o.t || 0, seed: 7, prop: null }); } catch (e) {} return cv; };
function portrait(w, size, o) { var c = document.createElement('canvas'); c.width = c.height = size * 2; c.className = 'xs-st-face'; c.style.width = c.style.height = size + 'px'; return A.face(c, w, o); }

/* ---------- the day ---------- */
function ch() { return Z.d.c[Z.i]; }
function wear() { var c = ch(), o = c[8]; return dress((o && o.w) || Z.d.w); }
A.start = function () { var S = rt.S, d = S && D[S.id]; if (!d) return; if (Z.on) stop(); if (XS.quiz && XS.quiz.Z.on) XS.quiz.stop(); if (XS.game && XS.game.G.on) XS.game.stop(); if (XS.day && XS.day.isOpen()) XS.day.show(false); if (rt.tourIdx >= 0) rt.tourStop(); rt.setFollow(null); rt.openSpot(null); var ac = $('xs-actions'); if (ac && !ac.hidden) $('xs-actions-close').click();
  if (S.keep) { if (S.keep.v) S.keep.v = 0; S.keep.next = null; if (S.keep.hour) S.keep.hour = 8.6; } if (S.tidy) S.tidy(); S.reset(); S.step(1 / 60); S.staticVersion++; S.redrawBackground(); $('xs-sp-1').click(); Z.labels = rt.labels; if (rt.labels) $('xs-btn-labels').click(); rt.gaming = rt.hush = true; viewer.classList.add('xs-gaming'); box = $('xs-story'); box.hidden = false;
  Z.on = true; Z.id = S.id; Z.d = d; Z.i = 0; Z.end = false; Z.wave = 0; Z.run = null; Z.t = performance.now(); XS.day.set(d.c[0][0]); arrive(true); snd('page'); };
/* a stop can be an empty house (q), or have one of the picture's own shows running (f: which, and how many seconds in) */
function far(q) { var S = rt.S; if (!S) return; ['back', 'front'].forEach(function (k) { S.items[k].forEach(function (it) { if (/^far crowd/.test(it.name || '')) it.hidden = q; }); }); S.staticVersion++; }
function show(o) { var S = rt.S, a = o.f && S.actionMap[o.f[0]], i; if (Z.fired) { S.reset(); S.step(1 / 60); S.staticVersion++; Z.fired = false; if (XS.day) XS.day.set(Z.run ? Z.run.a : ch()[0]); } if (a) { S.fire(a.id); rt._actCamOff[a.id] = a.count; for (i = 0; i < o.f[1] * 6; i++) S.step(1 / 6); Z.fired = true; } }
function arrive(now) { var c = ch(), o = c[8] || {}; if (!!rt.quiet !== !!o.q) far(!!o.q); rt.quiet = !!o.q; show(o); rt.room = [c[1], c[2]]; if (XS.day) XS.day.extra = [c[1], c[2] + .9, 3.4, 1]; Z.t = performance.now(); paint(); setTimeout(function () { if (Z.on && !Z.end) fly(); }, 20); if (rt.saver) rt.idle = false; if (rt.S) rt.S.redrawBackground(); }
/* a person is about 62 pixels high on a phone and 96 on a big screen; the sixth number of a stop makes that smaller or larger */
function fly() { var c = ch(), H = 1.75 * (wear().build || 1), ph = phone(), wide = rt.W / rt.H > 1.05, px = Math.max(rt.minPx, Math.min(rt.maxPx, (ph ? 62 : wide && rt.H < 480 ? 66 : 96) * c[5] / H)), B = XS.box(box), V = XS.box(viewer), b = ph ? B.height + 16 : 0, s = ph ? 0 : B.width + 24; rt.padB = b; var y = c[2] + H * .5; rt.flyTo(c[1] + s / 2 / px + (c[8] && c[8].s || 0) * (rt.W - s) / px, y - (b / 2 - 26) / px + (ph ? .4 : .7) * H * .5 + (c[8] && c[8].u || 0) * (rt.H - b) / px, px); }
function go(k) { if (!Z.on) return; if (Z.end) { if (k < 0) { Z.end = false; arrive(); } return; } var n = Z.i + k; if (n < 0) return; if (n >= Z.d.c.length) { finish(); return; } Z.i = n; var to = ch()[0], from = XS.day.get(), d = k > 0 ? (to - from + 24) % 24 : -((from - to + 24) % 24); Z.run = { a: from, d: d, t: performance.now(), n: Math.min(3200, 900 + Math.abs(d) * 160) }; arrive(); snd('page', .5); }
A.go = go;
A.done = function (id) { return !!store[id]; };
function finish() { Z.end = true; Z.run = null; store[Z.id] = 1; save(); far(false); rt.quiet = false; paint(); snd('cheer', .6); if (XS.onStory) XS.onStory(Z.id); }
function stop() { if (!Z.on) return; if (rt.S) { far(false); if (Z.fired) { rt.S.reset(); rt.S.step(1 / 60); rt.S.staticVersion++; } } Z.fired = false; Z.on = false; Z.run = null; rt.quiet = rt.hush = false; rt.room = null; rt.gaming = false; rt.padB = 0; if (XS.day) { XS.day.extra = null; XS.day.set(null); } $('xs-story').hidden = true; viewer.classList.remove('xs-gaming'); if (rt.S && !rt.labels && Z.labels !== false) $('xs-btn-labels').click(); if (rt.S && !rt.cam.fly) rt.zoomAt(rt.W / 2, rt.H / 2, 1); box.textContent = ''; if (rt.S) rt.S.redrawBackground(); }
A.stop = stop;
function dots() { var top = el('div', 'xs-qz-top'), r = el('div', 'xs-qz-dots'); Z.d.c.forEach(function (p, i) { r.appendChild(el('i', (i < Z.i || Z.end ? 'xs-r' : '') + (i === Z.i && !Z.end ? ' xs-c' : ''))); }); top.appendChild(r); var x = el('button', 'xs-x', '×'); x.type = 'button'; x.setAttribute('aria-label', L('End the story', 'Tamatkan cerita')); x.onclick = stop; top.appendChild(x); box.appendChild(top); }
function paint() { box.textContent = ''; dots(); var d = Z.d, c = ch(); if (Z.end) { ending(); return; }
  var h = el('div', 'xs-st-h'), t = el('div'); h.appendChild(portrait(wear(), 66)); t.appendChild(el('h3', null, d.n)); t.appendChild(el('small', null, who(d))); h.appendChild(t); var k = el('b', 'xs-st-t', XS.day.clock(c[0])); h.appendChild(k); box.appendChild(h); var p = el('p', 'xs-st-p', L(c[6], c[7])); p.setAttribute('aria-live', 'polite'); box.appendChild(p);
  var nav = el('div', 'xs-qz-nav'), b = btn(L('Back', 'Kembali'), 'xs-st-b', function () { go(-1); }); b.disabled = Z.i === 0; nav.appendChild(b); nav.appendChild(btn(Z.i < d.c.length - 1 ? L('Go on', 'Teruskan') + ' →' : L('The end', 'Tamat'), 'xs-gm-go', function () { go(1); })); box.appendChild(nav); nav.lastChild.focus({ preventScroll: true }); box.scrollTop = 0; }
function ending() { var d = Z.d, g = el('div', 'xs-qz-end xs-st-e'), t = el('div'); g.appendChild(portrait(wear(), 120, { all: true, pose: 'wave', t: .3 })); t.appendChild(el('h3', null, L('A day with ', 'Sehari bersama ') + d.n)); t.appendChild(el('p', null, L(d.n + ' is invented. The work, the place and the hours are not.', d.n + ' watak rekaan. Kerja, tempat dan waktunya bukan.'))); g.appendChild(t); box.appendChild(g); var nav = el('div', 'xs-qz-nav'); nav.appendChild(btn(L('Once more', 'Sekali lagi'), '', function () { A.start(); })); nav.appendChild(btn(L('Another story', 'Cerita lain'), 'xs-gm-go', function () { stop(); A.open(); })); nav.appendChild(btn(T('Close'), '', stop)); box.appendChild(nav); }

/* ---------- the person in the picture ---------- */
var FAR = [0, 0];
function figure(g, S) { if (!Z.on || S.id !== Z.id) return; var c = ch(), a = (performance.now() - Z.t) / 1000, w = Z.wave > performance.now(), n = XS.day ? XS.day.night(XS.day.get()) : 0; if (n > .3 && !XS.day.active(S)) { var x = g.ctx; x.save(); var q = x.createRadialGradient(c[1], c[2] + .9, 0, c[1], c[2] + .9, 3); q.addColorStop(0, 'rgba(255,196,110,' + (.5 * n).toFixed(3) + ')'); q.addColorStop(1, 'rgba(255,180,90,0)'); x.fillStyle = q; x.fillRect(c[1] - 3, c[2] - .1, 6, 4); x.restore(); } XS.kit.person(g, c[1], c[2], { costume: wear(), pose: w ? 'wave' : c[4], facing: c[3], t: S.t, seed: 7, carry: c[4] === 'carryStand' ? A.carry[Z.id] || 'sack' : null, carryHow: null, u: c[4] === 'walk' || c[4] === 'stairs' || c[4] === 'sneak' ? S.t * .9 : 0 }); }
A.carry = { baths: 'basket', victory: 'box', whitehouse: 'basket', towerbridge: 'tray', cathedral: 'basket', printhouse: 'books', castle: 'sack', ranikivav: 'pot', tower: 'books' };
function arrow(c, W, H) { if (!Z.on || Z.end) return; var q = ch(), cam = rt.cam, h = 1.75 * (wear().build || 1), low = /sit|sila|crouch|kneel|scrub|sleep/.test(q[4]), x = (q[1] - cam.x) * cam.px + W / 2, y = H / 2 - (q[2] + h * (low ? .74 : 1.08) - cam.y) * cam.px - 7 - 4 * Math.abs(Math.sin(performance.now() / 330)); if (x < -20 || x > W + 20 || y < -20 || y > H + 20) return; c.beginPath(); c.moveTo(x, y); c.lineTo(x - 9, y - 15); c.lineTo(x + 9, y - 15); c.closePath(); c.lineJoin = 'round'; c.lineWidth = 6; c.strokeStyle = 'rgba(255,250,236,.95)'; c.stroke(); c.lineWidth = 2.6; c.strokeStyle = '#3a2a20'; c.stroke(); c.fillStyle = '#e0982c'; c.fill(); }

/* ---------- all the people on one page ---------- */
A.open = function () { list.hidden = false; page(); $('xs-sl-x').focus({ preventScroll: true }); };
A.close = function () { list.hidden = true; };
function page() { $('xs-sl-h').textContent = L('Follow a story', 'Ikut satu cerita'); $('xs-sl-p').textContent = L('One day in each picture, told by somebody who works, plays or travels there.', 'Sehari dalam setiap lukisan, diceritakan oleh orang yang bekerja, bermain atau mengembara di situ.'); var g = $('xs-sl-l'); g.textContent = ''; (XS.manifest || []).forEach(function (m) { var d = D[m.id]; if (!d) return; var b = el('button', 'xs-sl-b'); b.type = 'button'; b.appendChild(portrait(d.w, 76)); var t = el('span'); t.appendChild(el('b', null, d.n)); t.appendChild(el('small', null, who(d))); t.appendChild(el('i', null, T(m.title))); b.appendChild(t); if (store[m.id]) { var ok = el('em', null, '✓'); ok.title = L('Read', 'Sudah dibaca'); b.appendChild(ok); } b.onclick = function () { A.close(); if (rt.S && rt.S.id === m.id && !viewer.hidden) { A.start(); return; } A.want = m.id; if (viewer.hidden && XS.ui.fromIndex) XS.ui.fromIndex(); location.hash = '#' + m.id; }; g.appendChild(b); }); g.scrollTop = 0; }

/* ---------- wiring ---------- */
A.init = function () { viewer = $('xs-viewer'); box = $('xs-story'); list = $('xs-sl'); if (!viewer || !box) return; rt.figHook = figure;
  var fb = $('xs-btn-find'), of = fb.onclick; fb.onclick = function () { if (Z.on) stop(); else of.call(fb); };
  var th = rt.tapHook; rt.tapHook = function (x, y, touch) { if (Z.on) { var c = ch(), cam = rt.cam, fx = (c[1] - cam.x) * cam.px + rt.W / 2, fy = rt.H / 2 - (c[2] + .8 - cam.y) * cam.px; if (Math.hypot(fx - x, fy - y) < Math.max(34, cam.px)) { Z.wave = performance.now() + 2200; snd('pop', .7); } return true; } return th ? th(x, y, touch) : false; };
  var oh = rt.overHook; rt.overHook = function (c, W, H, S) { if (oh) oh(c, W, H, S); arrow(c, W, H); };
  var ui = rt.ui, os = ui.onScene, fr = ui.onFrame, oc = rt.close, or = ui.relang; ui.onScene = function (S) { stop(); os(S); if (A.want === S.id) { A.want = null; setTimeout(function () { if (rt.S === S) A.start(); }, 500); } }; rt.close = function () { stop(); oc(); }; ui.relang = function (m) { or(m); if (Z.on) { paint(); setTimeout(function () { if (Z.on && !Z.end) fly(); }, 20); } };
  ui.onFrame = function (S, dt) { fr(S, dt); var r = Z.run; if (Z.on && r) { var k = Math.min(1, (performance.now() - r.t) / r.n), e = k * k * (3 - 2 * k); XS.day.set(r.a + r.d * e); if (k >= 1) { Z.run = null; XS.day.set(ch()[0]); } } };
  $('xs-sl-x').onclick = A.close; list.addEventListener('click', function (e) { if (e.target === list) A.close(); });
  window.addEventListener('resize', function () { if (Z.on && !Z.end) setTimeout(function () { if (Z.on && !Z.end) fly(); }, 250); });
  document.addEventListener('keydown', function (e) { if (!list.hidden) { if (e.key === 'Escape') { A.close(); e.stopImmediatePropagation(); } return; } if (!Z.on || e.metaKey || e.ctrlKey || e.altKey) return; if (e.key === 'Escape') { stop(); e.stopImmediatePropagation(); } else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { go(e.key === 'ArrowRight' ? 1 : -1); e.preventDefault(); e.stopImmediatePropagation(); } else if (/^[a-zA-Z0-9]$/.test(e.key)) e.stopImmediatePropagation(); }, true); };
A.relang = function () { if (list && !list.hidden) page(); };
if (XS.quiz) { XS.quiz.items.splice(1, 0, { k: 'story', on: function (S) { return !!D[S.id]; }, t: function () { return L('Follow a story', 'Ikut satu cerita'); }, d: function (S) { var d = D[S.id]; return L('A day with ', 'Sehari bersama ') + d.n + ', ' + L(d.r[0], d.r[1]) + '.'; }, n: function (S) { return store[S.id] ? '✓' : ''; }, go: function () { A.start(); } });
  XS.quiz.chips.unshift({ k: 'story', t: function () { return L('Follow a story', 'Ikut satu cerita'); }, n: function () { return A.count() + ' / ' + Object.keys(D).length; }, go: function () { A.open(); } }); }
})();
