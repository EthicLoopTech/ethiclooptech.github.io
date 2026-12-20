/* Runs first in <head>: sets the light/dark theme (device setting unless the visitor chose), marks JS as available,
   forces HTTPS and controls the one-second loading screen. */
(function () {
  var d = document.documentElement;
  d.classList.add("js");

  /* theme: saved choice, otherwise follow the device; keep following device changes until the visitor chooses */
  var saved = null;
  try { saved = localStorage.getItem("elt_theme"); } catch (e) {}
  var mq = window.matchMedia ? window.matchMedia("(prefers-color-scheme: light)") : null;
  d.setAttribute("data-theme", saved === "light" || saved === "dark" ? saved : (mq && mq.matches ? "light" : "dark"));
  if (mq) {
    var follow = function (e) {
      var s = null; try { s = localStorage.getItem("elt_theme"); } catch (x) {}
      if (s !== "light" && s !== "dark") { d.setAttribute("data-theme", e.matches ? "light" : "dark"); window.dispatchEvent(new Event("elt:theme")); }
    };
    if (mq.addEventListener) mq.addEventListener("change", follow); else if (mq.addListener) mq.addListener(follow);
  }

  /* https */
  try {
    var local = /^(localhost|127\.|0\.0\.0\.0|\[::1\]|.*\.local)$/.test(location.hostname);
    if (location.protocol === "http:" && !local) { location.replace("https:" + location.href.substring(location.protocol.length)); return; }
  } catch (e) {}

  /* loading screen: first visit of a session, about one second */
  var seen = false;
  try { seen = sessionStorage.getItem("elt_seen") === "1"; } catch (e) {}
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (seen || reduce) { d.classList.add("no-preload"); return; }
  var start = Date.now();
  function hide() {
    var p = document.getElementById("preloader");
    if (!p) return;
    setTimeout(function () {
      p.classList.add("hide");
      try { sessionStorage.setItem("elt_seen", "1"); } catch (e) {}
      setTimeout(function () { if (p.parentNode) p.parentNode.removeChild(p); }, 700);
    }, Math.max(0, 1150 - (Date.now() - start)));
  }
  if (document.readyState === "complete") hide(); else window.addEventListener("load", hide);
})();
