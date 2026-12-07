// Gallery lightbox: click a thumbnail to see the large photo
(function () {
  var box = document.getElementById('lightbox');
  if (!box) { return; }
  var buttons = Array.prototype.slice.call(document.querySelectorAll('.thumbs button'));
  var img = box.querySelector('img');
  var cap = box.querySelector('figcaption');
  var closeBtn = box.querySelector('.lb-close');
  var index = 0, opener = null;

  function show(i) {
    index = (i + buttons.length) % buttons.length;
    var b = buttons[index];
    img.src = b.dataset.full;
    img.alt = b.dataset.alt;
    cap.textContent = b.dataset.caption + ' (' + (index + 1) + ' of ' + buttons.length + ')';
  }
  function open(i) {
    opener = buttons[i];
    show(i);
    box.hidden = false;
    box.classList.add('open');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }
  function close() {
    box.classList.remove('open');
    box.hidden = true;
    document.body.style.overflow = '';
    if (opener) { opener.focus(); }
  }
  buttons.forEach(function (b, i) { b.addEventListener('click', function () { open(i); }); });
  closeBtn.addEventListener('click', close);
  box.querySelector('.lb-prev').addEventListener('click', function () { show(index - 1); });
  box.querySelector('.lb-next').addEventListener('click', function () { show(index + 1); });
  box.addEventListener('click', function (e) { if (e.target === box) { close(); } });
  document.addEventListener('keydown', function (e) {
    if (!box.classList.contains('open')) { return; }
    if (e.key === 'Escape') { close(); }
    if (e.key === 'ArrowLeft') { show(index - 1); }
    if (e.key === 'ArrowRight') { show(index + 1); }
    if (e.key === 'Tab') { // keep focus inside the dialog
      var f = box.querySelectorAll('button');
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
})();
