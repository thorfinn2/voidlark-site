(function () {
  var root = document.querySelector('[data-defense-lab]');
  if (!root) return;

  var tabs = Array.prototype.slice.call(root.querySelectorAll('[data-defense-tab]'));
  var panels = Array.prototype.slice.call(root.querySelectorAll('[data-defense-panel]'));

  function show(id) {
    tabs.forEach(function (tab) {
      var on = tab.getAttribute('data-defense-tab') === id;
      tab.setAttribute('aria-selected', on ? 'true' : 'false');
      tab.tabIndex = on ? 0 : -1;
    });
    panels.forEach(function (panel) {
      panel.hidden = panel.getAttribute('data-defense-panel') !== id;
    });
  }

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      show(tab.getAttribute('data-defense-tab'));
    });
    tab.addEventListener('keydown', function (event) {
      var index = tabs.indexOf(tab);
      var next = index;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % tabs.length;
      else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = tabs.length - 1;
      else return;
      event.preventDefault();
      var target = tabs[next];
      show(target.getAttribute('data-defense-tab'));
      target.focus();
    });
  });

  root.querySelectorAll('[data-defense-run]').forEach(function (button) {
    button.addEventListener('click', function () {
      var id = button.getAttribute('data-defense-run');
      var panel = root.querySelector('[data-defense-panel="' + id + '"]');
      var result = root.querySelector('[data-defense-result="' + id + '"]');
      if (!panel || !result) return;
      panel.classList.add('is-blocked');
      result.textContent = result.getAttribute('data-done') || '';
      var logLabel = root.querySelector('[data-defense-log-label="' + id + '"]');
      var log = root.querySelector('[data-defense-log="' + id + '"]');
      if (logLabel) logLabel.hidden = false;
      if (log) log.hidden = false;
    });
  });
})();
