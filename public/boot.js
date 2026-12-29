/*
 * Runs in <head> before the page is first painted.
 *
 * While the React bundle loads, it hides the static fallback and paints the
 * hero gradient instead, so visitors never see the fallback hero flash before
 * the intro plays. The React app removes the class as soon as it mounts; if it
 * has not mounted within five seconds, the fallback is shown again.
 */
(function () {
  var root = document.documentElement;
  root.classList.add("js-boot");
  window.setTimeout(function () {
    root.classList.remove("js-boot");
  }, 5000);
})();
