/* Cutaway World: light that falls through windows and openings, with dust dancing in it. [x, y of the opening, its width, length of the beam, slant (0 = straight down, + to the right),
   how much wider at the end, strength, colours of stained glass]. By day only; gone under clouds, golden when the sun is low. */
(function () {
'use strict';
var XS = window.XS, rt = XS.rt, max = Math.max, min = Math.min, sin = Math.sin, cos = Math.cos, V = XS.light = {};
var RED = '214,74,62', BLU = '70,110,214', GOL = '244,196,84', GRN = '92,170,110';
var B = V.beams = {
  baths: [[74.9, 7.4, 1, 7.4, .2, 1.8, 1], [86.9, 7.3, 1.1, 7, .22, 1.7, .9], [90.7, 5.4, .8, 7.6, .82, 1.8, .8]],
  cathedral: [[66.5, 30, 3.4, 33, .42, 1.5, .9, [RED, GOL, BLU]], [77.4, 31, 4.6, 32, .34, 1.5, .8, [BLU, RED, GOL]], [86.6, 30, 3.4, 33, .42, 1.5, .9, [BLU, RED, GRN]], [93.6, 30, 3.4, 33, .42, 1.5, .9, [GRN, GOL, RED]], [100.6, 30, 3.4, 33, .42, 1.5, .9, [GRN, RED, GOL]], [107.4, 30, 3.4, 33, .42, 1.5, .9, [BLU, GOL, RED]]],
  globe: [[4.4, 13, 8, 13.6, .3, 1.2, .55]], underground: [[124.2, -.1, 2.3, 9.4, .86, 1.9, 1.25], [146.4, -.1, 2.3, 9.4, -.86, 1.9, 1.25]],
  tower: [[108, 25.4, 2.6, 8.6, .32, 1.6, .9], [104.4, 13.4, .8, 6, .7, 2, .6]], pisa: [[30, 18.4, 2.2, 19, .3, 1.7, .9], [26.5, 13.4, 1.2, 14, .3, 1.8, .7], [33.6, 13.4, 1.2, 14, .3, 1.8, .7]],
  ranikivav: [[4.6, .2, 5, 27, .1, 1.1, .6], [18.8, .2, 7, 22, .12, 1.1, .6], [34, .2, 8, 16, .12, 1.1, .6], [48, .2, 6, 9, .12, 1.1, .5]], colosseum: [[-6, 47, 30, 47, .2, 1.15, .42]]
};
var k = 0;
V.draw = function (S, c, dt) { var L = B[S.id], i, j; if (!L || S.keep && S.keep.yr != null && S.touchMap && S.touchMap.tahun || rt.gaming && XS.colour && XS.colour.on) return; var W = XS.weather, cloud = W && W.k > 0 && /rain|storm|snow|fog|sand/.test(W.kind) ? W.k : 0, n = S.tod ? S.tod.n : 0, u = S.tod ? S.tod.u : 0, a = (1 - n) * (1 - cloud); if (S.id === 'pisa' && S.state && S.state.E < 3.4) a = 0; if (S.id === 'colosseum' && S.actionRunning && !S.actionRunning('velarium')) a *= .6; k = a; if (a < .03) return;
  var px = rt.cam.px, dpr = rt.dpr, X = function (x) { return (x - rt.cam.x) * px + rt.W / 2; }, Y = function (y) { return rt.H / 2 - (y - rt.cam.y) * px; }, t = S.t, warm = u > .2 ? '255,206,130' : '255,243,206';
  c.save(); c.setTransform(dpr, 0, 0, dpr, 0, 0); c.globalCompositeOperation = 'screen'; for (i = 0; i < L.length; i++) { var q = L[i], ln = q[3] * px, w = q[2] * px, x = X(q[0]), y = Y(q[1]); if (ln < 24 || x + ln < 0 || x - ln > rt.W || y > rt.H || y + ln < 0) continue; var dk = !q[7] && !/tower|pisa|rani|globe/.test(S.id); c.globalCompositeOperation = dk ? 'screen' : 'source-over'; var st = q[6] * a * (.88 + .12 * sin(t * .5 + i * 2)), cs = q[7] || [dk ? warm : u > .2 ? '255,190,110' : '255,226,140'], m = cs.length;
    c.save(); c.translate(x, y); c.transform(1, 0, Math.tan(q[4]), 1, 0, 0); var h = ln * cos(q[4]); for (j = 0; j < m; j++) { var x0 = -w / 2 + w * j / m, x1 = x0 + w / m, f = q[5], g = c.createLinearGradient(0, 0, 0, h), col = cs[j], A = (m > 1 ? .42 : dk ? .5 : .44) * st; g.addColorStop(0, 'rgba(' + col + ',' + A.toFixed(3) + ')'); g.addColorStop(.6, 'rgba(' + col + ',' + (A * .5).toFixed(3) + ')'); g.addColorStop(1, 'rgba(' + col + ',0)'); c.fillStyle = g; for (var e = 0; e < 3; e++) { var s = e * w * .06; c.globalAlpha = e ? .3 : .55; c.beginPath(); c.moveTo(x0 - (j ? 0 : s), 0); c.lineTo(x1 + (j < m - 1 ? 0 : s), 0); c.lineTo(x1 * f + (j < m - 1 ? 0 : s * 2), h); c.lineTo(x0 * f - (j ? 0 : s * 2), h); c.closePath(); c.fill(); } }
    /* dust */ if (ln > 90) { var N = min(46, Math.round(ln * w * f / 2600) + 8); c.globalAlpha = 1; for (j = 0; j < N; j++) { var a1 = Math.abs(sin(j * 12.9 + i) * 43758.5) % 1, a2 = Math.abs(sin(j * 78.2 + i * 3) * 24634.6) % 1, v = (a1 + t * (.008 + .012 * a2)) % 1, xx = (a2 - .5) * w * (1 + (f - 1) * v) * .94 + sin(t * .7 + j) * 4, tw = .35 + .65 * Math.abs(sin(t * (.8 + a1) + j * 2)); c.fillStyle = 'rgba(255,250,228,' + (.85 * st * tw * sin(Math.PI * v)).toFixed(3) + ')'; c.beginPath(); c.arc(xx, v * h, .7 + 1.1 * a1, 0, 6.3); c.fill(); } } c.restore(); }
  c.restore(); };
})();
