// QazRikai: форма «Предложить слово». Адрес и вид данных те же, что в прежней suggest.html.
(function () {
'use strict';
var SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbynUXqWxMo8Y39Iq3ijsKd99QjWy6aZh2VpN7HyK7NPzPPT8mzZFHlAQhygrQv4NqCN/exec';
var MAX = 5 * 1024 * 1024;
var form = document.getElementById('suggest-form'), send = document.getElementById('send'), error = document.getElementById('form-error'), again = document.getElementById('again');
var input = form.querySelector('input[type=file]'), fileRow = document.getElementById('file-row'), fileBig = document.getElementById('file-big'), type = 'new_word', busy = false;
function view(name) { QR.all('[data-view]').forEach(function (e) { e.hidden = e.getAttribute('data-view') !== name; }); }
function setType(t) {
  type = t; error.hidden = true;
  QR.all('.tab').forEach(function (b) { var on = b.getAttribute('data-type') === t; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
  QR.all('[data-type-only]').forEach(function (e) {
    var on = e.getAttribute('data-type-only') === t; e.hidden = !on;
    // Поля скрытых вкладок не отправляются и не мешают проверке
    Array.prototype.forEach.call(e.querySelectorAll('input,textarea'), function (i) { i.disabled = !on; });
  });
}
function dropFile() { input.value = ''; fileRow.hidden = true; fileBig.hidden = true; }
function readFile() {
  var f = type === 'bug' && input.files[0];
  if (!f) return Promise.resolve(null);
  return new Promise(function (ok, no) {
    var r = new FileReader(); r.onerror = function () { no(r.error); };
    r.onload = function () { ok({ name: f.name, mimeType: f.type, data: r.result.split(',')[1] }); }; r.readAsDataURL(f);
  });
}
function label() { send.textContent = busy ? QR.text('c.sending') : QR.text('send'); }
QR.all('.tab').forEach(function (b) { b.addEventListener('click', function () { if (!busy) setType(b.getAttribute('data-type')); }); });
input.addEventListener('change', function () {
  var f = input.files[0]; if (!f) { dropFile(); return; }
  if (f.size > MAX) { dropFile(); fileBig.hidden = false; return; }
  fileRow.firstElementChild.textContent = f.name + ' (' + Math.max(1, Math.round(f.size / 1024)) + ' KB)'; fileRow.hidden = false; fileBig.hidden = true;
});
document.getElementById('file-remove').addEventListener('click', dropFile);
form.addEventListener('submit', function (e) {
  e.preventDefault(); if (busy) return;
  var data = { type: type, lang: QR.lang };
  new FormData(form).forEach(function (v, k) { if (k !== 'screenshot') data[k] = v; });
  busy = true; send.disabled = true; error.hidden = true; label();
  readFile().then(function (shot) {
    if (shot) data.screenshot = shot;
    return fetch(SCRIPT_URL, { method: 'POST', body: JSON.stringify(data), headers: { 'Content-Type': 'text/plain;charset=utf-8' } });
  }).then(function (r) { return r.json(); }).then(function (r) {
    if (r.result !== 'success') throw new Error(r.error);
    form.reset(); dropFile(); view('sent');
  }).catch(function (err) { console.error(err); error.hidden = false; }).then(function () { busy = false; send.disabled = false; label(); });
});
again.addEventListener('click', function () { view('form'); setType(type); });
setType(type);
QR.onLang(label);
})();
