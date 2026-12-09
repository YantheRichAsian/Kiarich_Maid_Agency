/* Language toggle.
   Page text is rendered at build time; each language has its own URL
   (English at /, Chinese at /zh/). The toggle remembers the visitor's choice
   and navigates to the same page in the other language. */
(function () {
  var STORAGE_KEY = 'kiarich-lang';

  function init() {
    document.querySelectorAll('[data-lang-toggle]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var target = btn.getAttribute('data-lang-target');
        var href = btn.getAttribute('data-lang-href');
        try {
          localStorage.setItem(STORAGE_KEY, target);
        } catch (e) {}
        if (href) window.location.href = href + window.location.search + window.location.hash;
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
