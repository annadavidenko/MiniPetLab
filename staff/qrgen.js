/* MiniPetLab offline QR encoder (byte mode, error correction M, versions 1–15).
   Runs fully in the browser. No network, no libraries. Returns an SVG string.
   Algorithm follows the public QR Code specification (ISO/IEC 18004). */
(function (root) {
  "use strict";
  var ECC = [-1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24];
  var NB = [-1, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10];

  function rawModules(v) {
    var r = (16 * v + 128) * v + 64;
    if (v >= 2) { var n = Math.floor(v / 7) + 2; r -= (25 * n - 10) * n - 55; if (v >= 7) r -= 36; }
    return r;
  }
  function dataCw(v) { return Math.floor(rawModules(v) / 8) - ECC[v] * NB[v]; }

  function gfMul(x, y) {
    var z = 0;
    for (var i = 7; i >= 0; i--) { z = (z << 1) ^ ((z >>> 7) * 0x11D); z ^= ((y >>> i) & 1) * x; }
    return z & 0xFF;
  }
  function rsDivisor(deg) {
    var r = []; for (var i = 0; i < deg - 1; i++) r.push(0); r.push(1);
    var root = 1;
    for (var i2 = 0; i2 < deg; i2++) {
      for (var j = 0; j < r.length; j++) { r[j] = gfMul(r[j], root); if (j + 1 < r.length) r[j] ^= r[j + 1]; }
      root = gfMul(root, 0x02);
    }
    return r;
  }
  function rsRem(data, div) {
    var r = div.map(function () { return 0; });
    data.forEach(function (b) {
      var f = b ^ r.shift(); r.push(0);
      div.forEach(function (c, i) { r[i] ^= gfMul(c, f); });
    });
    return r;
  }
  function utf8(s) {
    var out = [], e = unescape(encodeURIComponent(s));
    for (var i = 0; i < e.length; i++) out.push(e.charCodeAt(i));
    return out;
  }

  function encode(text) {
    var bytes = utf8(text), v;
    for (v = 1; v <= 15; v++) {
      var cc = v < 10 ? 8 : 16;
      if (4 + cc + bytes.length * 8 <= dataCw(v) * 8) break;
    }
    if (v > 15) throw new Error("QR payload too long");
    var cap = dataCw(v) * 8, bits = [];
    function put(val, len) { for (var i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1); }
    put(4, 4); put(bytes.length, v < 10 ? 8 : 16);
    bytes.forEach(function (b) { put(b, 8); });
    put(0, Math.min(4, cap - bits.length));
    put(0, (8 - bits.length % 8) % 8);
    for (var pad = 0xEC; bits.length < cap; pad ^= 0xEC ^ 0x11) put(pad, 8);
    var data = [];
    for (var i = 0; i < bits.length; i += 8) { var x = 0; for (var k = 0; k < 8; k++) x = (x << 1) | bits[i + k]; data.push(x); }

    // split into blocks, add error correction, interleave
    var nb = NB[v], ecl = ECC[v], raw = Math.floor(rawModules(v) / 8);
    var nShort = nb - raw % nb, shortLen = Math.floor(raw / nb);
    var div = rsDivisor(ecl), blocks = [], p = 0;
    for (var b = 0; b < nb; b++) {
      var dl = shortLen - ecl + (b < nShort ? 0 : 1);
      var d = data.slice(p, p + dl); p += dl;
      var e2 = rsRem(d, div);
      if (b < nShort) d.push(0);
      blocks.push(d.concat(e2));
    }
    var all = [];
    for (var c = 0; c < blocks[0].length; c++) {
      blocks.forEach(function (bl, bi) { if (c !== shortLen - ecl || bi >= nShort) all.push(bl[c]); });
    }

    var size = v * 4 + 17, M = [], F = [];
    for (var y = 0; y < size; y++) { M.push(new Array(size).fill(false)); F.push(new Array(size).fill(false)); }
    function set(x, y, on) { M[y][x] = on; F[y][x] = true; }
    for (var t = 0; t < size; t++) { set(6, t, t % 2 === 0); set(t, 6, t % 2 === 0); }
    function finder(cx, cy) {
      for (var dy = -4; dy <= 4; dy++) for (var dx = -4; dx <= 4; dx++) {
        var dist = Math.max(Math.abs(dx), Math.abs(dy)), xx = cx + dx, yy = cy + dy;
        if (xx >= 0 && xx < size && yy >= 0 && yy < size) set(xx, yy, dist !== 2 && dist !== 4);
      }
    }
    finder(3, 3); finder(size - 4, 3); finder(3, size - 4);
    var al = [];
    if (v > 1) {
      var na = Math.floor(v / 7) + 2, step = Math.floor((v * 8 + na * 3 + 5) / (na * 4 - 4)) * 2;
      al = [6]; for (var pos = size - 7; al.length < na; pos -= step) al.splice(1, 0, pos);
    }
    al.forEach(function (ay, i) {
      al.forEach(function (ax, j) {
        if ((i === 0 && j === 0) || (i === 0 && j === al.length - 1) || (i === al.length - 1 && j === 0)) return;
        for (var dy = -2; dy <= 2; dy++) for (var dx = -2; dx <= 2; dx++)
          set(ax + dx, ay + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
      });
    });
    function format(mask) {
      var d = (0 << 3) | mask, r = d; // ECC M = 00
      for (var i = 0; i < 10; i++) r = (r << 1) ^ ((r >>> 9) * 0x537);
      var bitsF = ((d << 10) | r) ^ 0x5412;
      function g(i) { return ((bitsF >>> i) & 1) !== 0; }
      for (var i2 = 0; i2 <= 5; i2++) set(8, i2, g(i2));
      set(8, 7, g(6)); set(8, 8, g(7)); set(7, 8, g(8));
      for (var i3 = 9; i3 < 15; i3++) set(14 - i3, 8, g(i3));
      for (var i4 = 0; i4 < 8; i4++) set(size - 1 - i4, 8, g(i4));
      for (var i5 = 8; i5 < 15; i5++) set(8, size - 15 + i5, g(i5));
      set(8, size - 8, true);
    }
    format(0);
    if (v >= 7) {
      var r = v;
      for (var i6 = 0; i6 < 12; i6++) r = (r << 1) ^ ((r >>> 11) * 0x1F25);
      var vb = (v << 12) | r;
      for (var i7 = 0; i7 < 18; i7++) {
        var bit = ((vb >>> i7) & 1) !== 0, a = size - 11 + i7 % 3, bb = Math.floor(i7 / 3);
        set(a, bb, bit); set(bb, a, bit);
      }
    }
    // place data
    var idx = 0;
    for (var right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (var vert = 0; vert < size; vert++) for (var jj = 0; jj < 2; jj++) {
        var xx = right - jj, up = ((right + 1) & 2) === 0, yy = up ? size - 1 - vert : vert;
        if (!F[yy][xx] && idx < all.length * 8) { M[yy][xx] = ((all[idx >>> 3] >>> (7 - (idx & 7))) & 1) !== 0; idx++; }
      }
    }
    function applyMask(m) {
      for (var y2 = 0; y2 < size; y2++) for (var x2 = 0; x2 < size; x2++) {
        if (F[y2][x2]) continue;
        var inv;
        switch (m) {
          case 0: inv = (x2 + y2) % 2 === 0; break;
          case 1: inv = y2 % 2 === 0; break;
          case 2: inv = x2 % 3 === 0; break;
          case 3: inv = (x2 + y2) % 3 === 0; break;
          case 4: inv = (Math.floor(x2 / 3) + Math.floor(y2 / 2)) % 2 === 0; break;
          case 5: inv = x2 * y2 % 2 + x2 * y2 % 3 === 0; break;
          case 6: inv = (x2 * y2 % 2 + x2 * y2 % 3) % 2 === 0; break;
          default: inv = ((x2 + y2) % 2 + x2 * y2 % 3) % 2 === 0;
        }
        if (inv) M[y2][x2] = !M[y2][x2];
      }
    }
    function penalty() {
      var s = 0, run, col, y3, x3;
      for (y3 = 0; y3 < size; y3++) {
        run = 1; for (x3 = 1; x3 < size; x3++) { if (M[y3][x3] === M[y3][x3 - 1]) { run++; if (run === 5) s += 3; else if (run > 5) s++; } else run = 1; }
      }
      for (x3 = 0; x3 < size; x3++) {
        run = 1; for (y3 = 1; y3 < size; y3++) { if (M[y3][x3] === M[y3 - 1][x3]) { run++; if (run === 5) s += 3; else if (run > 5) s++; } else run = 1; }
      }
      for (y3 = 0; y3 < size - 1; y3++) for (x3 = 0; x3 < size - 1; x3++) {
        col = M[y3][x3]; if (col === M[y3][x3 + 1] && col === M[y3 + 1][x3] && col === M[y3 + 1][x3 + 1]) s += 3;
      }
      var pat = [true, false, true, true, true, false, true], dark = 0;
      function finderLike(get) {
        for (var i = 0; i + 7 <= size; i++) {
          var ok = true; for (var k = 0; k < 7 && ok; k++) if (get(i + k) !== pat[k]) ok = false;
          if (!ok) continue;
          var before = true, after = true;
          for (var q = 1; q <= 4; q++) { if (i - q >= 0 && get(i - q)) before = false; if (i + 6 + q < size && get(i + 6 + q)) after = false; }
          if (before || after) s += 40;
        }
      }
      for (y3 = 0; y3 < size; y3++) { (function (yy3) { finderLike(function (i) { return M[yy3][i]; }); })(y3); }
      for (x3 = 0; x3 < size; x3++) { (function (xx3) { finderLike(function (i) { return M[i][xx3]; }); })(x3); }
      for (y3 = 0; y3 < size; y3++) for (x3 = 0; x3 < size; x3++) if (M[y3][x3]) dark++;
      var total = size * size;
      s += Math.floor(Math.abs(dark * 20 - total * 10) / total) * 10;
      return s;
    }
    var best = 0, bestP = Infinity;
    for (var m = 0; m < 8; m++) {
      applyMask(m); format(m);
      var pp = penalty(); if (pp < bestP) { bestP = pp; best = m; }
      applyMask(m);
    }
    applyMask(best); format(best);
    return { size: size, version: v, modules: M };
  }

  function toSvg(text, label) {
    var q = encode(text), b = 2, n = q.size + b * 2, d = "";
    for (var y = 0; y < q.size; y++) for (var x = 0; x < q.size; x++)
      if (q.modules[y][x]) d += "M" + (x + b) + " " + (y + b) + "h1v1h-1z";
    var lab = String(label || "QR code: " + text).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + n + " " + n + '" role="img" aria-label="' + lab +
      '" shape-rendering="crispEdges"><rect width="' + n + '" height="' + n + '" fill="#fff"/><path d="' + d + '" fill="#000"/></svg>';
  }

  root.MPLQR = { encode: encode, svg: toSvg };
  if (typeof module !== "undefined") module.exports = root.MPLQR;
})(typeof window !== "undefined" ? window : globalThis);
