(function () {
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem("lf-lang"); } catch (e) {}
  var lang = saved || ((navigator.language || "de").toLowerCase().indexOf("de") === 0 ? "de" : "en");
  function set(l) {
    root.lang = l;
    document.querySelectorAll(".lang button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.set === l));
    });
    try { localStorage.setItem("lf-lang", l); } catch (e) {}
  }
  document.querySelectorAll(".lang button").forEach(function (b) {
    b.addEventListener("click", function () { set(b.dataset.set); });
  });
  set(lang);
})();
