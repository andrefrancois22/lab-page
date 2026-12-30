// Loaded in <head> so the saved theme applies before the page paints.
(function () {
  var root = document.documentElement;
  if (localStorage.getItem("theme") === "dark") root.setAttribute("data-theme", "dark");

  function syncIcon(button) {
    var dark = root.getAttribute("data-theme") === "dark";
    button.innerHTML = dark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    button.setAttribute("aria-label", dark ? "Switch to day mode" : "Switch to night mode");
  }

  document.addEventListener("DOMContentLoaded", function () {
    var button = document.querySelector(".theme-toggle");
    if (!button) return;
    syncIcon(button);
    button.addEventListener("click", function () {
      if (root.getAttribute("data-theme") === "dark") {
        root.removeAttribute("data-theme");
        localStorage.setItem("theme", "light");
      } else {
        root.setAttribute("data-theme", "dark");
        localStorage.setItem("theme", "dark");
      }
      syncIcon(button);
    });
  });
})();
