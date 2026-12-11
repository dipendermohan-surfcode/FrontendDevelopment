// Marks the current page in the main navigation when the markup has not already.
// Vanilla only: no libraries anywhere in this repo.
(function () {
  "use strict";

  var here = window.location.pathname.split("/").pop() || "index.html";

  document.querySelectorAll(".site-nav a").forEach(function (link) {
    if (link.getAttribute("href") === here) {
      link.setAttribute("aria-current", "page");
    }
  });
})();
