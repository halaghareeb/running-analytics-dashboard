// Insights card: shows one insight at a time and slides to the next every 20 s,
// unless the mouse is over the card.
(function () {
  var INTERVAL = 20000;
  document.querySelectorAll("[data-slider]").forEach(function (card) {
    var track = card.querySelector(".track");
    var n = track.children.length;
    var dots = card.querySelectorAll(".dot-btn");
    var i = 0, hover = false, timer = null;

    function show(k) {
      i = (k + n) % n;
      track.style.transform = "translateX(-" + i * 100 + "%)";
      card.querySelector(".prev").addEventListener("click", function () { show(i - 1); restart(); });
    card.querySelector(".next").addEventListener("click", function () { show(i + 1); restart(); });
    dots.forEach(function (d, j) { d.classList.toggle("active", j === i); });
    }
    function restart() {
      clearInterval(timer);
      timer = setInterval(function () { if (!hover) show(i + 1); }, INTERVAL);
    }

    show(0);
    if (n < 2) return;
    card.addEventListener("mouseenter", function () { hover = true; });
    card.addEventListener("mouseleave", function () { hover = false; restart(); });
    dots.forEach(function (d, j) {
      d.addEventListener("click", function () { show(j); restart(); });
    });
    restart();
  });
})();
