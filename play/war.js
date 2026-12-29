/* Cutaway World 5.6: before the first picture of a war one is asked whether blood may be drawn. Until then, and if one does not answer, there is none.
   XS.comfort 'blood' = '' (not asked) | '0' | '1'. People fall either way; only the red is missing. */
(function () { 'use strict';
var XS = window.XS, rt = XS.rt, W = XS.war = { scenes: { korea: 1, baghdad: 1, dday: 1 } }, box = null, was = null;
function L(en, ms) { return XS.lang === 'en' ? en : ms; }
function el(t, c, s) { var e = document.createElement(t); if (c) e.className = c; if (s != null) e.textContent = s; return e; }
function btn(s, c, f) { var b = el('button', 'xs-btn ' + (c || ''), s); b.type = 'button'; b.onclick = f; return b; }
function pick(v) { XS.comfort.set('blood', v); W.hide(); }
function paint() { box.textContent = ''; var c = el('div', 'xs-war-c xs-cardbox'), r = el('div', 'xs-war-r'); c.setAttribute('role', 'dialog'); c.setAttribute('aria-modal', 'true'); c.setAttribute('aria-labelledby', 'xs-war-h');
  var h = el('h2', '', L('This picture is about a war', 'Gambar ini tentang perang')); h.id = 'xs-war-h'; c.appendChild(h);
  c.appendChild(el('p', '', L('It shows what really happened. People are hurt and die here, on every side. There are no points for shooting anybody.', 'Ia menunjukkan apa yang benar-benar berlaku. Orang cedera dan mati di sini, di semua pihak. Tiada mata diberi untuk menembak sesiapa.')));
  c.appendChild(el('p', '', L('Shall blood be drawn as well?', 'Mahukah darah dilukis juga?')));
  r.appendChild(btn(L('Without blood', 'Tanpa darah'), 'xs-war-1', function () { pick('0'); })); r.appendChild(btn(L('With blood', 'Dengan darah'), '', function () { pick('1'); })); r.appendChild(btn(L('Go back', 'Kembali'), '', function () { W.hide(); rt.close ? location.hash = '' : 0; })); c.appendChild(r);
  c.appendChild(el('small', '', L('You can change this at any time in Settings.', 'Anda boleh menukarnya pada bila-bila masa di Tetapan.'))); box.appendChild(c); }
W.show = function () { if (!box) { box = el('div'); box.id = 'xs-war'; document.body.appendChild(box); box.addEventListener('keydown', function (e) { if (e.key === 'Escape') pick('0'); e.stopPropagation(); }); } was = document.activeElement; paint(); box.hidden = false; box.querySelector('.xs-war-1').focus({ preventScroll: true }); };
W.hide = function () { if (box) box.hidden = true; if (was && was.focus) was.focus({ preventScroll: true }); };
W.init = function () { var ui = rt.ui, os = ui.onScene, or = ui.relang; ui.onScene = function (S) { os(S); if (W.scenes[S.id] && XS.comfort.get('blood') === '') W.show(); else if (box && !box.hidden) W.hide(); };
  ui.relang = function (m) { or(m); if (box && !box.hidden) paint(); }; XS.comfort.on(function (k) { if (k === 'blood' && rt.S && W.scenes[rt.S.id]) { rt.S.staticVersion++; rt.S.redrawBackground(); } }); };
})();
