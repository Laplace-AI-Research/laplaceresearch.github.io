/* Homepage: highlight the model family in view in the sticky side list. */
(function () {
  "use strict";
  var links = document.querySelectorAll(".fam-nav a");
  if (!links.length || !("IntersectionObserver" in window)) return;
  var byId = {};
  links.forEach(function (a) { byId[a.getAttribute("href").slice(1)] = a; });
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      links.forEach(function (a) { a.classList.remove("on"); a.removeAttribute("aria-current"); });
      byId[e.target.id].classList.add("on");
      byId[e.target.id].setAttribute("aria-current", "true");
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll(".fam").forEach(function (el) { io.observe(el); });
})();
