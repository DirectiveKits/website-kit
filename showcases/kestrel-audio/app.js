/* Kestrel Acoustics K-01. Vanilla, no dependencies, no network.
   Everything on the page works without this file; it adds the hero wave field,
   the header edge and the dispersion explorer's axis switch. */
(function () {
  "use strict";
  var doc = document;
  var calm = window.matchMedia("(prefers-reduced-motion: reduce)");
  doc.documentElement.classList.add("js");

  /*model*/
  // Per listening axis: [HF tilt dB/octave above the crossover, ripple, room influence]
  var AXES = { "0": [0, 0.25, 0], "30": [0.9, 0.35, 0.5], "60": [2.1, 0.7, 1] };
  var G = { l: 56, r: 624, t: 24, b: 352 };
  function bell(l, c, w) { var d = l - Math.log(c); return Math.exp(-d * d / w); }
  function resp(f, p) {
    var l = Math.log(f);
    var d = -10 * Math.log10(1 + Math.pow(34 / f, 4)) - 10 * Math.log10(1 + Math.pow(f / 28000, 4));
    d -= p[0] * Math.max(0, Math.log2(f / 1900));
    d += p[1] * (Math.sin(l * 9) + 0.5 * Math.sin(l * 23 + 1));
    d += p[2] * (2.2 * bell(l, 90, 0.5) - 2.6 * bell(l, 230, 0.3));
    return d;
  }
  function X(f) { return G.l + Math.log10(f / 20) / 3 * (G.r - G.l); }
  function Y(d) { return G.t + (10 - d) / 20 * (G.b - G.t); }
  function curve(p) {
    var s = "", i, f, d;
    for (i = 0; i <= 96; i++) {
      f = 20 * Math.pow(1000, i / 96);
      d = Math.max(-9.8, Math.min(9.8, resp(f, p)));
      s += (i ? "L" : "M") + X(f).toFixed(1) + " " + Y(d).toFixed(1);
    }
    return s;
  }
  /*end*/

  /* Header edge: a touch more glass once the page has moved. */
  var mast = doc.querySelector(".mast");
  function edge() { if (mast) mast.classList.toggle("is-moved", window.scrollY > 8); }
  edge();
  window.addEventListener("scroll", edge, { passive: true });

  /* Hero: standing-wave ribbons. Pauses off screen, in a hidden tab, and for reduced motion. */
  var cv = doc.getElementById("field");
  if (cv && cv.getContext) {
    var hero = cv.parentNode, ctx = cv.getContext("2d");
    var w = 0, h = 0, raf = 0, run = false, seen = true, sp = 0;
    var ptr = { x: 0.6, y: 0.5, a: 0, tx: 0.6, ty: 0.5, ta: 0 };
    var LINES = 11;

    var size = function () {
      var r = cv.getBoundingClientRect(), k = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      cv.width = Math.round(w * k); cv.height = Math.round(h * k);
      ctx.setTransform(k, 0, 0, k, 0, 0);
      if (!run) draw(0);
    };

    var draw = function (t) {
      var i, x, nx, y0, y, dx, dy, amp, ph;
      ptr.x += (ptr.tx - ptr.x) * 0.08; ptr.y += (ptr.ty - ptr.y) * 0.08; ptr.a += (ptr.ta - ptr.a) * 0.06;
      ctx.clearRect(0, 0, w, h);
      ctx.lineWidth = 1.25;
      for (i = 0; i < LINES; i++) {
        y0 = h * (0.2 + 0.62 * i / (LINES - 1));
        amp = 10 + 9 * Math.sin(i * 1.7);
        ph = Math.cos(t * 0.0006 + i * 0.45);
        ctx.strokeStyle = i % 3 === 0 ? "rgba(229,155,76,0.55)" : "rgba(168,176,190," + (0.16 + 0.04 * (i % 2)) + ")";
        ctx.beginPath();
        for (x = 0; x <= w + 6; x += 6) {
          nx = x / w;
          dx = (nx - ptr.x) * (w / h); dy = y0 / h - ptr.y;
          y = y0 + Math.sin(nx * Math.PI * (3 + i * 0.17) + sp * 3) * ph * amp * (0.35 + nx)
            + ptr.a * Math.exp(-(dx * dx + dy * dy) * 16) * 38 * Math.sin(nx * 18 - t * 0.002);
          if (x) ctx.lineTo(x, y); else ctx.moveTo(x, y);
        }
        ctx.stroke();
      }
    };

    var tick = function (t) { if (!run) return; draw(t); raf = requestAnimationFrame(tick); };
    var sync = function () {
      var go = seen && !doc.hidden && !calm.matches;
      if (go && !run) { run = true; raf = requestAnimationFrame(tick); }
      else if (!go && run) { run = false; cancelAnimationFrame(raf); }
      if (!go) draw(0);
    };

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (e) { seen = e[0].isIntersecting; sync(); }).observe(hero);
    }
    doc.addEventListener("visibilitychange", sync);
    if (calm.addEventListener) calm.addEventListener("change", sync);
    window.addEventListener("resize", size);
    window.addEventListener("scroll", function () { sp = Math.min(window.scrollY / window.innerHeight, 1.5); }, { passive: true });
    hero.addEventListener("pointermove", function (e) {
      var r = hero.getBoundingClientRect();
      ptr.tx = (e.clientX - r.left) / r.width; ptr.ty = (e.clientY - r.top) / r.height; ptr.ta = 1;
    });
    hero.addEventListener("pointerleave", function () { ptr.ta = 0; });
    size();
    sync();
  }

  /* Dispersion explorer: switch listening axis, tween the curve, update readouts. */
  var box = doc.getElementById("explorer");
  if (box) {
    var line = box.querySelector(".fr-line"), area = box.querySelector(".fr-area");
    var desc = box.querySelector(".fr-desc"), cap = box.querySelector(".fr-cap");
    var pills = box.querySelectorAll(".seg button");
    var cur = AXES["0"].slice(), job = 0;
    box.querySelector(".seg").hidden = false;
    var READ = {
      "0": { flat: "±1.2 dB", phase: "4°", di: "6.2 dB", sweet: "1.4 m",
        text: "On axis the response holds within 1.2 dB from 34 Hz to 28 kHz." },
      "30": { flat: "±2.0 dB", phase: "9°", di: "6.4 dB", sweet: "2.2 m",
        text: "Thirty degrees off axis the top octave eases down by about three decibels and the balance stays intact." },
      "60": { flat: "±4.3 dB", phase: "22°", di: "6.9 dB", sweet: "3.1 m",
        text: "Sixty degrees off axis the top end falls gently while the room adds its own low-frequency lift and dip." }
    };
    var paint = function (p) {
      var d = curve(p);
      line.setAttribute("d", d);
      area.setAttribute("d", d + "L" + G.r + " " + G.b + "L" + G.l + " " + G.b + "Z");
    };
    var show = function (k) {
      var r = READ[k], key;
      for (key in r) {
        var el = box.querySelector("[data-r='" + key + "']");
        if (el) el.textContent = r[key];
      }
      desc.textContent = r.text;
      cap.textContent = r.text;
    };
    var go = function (k) {
      var from = cur.slice(), to = AXES[k], t0 = 0, id = ++job;
      Array.prototype.forEach.call(pills, function (b) {
        b.setAttribute("aria-pressed", b.getAttribute("data-axis") === k ? "true" : "false");
      });
      show(k);
      if (calm.matches) { cur = to.slice(); paint(cur); return; }
      var step = function (t) {
        if (id !== job) return;
        if (!t0) t0 = t;
        var u = Math.min((t - t0) / 650, 1), e = 1 - Math.pow(1 - u, 3), i;
        for (i = 0; i < 3; i++) cur[i] = from[i] + (to[i] - from[i]) * e;
        paint(cur);
        if (u < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    paint(cur); // swap the hand-drawn fallback for the modelled on-axis curve
    Array.prototype.forEach.call(pills, function (b) {
      b.addEventListener("click", function () { go(b.getAttribute("data-axis")); });
    });
    box.querySelector(".seg").addEventListener("keydown", function (e) {
      var n = Array.prototype.indexOf.call(pills, doc.activeElement), m;
      if (n < 0) return;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") m = (n + 1) % pills.length;
      else if (e.key === "ArrowLeft" || e.key === "ArrowUp") m = (n + pills.length - 1) % pills.length;
      else return;
      e.preventDefault(); pills[m].focus(); pills[m].click();
    });
  }
})();
