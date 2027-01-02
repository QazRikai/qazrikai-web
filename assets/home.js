// QazRikai: живая картинка на главной. Стрелка сама ходит по словам, пока человек не наведёт на слово.
(function () {
'use strict';
// a и c: место слова и окошка на компьютере, p и pc: на телефоне. Третье число: 1 = окошко над словом, 0 = под ним
var WORDS = [
  {"w": "қош келдіңіз", "gram": "", "a": [598, 432], "c": [608, 398, 1], "p": [52, 152], "pc": [116, 122, 1]},
  {"w": "қазақша", "gram": "", "a": [768, 450], "c": [768, 416, 1], "p": [142, 142], "pc": [150, 126, 1]},
  {"w": "сөйлеу", "gram": "-йік", "a": [902, 450], "c": [760, 416, 1], "p": [142, 162], "pc": [150, 126, 1]},
  {"w": "қала", "gram": "", "a": [1275, 612], "c": [1275, 586, 1], "p": [356, 208], "pc": [274, 230, 0]},
  {"w": "күн", "gram": "", "a": [960, 300], "c": [960, 326, 0], "p": [-99, -99], "pc": [-99, -99, 1]},
  {"w": "бұлт", "gram": "", "a": [1290, 250], "c": [1290, 276, 0], "p": [-99, -99], "pc": [-99, -99, 1]},
  {"w": "тау", "gram": "", "a": [130, 470], "c": [135, 496, 0], "p": [-99, -99], "pc": [-99, -99, 1]},
  {"w": "көлік", "gram": "", "a": [96, 646], "c": [130, 545, 1], "p": [-99, -99], "pc": [-99, -99, 1]},
  {"w": "киіз үй", "gram": "", "a": [340, 752], "c": [340, 726, 1], "p": [-99, -99], "pc": [-99, -99, 1]},
  {"w": "қызғалдақ", "gram": "", "a": [104, 792], "c": [135, 766, 1], "p": [-99, -99], "pc": [-99, -99, 1]},
  {"w": "көпір", "gram": "", "a": [978, 654], "c": [978, 628, 1], "p": [249, 358], "pc": [249, 343, 1]},
  {"w": "өзен", "gram": "", "a": [997, 795], "c": [997, 769, 1], "p": [-99, -99], "pc": [-99, -99, 1]}
];
// [цвет метки, метка, перевод]
var DICT = {
  ru: {
    "қош келдіңіз": [["p", "ФРАЗА", "добро пожаловать"]],
    "қазақша": [["o", "НАР", "по-казахски"]],
    "сөйлеу": [["v", "ГЛ", "говорить; разговаривать"], ["n", "СУЩ", "речь; говорение"]],
    "қала": [["n", "СУЩ", "город"]],
    "күн": [["n", "СУЩ", "солнце; день"]],
    "бұлт": [["n", "СУЩ", "облако; туча"]],
    "тау": [["n", "СУЩ", "гора"]],
    "қой": [["n", "СУЩ", "овца; баран"], ["o", "ЧАСТ", "же; ведь"]],
    "көлік": [["n", "СУЩ", "транспорт; машина"]],
    "киіз үй": [["n", "СУЩ", "юрта"]],
    "қызғалдақ": [["n", "СУЩ", "тюльпан"]],
    "дала": [["n", "СУЩ", "степь; поле; улица (снаружи)"]],
    "көпір": [["n", "СУЩ", "мост"]],
    "өзен": [["n", "СУЩ", "река"]]
  },
  en: {
    "қош келдіңіз": [["p", "PHRASE", "welcome"]],
    "қазақша": [["o", "ADV", "in Kazakh"]],
    "сөйлеу": [["v", "V", "to speak; to talk"], ["n", "N", "speech; speaking"]],
    "қала": [["n", "N", "city; town"]],
    "күн": [["n", "N", "sun; day"]],
    "бұлт": [["n", "N", "cloud"]],
    "тау": [["n", "N", "mountain"]],
    "қой": [["n", "N", "sheep"], ["o", "PART", "after all; you know"]],
    "көлік": [["n", "N", "transport; vehicle"]],
    "киіз үй": [["n", "N", "yurt (felt dwelling)"]],
    "қызғалдақ": [["n", "N", "tulip"]],
    "дала": [["n", "N", "steppe; field; outside"]],
    "көпір": [["n", "N", "bridge"]],
    "өзен": [["n", "N", "river"]]
  },
  jp: {
    "қош келдіңіз": [["p", "慣用句", "ようこそ (yōkoso)"]],
    "қазақша": [["o", "副", "カザフ語で (kazafugo de)"]],
    "сөйлеу": [["v", "動", "話す (hanasu)"], ["n", "名", "話すこと (hanasu koto)"]],
    "қала": [["n", "名", "都市 (toshi); 町 (machi)"]],
    "күн": [["n", "名", "太陽 (taiyō); 日 (hi)"]],
    "бұлт": [["n", "名", "雲 (kumo)"]],
    "тау": [["n", "名", "山 (yama)"]],
    "қой": [["n", "名", "羊 (hitsuji)"], ["o", "助", "〜よね (〜yo ne)"]],
    "көлік": [["n", "名", "乗り物 (norimono)"]],
    "киіз үй": [["n", "名", "ユルト (yuruto)"]],
    "қызғалдақ": [["n", "名", "チューリップ (chūrippu)"]],
    "дала": [["n", "名", "草原 (sōgen); 外 (soto)"]],
    "көпір": [["n", "名", "橋 (hashi)"]],
    "өзен": [["n", "名", "川 (kawa)"]]
  }
};
var card = document.getElementById('tour-card'), arrow = document.getElementById('tour-arrow'), word = document.getElementById('tour-word'), rows = document.getElementById('tour-rows'), gram = document.getElementById('tour-gram');
var buttons = QR.all('.word[data-i]'), at = 0, show = true, touched = false, land;
var calm = window.matchMedia('(prefers-reduced-motion: reduce)'), small = window.matchMedia('(max-width: 760px)');
function vars(e, o) { Object.keys(o).forEach(function (k) { e.style.setProperty(k, o[k]); }); }
function draw() {
  var o = WORDS[at];
  buttons.forEach(function (b) { b.classList.toggle('on', show && +b.getAttribute('data-i') === at); });
  if (arrow) { if (touched) { arrow.parentNode.removeChild(arrow); arrow = null; } else vars(arrow, { '--ax': o.a[0] + 8, '--ay': o.a[1] + 2, '--pax': o.p[0] + 6, '--pay': o.p[1] + 2 }); }
  vars(card, { '--cx': o.c[0], '--cy': o.c[1], '--ty': o.c[2] ? '-100%' : '0%', '--pcx': o.pc[0], '--pcy': o.pc[1], '--pty': o.pc[2] ? '-100%' : '0%' });
  card.style.opacity = show ? 1 : 0; card.style.transition = show ? 'opacity .18s' : 'none';
  word.textContent = o.w; rows.textContent = '';
  DICT[QR.group()][o.w].forEach(function (r) {
    var d = QR.el('div'), t = QR.el('span', '', r[2]);
    d.style.cssText = 'display:flex;align-items:baseline;gap:10px;padding-top:7px'; t.style.cssText = 'font-size:18px;line-height:1.3;font-weight:500;color:#1F2937';
    d.appendChild(QR.el('span', 'tag0 ' + r[0], r[1])); d.appendChild(t); rows.appendChild(d);
  });
  gram.hidden = !o.gram; gram.firstElementChild.textContent = o.gram;
}
buttons.forEach(function (b) {
  function pick() { at = +b.getAttribute('data-i'); show = true; touched = true; clearTimeout(land); draw(); }
  ['mouseenter', 'focus', 'click'].forEach(function (e) { b.addEventListener(e, pick); });
});
setInterval(function () {
  if (touched || calm.matches) return;
  var skip = [4, 5, 6, 7, 8, 9, 11]; // этих слов на телефоне нет
  do { at = (at + 1) % WORDS.length; } while (small.matches && skip.indexOf(at) > -1);
  show = false; draw(); clearTimeout(land); land = setTimeout(function () { show = true; draw(); }, 750);
}, 2900);
QR.onLang(draw);
})();

