// Loan repayment calculator (sample rates only)
(function () {
  var form = document.getElementById('loan-form');
  if (!form) { return; }
  var amount = document.getElementById('amount');
  var years = document.getElementById('years');
  var rate = document.getElementById('rate');
  var out = document.getElementById('loan-result');
  var fmt = new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD', maximumFractionDigits: 0 });

  function calc() {
    var p = parseFloat(amount.value);
    var n = parseInt(years.value, 10) * 12;
    var r = parseFloat(rate.value) / 100 / 12;
    document.getElementById('amount-out').textContent = fmt.format(p);
    document.getElementById('years-out').textContent = years.value + ' years';
    document.getElementById('rate-out').textContent = parseFloat(rate.value).toFixed(2) + '% p.a.';
    var m = r === 0 ? p / n : p * r / (1 - Math.pow(1 + r, -n));
    var total = m * n;
    out.innerHTML = '<span>Estimated monthly repayment</span><strong>' + fmt.format(m) + '</strong>' +
      '<span>Total repaid ' + fmt.format(total) + ' (interest ' + fmt.format(total - p) + ')</span>';
  }
  form.addEventListener('input', calc);
  form.addEventListener('submit', function (e) { e.preventDefault(); calc(); });
  calc();
})();
