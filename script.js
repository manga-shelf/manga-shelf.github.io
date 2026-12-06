/* Manga Shelf — landing page behavior
   (no dependencies; runs after the DOM is parsed) */

(function () {
  'use strict';

  // ---- current year in the footer ----
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // ---- installer button: not ready yet, explain instead of doing nothing ----
  var installer = document.getElementById('installer-btn');
  var toast = document.getElementById('toast');
  var hideTimer = null;

  if (installer && toast) {
    installer.addEventListener('click', function () {
      toast.classList.add('show');
      if (hideTimer) clearTimeout(hideTimer);
      hideTimer = setTimeout(function () {
        toast.classList.remove('show');
      }, 3200);
    });
  }
})();
