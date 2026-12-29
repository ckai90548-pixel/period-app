/* UI Motion layer — Muse, 2026-12-29
   NumberFlow-style digit rolling for hero money values.
   Watches #safe-amount / .money.hero text changes (slider drags,
   re-renders) and rolls each digit; $ , . symbols stay aligned. */
(function () {
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;

  function roll(el, text) {
    if (el.dataset.nf === text) return;
    el.dataset.nf = text;
    el.innerHTML = text.split('').map(function (c) {
      if (/\d/.test(c)) {
        var col = '';
        for (var i = 0; i < 10; i++) col += '<span>' + i + '</span>';
        return '<span class="nf-d"><span class="nf-col" data-d="' + c + '">' + col + '</span></span>';
      }
      return '<span>' + c + '</span>';
    }).join('');
    requestAnimationFrame(function () {
      el.querySelectorAll('.nf-col').forEach(function (col) {
        col.style.transform = 'translateY(-' + col.dataset.d + 'em)';
      });
    });
  }

  function scan() {
    document.querySelectorAll('#safe-amount, .money.hero').forEach(function (el) {
      var text = (el.dataset.nf && el.querySelector('.nf-col'))
        ? el.dataset.nf
        : el.textContent.trim();
      if (/^[-$]?[\d,]+\.\d{2}$/.test(text)) roll(el, text);
    });
  }

  var scheduled = false;
  new MutationObserver(function () {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(function () { scheduled = false; scan(); });
  }).observe(document.getElementById('app'), {
    childList: true, subtree: true, characterData: true
  });
  scan();
})();
