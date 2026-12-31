// QazRikai: язык страницы, слова в подсказках, видео. Общий файл для всех страниц.
(function () {
'use strict';
// Меню, подвал и надпись на время отправки
var COMMON = {
  ru: {"news": "Что нового?", "qa": "Вопросы и ответы", "nav2": "Предложить слово", "priv": "Конфиденциальность", "mail": "Написать нам", "thanks": "☕ Сказать спасибо", "sending": "Отправка..."},
  kk: {"news": "Жаңалықтар", "qa": "Сұрақтар мен жауаптар", "nav2": "Сөз ұсыну", "priv": "Құпиялық саясаты", "mail": "Бізге жазу", "thanks": "☕ Рақмет айту", "sending": "Жіберілуде..."},
  en: {"news": "What’s new", "qa": "Questions and answers", "nav2": "Suggest a word", "priv": "Privacy", "mail": "Contact us", "thanks": "☕ Buy me a coffee", "sending": "Sending..."},
  ja: {"news": "更新情報", "qa": "よくある質問", "nav2": "単語を提案", "priv": "プライバシー", "mail": "お問い合わせ", "thanks": "☕ コーヒーをおごる", "sending": "送信中..."}
};
// Подсказки к казахским словам. Казахская версия показывает русские переводы, как и расширение.
// rows: [цвет метки, метка, перевод]; gram: разбор окончаний
var WORDS = {
  ru: {
    dos: {"rows": [["n", "СУЩ", "друг"]], "gram": [{"s": "-тар", "d": "мн. ч.", "plus": ""}, {"s": "-ымыз", "d": "наш", "plus": "+"}, {"s": "-ға", "d": "дат. п. («куда»)", "plus": "+"}]},
    gharyshker: {"rows": [["n", "СУЩ", "космонавт"]]},
    hat: {"rows": [["n", "СУЩ", "письмо"]]},
    kiik: {"rows": [["n", "СУЩ", "сайгак; антилопа"]]},
    kilt: {"rows": [["n", "СУЩ", "ключ; гаечный ключ"], ["o", "НАР", "резко; вдруг"]]},
    qaban: {"rows": [["n", "СУЩ", "кабан"]]},
    qamys: {"rows": [["n", "СУЩ", "камыш; тростник"]]},
    qazaqsha: {"rows": [["o", "НАР", "по-казахски"]]},
    qosh: {"rows": [["p", "ФРАЗА", "добро пожаловать"]]},
    qulyp: {"rows": [["n", "СУЩ", "замок"]]},
    rahmet: {"rows": [["n", "СУЩ", "благодарность; милость"], ["o", "МЕЖД", "спасибо"]]},
    raketa: {"rows": [["n", "СУЩ", "ракета"]]},
    salem: {"rows": [["n", "СУЩ", "приветствие"], ["o", "МЕЖД", "привет"]]},
    soz: {"rows": [["n", "СУЩ", "слово; речь; разговор"]]},
    suraq: {"rows": [["n", "СУЩ", "вопрос"]]},
    tuie: {"rows": [["n", "СУЩ", "верблюд"]]},
    tulip: {"rows": [["n", "СУЩ", "тюльпан"]]},
    yurt: {"rows": [["n", "СУЩ", "юрта"]]},
    zhana: {"rows": [["o", "ПРИЛ", "новый"], ["o", "НАР", "только что; недавно"]]},
    zhanalyq: {"rows": [["n", "СУЩ", "новость; новшество; открытие (научное)"]]},
    zhauap: {"rows": [["n", "СУЩ", "ответ"]]},
    zhol: {"rows": [["n", "СУЩ", "дорога; раз; строка"]]},
    zholbarys: {"rows": [["n", "СУЩ", "тигр"]]},
    zhyl: {"rows": [["n", "СУЩ", "год"]], "gram": [{"s": "-ы", "d": "его/её", "plus": ""}]},
    zhyly: {"rows": [["o", "ПРИЛ", "теплый"]]}
  },
  en: {
    dos: {"rows": [["n", "N", "friend"]], "gram": [{"s": "-тар", "d": "plural", "plus": ""}, {"s": "-ымыз", "d": "our", "plus": "+"}, {"s": "-ға", "d": "dative", "plus": "+"}]},
    gharyshker: {"rows": [["n", "N", "cosmonaut; astronaut"]]},
    hat: {"rows": [["n", "N", "letter"]]},
    kiik: {"rows": [["n", "N", "saiga; antelope"]]},
    kilt: {"rows": [["n", "N", "key; wrench"], ["o", "ADV", "abruptly; suddenly"]]},
    qaban: {"rows": [["n", "N", "boar"]]},
    qamys: {"rows": [["n", "N", "reed"]]},
    qazaqsha: {"rows": [["o", "ADV", "in Kazakh"]]},
    qosh: {"rows": [["p", "PHRASE", "welcome"]]},
    qulyp: {"rows": [["n", "N", "lock"]]},
    rahmet: {"rows": [["n", "N", "gratitude; mercy"], ["o", "INTJ", "thank you"]]},
    raketa: {"rows": [["n", "N", "rocket; missile"]]},
    salem: {"rows": [["n", "N", "greeting"], ["o", "INTJ", "hello; hi"]]},
    soz: {"rows": [["n", "N", "word; speech"]]},
    suraq: {"rows": [["n", "N", "question"]]},
    tuie: {"rows": [["n", "N", "camel"]]},
    tulip: {"rows": [["n", "N", "tulip"]]},
    yurt: {"rows": [["n", "N", "yurt (felt dwelling)"]]},
    zhana: {"rows": [["o", "ADJ", "new"], ["o", "ADV", "just now; recently"]]},
    zhanalyq: {"rows": [["n", "N", "news; innovation; discovery"]]},
    zhauap: {"rows": [["n", "N", "answer; response"]]},
    zhol: {"rows": [["n", "N", "road; time; line"]]},
    zholbarys: {"rows": [["n", "N", "tiger"]]},
    zhyl: {"rows": [["n", "N", "year"]], "gram": [{"s": "-ы", "d": "his/her", "plus": ""}]},
    zhyly: {"rows": [["o", "ADJ", "warm"]]}
  },
  jp: {
    dos: {"rows": [["n", "名", "友達 (tomodachi)"]], "gram": [{"s": "-тар", "d": "複数", "plus": ""}, {"s": "-ымыз", "d": "私たちの", "plus": "+"}, {"s": "-ға", "d": "与格", "plus": "+"}]},
    gharyshker: {"rows": [["n", "名", "宇宙飛行士 (uchū hikōshi)"]]},
    hat: {"rows": [["n", "名", "手紙 (tegami)"]]},
    kiik: {"rows": [["n", "名", "サイガ (saiga)"]]},
    kilt: {"rows": [["n", "名", "鍵 (kagi); レンチ (renchi)"], ["o", "副", "急に (kyū ni)"]]},
    qaban: {"rows": [["n", "名", "イノシシ (inoshishi)"]]},
    qamys: {"rows": [["n", "名", "葦 (ashi)"]]},
    qazaqsha: {"rows": [["o", "副", "カザフ語で (kazafugo de)"]]},
    qosh: {"rows": [["p", "慣用句", "ようこそ (yōkoso)"]]},
    qulyp: {"rows": [["n", "名", "錠 (jō)"]]},
    rahmet: {"rows": [["n", "名", "感謝 (kansha); 慈悲 (jihi)"], ["o", "感", "ありがとう (arigatō)"]]},
    raketa: {"rows": [["n", "名", "ロケット (roketto); ミサイル (misairu)"]]},
    salem: {"rows": [["n", "名", "挨拶 (aisatsu)"], ["o", "感", "こんにちは (konnichiwa); やあ (yā)"]]},
    soz: {"rows": [["n", "名", "言葉 (kotoba)"]]},
    suraq: {"rows": [["n", "名", "質問 (shitsumon)"]]},
    tuie: {"rows": [["n", "名", "ラクダ (rakuda)"]]},
    tulip: {"rows": [["n", "名", "チューリップ (chūrippu)"]]},
    yurt: {"rows": [["n", "名", "ユルト (yuruto)"]]},
    zhana: {"rows": [["o", "形", "新しい (atarashii)"], ["o", "副", "たった今 (tatta ima); 最近 (saikin)"]]},
    zhanalyq: {"rows": [["n", "名", "ニュース (nyūsu); 新しさ (atarashisa); 発見 (hakken)"]]},
    zhauap: {"rows": [["n", "名", "答え (kotae)"]]},
    zhol: {"rows": [["n", "名", "道 (michi); 回 (kai); 行 (gyō)"]]},
    zholbarys: {"rows": [["n", "名", "虎 (tora)"]]},
    zhyl: {"rows": [["n", "名", "年 (toshi)"]], "gram": [{"s": "-ы", "d": "彼の", "plus": ""}]},
    zhyly: {"rows": [["o", "形", "暖かい (atatakai)"]]}
  }
};
var GROUP = { ru: 'ru', kk: 'ru', en: 'en', ja: 'jp' };
var GUEST = { ru: 'ru', kk: 'en', en: 'en', ja: 'jp' };
var JP_FONT = 'https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400..900&display=swap';
var root = document.documentElement, listeners = [];
function all(q) { return Array.prototype.slice.call(document.querySelectorAll(q)); }
function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
function text(key) { var l = QR.lang; return key.slice(0, 2) === 'c.' ? COMMON[l][key.slice(2)] : window.PAGE[l][key]; }
function fill(box, nodes) { box.textContent = ''; nodes.forEach(function (n) { box.appendChild(n); }); }
function row(r) { var s = el('span', 'row'); s.appendChild(el('span', 'tag ' + r[0], r[1])); s.appendChild(el('span', '', r[2])); return s; }
function gram(g) {
  var s = el('span'), b = el('b', '', g.s); b.lang = 'kk';
  if (g.plus !== undefined) s.appendChild(document.createTextNode(g.plus + ' '));
  s.appendChild(b); s.appendChild(document.createTextNode(' ' + g.d + (g.plus !== undefined ? ' ' : ''))); return s;
}
function apply(lang) {
  var before = QR.lang; QR.lang = lang; root.lang = lang;
  if (lang === 'ja' && !document.getElementById('jp-font')) { var f = el('link'); f.id = 'jp-font'; f.rel = 'stylesheet'; f.href = JP_FONT; document.head.appendChild(f); }
  document.title = text('title');
  var m = document.querySelector('meta[name=description]'); if (m) m.content = text('description');
  all('[data-t]').forEach(function (e) { e.textContent = text(e.getAttribute('data-t')); });
  all('[data-attr]').forEach(function (e) { e.getAttribute('data-attr').split(',').forEach(function (p) { var i = p.indexOf(':'); e.setAttribute(p.slice(0, i), text(p.slice(i + 1))); }); });
  var w = WORDS[GROUP[lang]];
  all('[data-rows]').forEach(function (e) { fill(e, w[e.getAttribute('data-rows')].rows.map(row)); });
  all('[data-gram]').forEach(function (e) { fill(e, w[e.getAttribute('data-gram')].gram.map(gram)); });
  all('[data-guest]').forEach(function (e) { e.style.display = e.getAttribute('data-guest') === GUEST[lang] ? 'inline' : 'none'; });
  all('.lang button').forEach(function (b) { var on = b.getAttribute('data-lang') === lang; b.classList.toggle('cur', on); b.setAttribute('aria-pressed', on); });
  // Новый элемент вместо старого, чтобы плеер начинал с обложки и 0:00
  if (before !== lang) all('video[data-video]').forEach(function (v) { v.pause(); var n = v.cloneNode(false); n.poster = text('poster'); n.src = text('video'); v.parentNode.replaceChild(n, v); });
  listeners.forEach(function (fn) { fn(lang); });
}
var QR = window.QR = { lang: 'ru', text: text, all: all, el: el, group: function () { return GROUP[QR.lang]; }, onLang: function (fn) { listeners.push(fn); fn(QR.lang); } };
all('.lang button').forEach(function (b) { b.addEventListener('click', function () { var l = b.getAttribute('data-lang'); try { localStorage.setItem('qazrikai_lang', l); } catch (e) {} apply(l); }); });
apply(window.QR_LANG || 'ru');
root.style.visibility = '';
// Только для просмотра папки двойным щелчком, без сервера: /news открывает news.html
if (location.protocol === 'file:') all('a[href^="/"]').forEach(function (a) { var h = a.getAttribute('href').slice(1); a.setAttribute('href', (h || 'index') + '.html'); });
})();
