// Marlow: lot filter, brew studio and wholesale estimator.
// Every section is complete HTML without this file; the script only makes the controls live.
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var all = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var clamp = function (n, lo, hi) { return Math.min(hi, Math.max(lo, n)); };
  var round1 = function (n) { return Math.round(n * 10) / 10; };
  var money = function (n) { return "$" + n.toLocaleString("en-AU", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); };
  var clock = function (s) { return Math.floor(s / 60) + ":" + ("0" + (s % 60)).slice(-2); };
  var calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // A short fade on a number that just changed, unless the visitor asked for less motion.
  var pulse = function (el) {
    if (!calm && el && el.animate) el.animate([{ opacity: 0.35 }, { opacity: 1 }], { duration: 280, easing: "ease-out" });
  };
  var put = function (el, html) {
    if (el.innerHTML !== html) { el.innerHTML = html; pulse(el); }
  };
  // One group of pill buttons where exactly one is pressed. Calls back with its data-v.
  var group = function (root, fn) {
    var btns = all("button", root);
    btns.forEach(function (b) {
      b.addEventListener("click", function () {
        btns.forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        fn(b.getAttribute("data-v"));
      });
    });
  };

  // Reveal the controls; before this the page shows its default state as plain text.
  all("[data-js]").forEach(function (el) { el.hidden = false; });

  // 1. Lot explorer. Both filters must match; every lot is already in the HTML.
  var list = $("lot-list");
  if (list) {
    var want = { process: "all", style: "all" };
    var lots = all("li", list);
    var show = function () {
      var n = 0;
      lots.forEach(function (li) {
        var ok = ["process", "style"].every(function (k) {
          return want[k] === "all" || (" " + li.getAttribute("data-" + k) + " ").indexOf(" " + want[k] + " ") > -1;
        });
        li.hidden = !ok;
        if (ok) n++;
      });
      $("lot-empty").hidden = n > 0;
      $("lot-status").textContent = n === lots.length ? "Showing all " + n + " lots." : "Showing " + n + " of " + lots.length + " lots.";
    };
    all("[data-group]").forEach(function (g) {
      group(g, function (v) { want[g.getAttribute("data-group")] = v; show(); });
    });
  }

  // 2. Brew studio. Per-cup dose and water, then a pour schedule as cumulative time and water shares.
  var tl = $("tl");
  if (tl) {
    var methods = {
      pour: { name: "Pour-over", dose: 15, water: 250, temp: 94, clicks: 22, base: 165, per: 15, max: 270,
        steps: ["Bloom", "First pour", "Second pour", "Drawdown"], tc: [1 / 6, 5 / 12, 2 / 3, 1], wc: [0.12, 0.6, 1, 1] },
      espresso: { name: "Espresso", dose: 18, water: 36, temp: 93, clicks: 9, base: 28, per: 0, max: 28,
        steps: ["Pre-infuse", "Ramp", "Extract", "Taper"], tc: [0.2, 0.4, 0.85, 1], wc: [0.1, 0.5, 1, 1] },
      aero: { name: "AeroPress", dose: 15, water: 225, temp: 90, clicks: 14, base: 120, per: 10, max: 180,
        steps: ["Bloom", "Steep", "Stir", "Press"], tc: [0.2, 0.6, 0.7, 1], wc: [0.2, 1, 1, 1] },
      batch: { name: "Batch", dose: 15.6, water: 250, temp: 96, clicks: 28, base: 300, per: 20, max: 480,
        steps: ["Bloom", "Main spray", "Pulse", "Drawdown"], tc: [0.1, 0.5, 0.7, 1], wc: [0.1, 0.7, 1, 1] }
    };
    var roasts = { light: { name: "light filter", dt: 0, dc: 0 }, medium: { name: "medium omni", dt: -2, dc: 2 } };
    var s = { m: "pour", r: "light", n: 2 };
    var segs = all("li", tl), marks = all("li", $("tl-marks"));
    var up = $("cups-up"), dn = $("cups-dn");
    var brew = function () {
      var m = methods[s.m], r = roasts[s.r], n = s.n;
      var dose = round1(m.dose * n), water = Math.round(m.water * n);
      var total = Math.min(m.max, m.base + m.per * (n - 1));
      $("cups-n").textContent = n;
      $("cups-u").textContent = n === 1 ? "cup" : "cups";
      up.disabled = n >= 8;
      dn.disabled = n <= 1;
      $("r-cap").textContent = m.name + " · " + r.name + " · " + n + (n === 1 ? " cup" : " cups");
      put($("r-dose"), dose + " <small>g</small>");
      put($("r-water"), water + " <small>ml</small>");
      put($("r-ratio"), "1 : " + round1(m.water / m.dose).toFixed(1));
      put($("r-grind"), (m.clicks + r.dc) + " <small>clicks</small>");
      put($("r-temp"), (m.temp + r.dt) + " <small>°C</small>");
      put($("r-time"), clock(total));
      m.steps.forEach(function (name, i) {
        segs[i].style.setProperty("--f", (m.tc[i] - (i ? m.tc[i - 1] : 0)).toFixed(4));
        marks[i].innerHTML = "<b>" + name + "</b><span class=\"num\">" + Math.round(water * m.wc[i]) + " g by " + clock(Math.round(total * m.tc[i])) + "</span>";
      });
    };
    group($("method-seg"), function (v) { s.m = v; brew(); });
    group($("roast-seg"), function (v) { s.r = v; brew(); });
    up.addEventListener("click", function () { s.n = clamp(s.n + 1, 1, 8); brew(); });
    dn.addEventListener("click", function () { s.n = clamp(s.n - 1, 1, 8); brew(); });
    brew();
  }

  // 3. Wholesale estimator. Price tier by weekly kilos, plus a bag-format surcharge per kilo.
  var kg = $("w-kg");
  if (kg) {
    var tiers = [[50, 16.5, "50–80 kg"], [30, 18, "30–49 kg"], [15, 19.5, "15–29 kg"], [5, 21, "5–14 kg"]];
    var fmts = { "0": "1 kg whole bean", "2.6": "250 g retail bags", "1.3": "Mixed 1 kg and 250 g" };
    var adj = 0;
    var est = function () {
      var v = clamp(Math.round(Number(kg.value)) || 5, 5, 80);
      var t = tiers.filter(function (x) { return v >= x[0]; })[0];
      var rate = Math.round((t[1] + adj) * 100) / 100;
      kg.style.setProperty("--p", ((v - 5) / 75 * 100).toFixed(1) + "%");
      $("w-n").textContent = v;
      $("w-tier").textContent = t[2];
      put($("w-rate"), money(rate) + " <small>/ kg</small>");
      put($("w-total"), money(rate * v));
      $("w-fmt-name").textContent = fmts[String(adj)];
      $("w-sched").textContent = v < 15 ? "Roasted Tuesday, dispatched Wednesday morning."
        : v < 50 ? "Roasted Tuesday and Friday, dispatched the next morning."
        : "Roasted Tuesday, Thursday and Friday, dispatched the next morning.";
    };
    kg.addEventListener("input", est);
    group($("fmt-seg"), function (v) { adj = Number(v); est(); });
    est();
  }
})();
