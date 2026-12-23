/* Cutaway World as an app: keeps every file on the device (sw.js), offers "Add to Home Screen", and says when it is ready to use without internet. */
(function () {
'use strict';
var XS = window.XS, T = XS.tr, nav = navigator, ua = nav.userAgent || '';
var standalone = window.matchMedia('(display-mode: standalone)').matches || nav.standalone === true;
var ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && nav.maxTouchPoints > 1), android = /Android/.test(ua);
var box = document.getElementById('bd-install'), go = document.getElementById('bd-go'), no = document.getElementById('bd-no'), how = document.getElementById('bd-how'), line = document.getElementById('bd-offline');
var ask = null, state = '', HIDE = 'bd-install-hidden';
function hidden() { try { return localStorage.getItem(HIDE) === '1'; } catch (e) { return false; } }
function draw() {
  box.hidden = standalone || hidden() || !(ask || ios || android);
  go.hidden = !ask; how.hidden = !!ask;
  how.textContent = T(ios ? 'On iPhone: open this page in Safari, tap the Share button, then “Add to Home Screen”.' : 'In your browser menu, choose “Add to Home Screen” or “Install app”.');
  line.textContent = state === 'ready' ? '✓ ' + T('Ready to use without internet') : state ? T('Saving for use without internet…') + ' ' + state : '';
}
window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); ask = e; draw(); });
window.addEventListener('appinstalled', function () { standalone = true; draw(); });
go.addEventListener('click', function () { if (!ask) return; ask.prompt(); ask.userChoice.then(function () { ask = null; draw(); }); });
no.addEventListener('click', function () { try { localStorage.setItem(HIDE, '1'); } catch (e) {} draw(); if (!hidden()) box.hidden = true; });
Array.prototype.forEach.call(document.querySelectorAll('[data-lang]'), function (b) { b.addEventListener('click', function () { setTimeout(draw, 60); }); });
if ('serviceWorker' in nav && window.isSecureContext) {
  nav.serviceWorker.addEventListener('message', function (e) { var d = e.data || {}; if (d.bd === 'progress') { state = d.done >= d.all ? 'ready' : d.done + ' / ' + d.all; draw(); } });
  /* start after the first screen is drawn, so that opening the page stays quick */
  window.addEventListener('load', function () { setTimeout(function () {
    nav.serviceWorker.register('sw.js').then(function (r) { watch(r); return nav.serviceWorker.ready; }).then(function (r) { if (r.active) r.active.postMessage({ bd: 'fill' }); if (nav.storage && nav.storage.persist && standalone) nav.storage.persist().catch(function () {}); }).catch(function () {});
  }, 1200); });
}
draw();

/* a new version: the browser fetches it by itself and keeps it waiting; here the visitor is asked, and one press puts it on */
var reg = null, bar = null, going = false, lastLook = Date.now(), msg = document.getElementById('xs-set-msg'), look = document.getElementById('xs-set-upd');
function say(t) { if (msg) msg.textContent = t ? T(t) : ''; }
function put() { if (!reg || !reg.waiting) return; going = true; reg.waiting.postMessage({ bd: 'go' }); }
function ready() { say('A new version is ready'); if (look) { look.textContent = T('Update now'); look.onclick = put; look.hidden = false; } if (bar) return;
  bar = document.createElement('div'); bar.id = 'bd-new'; bar.className = 'xs-cardbox'; bar.setAttribute('role', 'status'); var d = document.createElement('div'), b = document.createElement('b'), u = document.createElement('ul'); b.textContent = T('A new version is ready'); b.style.fontWeight = 400; d.appendChild(b); d.appendChild(u); bar.appendChild(d);
  [['Update now', put], ['Later', function () { bar.remove(); }]].forEach(function (q) { var x = document.createElement('button'); x.type = 'button'; x.className = 'xs-btn'; x.textContent = T(q[0]); x.onclick = q[1]; bar.appendChild(x); }); document.body.appendChild(bar);
  fetch('version.json', { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (v) { b.textContent = T('A new version is ready') + ': ' + v.n; (v[XS.lang] || v.en || []).slice(0, 4).forEach(function (t) { var li = document.createElement('li'); li.textContent = t; u.appendChild(li); }); }).catch(function () {}); }
function watch(r) { reg = r; if (look) { look.hidden = false; look.onclick = search; } if (r.waiting && nav.serviceWorker.controller) ready();
  r.addEventListener('updatefound', function () { var w = r.installing; if (w) w.addEventListener('statechange', function () { if (w.state === 'installed' && nav.serviceWorker.controller) ready(); }); }); }
function search() { say('Looking…'); lastLook = Date.now(); reg.update().then(function (r) { if (r && (r.waiting || r.installing)) { if (r.waiting) ready(); } else say('You have the newest version.'); }).catch(function () { say('No connection. Try again later.'); }); }
if ('serviceWorker' in nav) nav.serviceWorker.addEventListener('controllerchange', function () { if (going) { going = false; location.reload(); } });
document.addEventListener('visibilitychange', function () { if (!document.hidden && reg && Date.now() - lastLook > 18e5) { lastLook = Date.now(); reg.update().catch(function () {}); } });
})();
