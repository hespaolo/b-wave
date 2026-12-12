/* Interruttore IT / EN.
   L'italiano è il testo scritto nella pagina. L'inglese arriva da window.I18N_EN:
     text      { "testo italiano": "english text" | function (core, node) }
     patterns  [ [RegExp, "sostituzione"] ]  per i testi con numeri o nomi dentro
   L'interruttore sta sempre in alto a destra, con le stesse misure su ogni pagina:
   posizione e misure sono qui, l'aspetto è in i18n/lang-switch.css (uno per sito).
   Funziona anche sui bundle compilati: traduce i nodi di testo quando compaiono. */
(function () {
  var cfg = window.I18N_EN || {};
  var dict = cfg.text || {};
  var patterns = cfg.patterns || [];
  var ATTRS = ['alt', 'title', 'placeholder', 'aria-label'];
  var KEY = 'site-lang';
  var texts = new WeakMap();
  var attrs = new WeakMap();
  var missing = (window.__i18nMissing = {});
  var titleIt = document.title;

  function initial() {
    var q = /[?&]lang=(it|en)\b/.exec(location.search);
    if (q) return q[1];
    try {
      var s = localStorage.getItem(KEY);
      if (s === 'it' || s === 'en') return s;
    } catch (e) {}
    return /^it\b/i.test(navigator.language || '') ? 'it' : 'en';
  }
  var lang = initial();

  function lookup(src, node) {
    var core = src.replace(/\s+/g, ' ').trim();
    if (!core) return null;
    var hit = null;
    if (Object.prototype.hasOwnProperty.call(dict, core)) {
      hit = dict[core];
      if (typeof hit === 'function') hit = hit(core, node);
    } else {
      for (var i = 0; i < patterns.length; i++) {
        if (patterns[i][0].test(core)) {
          hit = core.replace(patterns[i][0], patterns[i][1]);
          break;
        }
      }
    }
    if (hit == null) {
      if (/[A-Za-zÀ-ÿ]{3}/.test(core)) missing[core] = 1;
      return null;
    }
    return /^\s*/.exec(src)[0] + hit + /\s*$/.exec(src)[0];
  }

  function skipped(el) {
    for (; el && el.nodeType === 1; el = el.parentNode) {
      var t = el.nodeName;
      if (t === 'SCRIPT' || t === 'STYLE' || t === 'TEXTAREA' || el.hasAttribute('data-i18n-skip')) return true;
    }
    return false;
  }

  function doText(n) {
    if (skipped(n.parentNode)) return;
    var v = n.nodeValue;
    var rec = texts.get(n);
    if (!rec || (v !== rec.src && v !== rec.out)) {
      rec = { src: v, out: undefined };
      texts.set(n, rec);
    }
    if (lang === 'en') {
      if (rec.out === undefined) rec.out = lookup(rec.src, n);
      if (rec.out != null && v !== rec.out) n.nodeValue = rec.out;
    } else if (v !== rec.src) {
      n.nodeValue = rec.src;
    }
  }

  function doAttrs(el) {
    if (skipped(el)) return;
    var store = attrs.get(el);
    for (var i = 0; i < ATTRS.length; i++) {
      var a = ATTRS[i];
      if (!el.hasAttribute(a)) continue;
      var v = el.getAttribute(a);
      if (!store) attrs.set(el, (store = {}));
      var rec = store[a];
      if (!rec || (v !== rec.src && v !== rec.out)) rec = store[a] = { src: v, out: undefined };
      if (lang === 'en') {
        if (rec.out === undefined) rec.out = lookup(rec.src, el);
        if (rec.out != null && v !== rec.out) el.setAttribute(a, rec.out);
      } else if (v !== rec.src) {
        el.setAttribute(a, rec.src);
      }
    }
  }

  function walk(root) {
    if (root.nodeType === 3) return doText(root);
    if (root.nodeType !== 1) return;
    doAttrs(root);
    var w = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, null);
    for (var n = w.nextNode(); n; n = w.nextNode()) {
      if (n.nodeType === 3) doText(n);
      else doAttrs(n);
    }
  }

  function apply() {
    document.documentElement.setAttribute('lang', lang);
    var t = lang === 'en' ? lookup(titleIt, null) : null;
    document.title = t != null ? t : titleIt;
    if (document.body) walk(document.body);
    var b = document.querySelectorAll('#lang-switch-1 button');
    for (var i = 0; i < b.length; i++) b[i].setAttribute('aria-pressed', String(b[i].getAttribute('data-lang') === lang));
  }

  function setLang(next) {
    lang = next;
    try {
      localStorage.setItem(KEY, next);
    } catch (e) {}
    apply();
  }

  function addSwitch() {
    var css =
      '#lang-switch-1{position:fixed;top:16px;right:16px;z-index:2147483000;display:flex;box-sizing:border-box;width:90px;height:38px}' +
      '#lang-switch-1 button{appearance:none;-webkit-appearance:none;box-sizing:border-box;flex:1 1 0;min-width:0;height:100%;margin:0;padding:0;' +
      'border:0;background:transparent;color:inherit;font:inherit;letter-spacing:inherit;cursor:pointer}' +
      '@media (max-width:520px){#lang-switch-1{top:12px;right:12px;width:80px;height:36px}}';
    var st = document.createElement('style');
    st.id = 'lang-switch-style-1';
    st.textContent = css;
    // per primo nell'head: il foglio del sito viene dopo e decide l'aspetto
    document.head.insertBefore(st, document.head.firstChild);
    var box = document.createElement('div');
    box.id = 'lang-switch-1';
    box.setAttribute('role', 'group');
    box.setAttribute('aria-label', 'Lingua / Language');
    box.setAttribute('data-i18n-skip', '');
    [['it', 'IT', 'Italiano'], ['en', 'EN', 'English']].forEach(function (l) {
      var b = document.createElement('button');
      b.id = 'lang-' + l[0] + '-1';
      b.type = 'button';
      b.textContent = l[1];
      b.setAttribute('data-lang', l[0]);
      b.setAttribute('aria-label', l[2]);
      b.addEventListener('click', function () {
        setLang(l[0]);
      });
      box.appendChild(b);
    });
    document.body.appendChild(box);
  }

  function start() {
    addSwitch();
    apply();
    new MutationObserver(function (list) {
      for (var i = 0; i < list.length; i++) {
        var m = list[i];
        if (m.type === 'characterData') doText(m.target);
        else if (m.type === 'attributes') doAttrs(m.target);
        else for (var j = 0; j < m.addedNodes.length; j++) walk(m.addedNodes[j]);
      }
    }).observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  }

  window.I18N = { set: setLang, get: function () { return lang; } };
  if (document.body) start();
  else document.addEventListener('DOMContentLoaded', start);
})();
