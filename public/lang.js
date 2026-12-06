/* Choix de la langue : un seul petit script, sans réseau, sans dépendance.
   - Le sélecteur FR / EN / 中文 mémorise toujours le choix explicite (localStorage).
   - À la première visite de la racine "/" seulement, sans choix mémorisé, la langue vient de
     navigator.languages : zh* -> /zh/, en* ou autre langue non française -> /en/, fr -> reste.
   - Jamais de boucle : on ne redirige que depuis "/" et une seule fois par session. */
(function () {
  'use strict';

  var KEY = 'vl-lang';
  var SEEN = 'vl-seen';
  var HOME = { fr: '/', en: '/en/', zh: '/zh/' };

  function store(name) {
    try {
      return window[name];
    } catch (e) {
      return null;
    }
  }

  function read(area, key) {
    try {
      return area ? area.getItem(key) : null;
    } catch (e) {
      return null;
    }
  }

  function write(area, key, value) {
    try {
      if (!area) return false;
      area.setItem(key, value);
      return true;
    } catch (e) {
      return false;
    }
  }

  function detect() {
    var list =
      navigator.languages && navigator.languages.length
        ? navigator.languages
        : [navigator.language || ''];
    for (var i = 0; i < list.length; i++) {
      var code = String(list[i]).toLowerCase();
      if (code.indexOf('fr') === 0) return 'fr';
      if (code.indexOf('zh') === 0) return 'zh';
      if (code.indexOf('en') === 0) return 'en';
    }
    return 'en';
  }

  var local = store('localStorage');
  var session = store('sessionStorage');

  // Le sélecteur gagne toujours : un clic mémorise la langue choisie.
  document.addEventListener('click', function (event) {
    var node = event.target;
    var link = node && node.closest ? node.closest('a[data-lang-switch]') : null;
    var choice = link ? link.getAttribute('data-lang-switch') : null;
    if (choice && HOME[choice]) write(local, KEY, choice);
  });

  // Une seule décision par session, et seulement sur la racine exacte.
  var seen = read(session, SEEN);
  var canRemember = write(session, SEEN, '1');
  if (seen || !canRemember || location.pathname !== '/') return;

  var saved = read(local, KEY);
  var target = HOME[saved] ? saved : detect();
  if (!HOME[saved]) write(local, KEY, target);
  if (target !== 'fr') location.replace(HOME[target] + location.hash);
})();
