/* The owner's control page. It only writes the text of control.json; saving it needs the owner's GitHub sign-in,
   so no password or key is kept on this site. */
(function () {
  'use strict';
  var form = document.getElementById('control'), box = document.getElementById('closed'), out = document.getElementById('out');
  var switches = ['practice', 'exams', 'showAnswers', 'downloads'], numbers = ['examQuestions', 'secondsPerQuestion', 'maxLeaves'];
  var texts = ['notice', 'noticeOm'];
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function tick(value, label) { return '<label><input type="checkbox" name="closed" value="' + value + '"> ' + esc(label) + '</label>'; }

  box.innerHTML = Object.keys(ESI.bank).sort(function (a, b) { return parseInt(a, 10) - parseInt(b, 10); }).map(function (key) {
    var p = key.split(':'), name = 'Grade ' + p[0] + ' · ' + ESI.subjects[p[1]][0];
    return '<details class="fold"><summary>' + esc(name) + '</summary><p>' + tick(key, 'The whole subject') + '</p>' +
      (ESI.units[key] || []).map(function (u, i) { return '<p>' + tick(key + '/' + (i + 1), u.title) + '</p>'; }).join('') + '</details>';
  }).join('');

  function settings() {
    var set = {};
    texts.forEach(function (n) { set[n] = form.elements[n].value.trim(); });
    switches.forEach(function (n) { set[n] = form.elements[n].checked; });
    numbers.forEach(function (n) {
      var el = form.elements[n];
      set[n] = Math.min(+el.max, Math.max(+el.min, Math.round(+el.value) || +el.min));
    });
    set.closed = Array.prototype.filter.call(form.querySelectorAll('[name=closed]'), function (c) { return c.checked; })
      .map(function (c) { return c.value; });
    return JSON.stringify(set, null, 2) + '\n';
  }
  function show() { out.value = settings(); }

  fetch('control.json', { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (set) {
    texts.concat(numbers).forEach(function (n) { if (set[n] !== undefined) form.elements[n].value = set[n]; });
    switches.forEach(function (n) { form.elements[n].checked = set[n] !== false; });
    form.querySelectorAll('[name=closed]').forEach(function (c) { c.checked = (set.closed || []).indexOf(c.value) >= 0; });
    show();
  }).catch(function () {
    document.getElementById('said').textContent = 'The current settings could not be read. Reload the page before saving.';
  });
  form.addEventListener('input', show);
  form.addEventListener('submit', function (e) { e.preventDefault(); });
  document.getElementById('copy').addEventListener('click', function () {
    out.select();
    var done = function () { document.getElementById('said').textContent = 'Copied. Now paste it into the file on GitHub.'; };
    var byHand = function () { document.getElementById('said').textContent = 'Select the text below and copy it.'; };
    if (navigator.clipboard) navigator.clipboard.writeText(out.value).then(done, byHand); else byHand();
  });
})();
