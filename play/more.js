/* Cutaway World, version 5: the More sheet of the small screens, the card at the end of a show, picture quality, and the copy of one's progress. */
(function () {
'use strict';
var XS = window.XS, rt = XS.rt, T = XS.tr, A = XS.more = {}, L = function (en, ms) { return XS.lang === 'ms' ? ms : en; }, viewer, box, btn;
function $(id) { return document.getElementById(id); }
function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
function svg(d, f) { return '<svg viewBox="0 0 20 20" fill="' + (f || 'none') + '" stroke="currentColor" stroke-width="1.600" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; }
var IC = { card: '<rect x="2.500" y="4.500" width="15" height="11" rx="1"/><path d="M12.500 7h2.500v3h-2.500zM5 8h5M5 10.500h5M5 13h3"/>', pin: '<circle cx="10" cy="8" r="4.500"/><path d="M10 12.500V18"/>', fast: '<path d="M3 5l6 5-6 5zM10.500 5l6 5-6 5z"/>', fit: '<path d="M3 7V3h4M13 3h4v4M17 13v4h-4M7 17H3v-4"/>', side: '<rect x="2" y="9" width="13" height="8" rx="1.500"/><path d="M6 6.500A6 6 0 0 1 16.500 8M17.500 4.500 16.700 8.200 13 7.500"/>', heart: '<path d="M10 16.500C4.500 12.600 2.500 10 2.500 7.200A3.900 3.900 0 0 1 10 5.600a3.900 3.900 0 0 1 7.500 1.600c0 2.800-2 5.400-7.500 9.300z"/>', set: '<path d="M2.500 6h8M14.500 6h3M2.500 14h3M9.500 14h8"/><circle cx="12.500" cy="6" r="2"/><circle cx="7.500" cy="14" r="2"/>', home: '<path d="M3 9.500 10 3.500l7 6V17h-5v-4.500H8V17H3z"/>', pics: '<circle cx="10" cy="10" r="3"/><path d="M10 2.500v2.500M10 15v2.500M2.500 10H5M15 10h2.500"/>' };

/* ---------- the sheet ---------- */
function show(on) { box.hidden = !on; btn.setAttribute('aria-expanded', on ? 'true' : 'false'); viewer.classList.toggle('xs-hascard', on || viewer.classList.contains('xs-hascard') && !!viewer.querySelector('.xs-cardbox:not([hidden]):not(#xs-more)')); if (on) { rt.openSpot(null); if (rt.tourIdx >= 0) rt.tourStop(); rt.setFollow(null); if (XS.quiz && XS.quiz.menu) XS.quiz.menu(false); $('xs-actions').hidden = true; end(null); paint(); } }
A.show = show;
function paint() { box.textContent = ''; var x = el('button', 'xs-x', '×'), g = el('div', 'xs-mo-g'), H = XS.home, S = rt.S; x.type = 'button'; x.setAttribute('aria-label', T('Close')); x.onclick = function () { show(false); }; box.appendChild(x); box.appendChild(el('h3', null, L('More', 'Lagi')));
  function add(ic, t, on, pressed, keep) { var b = el('button'); b.type = 'button'; b.innerHTML = ic; b.appendChild(el('span', null, t)); if (pressed != null) b.setAttribute('aria-pressed', pressed ? 'true' : 'false'); b.onclick = function () { on(); if (keep) paint(); else show(false); }; g.appendChild(b); }
  add(svg(IC.pin), L('Pins and names', 'Pin dan nama'), function () { $('xs-btn-labels').click(); }, rt.labels, true);
  add(svg(IC.fast, 'currentColor'), L('Four times faster', 'Empat kali laju'), function () { $('xs-sp-4').click(); }, rt.speed === 4, true);
  if (H && S) add(svg(IC.heart, H.store.fav[S.id] ? 'currentColor' : 'none'), L('Favourite', 'Kegemaran'), function () { if (H.store.fav[S.id]) delete H.store.fav[S.id]; else H.store.fav[S.id] = 1; try { localStorage.setItem('lc-home', JSON.stringify(H.store)); } catch (e) {} }, !!H.store.fav[S.id], true);
  if (S && XS.card) add(svg(IC.card), L('Send a postcard', 'Hantar poskad'), function () { setTimeout(XS.card.open, 60); });
  add(svg(IC.fit), L('Whole picture', 'Seluruh lukisan'), function () { rt.fitToggle(); });
  if (document.documentElement.classList.contains('xs-canturn')) add(svg(IC.side), L('Turn sideways', 'Pusing melintang'), function () { XS.comfort.set('side', XS.comfort.get('side') === '1' ? 'auto' : '1'); }, XS.comfort.get('side') === '1');
  add(svg(IC.set), L('Settings', 'Tetapan'), function () { XS.comfort.open(); }); box.appendChild(g); }

/* ---------- the end of a show: the camera goes back to where it was, and a small card offers the next one ---------- */
var card = null, cur = null, back = 0, cardT = 0, was = null;
function end(a) { if (card) { card.remove(); card = null; } if (!a || !rt.S) return; var S = rt.S, l = S.actions.filter(function (q) { return !q.toggle && q.duration >= 12; }), i = l.indexOf(a), n = l.length > 1 ? l[(i + 1) % l.length] : null; card = el('div', 'xs-chip'); card.id = 'xs-end'; card.appendChild(el('span', null, L('The end', 'Tamat')));
  function b(t, on) { var e = el('button', 'xs-btn', t); e.type = 'button'; e.onclick = on; card.appendChild(e); } b(L('Again', 'Sekali lagi'), function () { end(null); back = 0; a.readyAt = 0; S.fire(a.id); }); if (n) b(L('Next: ', 'Seterusnya: ') + T(n.label), function () { end(null); back = 0; n.readyAt = 0; S.fire(n.id); });
  viewer.appendChild(card); cardT = Date.now() + 11000; }
function busy() { return rt.gaming || rt.follow || rt.tourIdx >= 0 || rt.openHotspot || (XS.story && XS.story.Z && XS.story.Z.on) || (XS.quiz && XS.quiz.on && XS.quiz.on()) || (XS.comfort.autoState && XS.comfort.autoState.on) || (XS.game && XS.game.G.on); }
function watch() { var S = rt.S; if (!S) return; var a = rt.showing && rt.showing();
  if (a) { if (card) end(null); if (cur !== a) { cur = a; back = 0; } a._cam = rt._actCam || a._cam && a._camN === a.count; a._camN = a.count; was = rt._before; }
  else if (cur) { var c = cur, t = S.t - c.t0; cur = null; if (c.p >= 1 && t < c.duration + 1.5 && !busy()) { end(c); if (c.camera && !(rt._actCamOff && rt._actCamOff[c.id] === c.count) && !rt.dragging) back = Date.now() + 1100; } }
  if (back && Date.now() > back) { back = 0; if (!busy() && !(rt.showing && rt.showing()) && !rt.cam.fly && !rt.dragging) { if (was && was.px) rt.flyTo(was.x, was.y, was.px, 2.2); else rt.home(false); } }
  if (card && (Date.now() > cardT || busy())) end(null); }

/* ---------- a copy of one's progress ---------- */
function keys() { var o = {}, i, k; try { for (i = 0; i < localStorage.length; i++) { k = localStorage.key(i); if (/^lc-/.test(k)) o[k] = localStorage.getItem(k); } } catch (e) {} return o; }
function pack(o) { var s = JSON.stringify(o), plain = function () { return 'CW1:' + btoa(unescape(encodeURIComponent(s))); }; if (!window.CompressionStream) return Promise.resolve(plain());
  return new Response(new Blob([s]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer().then(function (b) { var u = new Uint8Array(b), t = '', i; for (i = 0; i < u.length; i++) t += String.fromCharCode(u[i]); return 'CW2:' + btoa(t); }, plain); }
function unpack(s) { s = String(s).trim(); if (s.charAt(0) === '{') return Promise.resolve().then(function () { return JSON.parse(s); }); var k = s.slice(0, 4), b = s.slice(4).replace(/\s+/g, '');
  return Promise.resolve().then(function () { if (k === 'CW1:') return JSON.parse(decodeURIComponent(escape(atob(b)))); if (k !== 'CW2:' || !window.DecompressionStream) throw new Error('not a copy'); var t = atob(b), u = new Uint8Array(t.length), i; for (i = 0; i < t.length; i++) u[i] = t.charCodeAt(i); return new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text().then(JSON.parse); }); }
/* nothing is ever lost: what is here and what is in the copy are laid together, the higher number wins */
function join(a, b) { if (b == null) return a; if (a == null) return b; if (typeof a === 'number' && typeof b === 'number') return Math.max(a, b); if (Array.isArray(a) && Array.isArray(b)) { var o = a.slice(); b.forEach(function (x) { if (o.indexOf(x) < 0 && typeof x !== 'object') o.push(x); }); return b.length > o.length ? b : o; } if (typeof a === 'object' && typeof b === 'object') { var r = {}, k; for (k in a) r[k] = a[k]; for (k in b) if (k !== '__proto__') r[k] = join(a[k], b[k]); return r; } return b; }
A.join = join;
function restore(o) { if (!o || o.app !== 'cutaway-world' || !o.keys || typeof o.keys !== 'object') throw new Error('not a copy'); Object.keys(o.keys).forEach(function (k) { if (!/^lc-[a-z0-9-]+$/.test(k) || typeof o.keys[k] !== 'string') return; var a = localStorage.getItem(k), b = o.keys[k], v = b; try { var pa = JSON.parse(a), pb = JSON.parse(b); if (pa && pb && typeof pa === 'object' && typeof pb === 'object') v = JSON.stringify(join(pa, pb)); } catch (e) {} localStorage.setItem(k, v); });
  return XS.colour && XS.colour.putAll && Array.isArray(o.pages) ? XS.colour.putAll(o.pages) : null; }
A.bundle = function () { return { app: 'cutaway-world', v: 1, date: new Date().toISOString(), keys: keys() }; }; A.pack = pack; A.unpack = unpack; A.restore = restore;
function say(t) { $('xs-bk-msg').textContent = t; }
function backup() { if (!$('xs-bk-save')) return;
  $('xs-bk-save').onclick = function () { var o = A.bundle(); (XS.colour && XS.colour.all ? XS.colour.all().catch(function () { return []; }) : Promise.resolve([])).then(function (l) { o.pages = l; var name = 'cutaway-world-' + o.date.slice(0, 10) + '.json', bl = new Blob([JSON.stringify(o)], { type: 'application/json' }), f = null; try { f = new File([bl], name, { type: 'application/json' }); } catch (e) {}
      if (f && navigator.canShare && navigator.canShare({ files: [f] }) && window.matchMedia('(pointer: coarse)').matches) return navigator.share({ files: [f], title: name }).then(function () { say(L('Saved. Keep the file somewhere safe.', 'Disimpan. Simpan fail itu di tempat yang selamat.')); }, function () {});
      var a = el('a'); a.href = URL.createObjectURL(bl); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000); say(L('The file is in your downloads: ', 'Fail ada dalam muat turun anda: ') + name); }); };
  $('xs-bk-code').onclick = function () { pack(A.bundle()).then(function (s) { var ok = function () { say(L('Copied. Paste it into a message to yourself. Coloured pages are only in the file, not in the text.', 'Disalin. Tampal dalam mesej kepada diri sendiri. Halaman warna hanya ada dalam fail, bukan dalam teks.')); }, no = function () { $('xs-bk-in').hidden = false; $('xs-bk-t').value = s; $('xs-bk-t').select(); say(L('Copy this text and keep it.', 'Salin teks ini dan simpan.')); }; if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(s).then(ok, no); else no(); }); };
  $('xs-bk-load').onclick = function () { var i = $('xs-bk-in'); i.hidden = !i.hidden; if (!i.hidden) { $('xs-bk-t').value = ''; $('xs-bk-t').placeholder = L('Paste the text here', 'Tampal teks di sini'); } };
  function bring(s) { unpack(s).then(restore).then(function () { say(L('Everything is back. One moment…', 'Semuanya sudah kembali. Sekejap…')); setTimeout(function () { location.reload(); }, 900); }).catch(function () { say(L('That is not a copy from Cutaway World. Nothing was changed.', 'Itu bukan salinan daripada Cutaway World. Tiada apa-apa yang diubah.')); }); }
  $('xs-bk-go').onclick = function () { bring($('xs-bk-t').value); }; $('xs-bk-file').onclick = function () { $('xs-bk-f').click(); }; $('xs-bk-f').onchange = function () { var f = this.files[0]; this.value = ''; if (f) f.text().then(bring); }; }

/* ---------- picture quality ---------- */
function quality() { var q = XS.comfort.get('quality'), touch = rt.touch || !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches); rt.autoQuality = q === 'auto'; rt.dprFix = q === 'high' ? 3 : q === 'light' ? 1 : 0; rt.maxCanvasPx = touch ? q === 'high' ? 5.2e6 : 2.6e6 : 0; if (rt.sprites) rt.sprites.tol = q === 'light' ? 1.1 : 0.5; if (rt.canvas) { rt.resize(); if (rt.S) { rt.S.staticVersion++; rt.S.redrawBackground(); } } }
var fr = 0, frT = performance.now();
function fps() { fr++; var n = performance.now(); if (n - frT < 1000) return; A.fps = Math.round(fr * 1000 / (n - frT)); fr = 0; frT = n; var s = $('xs-set'); if (s && !s.hidden) $('xs-set-fps').textContent = T('Automatic lowers the sharpness by itself when the pictures get slow. Light is best for older phones.') + ' ' + L('Now: ' + A.fps + ' pictures a second.', 'Sekarang: ' + A.fps + ' gambar sesaat.'); }

/* a long name gets smaller letters before it is cut */
function title() { var h = $('xs-title'); h.style.fontSize = ''; for (var s = 20; s >= 14 && h.scrollWidth > h.clientWidth + 1; s--) h.style.fontSize = s + 'px'; }

A.init = function () { viewer = $('xs-viewer'); box = $('xs-more'); btn = $('xs-btn-more'); if (!viewer || !box) return;
  btn.onclick = function (e) { e.stopPropagation(); show(box.hidden); };
  document.addEventListener('pointerdown', function (e) { if (!box.hidden && !box.contains(e.target) && !btn.contains(e.target)) show(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !box.hidden) { show(false); e.stopImmediatePropagation(); } }, true);
  var ui = rt.ui, os = ui.onScene, of = ui.onFrame, oc = rt.close, or = ui.relang;
  ui.onScene = function (S) { end(null); cur = null; back = 0; show(false); os(S); setTimeout(title, 60); /* the hint is for newcomers: three times, then the picture has the room */ var n = 0; try { n = +localStorage.getItem('lc-hint') || 0; localStorage.setItem('lc-hint', n + 1); } catch (e) {} if (n >= 3) $('xs-hint').classList.add('xs-gone'); };
  ui.onFrame = function (S, dt) { of(S, dt); watch(); fps(); }; rt.close = function () { end(null); cur = null; oc(); }; ui.relang = function (m) { or(m); end(null); if (!box.hidden) paint(); setTimeout(title, 60); };
  window.addEventListener('resize', function () { setTimeout(title, 80); }); XS.comfort.on(function (k) { if (k === 'quality') quality(); }); quality(); backup(); };
})();
