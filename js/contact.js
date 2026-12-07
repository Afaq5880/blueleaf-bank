// Contact form validation with clear error and success messages
(function () {
  var form = document.getElementById('contact-form');
  if (!form) { return; }
  var status = document.getElementById('form-status');

  var rules = {
    name: function (v) { return v.trim().length < 2 ? 'Please enter your full name (at least 2 characters).' : ''; },
    email: function (v) {
      if (!v.trim()) { return 'Please enter your email address.'; }
      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'That email address does not look right. Example: name@example.com';
    },
    phone: function (v) {
      if (!v.trim()) { return ''; } // optional
      return /^[0-9 +()-]{8,16}$/.test(v.trim()) ? '' : 'Use 8 to 16 digits. You can include spaces, + or brackets.';
    },
    topic: function (v) { return v ? '' : 'Please choose a topic so we can route your message.'; },
    message: function (v) {
      var t = v.trim();
      if (t.length < 20) { return 'Please write at least 20 characters (you have ' + t.length + ').'; }
      return t.length > 500 ? 'Please keep your message under 500 characters.' : '';
    },
    consent: function (v, el) { return el.checked ? '' : 'Please tick the box so we can reply to you.'; }
  };

  function check(el) {
    var rule = rules[el.name];
    if (!rule) { return true; }
    var msg = rule(el.value, el);
    var field = el.closest('.field');
    var out = document.getElementById(el.id + '-error');
    field.classList.toggle('invalid', !!msg);
    el.setAttribute('aria-invalid', msg ? 'true' : 'false');
    if (out) { out.textContent = msg; }
    return !msg;
  }

  var count = document.getElementById('message-count');
  var msgEl = document.getElementById('message');
  msgEl.addEventListener('input', function () { count.textContent = msgEl.value.length + ' / 500'; });

  Array.prototype.forEach.call(form.elements, function (el) {
    if (!rules[el.name]) { return; }
    el.addEventListener('blur', function () { check(el); });
    el.addEventListener('input', function () { if (el.closest('.field').classList.contains('invalid')) { check(el); } });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var firstBad = null;
    Array.prototype.forEach.call(form.elements, function (el) {
      if (rules[el.name] && !check(el) && !firstBad) { firstBad = el; }
    });
    status.hidden = false;
    if (firstBad) {
      status.className = 'form-status fail';
      status.textContent = 'Please fix the highlighted fields and try again.';
      firstBad.focus();
      return;
    }
    var first = document.getElementById('name').value.trim().split(' ')[0];
    status.className = 'form-status success';
    status.textContent = 'Thank you, ' + first + '. Your message has been received (demo form: nothing is sent). We reply within 1 business day.';
    form.reset();
    count.textContent = '0 / 500';
    Array.prototype.forEach.call(form.elements, function (el) { el.removeAttribute('aria-invalid'); });
    status.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
})();