// Телефон: на главной вертикальный ролик, а кнопка «Смотреть видео» прокручивает к нему и сразу включает
(function () {
  var box = document.getElementById('video'), btn = document.getElementById('watch');
  if (!box) return;
  var phone = window.matchMedia('(max-width:880px) and (hover:none)');
  function film() { return box.querySelector('video'); }
  // Без playsinline iPhone сам открывает ролик на весь экран, когда нажимают ▶ на нём
  function inline(v, on) { if (on) v.setAttribute('playsinline', ''); else v.removeAttribute('playsinline'); }
  function fit() {
    var v = film(), t = phone.matches ? 'Tall' : '', src = QR.text('video' + t);
    v.controls = true;
    inline(v, !phone.matches);
    if (v.getAttribute('src') === src) return;
    v.pause();
    var n = v.cloneNode(false);
    n.poster = QR.text('poster' + t); n.src = src;
    v.parentNode.replaceChild(n, v);
  }
  QR.onLang(fit);
  // Поворот телефона не должен сбрасывать ролик, который сейчас идёт
  if (phone.addEventListener) phone.addEventListener('change', function () { if (film().paused) fit(); });
  // Кнопки плеера возвращаются по касанию, на паузе, в конце и при ошибке
  ['click', 'pause', 'ended', 'error'].forEach(function (n) {
    box.addEventListener(n, function (e) { if (e.target === film()) e.target.controls = true; }, true);
  });
  // Android и iPad: то же самое командой. «Смотреть видео» включает ролик внутри страницы
  box.addEventListener('play', function (e) {
    var v = e.target;
    if (v !== film() || !phone.matches || v.hasAttribute('playsinline') || /iPhone|iPod/.test(navigator.userAgent)) return;
    if (!v.requestFullscreen || document.fullscreenElement) return;
    var p = v.requestFullscreen();
    if (p && p.catch) p.catch(function () {});
  }, true);
  box.addEventListener('ended', function (e) { if (e.target === film()) inline(e.target, !phone.matches); }, true);
  if (btn) btn.addEventListener('click', function (e) {
    e.preventDefault();
    var v = film();
    inline(v, true);
    var p = v.play();
    // Safari не убирает кнопки плеера, если ролик включила страница: начинаем без них
    v.controls = false;
    if (p && p.catch) p.catch(function () { v.controls = true; });
    v.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
})();
