// Accessible accordion for the FAQ page
(function () {
  var btns = document.querySelectorAll('.acc-btn');
  btns.forEach(function (btn) {
    var panel = document.getElementById(btn.getAttribute('aria-controls'));
    btn.addEventListener('click', function () {
      var expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', !expanded);
      if (expanded) {
        panel.style.maxHeight = '0px';
        panel.classList.remove('open');
        panel.hidden = false;
      } else {
        panel.classList.add('open');
        panel.style.maxHeight = panel.scrollHeight + 'px';
      }
    });
  });
  var all = document.getElementById('expand-all');
  if (all) {
    all.addEventListener('click', function () {
      var open = all.dataset.state !== 'open';
      btns.forEach(function (b) { if ((b.getAttribute('aria-expanded') === 'true') !== open) { b.click(); } });
      all.dataset.state = open ? 'open' : 'closed';
      all.textContent = open ? 'Collapse all answers' : 'Expand all answers';
    });
  }
})();
