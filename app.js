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
    nav.serviceWorker.register('sw.js').then(function () { return nav.serviceWorker.ready; }).then(function (r) { if (r.active) r.active.postMessage({ bd: 'fill' }); if (nav.storage && nav.storage.persist && standalone) nav.storage.persist().catch(function () {}); }).catch(function () {});
  }, 1200); });
}
draw();
})();
