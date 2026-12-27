// Marlow: lot filter, brew studio with live timer, and wholesale estimator.
// Every section is complete HTML without this file; the script only makes the controls live.
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var all = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var clamp = function (n, lo, hi) { return Math.min(hi, Math.max(lo, n)); };
  var round1 = function (n) { return Math.round(n * 10) / 10; };
  var money = function (n) { return "$" + n.toLocaleString("en-AU", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); };
  var clock = function (s) { return Math.floor(s / 60) + ":" + ("0" + (s % 60)).slice(-2); };
  var motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var calm = motion.matches;
  var query = new URLSearchParams(location.search);
  var integer = function (key, lo, hi, fallback) {
    var n = Number(query.get(key));
    return Number.isInteger(n) && n >= lo && n <= hi ? n : fallback;
  };
  // Keep the visitor's working copy local. Read the visible figures so an
  // exported recipe or estimate can never disagree with the calculator.
  var save = function (name, lines) {
    var a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([lines.join("\n") + "\n"], { type: "text/plain;charset=utf-8" }));
    a.download = "marlow-" + name + ".txt";
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 30000);
  };
  var figures = function (selector) {
    return all(selector + " > div").map(function (row) {
      return row.querySelector("dt").textContent + "   " + row.querySelector("dd").textContent;
    });
  };

  // Keep one query value in the address bar: default values leave the address clean.
  var sync = function (key, value, fallback) {
    try {
      var u = new URL(location.href);
      if (value === fallback) u.searchParams.delete(key); else u.searchParams.set(key, value);
      history.replaceState(history.state, "", u.pathname + u.search + u.hash);
    } catch (e) { /* the page works without an address update */ }
  };
  var put = function (el, html) { if (el.innerHTML !== html) el.innerHTML = html; };
  // One group of buttons where exactly one is pressed. Returns set(value), false when the value is unknown.
  var group = function (root, fn) {
    var btns = all("button", root);
    var set = function (v) {
      var hit = btns.some(function (b) { return b.getAttribute("data-v") === v; });
      if (hit) btns.forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-v") === v ? "true" : "false"); });
      return hit;
    };
    btns.forEach(function (b) {
      b.addEventListener("click", function () { var v = b.getAttribute("data-v"); set(v); fn(v); });
    });
    return set;
  };

  // Reveal the controls; before this the page shows its default state as plain text.
  all("[data-js]").forEach(function (el) { el.hidden = false; });

  // 1. Lot explorer: filter by process, kept in ?lot=
  var list = $("lot-list");
  if (list) {
    var lots = all("li", list);
    var showLots = function (v) {
      var n = 0;
      lots.forEach(function (li) {
        var ok = v === "all" || li.getAttribute("data-process") === v;
        li.hidden = !ok;
        if (ok) n++;
      });
      $("lot-status").textContent = n === lots.length ? "Showing all " + n + " lots." : "Showing " + n + (n === 1 ? " lot" : " lots") + " of " + lots.length + ".";
    };
    var setLot = group($("proc"), function (v) { showLots(v); sync("lot", v, "all"); });
    var wantLot = query.get("lot");
    if (wantLot && setLot(wantLot)) showLots(wantLot);
  }

  // 2. Brew studio. Stages are [name, start as a share of the total time, water poured by the end of the stage as a share of the total water].
  var vessel = $("vessel");
  if (vessel) {
    var methods = {
      pourover: { name: "Pour-over", label: "Pour-over dripper over a glass server", dose: 15, water: 250, temp: 94, clicks: 22, base: 165, per: 15, max: 270, lo: 0.3, hi: 0.95, floor: 256, h: 84,
        st: [["Bloom", 0, 0.12], ["Pour 1", 0.25, 0.6], ["Pour 2", 0.5, 1], ["Drawdown", 0.667, 1]] },
      espresso: { name: "Espresso", label: "Espresso group head over a small cup", dose: 18, water: 36, temp: 93, clicks: 9, base: 28, per: 0, max: 28, lo: 0.45, hi: 0.95, floor: 256, h: 56,
        st: [["Pre-infuse", 0, 0.1], ["Ramp", 0.2, 0.5], ["Extract", 0.4, 1], ["Taper", 0.85, 1]] },
      aeropress: { name: "AeroPress", label: "AeroPress chamber and plunger over a cup", dose: 15, water: 225, temp: 90, clicks: 14, base: 120, per: 10, max: 180, lo: 0.3, hi: 0.95, floor: 256, h: 72,
        st: [["Bloom", 0, 0.2], ["Fill", 0.15, 1], ["Steep", 0.3, 1], ["Press", 0.75, 1]] },
      batch: { name: "Batch", label: "Batch brewer basket over a glass carafe", dose: 15.6, water: 250, temp: 96, clicks: 28, base: 300, per: 20, max: 480, lo: 0.3, hi: 0.9, floor: 258, h: 108,
        st: [["Bloom", 0, 0.1], ["Brew", 0.1, 0.7], ["Pulse", 0.6, 1], ["Drawdown", 0.8, 1]] }
    };
    var roasts = { light: { name: "light roast", dt: 0, dc: 0 }, medium: { name: "medium roast", dt: -2, dc: 2 } };
    var s = { m: "pourover", r: "light", n: integer("cups", 1, 8, 2) };
    var T = { t: 0, run: false, started: false, done: false, last: 0, timer: 0, shown: -1 };
    var total = 180, fill = 0.4, water = 500;
    var bars = all("li", $("bar")), stages = all("li", $("stages"));
    var up = $("cups-up"), dn = $("cups-dn"), go = $("t-go"), clk = $("clock"), vcap = $("vcap");
    var groups = all(".vm", vessel);
    var label = function () { return "Start " + clock(total) + " timer"; };

    // The state of the vessel at time t (seconds): water poured so far, how far the final stage has run, which stage is on.
    var at = function (t) {
      var st = methods[s.m].st, f = clamp(t / total, 0, 1), i = 0;
      st.forEach(function (x, k) { if (f >= x[1]) i = k; });
      var a = st[i][1], b = i < 3 ? st[i + 1][1] : 1;
      var prev = i ? st[i - 1][2] : 0;
      var k = b > a ? clamp((f - a) / (b - a), 0, 1) : 1;
      var last = st[3][1];
      return { f: f, i: i, k: k, poured: prev + (st[i][2] - prev) * k, d: clamp((f - last) / (1 - last), 0, 1) };
    };

    var paint = function () {
      var m = methods[s.m];
      var preview = !T.started && !T.done;
      var v = at(preview ? total : T.t);
      var live = at(T.t);
      var lv, lv2 = 0, pl = 0;
      if (s.m === "aeropress") { lv = fill * v.d; lv2 = 0.9 * v.poured * (1 - v.d); pl = v.d * 114; }
      else lv = fill * (0.85 * v.poured + 0.15 * v.d);
      var swell = preview ? 1 : 1 + 0.3 * (live.i === 0 ? live.k : 1) * (1 - live.d);
      vessel.style.setProperty("--lv", lv.toFixed(3));
      vessel.style.setProperty("--lv2", lv2.toFixed(3));
      vessel.style.setProperty("--pl", pl.toFixed(1));
      vessel.style.setProperty("--bed", swell.toFixed(3));
      var drip = vessel.querySelector('.vm[data-m="' + s.m + '"] .drip');
      if (drip) drip.setAttribute("y2", (m.floor - lv * m.h).toFixed(1));
      var flowing = T.run && lv > 0.004 && (s.m !== "aeropress" || live.d > 0);
      vessel.classList.toggle("is-on", flowing);
      var secs = Math.floor(T.t);
      if (secs !== T.shown) { T.shown = secs; clk.textContent = clock(secs) + " / " + clock(total); }
      bars.forEach(function (li, i) {
        var st = m.st, a = st[i][1], b = i < 3 ? st[i + 1][1] : 1;
        li.style.setProperty("--p", clamp((live.f - a) / (b - a), 0, 1).toFixed(3));
        var on = T.started && !T.done && live.i === i;
        li.classList.toggle("on", on);
        stages[i].classList.toggle("on", on);
      });
      var status = T.done ? "Done" : T.started ? (T.run ? "" : "Paused · ") + m.st[live.i][0] : "Ready";
      if (vcap.textContent !== status) vcap.textContent = status;
    };

    var stop = function () {
      T.run = false;
      if (calm) clearTimeout(T.timer); else cancelAnimationFrame(T.timer);
    };
    var tick = function (now) {
      if (!T.run) return;
      T.t = Math.min(total, T.t + Math.max(0, now - T.last) / 1000);
      T.last = now;
      if (T.t >= total) { stop(); T.done = true; go.textContent = label(); paint(); return; }
      paint();
      next();
    };
    // Reduced motion: update four times a second and let the numbers do the work.
    var next = function () {
      if (calm) T.timer = setTimeout(function () { tick(performance.now()); }, 250);
      else T.timer = requestAnimationFrame(tick);
    };
    var begin = function () {
      if (T.done || T.t >= total) { T.t = 0; T.done = false; }
      T.started = true; T.run = true; T.last = performance.now();
      go.textContent = "Pause";
      paint(); next();
    };
    var pause = function () { stop(); go.textContent = "Resume"; paint(); };
    motion.addEventListener("change", function () {
      var running = T.run;
      if (running) stop();
      calm = motion.matches;
      if (running) begin();
    });
    var reset = function () {
      stop();
      T.t = 0; T.started = false; T.done = false; T.shown = -1;
      go.textContent = label();
      paint();
    };
    go.addEventListener("click", function () { if (T.run) pause(); else begin(); });
    $("t-reset").addEventListener("click", reset);
    // Never run a timer nobody can see.
    document.addEventListener("visibilitychange", function () { if (document.hidden && T.run) pause(); });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        if (!entries[0].isIntersecting && T.run) pause();
      }).observe(vessel.closest(".recipe"));
    }

    var brew = function () {
      var m = methods[s.m], r = roasts[s.r], n = s.n;
      var shots = s.m === "espresso";
      var dose = round1(m.dose * n);
      water = Math.round(m.water * n);
      total = Math.min(m.max, m.base + m.per * (n - 1));
      fill = m.lo + (m.hi - m.lo) * (n - 1) / 7;
      $("cups-n").textContent = n;
      $("cups-u").textContent = n === 1 ? "cup" : "cups";
      up.disabled = n >= 8;
      dn.disabled = n <= 1;
      $("r-cap").textContent = m.name + ", " + r.name + ", " + n + (n === 1 ? " cup" : " cups");
      put($("r-dose"), dose + " <small>g</small>");
      $("r-fluid").textContent = shots ? "Total yield" : "Water";
      $("r-duration").textContent = shots ? "Time per shot" : "Total time";
      put($("r-water"), water + (shots ? " <small>g</small>" : " <small>ml</small>"));
      put($("r-schedule"), shots ? "Shot schedule <span>yield per 18 g dose</span>" : "Pour schedule <span>running total of water</span>");
      put($("r-ratio"), "1 : " + round1(m.water / m.dose).toFixed(1));
      put($("r-grind"), (m.clicks + r.dc) + " <small>clicks</small>");
      put($("r-temp"), (m.temp + r.dt) + " <small>°C</small>");
      put($("r-time"), clock(total));
      m.st.forEach(function (x, i) {
        var end = i < 3 ? m.st[i + 1][1] : 1;
        bars[i].style.setProperty("--f", (end - x[1]).toFixed(4));
        var target = Math.round((shots ? m.water : water) * x[2]) + (shots ? " g" : " ml");
        stages[i].innerHTML = "<span class=\"mono t\">" + clock(Math.round(total * x[1])) + "</span><b>" + x[0] + "</b><span class=\"mono\">" + target + "</span>";
      });
      // SVG groups do not reflect .hidden to an attribute like HTML does.
      groups.forEach(function (g) { g.toggleAttribute("hidden", g.getAttribute("data-m") !== s.m); });
      vessel.setAttribute("aria-label", m.label);
      reset();
    };

    var setMethod = group($("method-seg"), function (v) { if (s.m !== v) { s.m = v; brew(); sync("method", v, "pourover"); } });
    var setRoast = group($("roast-seg"), function (v) { if (s.r !== v) { s.r = v; brew(); sync("roast", v, "light"); } });
    var cups = function (n) { s.n = clamp(n, 1, 8); brew(); sync("cups", s.n, 2); };
    up.addEventListener("click", function () { cups(s.n + 1); });
    dn.addEventListener("click", function () { cups(s.n - 1); });
    var wantMethod = query.get("method");
    if (wantMethod && methods[wantMethod] && setMethod(wantMethod)) s.m = wantMethod;
    if (setRoast(query.get("roast"))) s.r = query.get("roast");
    // Browsing the wheel should never reset a running timer. Only "Brew
    // this lot" commits a pairing. Read names and prices from the harvest.
    var wheel = $("flavours");
    var bean = "";
    if (wheel && list) {
      var pairings = {
        floral: ["pourover", "light", -135, "Light pour-over. Pour slowly through paper to keep the delicate jasmine aroma in focus."],
        apple: ["aeropress", "medium", -45, "Medium AeroPress. A short steep and a gentle press bring out the sweetness of the panela."],
        berry: ["batch", "light", 135, "Light batch brew. Let the cup cool a little and taste how the citrus gives way to blackcurrant."],
        cocoa: ["espresso", "medium", 45, "Medium espresso. Start with 18 g in and 36 g out for a full-bodied shot that holds up in milk."]
      };
      var flavour;
      var findLot = function (value) {
        return lots.find(function (lot) { return lot.dataset.flavour === value; });
      };
      var choose = function (value) {
        var lot = findLot(value);
        var pairing = pairings[value];
        flavour = value;
        wheel.style.setProperty("--angle", pairing[2] + "deg");
        $("pick-origin").textContent = lot.querySelector(".lot__origin span").textContent + "  /  " + lot.querySelector(".price").textContent;
        $("pick-name").textContent = lot.querySelector("h3").textContent;
        $("pick-notes").textContent = lot.querySelector(".lot__notes").textContent;
        $("pick-tip").textContent = pairing[3];
      };
      var setFlavour = group(wheel, function (value) { choose(value); sync("flavour", value, "floral"); });
      var initial = query.get("flavour");
      choose(setFlavour(initial) ? initial : "floral");
      var useLot = function (value) {
        var lot = findLot(value);
        if (!lot) return;
        bean = lot.querySelector("h3").textContent;
        $("r-lot").textContent = bean;
      };
      useLot(query.get("bean"));
      $("brew-picked").addEventListener("click", function () {
        useLot(flavour);
        s.m = pairings[flavour][0];
        s.r = pairings[flavour][1];
        setMethod(s.m);
        setRoast(s.r);
        sync("bean", flavour, "");
        sync("method", s.m, "pourover");
        sync("roast", s.r, "light");
        brew();
        location.hash = "brew";
        $("brew").focus({preventScroll:true});
        $("brew").scrollIntoView();
      });
    }
    $("save-recipe").addEventListener("click", function () {
      var schedule = stages.map(function (stage) {
        return all("span, b", stage).map(function (part) { return part.textContent; }).join("   ");
      });
      save(s.m, [document.querySelector(".mast .mark").textContent, bean, $("r-cap").textContent, ""].concat(
        figures(".read"), "", $("r-schedule").textContent, schedule, "", "Website Kit demonstration recipe"
      ));
    });
    brew();
  }

  // 3. Wholesale estimator. Price tier by weekly kilos, plus a bag-format surcharge per kilo.
  // The price list can start from a cafe's daily cup count. Carry the
  // rounded order across to the full estimator, including in offline previews.
  var daily = $("daily");
  if (daily) {
    var days = integer("days", 5, 7, 6);
    var order = $("weekly-order");
    var rows = all("#prices tbody tr");
    var tally = function () {
      var count = daily.valueAsNumber;
      var grams = count * days * 18;
      var bags = Math.ceil(grams / 1000);
      $("daily-out").textContent = count;
      daily.style.setProperty("--p", (count - 50) / 550 * 100 + "%");
      $("cup-result").textContent = "At 18 g a cup, that’s " + grams / 1000 + " kg a week before waste. Round up to whole bags.";
      rows.forEach(function (row) {
        var bounds = row.querySelector("th").textContent.match(/\d+/g) || [];
        row.classList.toggle("match", bags >= Number(bounds[0]) && bags <= Number(bounds[1]));
      });
      var target = new URL(order.href);
      target.searchParams.set("kg", bags);
      order.href = target.href;
      order.textContent = "Estimate " + bags + " kg a week";
    };
    daily.value = integer("daily", 50, 600, 150);
    daily.addEventListener("input", function () { tally(); sync("daily", daily.value, "150"); });
    var setDays = group($("days"), function (v) { days = Number(v); tally(); sync("days", days, 6); });
    setDays(String(days));
    tally();
  }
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
    kg.value = integer("kg", 5, 80, 20);
    kg.addEventListener("input", function () { est(); sync("kg", kg.value, "20"); });
    var setFormat = group($("fmt-seg"), function (v) { adj = Number(v); est(); sync("format", v, "0"); });
    if (setFormat(query.get("format"))) adj = Number(query.get("format"));
    $("save-quote").addEventListener("click", function () {
      save("estimate", [document.querySelector(".mast .mark").textContent, kg.value + " kg a week · Melbourne · AUD", ""].concat(
        figures(".est"), "", "Fictional estimate for a Website Kit demonstration. No order was placed."
      ));
    });
    est();
  }
})();
