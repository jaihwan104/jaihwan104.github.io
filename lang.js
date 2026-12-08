// Shows one language at a time (ko / en / ja).
// Picks, in order: the URL hash (#en), the last choice, the browser
// language, then Korean. Elements marked data-lang="xx" are shown only for
// their language; links marked data-page keep the language across pages.
(function () {
  var LANGS = ['ko', 'en', 'ja'];
  var root = document.documentElement;

  function stored() {
    try { return localStorage.getItem('lang'); } catch (e) { return null; }
  }

  function remember(lang) {
    try { localStorage.setItem('lang', lang); } catch (e) {}
  }

  function initial() {
    var hash = location.hash.replace('#', '');
    if (LANGS.indexOf(hash) >= 0) return hash;
    var saved = stored();
    if (LANGS.indexOf(saved) >= 0) return saved;
    var nav = (navigator.language || '').slice(0, 2).toLowerCase();
    if (LANGS.indexOf(nav) >= 0) return nav;
    return 'ko';
  }

  function apply(lang) {
    root.lang = lang;
    var title = root.getAttribute('data-title-' + lang);
    if (title) document.title = title;

    document.querySelectorAll('[data-lang]').forEach(function (el) {
      el.hidden = el.getAttribute('data-lang') !== lang;
    });
    document.querySelectorAll('[data-set-lang]').forEach(function (b) {
      var on = b.getAttribute('data-set-lang') === lang;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    document.querySelectorAll('a[data-page]').forEach(function (a) {
      a.href = a.getAttribute('data-page') + '#' + lang;
    });
    if (history.replaceState) history.replaceState(null, '', '#' + lang);
  }

  function init() {
    apply(initial());
    document.querySelectorAll('[data-set-lang]').forEach(function (b) {
      b.addEventListener('click', function () {
        var lang = b.getAttribute('data-set-lang');
        remember(lang);
        apply(lang);
        window.scrollTo(0, 0);
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
