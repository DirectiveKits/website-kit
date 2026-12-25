// Marlow: lot filter, wholesale estimator and brew calculator.
// The page is complete without this file; it only makes three things live.
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var money = function (n) { return "$" + n.toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); };
  var clamp = function (n, lo, hi) { return Math.min(hi, Math.max(lo, n)); };

  // Never reload the page on Enter inside a calculator.
  Array.prototype.forEach.call(document.querySelectorAll(".form"), function (f) {
    f.addEventListener("submit", function (e) { e.preventDefault(); });
  });

  // Harvest bar: mark the current month.
  var months = document.querySelectorAll(".months li");
  if (months.length === 12) months[new Date().getMonth()].setAttribute("aria-current", "date");

  // 1. Lot explorer. Every lot is in the HTML; the buttons only hide some.
  var list = $("lot-list");
  var bar = document.querySelector(".filters");
  if (list && bar) {
    var items = list.querySelectorAll("li");
    var chips = bar.querySelectorAll("button");
    var status = $("lot-status");
    bar.hidden = false;
    var show = function (kind) {
      var n = 0;
      Array.prototype.forEach.call(items, function (li) {
        var on = kind === "all" || (" " + li.getAttribute("data-kind") + " ").indexOf(" " + kind + " ") > -1;
        li.hidden = !on;
        if (on) n++;
      });
      Array.prototype.forEach.call(chips, function (b) {
        b.setAttribute("aria-pressed", b.getAttribute("data-f") === kind ? "true" : "false");
      });
      status.textContent = kind === "all" ? "Showing all " + n + " lots." : "Showing " + n + (n === 1 ? " lot" : " lots") + " for " + kind + ".";
    };
    Array.prototype.forEach.call(chips, function (b) {
      b.addEventListener("click", function () { show(b.getAttribute("data-f")); });
    });
  }

  // 2. Wholesale estimator. Price per kilo by weekly volume, plus format and delivery.
  var range = $("kg");
  if (range && $("kg-num")) {
    var num = $("kg-num");
    var tiers = [[50, 16.5], [30, 18], [15, 19.5], [5, 21]];
    var cadence = {
      weekly: { adj: 0, drops: 1, text: "Roast on Tuesday, delivered on Wednesday." },
      twice: { adj: 0.4, drops: 2, text: "Roast on Tuesday and Friday, delivered the next morning." },
      fort: { adj: -0.5, drops: 0.5, text: "Roast on every second Tuesday, delivered on Wednesday. Each drop is two weeks of coffee." }
    };
    var picked = function (name) { return document.querySelector('input[name="' + name + '"]:checked').value; };
    var estimate = function () {
      var kg = clamp(Math.round(Number(range.value)) || 5, 5, 80);
      var c = cadence[picked("cad")];
      var per = 0;
      for (var i = 0; i < tiers.length; i++) if (kg >= tiers[i][0]) { per = tiers[i][1]; break; }
      per = Math.round((per + (picked("fmt") === "ground" ? 0.8 : 0) + c.adj) * 100) / 100;
      var month = Math.round(kg * 52 / 12 * per * 100) / 100;
      var drop = kg / c.drops;
      $("e-kg").textContent = money(per);
      $("e-month").textContent = money(month);
      $("e-drop").textContent = (Math.round(drop * 10) / 10) + " kg";
      $("e-sched").textContent = c.text;
    };
    range.addEventListener("input", function () { num.value = range.value; estimate(); });
    num.addEventListener("input", function () {
      var v = Number(num.value);
      if (v >= 5 && v <= 80) { range.value = Math.round(v); estimate(); }
    });
    num.addEventListener("change", function () { num.value = clamp(Math.round(Number(num.value)) || 5, 5, 80); range.value = num.value; estimate(); });
    Array.prototype.forEach.call(document.querySelectorAll('input[name="fmt"], input[name="cad"]'), function (r) {
      r.addEventListener("change", estimate);
    });
    estimate();
  }

  // 3. Brew calculator. Per-cup dose and water, temperature and time by method.
  var method = $("method");
  if (method && $("cups")) {
    var cups = $("cups");
    var brews = {
      pour: { dose: 15, water: 250, temp: 94, base: 165, per: 15, max: 270, note: "Pour-over: 250 ml a cup at 1 to 16.7, poured in stages." },
      espresso: { dose: 18, water: 36, temp: 93, base: 28, per: 0, max: 28, note: "Espresso: an 18 g dose for a 36 ml double at 1 to 2. Water here is what ends up in the cup." },
      aero: { dose: 15, water: 225, temp: 90, base: 120, per: 10, max: 180, note: "AeroPress: 225 ml a cup at 1 to 15, steep, then press slowly." },
      batch: { dose: 15.6, water: 250, temp: 96, base: 300, per: 20, max: 480, note: "Batch: 250 ml a cup at 1 to 16, about 62 g a litre." }
    };
    var clock = function (s) { return s < 60 ? s + " s" : Math.floor(s / 60) + ":" + ("0" + (s % 60)).slice(-2); };
    var brew = function () {
      var b = brews[method.value];
      var n = clamp(Math.round(Number(cups.value)) || 1, 1, 12);
      $("o-dose").textContent = (Math.round(b.dose * n * 10) / 10).toFixed(1) + " g";
      $("o-water").textContent = b.water * n + " ml";
      $("o-temp").textContent = b.temp + " °C";
      $("o-time").textContent = clock(Math.min(b.max, b.base + b.per * (n - 1)));
      $("brew-note").textContent = b.note;
    };
    method.addEventListener("change", brew);
    cups.addEventListener("input", brew);
    cups.addEventListener("change", function () { cups.value = clamp(Math.round(Number(cups.value)) || 1, 1, 12); brew(); });
    brew();
  }
})();
