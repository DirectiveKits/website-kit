/* Kestrel Acoustics K-01. Vanilla, no dependencies, no network.
   Everything on the page works without this file; it adds the hero acoustic field,
   scroll reveals and parallax, and the dispersion analyzer (curves, scrubber, opt-in tone). */
(function () {
  "use strict";
  var doc = document, root = doc.documentElement;
  var calm = window.matchMedia("(prefers-reduced-motion: reduce)");
  var hasIO = "IntersectionObserver" in window;
  root.classList.add("js");

  // Translate the cabinet and face on the common depth axis of the drawing.
  // The text and exploded view stand alone when scripting is unavailable.
  var drawing = doc.getElementById("assembly-drawing");
  if (drawing) {
    const button = doc.querySelector("[data-assembly]");
    const status = doc.querySelector(".drawing .state");
    const tabs = doc.querySelectorAll("[data-select-part]");
    const pieces = drawing.querySelectorAll("[data-piece]");
    let assembled = false, drag;
    function position(n) {
      drawing.style.setProperty("--dx", (192 * n) + "px");
      drawing.style.setProperty("--dy", (-46 * n) + "px");
    }
    function assemble(active) {
      assembled = active;
      position(active ? 1 : 0);
      button.setAttribute("aria-pressed", String(active));
      button.textContent = active ? "Separate parts" : "Assemble monitor";
      status.textContent = active ? "Assembled" : "Exploded view";
      drawing.classList.toggle("closed", active);
    }
    function select(name) {
      assemble(false);
      tabs.forEach(tab => tab.setAttribute("aria-pressed", String(tab.dataset.selectPart === name)));
      pieces.forEach(part => part.classList.toggle("selected", part.dataset.piece === name));
      doc.querySelectorAll("[data-part-note]").forEach(note => note.hidden = note.dataset.partNote !== name);
    }
    tabs.forEach(tab => tab.addEventListener("click", () => select(tab.dataset.selectPart)));
    button.addEventListener("click", () => assemble(!assembled));
    drawing.addEventListener("pointerdown", e => {
      if (!e.isPrimary || e.button !== 0 || drag) return;
      drag = { id:e.pointerId, x:e.clientX, part:e.target.closest("[data-piece]"), amount:0 };
      drawing.setPointerCapture(e.pointerId);
    });
    drawing.addEventListener("pointermove", e => {
      if (!drag || drag.id !== e.pointerId) return;
      const distance = Math.abs(e.clientX - drag.x);
      if (distance < 5 && !drag.amount) return;
      drawing.classList.add("dragging");
      drag.amount = Math.min(1, distance / (drawing.getBoundingClientRect().width * .24));
      position(assembled ? 1 - drag.amount : drag.amount);
    });
    function finish(e) {
      if (!drag || drag.id !== e.pointerId) return;
      drawing.classList.remove("dragging");
      if (e.type === "pointerup" && !drag.amount && drag.part) select(drag.part.dataset.piece);
      else assemble(e.type === "pointerup" && drag.amount >= .5 ? !assembled : assembled);
      drag = null;
    }
    drawing.addEventListener("pointerup", finish);
    drawing.addEventListener("lostpointercapture", finish);
    select("guide");
    doc.querySelectorAll(".drawing figcaption, .assembly-help, .part-list").forEach(el => el.hidden = false);
  }

  /*model*/
  // Measured-style responses in dB on one shared frequency grid, so the three axes can tween point by point.
  var F = [20, 26, 34, 45, 60, 90, 150, 300, 600, 1000, 1500, 1900, 3000, 4500, 5000, 7000, 10000, 12000, 14000, 20000];
  var CURVES = {
    "0":  [-12, -7.4, -3, -0.7, 0, 0.3, 0.2, 0, -0.15, -0.3, -0.25, -0.2, 0.3, 0.65, 0.62, 0.4, 0.1, -0.05, -0.2, -0.6],
    "30": [-12, -7.4, -3.1, -0.8, -0.1, 0.2, 0.1, -0.1, -0.3, -0.4, -0.45, -0.5, -0.7, -1.1, -1.2, -1.7, -2.5, -2.9, -3.4, -4.5],
    "60": [-12, -7.2, -2.8, -0.3, 0.4, 0.8, 0.3, -0.4, -0.3, -0.5, -0.9, -1.3, -2.7, -4, -4.5, -6, -7.7, -8.5, -9.3, -11]
  };
  var G = { l: 56, r: 624, t: 24, b: 352 };
  function X(f) { return G.l + Math.log10(f / 20) / 3 * (G.r - G.l); }
  function Y(d) { return G.t + (6 - d) / 24 * (G.b - G.t); }
  function dbAtY(y) { return 6 - (y - G.t) / (G.b - G.t) * 24; }
  function fAtX(x) { return 20 * Math.pow(10, (x - G.l) / (G.r - G.l) * 3); }
  // Catmull-Rom through the points, written as cubic Beziers.
  function spline(v) {
    var P = [], s = [], i, n = F.length, a, b, c, d;
    for (i = 0; i < n; i++) P.push([X(F[i]), Y(v[i])]);
    for (i = 0; i < n - 1; i++) {
      a = P[Math.max(i - 1, 0)]; b = P[i]; c = P[i + 1]; d = P[Math.min(i + 2, n - 1)];
      s.push([b, [b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6], [c[0] - (d[0] - b[0]) / 6, c[1] - (d[1] - b[1]) / 6], c]);
    }
    return s;
  }
  function r1(n) { return n.toFixed(1); }
  function pathOf(s) {
    var d = "M" + r1(s[0][0][0]) + " " + r1(s[0][0][1]), i;
    for (i = 0; i < s.length; i++) {
      d += "C" + r1(s[i][1][0]) + " " + r1(s[i][1][1]) + " " + r1(s[i][2][0]) + " " + r1(s[i][2][1]) + " " + r1(s[i][3][0]) + " " + r1(s[i][3][1]);
    }
    return d;
  }
  function yAt(s, x) {
    var i = 0, lo = 0, hi = 1, t, m, u, g;
    while (i < s.length - 1 && x > s[i][3][0]) i++;
    g = s[i];
    for (m = 0; m < 22; m++) {
      t = (lo + hi) / 2; u = 1 - t;
      if (u * u * u * g[0][0] + 3 * u * u * t * g[1][0] + 3 * u * t * t * g[2][0] + t * t * t * g[3][0] < x) lo = t; else hi = t;
    }
    t = (lo + hi) / 2; u = 1 - t;
    return u * u * u * g[0][1] + 3 * u * u * t * g[1][1] + 3 * u * t * t * g[2][1] + t * t * t * g[3][1];
  }
  /*end*/

  /* Scroll reveals: a short rise and fade, staggered among siblings. Never applied for reduced motion. */
  var rvs = doc.querySelectorAll(".rv");
  if (hasIO && rvs.length && !calm.matches) {
    var seenAt = new Map();
    Array.prototype.forEach.call(rvs, function (el) {
      var par = el.parentNode, n = seenAt.get(par) || 0;
      seenAt.set(par, n + 1);
      el.style.setProperty("--d", Math.min(n, 5) * 80 + "ms");
    });
    var rio = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); rio.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    root.classList.add("rvx");
    Array.prototype.forEach.call(rvs, function (el) { rio.observe(el); });
  }

  /* Parallax depth on the macro and the listening room. Off for reduced motion, idle when off screen. */
  var pars = Array.prototype.slice.call(doc.querySelectorAll("[data-par]"));
  if (hasIO && pars.length) {
    var live = new Set(), ticking = false;
    var place = function () {
      ticking = false;
      var vh = window.innerHeight;
      live.forEach(function (el) {
        var r = el.parentNode.getBoundingClientRect();
        var p = ((r.top + r.height / 2) - vh / 2) / (vh / 2 + r.height / 2);
        p = Math.max(-1, Math.min(1, p));
        el.style.setProperty("--py", (-p * parseFloat(el.getAttribute("data-par"))).toFixed(1) + "px");
      });
    };
    var onScroll = function () { if (!ticking && live.size) { ticking = true; requestAnimationFrame(place); } };
    var armPar = function () {
      root.classList.toggle("par", !calm.matches);
      if (calm.matches) pars.forEach(function (el) { el.style.removeProperty("--py"); });
      else onScroll();
    };
    // observe the parents (always laid out) and map each back to its image
    pars.forEach(function (el) { el.parentNode.__par = el; });
    var pio = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var el = e.target.__par;
        if (e.isIntersecting) live.add(el); else live.delete(el);
      });
      onScroll();
    }, { rootMargin: "10% 0px" });
    pars.forEach(function (el) { pio.observe(el.parentNode); });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    if (calm.addEventListener) calm.addEventListener("change", armPar);
    armPar();
  }

  /* Hero: an acoustic pressure field that radiates from the waveguide and fades out before the headline.
     Pauses off screen, in a hidden tab, and for reduced motion (one still frame). */
  var cv = doc.getElementById("field");
  if (cv && cv.getContext) {
    var hero = cv.parentNode, ctx = cv.getContext("2d");
    var media = hero.querySelector(".hero__media"), himg = media && media.querySelector("img");
    var w = 0, h = 0, cx = 0, cy = 0, r0 = 40, R = 300, raf = 0, run = false, seen = true, last = 0;
    var WAVES = 5;

    var size = function () {
      var r = cv.getBoundingClientRect(), k = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      cv.width = Math.round(w * k); cv.height = Math.round(h * k);
      ctx.setTransform(k, 0, 0, k, 0, 0);
      // Find the waveguide in the picture: the image is cover-fitted with a known object-position.
      var mr = media.getBoundingClientRect(), iw = (himg && himg.naturalWidth) || 1280, ih = (himg && himg.naturalHeight) || 720;
      var s = Math.max(mr.width / iw, mr.height / ih);
      var op = (himg ? getComputedStyle(himg).objectPosition : "50% 50%").split(" ");
      var px = parseFloat(op[0]) / 100, py = parseFloat(op[1]) / 100;
      if (isNaN(px)) px = 0.5; if (isNaN(py)) py = 0.5;
      cx = mr.left - r.left + (mr.width - iw * s) * px + 826 * s * (iw / 1280);
      cy = mr.top - r.top + (mr.height - ih * s) * py + 212 * s * (ih / 720);
      r0 = 84 * s * (iw / 1280);
      R = r0 + (w < 640 ? w * 0.55 : Math.min(w * 0.3, h * 0.6));
      if (!run) draw(0);
    };

    var draw = function (t) {
      var i, u, rr, a, bw, g, ph = (t * 0.00004) % 1;
      ctx.clearRect(0, 0, w, h);
      // faint pressure bloom at the throat
      g = ctx.createRadialGradient(cx, cy, r0 * 0.3, cx, cy, R);
      g.addColorStop(0, "rgba(229,155,76,0.10)");
      g.addColorStop(0.5, "rgba(229,155,76,0.03)");
      g.addColorStop(1, "rgba(229,155,76,0)");
      ctx.fillStyle = g; ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
      // soft pressure fronts leaving the waveguide: wide feathered bands, no hard lines
      for (i = 0; i < WAVES; i++) {
        u = ((i + ph) % WAVES) / WAVES;
        rr = r0 + (R - r0) * u;
        a = Math.min(u * 5, 1) * Math.pow(1 - u, 1.6) * 0.16;
        bw = 14 + 38 * u;
        g = ctx.createRadialGradient(cx, cy, Math.max(rr - bw, 0), cx, cy, rr + bw);
        g.addColorStop(0, "rgba(243,184,117,0)");
        g.addColorStop(0.5, "rgba(243,184,117," + a.toFixed(3) + ")");
        g.addColorStop(1, "rgba(243,184,117,0)");
        ctx.fillStyle = g; ctx.fillRect(cx - R - bw, cy - R - bw, (R + bw) * 2, (R + bw) * 2);
      }
    };

    var tick = function (t) {
      if (!run) return;
      if (t - last > 30) { last = t; draw(t); }
      raf = requestAnimationFrame(tick);
    };
    var sync = function () {
      var go = seen && !doc.hidden && !calm.matches;
      if (go && !run) { run = true; raf = requestAnimationFrame(tick); }
      else if (!go && run) { run = false; cancelAnimationFrame(raf); }
      if (!go) draw(0);
    };

    if (hasIO) new IntersectionObserver(function (e) { seen = e[0].isIntersecting; sync(); }).observe(hero);
    doc.addEventListener("visibilitychange", sync);
    if (calm.addEventListener) calm.addEventListener("change", sync);
    window.addEventListener("resize", size);
    if (himg && !himg.complete) himg.addEventListener("load", size);
    size();
    sync();
  }

  /* Dispersion analyzer: log-frequency curves, a scrubbable crosshair, a live readout, an opt-in tone. */
  var box = doc.getElementById("explorer");
  if (box) {
    var svg = box.querySelector("svg"), plot = box.querySelector(".plot");
    var line = box.querySelector(".fr-line"), ghost = box.querySelector(".fr-ghost");
    var cross = box.querySelector(".cross"), dot = box.querySelectorAll(".cross circle");
    var desc = box.querySelector(".fr-desc"), cap = box.querySelector(".fr-cap");
    var pills = box.querySelectorAll(".seg button");
    var hud = {}, tone = box.querySelector(".tone");
    Array.prototype.forEach.call(box.querySelectorAll("[data-h]"), function (el) { hud[el.getAttribute("data-h")] = el; });
    var AXLAB = { "0": "0° on-axis", "30": "30° off-axis", "60": "60° room" };
    var q = /[?&]axis=(0|30|60)(?:&|$)/.exec(location.search);
    var axis = q ? q[1] : "0", cur = CURVES[axis].slice(), segs = spline(cur), job = 0;
    var tf = 1900, df = 1900, moving = 0, lastTxt = "";
    box.querySelector(".seg").hidden = false;
    ghost.setAttribute("d", pathOf(spline(CURVES["0"])));

    var READ = {
      "0": { flat: "±1.2 dB", phase: "4°", di: "6.2 dB", sweet: "1.4 m",
        text: "On axis the model stays within 1.2 dB from 45 Hz to 20 kHz." },
      "30": { flat: "±2.0 dB", phase: "9°", di: "6.4 dB", sweet: "2.2 m",
        text: "At 30° the curve falls to −2.5 dB at 10 kHz. The dotted line shows the on-axis response." },
      "60": { flat: "±4.3 dB", phase: "22°", di: "6.9 dB", sweet: "3.1 m",
        text: "At 60° the top end falls to −11 dB at 20 kHz. The dotted line shows the on-axis response." }
    };

    var fmtHz = function (f) { return String(Math.round(f)).replace(/\B(?=(\d{3})+(?!\d))/g, ",") + " Hz"; };
    var fmtK = function (f) {
      if (f < 1000) return Math.round(f) + " Hz";
      var k = f / 1000;
      return (k >= 10 ? k.toFixed(1) : k.toFixed(2)).replace(/\.?0+$/, "") + " kHz";
    };
    var fmtDb = function (d) {
      if (Math.abs(d) < 0.05) return "0.0 dB";
      return (d < 0 ? "−" : "+") + Math.abs(d).toFixed(1) + " dB";
    };
    var paint = function () {
      segs = spline(cur);
      line.setAttribute("d", pathOf(segs));
    };

    var readout = function () {
      var x = X(df), y = yAt(segs, x), db = dbAtY(y), i, txt;
      cross.setAttribute("transform", "translate(" + r1(x) + " 0)");
      for (i = 0; i < dot.length; i++) dot[i].setAttribute("cy", r1(y));
      txt = fmtHz(df) + "|" + fmtDb(db);
      if (txt !== lastTxt) {
        lastTxt = txt;
        hud.freq.textContent = fmtHz(df);
        hud.resp.textContent = fmtDb(db);
      }
      return db;
    };

    var announce = function () {
      // Announce the selected response, even during the visual transition.
      var db = dbAtY(yAt(spline(CURVES[axis]), X(tf)));
      hud.disp.textContent = AXLAB[axis];
      plot.setAttribute("aria-valuenow", String(Math.round(tf)));
      plot.setAttribute("aria-valuetext", fmtHz(tf) + ", " + fmtDb(db) + ", " + AXLAB[axis]);
    };

    var glide = function () {
      moving = 0;
      var diff = Math.log(tf / df);
      if (calm.matches || Math.abs(diff) < 0.0008) df = tf; else df *= Math.exp(diff * 0.32);
      readout();
      if (df !== tf) moving = requestAnimationFrame(glide);
    };
    var setF = function (f) {
      tf = Math.max(20, Math.min(20000, f));
      announce(); audFreq(tf); setLabel();
      if (!moving) moving = requestAnimationFrame(glide);
    };

    var show = function (k) {
      var r = READ[k], key, el;
      for (key in r) {
        el = box.querySelector("[data-r='" + key + "']");
        if (el) el.textContent = r[key];
      }
      desc.textContent = r.text;
      cap.textContent = r.text;
    };
    var go = function (k) {
      var from = cur.slice(), to = CURVES[k], t0 = 0, id = ++job, n = F.length;
      axis = k;
      if (window.history && history.replaceState) {
        try {
          var url = new URL(location.href);
          url.searchParams.set("axis", k);
          history.replaceState(history.state, "", url);
        } catch (x) { /* the chart also works without history access */ }
      }
      Array.prototype.forEach.call(pills, function (b) {
        b.setAttribute("aria-pressed", b.getAttribute("data-axis") === k ? "true" : "false");
      });
      ghost.classList.toggle("on", k !== "0");
      show(k); announce(); audFreq(tf);
      if (calm.matches) { cur = to.slice(); paint(); readout(); return; }
      var step = function (t) {
        if (id !== job) return;
        if (!t0) t0 = t;
        var u = Math.min((t - t0) / 650, 1), e = 1 - Math.pow(1 - u, 3), i;
        for (i = 0; i < n; i++) cur[i] = from[i] + (to[i] - from[i]) * e;
        paint(); readout();
        if (u < 1 && !calm.matches) requestAnimationFrame(step);
        else if (u < 1) { cur = to.slice(); paint(); readout(); }
      };
      requestAnimationFrame(step);
    };

    /* Pointer, touch and keyboard scrubbing. */
    plot.setAttribute("tabindex", "0");
    plot.setAttribute("role", "slider");
    plot.setAttribute("aria-label", "Frequency scrubber, 20 hertz to 20 kilohertz. Arrow keys move, Shift for larger steps.");
    plot.setAttribute("aria-valuemin", "20");
    plot.setAttribute("aria-valuemax", "20000");
    svg.setAttribute("aria-hidden", "true");
    svg.removeAttribute("role");
    var fromPointer = function (e) {
      var r = svg.getBoundingClientRect();
      setF(fAtX(Math.max(G.l, Math.min(G.r, (e.clientX - r.left) / r.width * 640))));
    };
    var drag = false;
    plot.addEventListener("pointerdown", function (e) {
      drag = true;
      if (plot.setPointerCapture) { try { plot.setPointerCapture(e.pointerId); } catch (x) { /* ignore */ } }
      fromPointer(e);
    });
    plot.addEventListener("pointermove", function (e) { if (drag || e.pointerType === "mouse") fromPointer(e); });
    plot.addEventListener("pointerup", function () { drag = false; });
    plot.addEventListener("pointercancel", function () { drag = false; });
    plot.addEventListener("keydown", function (e) {
      var k = e.key, oct = e.shiftKey ? 1 / 3 : 1 / 12;
      if (k === "ArrowRight" || k === "ArrowUp") setF(tf * Math.pow(2, oct));
      else if (k === "ArrowLeft" || k === "ArrowDown") setF(tf / Math.pow(2, oct));
      else if (k === "PageUp") setF(tf * 2);
      else if (k === "PageDown") setF(tf / 2);
      else if (k === "Home") setF(20);
      else if (k === "End") setF(20000);
      else if (k === "Escape") audStop();
      else return;
      e.preventDefault();
    });

    /* Opt-in reference tone: one sine through one gain stage, off until asked for. */
    var ac = null, osc = null, gn = null, on = false, stopTimer;
    var level = function (f) {
      var db = dbAtY(yAt(spline(CURVES[axis]), X(f)));
      return 0.025 * Math.pow(10, db / 20);
    };
    var setLabel = function () {
      if (!tone) return;
      tone.classList.toggle("is-on", on);
      tone.textContent = on ? "Stop tone" : "Play " + fmtK(tf);
    };
    var audFreq = function (f) {
      if (!on) return;
      var t = ac.currentTime, p = osc.frequency;
      p.cancelScheduledValues(t);
      p.setValueAtTime(p.value, t);
      p.exponentialRampToValueAtTime(f, t + 0.05);
      gn.gain.setTargetAtTime(level(f), t, 0.02);
    };
    var audStart = function () {
      var AC = window.AudioContext || window.webkitAudioContext, t;
      if (!AC) return;
      if (!ac) ac = new AC();
      if (ac.state === "suspended") ac.resume();
      t = ac.currentTime;
      osc = ac.createOscillator(); gn = ac.createGain();
      osc.type = "sine"; osc.frequency.setValueAtTime(tf, t);
      gn.gain.setValueAtTime(0, t); gn.gain.linearRampToValueAtTime(level(tf), t + 0.06);
      osc.connect(gn); gn.connect(ac.destination); osc.start(t);
      osc.stop(t + 5.1);
      stopTimer = setTimeout(audStop, 5000);
      on = true; setLabel();
    };
    var audStop = function () {
      if (!on) return;
      clearTimeout(stopTimer);
      var t = ac.currentTime, o = osc, g = gn;
      g.gain.cancelScheduledValues(t);
      g.gain.setValueAtTime(g.gain.value, t);
      g.gain.linearRampToValueAtTime(0, t + 0.08);
      o.stop(t + 0.1);
      o.onended = function () { try { o.disconnect(); g.disconnect(); } catch (x) { /* ignore */ } };
      osc = gn = null; on = false; setLabel();
    };
    var toggleTone = function () { if (on) audStop(); else audStart(); };
    if (tone) {
      if (window.AudioContext || window.webkitAudioContext) {
        tone.hidden = false;
        doc.getElementById("tone-note").hidden = false;
        tone.addEventListener("click", toggleTone);
        doc.addEventListener("visibilitychange", function () { if (doc.hidden) audStop(); });
        window.addEventListener("pagehide", audStop);
        if (hasIO) new IntersectionObserver(function (e) { if (!e[0].isIntersecting) audStop(); }).observe(box);
      }
    }

    Array.prototype.forEach.call(pills, function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-axis") === axis ? "true" : "false");
    });
    ghost.classList.toggle("on", axis !== "0");
    paint();
    show(axis);
    readout();
    announce();
    setLabel();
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
