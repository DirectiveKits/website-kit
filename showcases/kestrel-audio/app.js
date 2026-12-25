// Kestrel: marks the chapter on screen in the side rail. Everything works without it.
(function () {
  var story = document.getElementById("story");
  var links = document.querySelectorAll(".story__rail a");
  var chapters = document.querySelectorAll(".chapter");
  if (!story || !links.length || !("IntersectionObserver" in window)) return;
  story.setAttribute("data-chapter", "1");
  var seen = {};
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { seen[e.target.id] = e.isIntersecting; });
    var n = 0;
    chapters.forEach(function (c, i) { if (seen[c.id]) n = i + 1; });
    if (!n) return;
    story.setAttribute("data-chapter", n);
    links.forEach(function (a, i) {
      if (i + 1 === n) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    });
  }, { rootMargin: "-35% 0px -45% 0px" });
  chapters.forEach(function (c) { io.observe(c); });
})();
