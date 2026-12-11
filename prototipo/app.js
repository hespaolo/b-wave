(function () {
  var B = window.BWave, React = window.React, h = React.createElement;
  var html = window.htm.bind(h);
  var useState = React.useState, useRef = React.useRef, useEffect = React.useEffect;

  var A = {
    wave: 'assets/emi-wave.png', love: 'assets/emi-love.png', calm: 'assets/emi-calm.png', happy: 'assets/emi-happy.png',
    rest: 'assets/emi-rest.png', trio: 'assets/piastrine-trio.png', heart: 'assets/heart-3d.png', wordmark: 'assets/wordmark-plum.svg', wm3d: 'assets/wordmark-3d.png', 'bt-a-pos': 'assets/bt-a-pos.png', 'bt-a-neg': 'assets/bt-a-neg.png', 'bt-b-pos': 'assets/bt-b-pos.png', 'bt-b-neg': 'assets/bt-b-neg.png', 'bt-ab-pos': 'assets/bt-ab-pos.png', 'bt-ab-neg': 'assets/bt-ab-neg.png', 'bt-o-pos': 'assets/bt-o-pos.png', 'bt-o-neg': 'assets/bt-o-neg.png', 'medal-bronze': 'assets/medal-bronze.png', 'medal-silver': 'assets/medal-silver.png', 'medal-gold': 'assets/medal-gold.png', 'medal-platinum': 'assets/medal-platinum.png', 'medal-ruby': 'assets/medal-ruby.png', 'trophy-bronze': 'assets/trophy-bronze.png', 'trophy-silver': 'assets/trophy-silver.png', 'trophy-gold': 'assets/trophy-gold.png', 'trophy-royal': 'assets/trophy-royal.png', 'badge-10': 'assets/badge-10.png', 'badge-hero': 'assets/badge-hero.png', 'badge-team': 'assets/badge-team.png', 'badge-community': 'assets/badge-community.png', 'badge-calendar': 'assets/badge-calendar.png', 'badge-first': 'assets/badge-first.png', 'emi-donating': 'assets/emi-donating.png', 'emi-courier': 'assets/emi-courier.png', 'emi-medal': 'assets/emi-medal.png', 'emi-heart': 'assets/emi-heart.png', 'emi-doctor': 'assets/emi-doctor.png', 'emi-nurse': 'assets/emi-nurse.png', 'emi-teacher': 'assets/emi-teacher.png', 'emi-scientist': 'assets/emi-scientist.png', piastrina: 'assets/piastrina.png', leuco: 'assets/leuco-duo.png'
  };

  /* ---------- dati di esempio ---------- */
  var DAYS = { '7': ['L', 'lunedì'], '8': ['M', 'martedì'], '9': ['M', 'mercoledì'], '10': ['G', 'giovedì'], '11': ['V', 'venerdì'], '12': ['S', 'sabato'], '13': ['D', 'domenica'] };
  var CENTERS = [
    { id: 'molinette', name: 'Ospedale Molinette', address: 'Corso Bramante 88, Torino', distance: '1,4 km', x: 172, y: 300, closed: ['13'] },
    { id: 'mauriziano', name: 'Ospedale Mauriziano', address: 'Largo Turati 62, Torino', distance: '2,1 km', x: 100, y: 220, closed: ['9', '13'] },
    { id: 'mariavittoria', name: 'Ospedale Maria Vittoria', address: 'Via Cibrario 72, Torino', distance: '3,3 km', x: 60, y: 140, closed: ['7', '13'] },
    { id: 'sgb', name: 'Ospedale San Giovanni Bosco', address: 'Piazza del Donatore di Sangue 3, Torino', distance: '4,8 km', x: 300, y: 150, closed: ['12', '13'] }
  ];
  var SLOTS = ['7:30', '8:00', '8:30', { value: '9:00', disabled: true }, '9:30', '10:00'];
  var TIPI = [{ value: 'sangue', label: 'Sangue intero · circa 10 min' }, { value: 'plasma', label: 'Plasma · circa 45 min' }, { value: 'piastrine', label: 'Piastrine · circa 90 min' }];
  var TIPO_LABEL = { sangue: 'Sangue intero', plasma: 'Plasma', piastrine: 'Piastrine' };
  var TIPO_SHORT = { sangue: 'sangue', plasma: 'plasma', piastrine: 'piastrine' };


  var GUIDES = [
    { k: 'sangue', icon: 'drop', t: 'Sangue intero', q: 'circa 450 ml', d: 'circa 10 minuti', f: 'ogni 90 giorni', n: 'Uomini fino a 4 volte l’anno, donne in età fertile fino a 2.' },
    { k: 'plasma', icon: 'flask', t: 'Plasma', q: 'circa 600 ml', d: 'circa 35–50 minuti', f: 'dopo 14–30 giorni', n: 'Una macchina separa il plasma e ti restituisce i globuli rossi. L’intervallo dipende dal centro.' },
    { k: 'piastrine', icon: 'activity', t: 'Piastrine', q: 'in aferesi', d: 'da 1 a 2 ore', f: 'dopo 14 giorni', n: 'Si raccolgono 8–10 volte le piastrine di una donazione di sangue intero.' }
  ];
  var MYTHS = [
    { m: 'Con un tatuaggio non puoi più donare.', f: 'Falso. Dopo un tatuaggio o un piercing aspetti 4 mesi, poi puoi tornare a donare.' },
    { m: 'Bisogna presentarsi a digiuno.', f: 'Falso. Prima di donare puoi prendere un tè, un caffè o un succo di frutta.' },
    { m: 'Il sangue si può produrre in laboratorio.', f: 'Falso. Ad oggi l’unico modo per avere sangue da trasfondere è la donazione.' },
    { m: 'Chiunque può donare.', f: 'Non proprio. Servono 18–65 anni (60 per la prima volta), almeno 50 kg e buona salute.' }
  ];
  var QUIZ = [
    { q: 'Quanti giorni devono passare tra due donazioni di sangue intero?', o: ['30', '60', '90'], a: 2, e: 'Almeno 90 giorni, sia per gli uomini sia per le donne.' },
    { q: 'Quanto pesa almeno chi dona?', o: ['45 kg', '50 kg', '60 kg'], a: 1, e: 'Il peso minimo per donare è 50 kg.' },
    { q: 'Da una sacca di sangue intero quanti emocomponenti si ricavano?', o: ['1', '2', '3'], a: 2, e: 'Tre: globuli rossi, plasma e piastrine.' }
  ];

  var ACH = [
    { g: 'Donazioni', items: [
      { img: 'badge-first', t: 'Prima donazione', d: '14 marzo 2022', on: true },
      { img: 'medal-bronze', t: '3 donazioni', d: 'Bronzo', on: true },
      { img: 'medal-silver', t: '5 donazioni', d: 'Argento', on: true },
      { img: 'badge-10', t: '10 donazioni', d: '9 su 10', p: 0.9 },
      { img: 'medal-gold', t: '20 donazioni', d: 'Oro', p: 0.45 },
      { img: 'medal-platinum', t: '30 donazioni', d: 'Platino', p: 0.3 },
      { img: 'medal-ruby', t: '50 donazioni', d: 'Rubino', p: 0.18 } ] },
    { g: 'Fedeltà', items: [
      { img: 'trophy-bronze', t: '1 anno', d: 'da donatore', on: true },
      { img: 'trophy-silver', t: '2 anni', d: 'da donatore', on: true },
      { img: 'trophy-gold', t: '4 anni', d: 'da donatore', on: true },
      { img: 'trophy-royal', t: '10 anni', d: 'Leggenda', p: 0.4 } ] },
    { g: 'Speciali', items: [
      { img: 'badge-hero', t: 'Primo plasma', d: 'Donazione in aferesi', on: true },
      { img: 'badge-calendar', t: 'Puntuale', d: '3 appuntamenti rispettati', on: true },
      { img: 'badge-community', t: 'In squadra', d: 'Sfida San Salvario', on: true },
      { img: 'badge-team', t: 'All’evento', d: 'Dona a un evento', p: 0 } ] }
  ];
  var ACH_ALL = ACH.reduce(function (a, g) { return a.concat(g.items); }, []);
  var ACH_ON = ACH_ALL.filter(function (x) { return x.on; });

  var GROUPS = [
    { id: '0+', f: 'o-pos', l: '0 Rh positivo', n: 'Il gruppo più comune in Italia.' },
    { id: '0-', f: 'o-neg', l: '0 Rh negativo', n: 'I tuoi globuli rossi vanno bene per tutti: sei un donatore universale.' },
    { id: 'A+', f: 'a-pos', l: 'A Rh positivo', n: 'Il secondo gruppo più diffuso.' },
    { id: 'A-', f: 'a-neg', l: 'A Rh negativo', n: 'Raro: le tue donazioni sono preziose.' },
    { id: 'B+', f: 'b-pos', l: 'B Rh positivo', n: 'Meno comune di 0 e A.' },
    { id: 'B-', f: 'b-neg', l: 'B Rh negativo', n: 'Uno dei gruppi più rari.' },
    { id: 'AB+', f: 'ab-pos', l: 'AB Rh positivo', n: 'Puoi ricevere globuli rossi da tutti i gruppi.' },
    { id: 'AB-', f: 'ab-neg', l: 'AB Rh negativo', n: 'Il gruppo più raro.' }
  ];
  var FACTS = [
    { who: 'emi', big: '1 sacca, 3 aiuti', text: 'Da una donazione di sangue intero si ricavano tre emocomponenti: globuli rossi, plasma e piastrine.', src: 'ASST Santi Paolo e Carlo, Manuale del donatore' },
    { who: 'piastrina', big: '8–10 volte', text: 'Con una donazione di piastrine in aferesi se ne raccolgono 8–10 volte di più che con una donazione di sangue intero.', src: 'Manuale MSD' },
    { who: 'leuco', big: '55% plasma', text: 'Il sangue è fatto per circa il 55% di plasma e per il 45% di cellule: globuli rossi, globuli bianchi e piastrine.', src: 'ASST Santi Paolo e Carlo, Manuale del donatore' },
    { who: 'emi', big: '42 giorni', text: 'I globuli rossi donati si conservano in frigorifero fino a 42 giorni: per questo servono donazioni tutto l’anno.', src: 'Manuale MSD' },
    { who: 'emi', big: 'Non si fabbrica', text: 'Il sangue non si può produrre in laboratorio: l’unico modo per avere sangue da trasfondere è la donazione.', src: 'ASST Santi Paolo e Carlo, Manuale del donatore' }
  ];
  var EVENTS = [
    { day: '10', title: 'Giornata delle donazioni', place: 'Piazza Castello', time: '10:00', taken: 38, total: 50 },
    { day: '13', title: 'Aperitivo dei donatori', place: 'Circolo dei Lettori', time: '18:30', taken: 24, total: 60 },
    { day: '14', title: 'Autoemoteca al Politecnico', place: 'Corso Duca degli Abruzzi', time: '9:00', taken: 12, total: 30 },
    { day: '20', title: 'Dona per Natale', place: 'Ospedale Molinette', time: '8:00', taken: 21, total: 40 }
  ];
  var WDS = ['lun', 'mar', 'mer', 'gio', 'ven', 'sab', 'dom'];
  var wdDic = function (d) { return WDS[parseInt(d, 10) % 7]; }; /* dicembre 2026 */
  var BUBBLES = ['Toccami quando vuoi per parlare con me.', 'Oggi puoi donare sangue e plasma.', 'Hai un dubbio sulla donazione? Chiedimelo.', 'Prima di donare: colazione leggera e tanta acqua.'];
  var TIC_H = { sangue: 'drop', plasma: 'flask', piastrine: 'activity' };
  var DURATA = { sangue: 'circa 10 minuti', plasma: 'circa 45 minuti', piastrine: 'circa 90 minuti' };
  var PARAMS = [
    { name: 'Emoglobina', value: 14.4, unit: 'g/dL', icon: 'drop', min: 13.5, max: 17.5, history: [14.1, 14.6, 13.9, 14.4], description: 'È la proteina dei globuli rossi che porta l’ossigeno dai polmoni a tutto il corpo.', why: 'Si misura prima di ogni donazione per essere sicuri che tu possa donare senza rischi.' },
    { name: 'Pressione massima', value: 118, unit: 'mmHg', icon: 'gauge', min: 90, max: 140, history: [121, 117, 124, 118], description: 'È la forza con cui il sangue spinge sulle arterie quando il cuore si contrae.', why: 'Deve rientrare nei limiti previsti perché la donazione sia sicura.' },
    { name: 'Battito', value: 64, unit: 'bpm', icon: 'activity', min: 50, max: 100, history: [70, 66, 68, 64], description: 'Il numero di battiti del cuore in un minuto, a riposo.', why: 'Un battito regolare a riposo è uno dei controlli prima di ogni donazione.' },
    { name: 'Ferritina', value: 86, unit: 'ng/mL', icon: 'flask', min: 30, max: 400, history: [72, 90, 80, 86], description: 'Indica quanto ferro hai di scorta nel corpo.', why: 'Chi dona spesso può consumare le scorte di ferro: tenerla d’occhio aiuta a donare a lungo.' },
    { name: 'Globuli rossi', value: 4.9, unit: '×10¹²/L', icon: 'drop', min: 4.5, max: 5.9, history: [4.8, 5.0, 4.7, 4.9], description: 'Le cellule che contengono l’emoglobina e portano l’ossigeno.', why: 'Ci dicono se il tuo sangue trasporta bene l’ossigeno.' },
    { name: 'Ematocrito', value: 43, unit: '%', icon: 'flask', min: 40, max: 52, history: [42, 44, 41, 43], description: 'La percentuale del volume del sangue occupata dai globuli rossi.', why: 'Aiuta a capire se i globuli rossi sono nella giusta proporzione.' },
    { name: 'Globuli bianchi', value: 6.2, unit: '×10⁹/L', icon: 'flask', min: 4, max: 10, history: [5.8, 6.5, 6.0, 6.2], description: 'Le cellule che difendono il corpo dalle infezioni.', why: 'Valori fuori dall’intervallo possono indicare un’infezione in corso.' },
    { name: 'Piastrine', value: 240, unit: '×10⁹/L', icon: 'flask', min: 150, max: 400, history: [225, 250, 232, 240], description: 'Frammenti di cellule che aiutano il sangue a coagulare.', why: 'Servono a capire se il sangue coagula come dovrebbe.' }
  ];
  var OK = { tone: 'success', label: 'Nella norma' };
  var ANSWERS = {
    'Sì, apri la prenotazione': 'Ecco la tua prenotazione: puoi segnalare il raffreddore nel questionario.',
    'Come mi preparo?': 'Il giorno prima bevi molta acqua e dormi bene. La mattina fai una colazione leggera e porta un documento.',
    'Parla con un operatore': 'Ti metto in contatto con un operatore del tuo centro. Ti scriverà qui appena possibile.',
    'Trova un centro': 'Ti porto alla mappa dei centri.'
  };
  var LIMIT = 'Per domande sulla tua salute è meglio parlarne con il medico del centro. Io posso aiutarti con prenotazioni, preparazione e recupero.';

  /* ---------- pezzi ---------- */
  var FIELDS = { salute: ['plum', 564] };
  var WAVE = 'M0 0H390V10C350 10 330 30 290 30S230 6 190 6 130 28 90 28 30 10 0 10Z';
  function Field(p) {
    if (!p.f) return null;
    if (!p.f[1]) return html`<div class=${'field field--' + p.f[0] + ' field--full'} aria-hidden="true"></div>`;
    return html`<div class=${'field field--' + p.f[0] + (p.f[0] === 'plum' ? ' field--dark' : '')} style=${{ height: p.f[1] + 'px' }} aria-hidden="true">
      <svg class="field__wave" viewBox="0 0 390 30" preserveAspectRatio="none"><path d=${WAVE}></path></svg></div>`;
  }
  function Scroll(p) {
    var ref = useRef(null);
    var f = FIELDS[p.k];
    useEffect(function () { if (ref.current) ref.current.scrollTop = 0; }, [p.k]);
    return html`<div ref=${ref} class=${'scr' + (p.tab ? ' scr--tab' : '') + (p.fill ? ' scr--fill' : '') + (p.cls ? ' ' + p.cls : '') + (f ? ' scr--' + f[0] + (f[1] ? '' : '-full') : '')}>
      <${Field} f=${f} />${p.children}</div>`;
  }
  function Burst() {
    var bits = [];
    for (var i = 0; i < 16; i++) {
      var ang = (i / 16) * Math.PI * 2, dist = 110 + (i % 4) * 28;
      bits.push(html`<span key=${i} class=${'burst__b' + (i % 3 === 0 ? ' burst__b--blue' : '')} style=${{ '--x': Math.round(Math.cos(ang) * dist) + 'px', '--y': Math.round(Math.sin(ang) * dist - 40) + 'px', animationDelay: (i % 5) * 40 + 'ms' }}>
        <svg viewBox="0 0 24 24" width="18" height="18"><path d="M12 21s-7.5-4.6-9.6-9.2C1 8.6 3 5 6.6 5c2.1 0 3.6 1.2 5.4 3.2C13.8 6.2 15.3 5 17.4 5 21 5 23 8.6 21.6 11.8 19.5 16.4 12 21 12 21z" fill="currentColor"></path></svg></span>`);
    }
    return html`<div class="burst" aria-hidden="true">${bits}</div>`;
  }
  function Section(p) {
    return html`<section class="stack-12">${h(B.SectionTitle, { action: p.action }, p.title)}${p.children}</section>`;
  }
  function Glass(p) { return html`<div class="bw-glass card" style=${p.style}>${p.children}</div>`; }
  function Fine(p) { return html`<p class="fine" style=${p.style}>${p.children}</p>`; }
  function Tips(p) {
    return html`<${Glass} style=${{ padding: '20px' }}><ul class="tips">${p.items.map(function (t) {
      return html`<li key=${t}><span class="tip-ic">${h(B.Icon, { name: 'check', size: 22 })}</span><span>${t}</span></li>`;
    })}</ul></${Glass}>`;
  }

  /* ---- moduli in stile Home ---- */
  function FTop(p) {
    var segs = []; for (var i = 1; i <= p.total; i++) segs.push(html`<i class=${i <= p.step ? 'on' : ''}></i>`);
    return html`<div class="ft"><button type="button" class="hx-avatar ft__back" aria-label="Indietro" onClick=${p.onBack}>${h(B.Icon, { name: 'back', size: 18 })}</button>
      <div class="ft__mid"><span>${p.label} · ${p.step} di ${p.total}</span><div class="ft__segs">${segs}</div></div><span class="ft__sp"></span></div>`;
  }
  /* mappa interattiva: trascini, tocchi un pin, la mappa scivola con una molla */
  function PanMap(p) {
    var vp = useRef(null), world = useRef(null), pos = useRef({ x: 0, y: 0 }), anim = useRef(0), drag = useRef(null);
    var W = 640, H = 760;
    var wx = function (c) { return 150 + c.x * 0.95; }, wy = function (c) { return 190 + c.y * 0.95; };
    var apply = function () { if (world.current) world.current.style.transform = 'translate3d(' + pos.current.x + 'px,' + pos.current.y + 'px,0)'; };
    var bounds = function () { var el = vp.current, w = el.offsetWidth, hh = el.offsetHeight; return { minX: w - W, minY: hh - H, w: w, h: hh, k: (el.getBoundingClientRect().width / w) || 1 }; };
    var clamp = function (v, lo) { return Math.max(lo, Math.min(0, v)); };
    var springTo = function (tx, ty, v0) {
      cancelAnimationFrame(anim.current);
      var vx = (v0 && v0.x) || 0, vy = (v0 && v0.y) || 0, k = 170, c = 24, last = performance.now();
      var step = function (now) {
        var dt = Math.min(0.032, (now - last) / 1000); last = now;
        var ax = -k * (pos.current.x - tx) - c * vx, ay = -k * (pos.current.y - ty) - c * vy;
        vx += ax * dt; vy += ay * dt; pos.current.x += vx * dt; pos.current.y += vy * dt; apply();
        if (Math.abs(vx) + Math.abs(vy) > 2 || Math.abs(pos.current.x - tx) + Math.abs(pos.current.y - ty) > 0.5) anim.current = requestAnimationFrame(step);
        else { pos.current.x = tx; pos.current.y = ty; apply(); }
      };
      anim.current = requestAnimationFrame(step);
    };
    useEffect(function () {
      var b = bounds(), xs = p.centers.map(wx), ys = p.centers.map(wy);
      pos.current = { x: clamp(b.w / 2 - (Math.min.apply(0, xs) + Math.max.apply(0, xs)) / 2, b.minX), y: clamp(b.h / 2 - (Math.min.apply(0, ys) + Math.max.apply(0, ys)) / 2 + 20, b.minY) }; apply();
      return function () { cancelAnimationFrame(anim.current); };
    }, []);
    useEffect(function () {
      if (!p.sel) return;
      var c = p.centers.filter(function (x) { return x.id === p.sel; })[0], b = bounds();
      if (c) springTo(clamp(b.w / 2 - wx(c), b.minX), clamp(b.h * 0.34 - wy(c), b.minY));
    }, [p.sel]);
    var rubber = function (v, lo) { return v > 0 ? v * 0.35 : v < lo ? lo + (v - lo) * 0.35 : v; };
    var down = function (e) {
      cancelAnimationFrame(anim.current);
      var pinEl = e.target.closest && e.target.closest('[data-pin]'); drag.current = { pin: pinEl ? pinEl.getAttribute('data-pin') : null, k: bounds().k, x: e.clientX, y: e.clientY, ox: pos.current.x, oy: pos.current.y, moved: false, t: performance.now(), vx: 0, vy: 0, lx: e.clientX, ly: e.clientY };
      vp.current.setPointerCapture && vp.current.setPointerCapture(e.pointerId);
    };
    var move = function (e) {
      var d = drag.current; if (!d) return;
      var dx = (e.clientX - d.x) / d.k, dy = (e.clientY - d.y) / d.k;
      if (!d.moved && Math.abs(dx) + Math.abs(dy) < 6) return;
      d.moved = true; var b = bounds(), now = performance.now(), dt = Math.max(1, now - d.t) / 1000;
      d.vx = (e.clientX - d.lx) / d.k / dt; d.vy = (e.clientY - d.ly) / d.k / dt; d.lx = e.clientX; d.ly = e.clientY; d.t = now;
      pos.current.x = rubber(d.ox + dx, b.minX); pos.current.y = rubber(d.oy + dy, b.minY); apply();
    };
    var up = function (e) {
      var d = drag.current; drag.current = null; if (!d) return;
      if (!d.moved) { if (d.pin) p.onPick(d.pin); return; }
      var b = bounds();
      springTo(clamp(pos.current.x + d.vx * 0.18, b.minX), clamp(pos.current.y + d.vy * 0.18, b.minY), { x: d.vx * 0.6, y: d.vy * 0.6 });
    };
    return html`<div class="pm" ref=${vp} onPointerDown=${down} onPointerMove=${move} onPointerUp=${up} onPointerCancel=${up}>
      <div class="pm__w" ref=${world} style=${{ width: W + 'px', height: H + 'px' }}>
        <svg viewBox="0 0 640 760" width="640" height="760" aria-hidden="true" class="pm__map">
          <rect width="640" height="760" fill="#ecebf3"></rect>
          <path d="M520 0C490 160 560 300 520 430s-90 220-40 330" fill="none" stroke="#cfdcf3" stroke-width="26"></path>
          <path d="M380 380c50-14 100 25 85 80s-70 65-110 40-30-110 25-120z" fill="#dcebd6"></path>
          <path d="M60 560c40-30 100-14 112 28s-28 70-70 63-70-63-42-91z" fill="#dcebd6"></path>
          <path d="M150 90c30-10 60 10 55 40s-40 35-60 22-20-55 5-62z" fill="#dcebd6"></path>
          <path d="M0 420H640M0 600L640 550M180 0V760M0 250L640 300" fill="none" stroke="#fff" stroke-width="12"></path>
          <path d="M330 0L360 760M60 0L600 760M0 190L640 230M0 330L640 360M0 500L640 520M0 690L640 700M90 0V760M450 0L430 760M560 0L600 760" fill="none" stroke="#fff" stroke-width="6"></path>
          <path d="M0 120L640 140M250 0L270 760M0 650L640 640" fill="none" stroke="#fff" stroke-width="3"></path>
        </svg>
        <span class="sm__you" style=${{ left: (150 + 160 * 0.95) + 'px', top: (190 + 250 * 0.95) + 'px' }} aria-label="Tu sei qui"></span>
        ${p.centers.map(function (c) { var on = p.sel === c.id; return html`<button key=${c.id} data-pin=${c.id} class=${'sm__p' + (on ? ' is-on' : '')} style=${{ left: wx(c) + 'px', top: wy(c) + 'px' }} aria-label=${c.name} aria-pressed=${on ? 'true' : 'false'} onKeyDown=${function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); p.onPick(c.id); } }}><span class="sm__lbl">${p.labels[c.id]}</span><span class="sm__pin">${h(B.Icon, { name: 'drop', size: on ? 20 : 16 })}</span></button>`; })}
      </div>
    </div>`;
  }
  function FHead(p) { return html`<div class="fh"><h1 class="hx-title">${p.title}</h1>${p.sub ? html`<p class="hx-sub">${p.sub}</p>` : null}</div>`; }
  function FIco(p) { return html`<span class="hx-ico fi">${h(B.Icon, { name: p.n, size: 20 })}</span>`; }
  function FPick(p) {
    var cur = p.options.filter(function (o) { return o.value === p.value; })[0] || p.options[0];
    return html`<label class="fp"><${FIco} n=${p.icon} /><span class="fp__t"><span class="fp__l">${p.label}</span><span class="fp__v">${cur.label}</span></span>${h(B.Icon, { name: 'caret-down', size: 18 })}
      <select aria-label=${p.label} value=${cur.value} onChange=${function (e) { p.onChange(e.target.value); }}>${p.options.map(function (o) { return html`<option value=${o.value}>${o.label}</option>`; })}</select></label>`;
  }
  function FToggle(p) {
    return html`<div class="fr"><${FIco} n=${p.icon} /><span class="fr__t">${p.label}</span>${h(B.Switch, { label: p.label, defaultChecked: p.on !== false })}</div>`;
  }
  function FOpt(p) {
    return html`<button type="button" class=${'fo' + (p.on ? ' is-on' : '')} aria-pressed=${p.on ? 'true' : 'false'} onClick=${p.onClick}>
      ${p.icon ? html`<${FIco} n=${p.icon} />` : null}<span class="fo__t"><b>${p.title}</b>${p.sub ? html`<span>${p.sub}</span>` : null}</span><span class="fo__r">${p.on ? h(B.Icon, { name: 'check', size: 14 }) : null}</span></button>`;
  }
  function FNote(p) { return html`<p class="fnote">${h(B.Icon, { name: p.icon || 'info', size: 16 })}<span>${p.children}</span></p>`; }

  /* cuore del logo (heart-b): solo inchiostro prugna o crema, come da design system */
  var HEART_D = 'M212.371 16.2844C185.492 -27.2875 129.232 27.7689 108.981 51.3623C104.953 38.0638 95.044 25.9106 82.9432 19.0545C70.6235 12.1328 56.0438 10.4274 42.4533 14.318C5.15442 24.7054 -6.2573 70.2706 3.11215 103.995C6.87707 118.221 15.4834 135.167 27.5931 143.966C25.6172 146.579 22.7257 150.601 21.7435 153.708C21.046 155.915 21.6273 158.097 22.6409 160.089C25.2075 165.132 28.4053 170.514 34.0908 172.339C41.845 174.828 51.5437 171.076 58.5093 167.489C67.8105 162.699 76.7715 156.752 85.8477 151.507C124.142 129.379 176.703 98.8701 203.522 63.4474C207.77 57.8369 211.78 52.2163 213.941 45.4363C217.314 34.8495 217.546 26.2745 212.371 16.2844ZM49.2258 123.211C43.6555 117.564 43.41 117.092 39.5688 110.498C30.8222 92.5891 32.7103 61.6039 53.0724 52.2464C59.8163 49.1471 71.2629 47.1746 75.8068 54.9476C81.5791 65.0286 79.1415 75.1585 76.5967 85.6852C72.4896 102.674 59.3247 111.372 49.2258 123.211ZM119.056 91.9712C121.006 89.3069 127.77 79.4664 129.23 77.8373C131.8 74.7779 136.202 70.7672 139.178 67.5094C152.422 53.016 163.251 41.4806 180.403 31.4918C184.08 29.7681 185.583 28.9298 189.572 27.88C187.602 45.0484 134.464 82.9391 119.056 91.9712ZM70.4646 45.9638C64.6466 44.3663 55.0304 45.8613 49.5602 48.3626L49.9094 46.9535C57.3884 44.0919 63.9627 42.9148 71.7718 45.0229L70.4646 45.9638Z';
  function HeartB(p) { return html`<svg class=${'heartb ' + (p.cls || '')} viewBox="0 0 217 174" width=${p.w || 20} height=${Math.round((p.w || 20) * 174 / 217)} aria-hidden="true"><path d=${HEART_D} fill=${p.cream ? '#f0dbc9' : '#500442'} /></svg>`; }
  function Payoff(p) { return html`<p class=${'payoff ' + (p.cls || '')}>Dona sangue col <${HeartB} w=${p.w || 22} cream=${p.cream} /></p>`; }
  function SwitchRow(p) {
    return html`<div class="switchrow"><span>${p.label}</span>${h(B.Switch, { label: p.label, defaultChecked: p.on !== false })}</div>`;
  }
  function Ring(p) {
    return html`<div class="ring">${h(B.EligibilityRing, { daysLeft: p.days, totalDays: 30, size: 88, readyLabel: 'Oggi' })}
      <span class="ring__t">${p.label}</span><span class="ring__s">${p.sub}</span></div>`;
  }
  function Bar(p) {
    return html`<div class="bar" role="img" aria-label=${p.pct + '% dell’obiettivo'}><div style=${{ width: p.pct + '%' }}></div></div>`;
  }
  function Wordmark() { return html`<img src=${A.wordmark} alt="b-wave" style=${{ height: '30px', width: 'auto', display: 'block' }} />`; }

  /* ---------- app ---------- */
  function App() {
    var st = useState({ screen: 'onb', prev: [], onb: 0, tipo: 'plasma', center: 'molinette', day: '12', slot: '8:30', q: null, booked: false,
      calFilter: 'all', calDay: '12', centerOpen: true, sheet: null, param: 0, dialog: false, toast: null,
      chat: [{ from: 'emi', text: 'Ciao Pierpaolo! Sono Emi. Come posso aiutarti oggi?', time: '9:41' }] });
    var s = st[0], set0 = st[1];
    var sRef = useRef(s); sRef.current = s;
    function set(patch) { set0(function (cur) { return Object.assign({}, cur, typeof patch === 'function' ? patch(cur) : patch); }); }
    function go(k) { return function () { nav(k); }; }
    function nav(k) {
      set(function (cur) {
        if (cur.screen === k) return { sheet: null, dialog: false };
        return { screen: k, prev: cur.prev.concat([cur.screen]).slice(-30), sheet: null, dialog: false };
      });
    }
    function back() { set(function (cur) { var p = cur.prev.slice(); var k = p.pop() || 'home'; return { screen: k, prev: p, sheet: null, dialog: false }; }); }
    /* Emi è sempre cliccabile: apre la chat (in onboarding e login fa un saltello) */
    useEffect(function () {
      var root = document.getElementById('app'); if (!root) return;
      function isEmi(img) { return img && /emi-(wave|love|calm|happy|rest)/.test(img.getAttribute('src') || ''); }
      function mark() { root.querySelectorAll('img').forEach(function (img) { if (isEmi(img) && !img.dataset.emi) { img.dataset.emi = '1'; img.setAttribute('role', 'button'); img.setAttribute('tabindex', '0'); img.setAttribute('aria-label', 'Parla con Emi'); } }); }
      function hit(e) {
        var img = e.target.closest && e.target.closest('img'); if (!isEmi(img)) return;
        if (e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ') return;
        var sc = sRef.current.screen;
        img.classList.remove('emi-jump'); void img.offsetWidth; img.classList.add('emi-jump');
        if (sc === 'chat' || sc === 'onb' || sc === 'login') return;
        e.preventDefault(); e.stopPropagation();
        setTimeout(function () { nav('chat'); }, 260);
      }
      var mo = new MutationObserver(mark); mo.observe(root, { childList: true, subtree: true }); mark();
      root.addEventListener('click', hit, true); root.addEventListener('keydown', hit, true);
      return function () { mo.disconnect(); root.removeEventListener('click', hit, true); root.removeEventListener('keydown', hit, true); };
    }, []);
    var bub = useState(0);
    useEffect(function () { var t = setInterval(function () { bub[1](function (i) { return (i + 1) % BUBBLES.length; }); }, 5000); return function () { clearInterval(t); }; }, []);
    var toastTimer = useRef(null);
    function toast(tone, text) {
      set({ toast: { tone: tone, text: text } });
      clearTimeout(toastTimer.current);
      toastTimer.current = setTimeout(function () { set({ toast: null }); }, 3200);
    }
    function say(text) {
      var reply = ANSWERS[text] || LIMIT;
      set(function (cur) { var t = '9:4' + Math.min(9, 2 + Math.floor(cur.chat.length / 2)); return { chat: cur.chat.concat([{ from: 'me', text: text, time: t }, { from: 'emi', text: reply, time: t }]) }; });
      if (text === 'Sì, apri la prenotazione') setTimeout(function () { nav(sRef.current.booked ? 'det' : 'tipo'); }, 1200);
      if (text === 'Trova un centro') setTimeout(function () { nav('centri'); }, 1200);
    }
    window.__bwave = {
      restart: function () { set({ screen: 'onb', prev: [], onb: 0, booked: false, q: null, sheet: null, dialog: false, tipo: 'plasma', day: '12', slot: '8:30', center: 'molinette' }); },
      go: function (k) { set({ screen: k, prev: ['home'], sheet: null, dialog: false, onb: 0 }); },
      variant: function (v) { set({ chipV: v, ddOpen: false, screen: 'home', prev: [], sheet: null, dialog: false }); }
    };

    var center = CENTERS.filter(function (c) { return c.id === s.center; })[0];
    /* card unica eventi e donazioni: da prenotare (blu), prenotata (scura), passata (grigia) */
    var EC = function (p) {
      var op = s.ecOpen === p.id, EI = function (n, z) { return h(B.Icon, { name: n, size: z || 18 }); };
      return html`<div key=${p.id} class=${'ec ec--' + p.state + (op ? ' is-open' : '')}>
        <div class="ec__row">
          <div class="ec__date">${p.state === 'booked' ? html`<img src=${A['bt-o-pos']} alt="" class="ec__drop" />` : null}<b>${p.day}</b><span>${p.mon}</span><small>${p.sub3}</small></div>
          <div class="ec__m"><p class="ec__t">${p.title}</p><p class="ec__s">${p.sub}</p>
            <div class="ec__chips">${p.chips.map(function (c, k) { return html`<span key=${k} class=${'ec__chip' + (c[2] ? ' ec__chip--' + c[2] : '')}>${c[0] ? html`<span>${c[0]}</span>` : null}<b>${c[1]}</b></span>`; })}</div></div>
        </div>
        ${op ? html`<div class="ec__more">
          ${p.more ? html`<div class="ec__grid">${p.more.map(function (m, k) { return html`<div key=${k} class="ec__v"><span>${m[0]}</span><b>${m[1]}</b></div>`; })}</div>` : null}
          <div class="ec__acts">${p.actions.map(function (a, k) { return html`<button key=${k} class=${'ec__act' + (a.primary ? ' is-primary' : '') + (a.danger ? ' is-danger' : '')} onClick=${a.onClick}>${a.icon ? EI(a.icon, 18) : null}<span>${a.label}</span></button>`; })}</div>
        </div>` : null}
        <button class="ec__go" aria-expanded=${op ? 'true' : 'false'} aria-label=${op ? 'Chiudi' : 'Mostra azioni'} onClick=${function () { set({ ecOpen: op ? null : p.id }); }}>${EI('chevron-down', 18)}</button>
      </div>`;
    };
    var ecEvent = function (e, pre) {
      return EC({ id: (typeof pre === 'string' ? pre : 'e') + e.day, state: 'book', day: e.day, mon: 'dic', sub3: wdDic(e.day), title: e.title, sub: e.place + ' · ' + e.time,
        chips: [['', 'Evento', 'ev'], ['Posti', e.taken + '/' + e.total]],
        actions: [{ label: 'Prenota', icon: 'drop', primary: true, onClick: function () { set({ day: e.day, ecOpen: null }); nav('tipo'); } },
          { label: 'Salva', icon: 'calendar', onClick: function () { toast('success', 'Evento aggiunto al calendario'); } },
          { label: 'Indicazioni', icon: 'pin', onClick: function () { toast('info', 'Apro le indicazioni per ' + e.place); } }] });
    };
    var ecBooked = function (pre) {
      return EC({ id: (pre || '') + 'booked', state: 'booked', day: s.day, mon: 'dic', sub3: wdDic(s.day), title: 'Donazione di ' + TIPO_SHORT[s.tipo], sub: center.name + ' · ' + s.slot,
        chips: [['', 'Prenotata', 'ok'], ['', DURATA[s.tipo]]],
        actions: [{ label: 'Dettagli', icon: 'info', primary: true, onClick: function () { set({ ecOpen: null }); nav('det'); } },
          { label: 'Indicazioni', icon: 'pin', onClick: function () { toast('info', 'Apro le indicazioni per ' + center.name); } },
          { label: 'Annulla', icon: 'close', danger: true, onClick: function () { set({ dialog: true }); } }] });
    };
    var ecPast = function (d, i) {
      return EC({ id: 'p' + i, state: 'past', day: d.day, mon: d.month, sub3: d.year, title: d.type, sub: d.center + ' · ' + d.volume,
        chips: d.values.map(function (v) { return [v.label, v.value]; }), more: d.more,
        actions: [{ label: 'Scarica referto', icon: 'download', onClick: function () { toast('success', 'Referto del ' + d.day + ' ' + d.month + ' scaricato'); } }] });
    };
    var long = DAYS[s.day][1] + ' ' + s.day + ' dicembre';
    var longCap = long.charAt(0).toUpperCase() + long.slice(1);
    function week(marks, closed) {
      return Object.keys(DAYS).map(function (d) {
        return { id: d, weekday: DAYS[d][0], day: d, label: DAYS[d][1] + ' ' + d + ' dicembre', today: d === '7', marked: marks.indexOf(d) >= 0, disabled: (closed || []).indexOf(d) >= 0 };
      });
    }
    var homeActions = [
      h(B.IconButton, { key: 'b', icon: 'bell', label: 'Notifiche', variant: 'glass', badge: true, onClick: go('notif') }),
      h(B.IconButton, { key: 'c', icon: 'card', label: 'Tessera donatore', variant: 'glass', onClick: function () { set({ sheet: 'tessera' }); } })
    ];
    var avatar = html`<div class="hx-actions"><button class="hx-avatar" aria-label="Tessera donatore" onClick=${function () { set({ sheet: 'tessera' }); }}>${h(B.Icon, { name: 'card', size: 20 })}</button><button class="hx-avatar" aria-label="Profilo" onClick=${go('profilo')}>P</button></div>`;
    var openSheet = function (k) { return function () { set({ sheet: k }); }; };
    var screen = s.screen, body = null, tab = null;
    var darkTop = (FIELDS[screen] && FIELDS[screen][0] === 'plum');
    useEffect(function () {
      var el = document.querySelector('.screen'); if (!el) return;
      var sc = document.querySelector('#app .scr');
      var limit = (FIELDS[screen] && FIELDS[screen][1]) || 0;
      function upd() { var under = darkTop && !s.sheet && (!limit || !sc || sc.scrollTop < limit - 44); el.setAttribute('data-status', under ? 'light' : 'dark'); }
      upd();
      if (sc) sc.addEventListener('scroll', upd, { passive: true });
      return function () { if (sc) sc.removeEventListener('scroll', upd); };
    });

    /* ---- onboarding ---- */
    if (screen === 'onb') {
      var pages = [
        { img: A.wave, title: 'Ciao, sono Emi', text: 'Il tuo globulo rosso. Ti accompagno in ogni donazione, passo passo, senza fretta.', cta: 'Avanti' },
        { img: A.calm, title: 'Sangue, plasma, piastrine', text: 'Per ogni tipo di donazione ti dico quando puoi tornare.', cta: 'Avanti' },
        { img: A.happy, title: 'Insieme, Torino dona', text: 'Ogni donazione si somma a quelle della tua città. Guarda i progressi della community con traguardi di gruppo.', cta: 'Inizia' }];
      var pg = pages[s.onb];
      body = html`<div class=${'onb onb--' + s.onb}>
        <div class="onb__field" aria-hidden="true"><svg class="field__wave" viewBox="0 0 390 30" preserveAspectRatio="none"><path d=${WAVE}></path></svg></div>
        <div class="onb__top">
          <button type="button" class="hx-avatar onb__back" aria-label="Indietro" disabled=${s.onb === 0} onClick=${function () { if (s.onb > 0) set({ onb: s.onb - 1 }); }}>${h(B.Icon, { name: 'back', size: 18 })}</button>
          <img class="lg-wm" src=${A.wm3d} alt="b-wave" />
          <button type="button" class="skip onb__skip" onClick=${go('login')}>Salta</button>
        </div>
        ${s.onb === 1
          ? html`<div class="onb__group" key="grp" aria-label="Emi con la piastrina e i globuli bianchi" role="img"><img class="og-p" src=${A.piastrina} alt="" /><img class="og-l" src=${A.leuco} alt="" /><img class="og-e" src=${pg.img} alt="" /></div>`
          : html`<img class="onb__img" key=${pg.img} src=${pg.img} alt="Emi" />`}
        <div class="onb__text"><h1>${pg.title}</h1><p>${pg.text}</p></div>
        <div class="onb__foot">${h(B.PageDots, { count: 3, index: s.onb, onChange: function (i) { set({ onb: i }); } })}
        ${h(B.Button, { block: true, iconRight: 'chevron-right', onClick: function () { if (s.onb < 2) set({ onb: s.onb + 1 }); else nav('login'); } }, pg.cta)}</div>
      </div>`;
    }

    /* ---- accedi ---- */
    else if (screen === 'login') {
      var LI = function (n, sz) { return h(B.Icon, { name: n, size: sz || 20 }); };
      body = html`<${Scroll} k=${screen} fill=${true} cls="hx lg">
        <div class="hx-top"><button class="hx-avatar" aria-label="Indietro" onClick=${go('onb')}>${LI('back', 18)}</button><img class="lg-wm" src=${A.wm3d} alt="b-wave" /><span style=${{ width: '40px' }}></span></div>
        <div class="lg-stage"><div class="hx-arch lg-arch" aria-hidden="true"></div><img class="lg-emi" src=${A.happy} alt="" /></div>
        <h1 class="lg-title">Bentornato,<br />entriamo?</h1>
        <p class="lg-sub">Per prenotare servono i tuoi dati di donatore.</p>
        <div class="lg-actions">
          <button class="lg-id" onClick=${go('setup')}><span class="hx-ico">${LI('user', 20)}</span><span class="lg-id__t"><b>Entra con SPID</b></span>${LI('chevron-right', 18)}</button>
          <button class="lg-id" onClick=${go('setup')}><span class="hx-ico">${LI('card', 20)}</span><span class="lg-id__t"><b>Entra con CIE</b></span>${LI('chevron-right', 18)}</button>
          <div class="lg-or" aria-hidden="true"><span></span>oppure<span></span></div>
          <label class="lg-field">${LI('send', 18)}<input type="email" placeholder="La tua email" aria-label="Email" /><button class="lg-go" aria-label="Continua con email" onClick=${go('setup')}>${LI('arrow-right', 18)}</button></label>
        </div>
        <p class="lg-fine">Accedendo accetti l’informativa privacy. Usiamo i tuoi dati sanitari solo per gestire le donazioni.</p>
      </${Scroll}>`;
    }

    /* ---- profilo donatore ---- */
    else if (screen === 'setup') {
      var st = s.setupStep || 1, grp = s.group || '0+', nt = s.notif || { can: true, ev: true, imp: false };
      var SI = function (n, sz) { return h(B.Icon, { name: n, size: sz || 20 }); };
      var gsel = GROUPS.filter(function (g) { return g.id === grp; })[0];
      var stepBack = function () { if (st > 1) set({ setupStep: st - 1 }); else nav('login'); };
      var next = function () { if (st < 3) set({ setupStep: st + 1 }); else { set({ setupStep: 1 }); nav('home'); } };
      var step1 = html`
        <${FHead} title="Qual è il tuo gruppo sanguigno?" />
        <div class="bt-stage">
          <div class="hx-arch bt-arch" aria-hidden="true"></div>
          ${grp === '?' ? html`<img key="q" class="bt-big bt-big--emi" src=${A['emi-scientist']} alt="Emi al microscopio" />` : html`<img key=${grp} class="bt-big" src=${A['bt-' + gsel.f]} alt=${'Gruppo ' + gsel.l} />`}
        </div>
        <p class="bt-name">${grp === '?' ? 'Lo scopriamo insieme' : gsel.l}</p>
        <p class="bt-note">${grp === '?' ? 'Alla prima donazione le analisi ti dicono il gruppo: te lo scrivo qui.' : gsel.n}</p>
        <div class="bt-row" role="radiogroup" aria-label="Gruppo sanguigno">
          ${GROUPS.map(function (g) { return html`<button role="radio" aria-checked=${grp === g.id ? 'true' : 'false'} class=${'bt-o' + (grp === g.id ? ' is-on' : '')} onClick=${function () { set({ group: g.id }); }}><img src=${A['bt-' + g.f]} alt="" /><span>${g.id}</span></button>`; })}
        </div>
        <button type="button" role="radio" aria-checked=${grp === '?' ? 'true' : 'false'} class=${'bt-q' + (grp === '?' ? ' is-on' : '')} onClick=${function () { set({ group: '?' }); }}>Non lo so</button>`;
      var xs = CENTERS.map(function (c) { return c.x; }), ys = CENTERS.map(function (c) { return c.y; }), x0 = Math.min.apply(0, xs), x1 = Math.max.apply(0, xs), y0 = Math.min.apply(0, ys), y1 = Math.max.apply(0, ys);
      var mapX = function (c) { return Math.round(14 + (c.x - x0) / ((x1 - x0) || 1) * 72); }, mapY = function (c) { return Math.round(26 + (c.y - y0) / ((y1 - y0) || 1) * 62); };
      var SHORT = { molinette: 'Molinette', mauriziano: 'Mauriziano', mariavittoria: 'Maria Vittoria', sgb: 'S. Giovanni Bosco' };
      var mapX2 = function (c) { return Math.round(22 + (c.x - x0) / ((x1 - x0) || 1) * 56); }, mapY2 = function (c) { return Math.round(24 + (c.y - y0) / ((y1 - y0) || 1) * 58); };
      var step2 = html`
        <${FHead} title="Dove vuoi donare?" />
        <div class="sm sm--full">${h(PanMap, { centers: CENTERS, labels: SHORT, sel: s.sheet === 'setupCenter' ? s.pinC : null, onPick: function (id) { set({ pinC: id, sheet: 'setupCenter' }); } })}</div>`;
      var tog = function (k, icon, t, sub) { var on = nt[k]; return html`<div class="fr nt-row"><${FIco} n=${icon} /><span class="fr__t"><b>${t}</b><span>${sub}</span></span>${h(B.Switch, { label: t, checked: on, onChange: function (v) { var n = Object.assign({}, nt); n[k] = typeof v === 'boolean' ? v : !on; set({ notif: n }); } })}</div>`; };
      var NTX = { can: { t: 'Puoi donare di nuovo', b: 'Sono passati 90 giorni: prenoti in un tocco?', w: 'ora' }, ev: { t: 'Sabato in Piazza Castello', b: 'Giornata delle donazioni, servono 12 donatori.', w: '2 h fa' }, imp: { t: 'Torino è al 70%', b: 'Mancano 358 donazioni all’obiettivo di dicembre.', w: 'ieri' } };
      var shown = ['can', 'ev', 'imp'].filter(function (k) { return nt[k]; });
      var step3 = html`
        <${FHead} title="Come vuoi che ti avvisi?" sub="Poche notifiche, solo quelle utili." />
        <div class="nt-phone">
          <div class="nt-clock"><span>sabato 12 dicembre</span><b>9:41</b></div>
          <div class="nt-stack">${shown.length ? shown.map(function (k) { var x = NTX[k]; return html`<div class="nt-banner" key=${k}><img src=${A.wave} alt="" /><div><b>b-wave · ${x.w}</b><p class="nt-t">${x.t}</p><p>${x.b}</p></div></div>`; }) : html`<p class="nt-off">Nessuna notifica. Puoi sempre controllare tu dall’app.</p>`}</div>
        </div>
        <div class="fstack">${tog('can', 'drop', 'Quando posso donare', 'Ti avviso quando finisce l’attesa')}${tog('ev', 'calendar', 'Eventi a Torino', 'Giornate e autoemoteche vicino a te')}${tog('imp', 'heart', 'Impatto di comunità', 'Quando la tua città raggiunge un obiettivo')}</div>
        <p class="nt-note">Puoi cambiarle quando vuoi da Profilo › Notifiche.</p>`;
      body = html`<${Scroll} k=${screen + st} fill=${true} cls="hx fx su">
        <${FTop} onBack=${stepBack} label="Il tuo profilo" step=${st} total=${3} />
        ${st === 1 ? step1 : st === 2 ? step2 : step3}
        ${h(B.Button, { block: true, onClick: next, style: { marginTop: st === 3 || st === 1 ? '0' : 'auto' } }, st === 3 ? 'Inizia' : grp === '?' && st === 1 ? 'Lo scopro dopo' : 'Continua')}
      </${Scroll}>`;
    }

    /* ---- home / sospensione ---- */
    else if (screen === 'home' || screen === 'sosp') {
      tab = 'home';
      var I = function (n, sz) { return h(B.Icon, { name: n, size: sz || 20 }); };
      var sosp = screen === 'sosp';
      var RING = function (p) {
        var r = 26, c = 2 * Math.PI * r, pct = p.ready ? 1 : p.pct;
        return html`<div class="hr"><svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true">
            <circle cx="32" cy="32" r=${r} fill="none" stroke="rgba(43,43,51,.08)" stroke-width="6" />
            <circle cx="32" cy="32" r=${r} fill="none" stroke=${p.ready ? '#e23a2e' : '#7fa0fd'} stroke-width="6" stroke-linecap="round" stroke-dasharray=${(c * pct) + ' ' + c} transform="rotate(-90 32 32)" /></svg>
          <span class="hr__c">${p.ready ? I('check', 18) : html`<b>${p.days}</b><small>gg</small>`}</span>
          <span class="hr__l">${p.label}</span><span class="hr__s">${p.ready ? 'Puoi donare' : p.sub}</span></div>`;
      };
      var days = parseInt(s.day, 10) - 8;
      var doy = function (m, d) { var c = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334]; return (c[m - 1] + d - 1) / 365 * 100; };
      var PAST = [{ m: 2, d: 3, k: 'sangue', l: '3 feb' }, { m: 5, d: 12, k: 'plasma', l: '12 mag' }, { m: 9, d: 8, k: 'sangue', l: '8 set' }, { m: 11, d: 23, k: 'plasma', l: '23 nov' }];
      var today = doy(12, 8), bookedX = doy(12, parseInt(s.day, 10));
      var doy = function (m, d) { var c = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334]; return (c[m - 1] + d - 1) / 365 * 100; };
      var PAST = [{ m: 2, d: 3, k: 'sangue', l: '3 feb' }, { m: 5, d: 12, k: 'plasma', l: '12 mag' }, { m: 9, d: 8, k: 'sangue', l: '8 set' }, { m: 11, d: 23, k: 'plasma', l: '23 nov' }];
      var today = doy(12, 8), bookedX = doy(12, parseInt(s.day, 10));
      var donCard = html`<div class="hc tl">
          <div class="tl__head">
            <div class="tl__count"><b>${PAST.length}</b><span>donazioni<br />quest’anno</span></div><div class="tl__legend"><span><i class="lg-s"></i>Sangue</span><span><i class="lg-p"></i>Plasma</span>${s.booked && !sosp ? html`<span><i class="lg-b"></i>Prenotata</span>` : null}</div></div>
          <div class="tl__track" role="img" aria-label=${'Donazioni 2026: ' + PAST.map(function (p) { return TIPO_LABEL[p.k] + ' il ' + p.l; }).join(', ')}>
            <div class="tl__line"></div><div class="tl__done" style=${{ width: today + '%' }}></div>
            ${PAST.map(function (p, i) { return html`<span class=${'tl__dot tl__dot--' + p.k} style=${{ left: doy(p.m, p.d) + '%' }}><em class=${i % 2 ? 'dn' : ''}>${p.l}</em></span>`; })}
            <span class="tl__today" style=${{ left: today + '%' }}><em>Oggi</em></span>
            ${s.booked && !sosp ? html`<span class="tl__dot tl__dot--booked" style=${{ left: bookedX + '%' }}></span>` : null}
          </div>
          <div class="tl__months" aria-hidden="true">${['G', 'F', 'M', 'A', 'M', 'G', 'L', 'A', 'S', 'O', 'N', 'D'].map(function (m) { return html`<span>${m}</span>`; })}</div>
          
          ${sosp ? html`<p class="hc__note">Dopo un tatuaggio servono 4 mesi. Ti avviso io quando puoi tornare.</p>`
            : s.booked ? html`<button class="tl__booked" onClick=${go('det')}><span class="tear tear--sm"><span class="tear__m">DIC</span><b>${s.day}</b></span><span class="tl__bm"><b>${TIPO_LABEL[s.tipo]} · ${s.slot}</b><span>${center.name} · ${days <= 1 ? 'domani' : 'tra ' + days + ' giorni'}</span></span>${I('chevron-right', 18)}</button>`
            : html`<button class="dcta" onClick=${go('tipo')}><img class="dcta__drop" src=${A['bt-o-pos']} alt="" /><span class="dcta__t"><b>Dona ora</b><small>Gruppo 0 Rh+ · serve sempre</small></span><span class="dcta__go">${I('arrow-right', 20)}</span></button>`}
        </div>`;
      var EVART = {
        castello: html`<g fill="none" stroke="#b9cafc" stroke-width="2.2" stroke-linejoin="round"><path d="M10 104h180"/><path d="M28 104V54h22v50M150 104V54h22v50"/><path d="M50 104V64h100v40"/><path d="M60 64V46h80v18"/><path d="M28 54l11-16 11 16M150 54l11-16 11 16"/><path d="M70 104V84h12v20M118 104V84h12v20M94 104V78h12v26"/><path d="M68 56h64"/></g><circle cx="100" cy="52" r="4" fill="#e23a2e" opacity=".6"/>`,
        poli: html`<g fill="none" stroke="#b9cafc" stroke-width="2.2" stroke-linejoin="round"><path d="M6 104h188"/><path d="M20 104V40h160v64"/><path d="M14 40h172l-86-26z"/><path d="M40 104V58M60 104V58M80 104V58M120 104V58M140 104V58M160 104V58"/><path d="M90 104V70h20v34"/></g><rect x="86" y="24" width="28" height="9" rx="2" fill="#e23a2e" opacity=".55"/>`,
        ospedale: html`<g fill="none" stroke="#b9cafc" stroke-width="2.2" stroke-linejoin="round"><path d="M6 104h188"/><path d="M30 104V44h60v60M90 104V30h80v74"/><path d="M40 56h10M60 56h10M40 72h10M60 72h10M102 44h12M122 44h12M142 44h12M102 60h12M122 60h12M142 60h12"/><path d="M120 104V84h20v20"/></g><path d="M128 12h8v8h8v8h-8v8h-8v-8h-8v-8h8z" fill="#e23a2e" opacity=".6"/>`
      };
      var ART = ['castello', 'poli', 'ospedale'];
      var vrow = function (lbl, val, unit, pos) {
        return html`<div class="hv"><span class="hv__l">${lbl}</span><span class="hv__v">${val}<small>${unit}</small></span>
          <div class="hv__bar" aria-hidden="true"><i class="hv__ok"></i><b style=${{ left: pos + '%' }}></b></div></div>`;
      };
      var who = { emi: A.calm, piastrina: A.piastrina, leuco: A.leuco };
      body = html`<${Scroll} k=${screen} tab=${true} cls="hx h2">
        <div class="th"><div class="th__t"><h1 class="hx-title">Ciao Pierpaolo</h1></div>${avatar}</div>
        <div class="h2-emi">
          <div class="h2-emi__stage"><div class="hx-arch h2-arch" aria-hidden="true"></div><img class="h2-emi__img" src=${sosp ? A.rest : (s.booked ? A.love : A.wave)} alt="Emi" /></div>
          <button class="bubble" key=${bub[0]} onClick=${go('chat')}><span>${BUBBLES[bub[0]]}</span><small>Emi · tocca per parlare</small></button>
        </div>
        ${donCard}
        <div class="h2-sec"><h2>Eventi a Torino</h2><button class="h2-more" onClick=${function () { set({ calFilter: 'events' }); nav('cal'); }}>Tutti ${I('chevron-right', 14)}</button></div>
        <div class="ec-list">${s.booked ? ecBooked() : null}${EVENTS.filter(function (e) { return e.day !== '13'; }).map(ecEvent)}</div>
        <p class="h2-fine">Eventi di esempio.</p>
        <button class="hh" onClick=${go('salute')}>
          <div class="hh__head"><img src=${A.heart} alt="" class="hh__img" /><div><p class="hc__eyebrow hh__eb">La tua salute</p><p class="hh__t">Valori nella norma</p><p class="hh__s">Ultimo controllo · 23 novembre</p></div></div>
          ${vrow('Emoglobina', '14,4', 'g/dL', 55)}${vrow('Pressione', '118/76', 'mmHg', 45)}${vrow('Battito', '64', 'bpm', 35)}
        </button>
        <div class="h2-sec"><h2>Lo sapevi?</h2><button class="h2-more" onClick=${go('impara')}>Impara ${I('chevron-right', 14)}</button></div>
        <div class="hf-row">${FACTS.map(function (f) {
          return html`<button class=${'hf hf--' + f.who} onClick=${go('impara')}><img src=${who[f.who]} alt="" class="hf__img" /><b class="hf__big">${f.big}</b><p class="hf__t">${f.text}</p><small class="hf__src">Fonte: ${f.src}</small></button>`;
        })}</div>
        <button class="ha ha--end" onClick=${function () { set({ profTab: 'ach' }); nav('profilo'); }}>
          <img src=${A['badge-10']} alt="" class="ha__img" />
          <div class="ha__m"><p class="hc__eyebrow">Prossimo traguardo</p><p class="ha__t">10 donazioni</p>
            <div class="ha__bar"><i style=${{ width: '90%' }}></i></div><p class="ha__s">9 su 10 · la prossima è quella giusta</p></div>
          <div class="ha__row">${ACH_ON.slice(-4).map(function (x) { return html`<img src=${A[x.img]} alt=${x.t} />`; })}<span>+${ACH_ON.length - 4}</span></div>
        </button>
        <${Payoff} cls="payoff--end" />
      </${Scroll}>`;
    }

    /* ---- impara ---- */
    else if (screen === 'impara') {
      tab = 'impara';
      var IC = function (n, sz) { return h(B.Icon, { name: n, size: sz || 20 }); };
      var qi = s.quizI || 0, qa = s.quizA, qd = qi >= QUIZ.length;
      var qq = QUIZ[Math.min(qi, QUIZ.length - 1)];
      var GIMG = { sangue: A['emi-donating'], plasma: A['emi-nurse'], piastrine: A.piastrina };
      body = html`<${Scroll} k=${screen} tab=${true} cls="hx h2 im">
        <div class="th"><div class="th__t"><h1 class="hx-title">Impara</h1></div>${avatar}</div>
        <div class="im-hero">
          <img src=${A['emi-teacher']} alt="Emi con il tocco e un libro" class="im-hero__emi" />
          <div class="im-hero__b"><p class="im-hero__t">Oggi sono la tua prof!</p><p class="im-hero__s">5 minuti per sapere tutto sulla donazione.</p>
            <div class="im-hero__chips"><a href="#im-tipi">Tipi</a><a href="#im-prep">Prepararsi</a><a href="#im-miti">Miti</a><a href="#im-quiz">Quiz</a></div></div>
        </div>
        <div class="im-req">
          
          <p class="im-req__t">Chi può donare</p>
          <div class="im-req__g"><div><b>18–65</b><span>anni, 60 per la prima volta</span></div><div><b>50 kg</b><span>peso minimo</span></div><div><b>13,5</b><span>g/dL di emoglobina, 12,5 per le donne</span></div></div>
        </div>
        <div class="h2-sec" id="im-tipi"><h2>Tre modi di donare</h2><span class="h2-hint">Scorri</span></div>
        <div class="im-guides">${GUIDES.map(function (g) {
          return html`<div class=${'im-g im-g--' + g.k}><div class="im-g__art"><span class="hx-ico">${IC(g.icon, 22)}</span></div><p class="im-g__t">${g.t}</p>
            <div class="im-g__stats"><div><b>${g.d.replace('circa ', '')}</b><span>durata</span></div><div><b>${g.q.replace('circa ', '')}</b><span>quantità</span></div></div>
            <p class="im-g__f">${IC('calendar', 14)} Torni a donare ${g.f}</p><p class="im-g__n">${g.n}</p></div>`;
        })}</div>
        <div class="h2-sec" id="im-prep"><h2>Prima, durante, dopo</h2></div>
        <div class="im-prep">
          <div class="im-pc im-pc--a"><span class="im-pc__n">1</span><b>Il giorno prima</b><p>Bevi molta acqua e dormi bene.</p></div>
          <div class="im-pc im-pc--b"><span class="im-pc__n">2</span><b>La mattina</b><p>Colazione leggera: tè, caffè o succo. Porta un documento.</p></div>
          <div class="im-pc im-pc--c"><span class="im-pc__n">3</span><b>Dopo</b><p>Resta 15 minuti al centro, bevi e niente sforzi.</p></div>
          <div class="im-pc im-pc--d"><span class="im-pc__n"><${HeartB} w=${14} cream=${true} /></span><b>Il resto del giorno</b><p>Chi dona ha diritto a non lavorare tutta la giornata.</p></div>
        </div>
        <div class="h2-sec" id="im-miti"><h2>Miti e fatti</h2><span class="h2-hint">Tocca per girare</span></div>
        <div class="im-myths">${MYTHS.map(function (m, i) {
          var on = (s.flip || {})[i];
          return html`<button class=${'im-m' + (on ? ' is-on' : '')} aria-pressed=${on ? 'true' : 'false'} onClick=${function () { var f = Object.assign({}, s.flip || {}); f[i] = !f[i]; set({ flip: f }); }}>
            <div class="im-m__in"><div class="im-m__f"><span class="im-m__q">?</span><p>${m.m}</p><span class="im-tag">Vero o falso?</span></div><div class="im-m__b"><span class="im-tag im-tag--ok">Il fatto</span><p>${m.f}</p></div></div></button>`;
        })}</div>
        <div class="h2-sec" id="im-quiz"><h2>Quiz con Emi</h2><span class="h2-hint">${qd ? 'Fatto!' : (qi + 1) + ' di ' + QUIZ.length}</span></div>
        <div class="im-quiz">
          <div class="im-quiz__dots">${QUIZ.map(function (_, k) { return html`<i class=${k < qi || qd ? 'on' : k === qi ? 'cur' : ''}></i>`; })}</div>
          <img src=${qd ? A['emi-medal'] : (qa != null && qa === qq.a ? A.happy : A['emi-scientist'])} alt="Emi" class="im-quiz__emi" />
          ${qd
            ? html`<p class="im-quiz__q">Bravo, Pierpaolo! Hai fatto ${s.quizOk || 0} su ${QUIZ.length}.</p><button class="im-quiz__next" onClick=${function () { set({ quizI: 0, quizA: null, quizOk: 0 }); }}>Rifai il quiz</button>`
            : html`<p class="im-quiz__q">${qq.q}</p>
              <div class="im-quiz__o">${qq.o.map(function (o, j) {
                var st = qa == null ? '' : j === qq.a ? ' is-ok' : j === qa ? ' is-ko' : ' is-dim';
                return html`<button class=${'im-o' + st} disabled=${qa != null} onClick=${function () { set({ quizA: j, quizOk: (s.quizOk || 0) + (j === qq.a ? 1 : 0) }); }}>${o}</button>`;
              })}</div>
              ${qa != null ? html`<p class="im-quiz__e">${qa === qq.a ? 'Giusto! ' : 'Quasi. '}${qq.e}</p><button class="im-quiz__next" onClick=${function () { set({ quizI: qi + 1, quizA: null }); }}>${qi + 1 < QUIZ.length ? 'Prossima domanda' : 'Vedi il risultato'} ${IC('arrow-right', 16)}</button>` : null}`}
        </div>
        <p class="im-src">Fonti: Croce Rossa Italiana, Linee guida del donatore; AVIS Ferrara, Memorandum del donatore; ASST Santi Paolo e Carlo, Manuale del donatore; Manuale MSD. Le regole possono variare da centro a centro.</p>
        <${Payoff} cls="payoff--end" />
      </${Scroll}>`;
    }

    /* ---- tipo ---- */
    else if (screen === 'tipo') {
      var TIC = { sangue: 'drop', plasma: 'flask', piastrine: 'activity' };
      body = html`<${Scroll} k=${screen} fill=${true} cls="hx fx">
        <${FTop} onBack=${back} label="Prenotazione" step=${1} total=${4} />
        <${FHead} title="Cosa vuoi donare?" sub="Scegli il tipo di donazione." />
        <div class="fstack">${['sangue', 'plasma', 'piastrine'].map(function (k) {
          var off = k === 'piastrine';
          return html`<${FOpt} icon=${TIC[k]} title=${TIPO_LABEL[k]} sub=${off ? 'Dal 19 dicembre · ' + DURATA[k] : DURATA[k]} on=${s.tipo === k} onClick=${function () { set({ tipo: k }); }} />`;
        })}</div>
        <${FNote}>Per le piastrine servono ancora 12 giorni: ti avviso io. Durate indicative.</${FNote}>
        ${h(B.Button, { block: true, onClick: function () { set({ centerOpen: true, flow: true }); nav('centri'); }, style: { marginTop: 'auto' } }, 'Continua')}
      </${Scroll}>`;
    }

    /* ---- centri ---- */
    else if (screen === 'centri') {
      tab = s.centerOpen || s.flow ? null : 'centri';
      var closed = center.closed;
      var day = closed.indexOf(s.day) >= 0 ? null : s.day;
      body = html`<div class=${'map' + (s.centerOpen ? ' is-sheet' : '') + (s.flow ? ' is-flow' : '')}>
        <svg width="390" height="844" viewBox="0 0 390 844" aria-hidden="true" class="map__svg">
          <rect width="390" height="844" fill="#f4ece8"></rect>
          <path d="M300 0C280 120 330 220 300 320s-60 200-20 320 40 160 10 204" fill="none" stroke="#bcd3ea" stroke-width="18"></path>
          <path d="M250 250c40-10 70 20 60 60s-50 50-80 30-20-80 20-90z" fill="#d9e8cf"></path>
          <path d="M60 380c30-6 50 14 44 40s-40 30-58 16-14-50 14-56z" fill="#d9e8cf"></path>
          <path d="M0 300H390M0 420L390 380M120 0V844" fill="none" stroke="#ffffff" stroke-width="10"></path>
          <path d="M210 0L230 844M0 600H390M40 0L360 844M0 150L390 200M0 230L390 260" fill="none" stroke="#ffffff" stroke-width="5"></path>
        </svg>
        <p class="map__city" aria-hidden="true">Torino</p>
        ${CENTERS.map(function (c) { return h(B.MapPin, { key: c.id, label: c.name, selected: s.centerOpen && c.id === s.center, onClick: function () { set({ center: c.id, centerOpen: true }); }, style: { position: 'absolute', left: c.x + 'px', top: c.y + 'px' } }); })}
        ${s.flow ? html`<div class="map__flow"><${FTop} onBack=${function () { set({ flow: false }); back(); }} label="Prenotazione" step=${2} total=${4} /></div>` : null}<div class=${'map__top' + (s.flow ? ' is-flow' : '')}>${s.centerOpen && !s.flow ? h(B.IconButton, { icon: 'back', label: 'Indietro', variant: 'glass', onClick: back }) : null}<div class="grow">${h(B.SearchField, { placeholder: 'Cerca un centro', label: 'Cerca un centro' })}</div>${avatar}</div>
        ${s.centerOpen ? null : html`<div class="map__hint bw-glass">${h(B.Icon, { name: 'pin', size: 20 })}<span>Tocca un centro per vedere giorni e orari</span></div>`}
        ${!s.centerOpen ? null : html`<div class="map__sheet">${h(B.CenterSheet, {
          name: center.name, distance: center.distance, address: center.address, weekTitle: '7 – 13 dicembre',
          days: week([], closed), day: day, onDayChange: function (d) { set({ day: d }); },
          slots: SLOTS, slot: s.slot, onSlotChange: function (v) { set({ slot: v }); }, slotsLabel: 'Orari', onClose: function () { set({ centerOpen: false }); },
          action: day ? h(B.Button, { block: true, onClick: go('quest') }, 'Prenota il ' + day + ' dic alle ' + s.slot) : h(B.Button, { block: true, disabled: true }, 'Scegli un giorno')
        })}</div>`}
      </div>`;
    }

    /* ---- questionario ---- */
    else if (screen === 'quest') {
      body = html`<${Scroll} k=${screen} fill=${true} cls="hx fx">
        <${FTop} onBack=${back} label="Prenotazione" step=${3} total=${4} />
        <${FHead} title="Negli ultimi 4 mesi hai fatto un tatuaggio o un piercing?" />
        <div class="fgrid">
          <${FOpt} title="No" on=${s.q === 'no'} onClick=${function () { set({ q: 'no' }); }} />
          <${FOpt} title="Sì" on=${s.q === 'si'} onClick=${function () { set({ q: 'si' }); }} />
        </div>
        <${FNote}>Domanda di esempio: il questionario vero è quello del tuo centro.</${FNote}>
        <div class="fstack" style=${{ marginTop: 'auto' }}>
          <button type="button" class="hx-row" onClick=${go('chat')}><img class="fr__emi" src=${A.calm} alt="" /><span class="hx-row__m"><b>Parla con Emi</b><span>Hai un dubbio? Ti rispondo io</span></span>${h(B.Icon, { name: 'chevron-right', size: 18 })}</button>
          ${h(B.Button, { block: true, disabled: !s.q, onClick: go('riep') }, 'Continua')}
        </div>
      </${Scroll}>`;
    }

    /* ---- riepilogo ---- */
    else if (screen === 'riep') {
      var rrow = function (ic, l, v) { return html`<div class="rr"><${FIco} n=${ic} /><span class="rr__l">${l}</span><span class="rr__v">${v}</span></div>`; };
      body = html`<${Scroll} k=${screen} fill=${true} cls="hx fx">
        <${FTop} onBack=${back} label="Prenotazione" step=${4} total=${4} />
        <${FHead} title="Tutto pronto?" sub="Controlla e conferma." />
        <div class="fcard">${rrow('drop', 'Donazione', TIPO_LABEL[s.tipo])}${rrow('hospital', 'Centro', center.name)}${rrow('calendar', 'Giorno', long)}${rrow('clock', 'Orario', s.slot)}</div>
        ${s.q === 'si' ? html`<${FNote} icon="alert">Il tatuaggio va valutato dal medico il giorno della donazione. Puoi comunque prenotare.</${FNote}>` : null}
        <div class="fstack rq-ok">
          <${FOpt} title="Ho risposto con sincerità" sub="Aiuta il medico a proteggere te e chi riceve." on=${s.c1 !== false} onClick=${function () { set({ c1: s.c1 === false }); }} />
          <${FOpt} title="Acconsento al trattamento dei dati sanitari" sub="Solo per gestire questa donazione." on=${s.c2 !== false} onClick=${function () { set({ c2: s.c2 === false }); }} />
        </div>
        ${h(B.Button, { block: true, disabled: s.c1 === false || s.c2 === false, style: { marginTop: 'auto' }, onClick: function () { set({ booked: true, screen: 'ok', prev: [], calFilter: 'mine', calDay: s.day }); toast('success', 'Promemoria attivo per il giorno prima'); } }, 'Prenota il ' + s.day + ' dic alle ' + s.slot)}
      </${Scroll}>`;
    }

    /* ---- confermata ---- */
    else if (screen === 'ok') {
      body = html`<${Scroll} k=${screen} fill=${true}><${Burst} /><div class="center-col ok-col">
        <div class="ok-call"><${Payoff} /></div>
        ${h(B.EmptyState, { imageSrc: A.happy, title: 'Prenotazione confermata!' }, 'Ci vediamo ' + long + ' alle ' + s.slot + ' all’' + center.name + '. Il giorno prima ti ricordo come prepararti.')}
      </div>
      <div class="stack-8 ok-btns">${h(B.Button, { block: true, variant: 'text', onClick: go('chat') }, 'Come mi preparo?')}${h(B.Button, { block: true, onClick: go('cal') }, 'Vedi in calendario')}</div></${Scroll}>`;
    }

    /* ---- calendario ---- */
    else if (screen === 'cal') {
      tab = 'cal';
      var CI = function (n, sz) { return h(B.Icon, { name: n, size: sz || 18 }); };
      var WD = ['lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato', 'domenica'];
      var wdOf = function (d) { return WD[(parseInt(d, 10)) % 7]; }; /* 1 dic 2026 = martedì */
      var CEV = EVENTS;
      var evDays = CEV.map(function (e) { return e.day; });
      var sel = s.calDay || '8', open = !!s.calMonth;
      var dayBtn = function (d, small) {
        var ds = String(d), mine = s.booked && ds === s.day, ev = evDays.indexOf(ds) >= 0;
        return html`<button class=${'cd' + (ds === sel ? ' is-sel' : '') + (ds === '8' ? ' is-today' : '') + (d < 8 ? ' is-past' : '')} onClick=${function () { set({ calDay: ds }); }} aria-pressed=${ds === sel ? 'true' : 'false'} aria-label=${wdOf(ds) + ' ' + ds + ' dicembre' + (mine ? ', la tua donazione' : '') + (ev ? ', evento' : '')}>
          ${small ? html`<span class="cd__wd">${wdOf(ds).slice(0, 1).toUpperCase()}</span>` : null}<b>${ds}</b><span class="cd__dots">${mine ? html`<i class="dm"></i>` : null}${ev ? html`<i class="de"></i>` : null}</span></button>`;
      };
      var weekRow = [7, 8, 9, 10, 11, 12, 13].map(function (d) { return dayBtn(d, true); });
      var month = []; month.push(html`<span class="cd cd--blank"></span>`);
      for (var dd = 1; dd <= 31; dd++) month.push(dayBtn(dd, false));
      var dayItems = [];
      if (s.booked && sel === s.day) dayItems.push('book');
      CEV.forEach(function (e) { if (e.day === sel) dayItems.push(e); });
      var bookCard = ecBooked();
      var evCard = function (e) { return ecEvent(e); };
      var next = parseInt(s.day, 10);
      body = html`<${Scroll} k=${screen} tab=${true}>
        <div class="th"><div class="th__t"><h1 class="hx-title">Calendario</h1><p class="hx-sub">Dicembre 2026</p></div>${avatar}</div>
        <div class=${'cm' + (open ? ' is-open' : '')}>
          <div class="cm__head"><b>${open ? 'Dicembre 2026' : '7 – 13 dicembre'}</b><span class="cm__lg"><i class="dm"></i>Tua donazione <i class="de"></i>Evento</span></div>
          ${open ? html`<div class="cm__wd">${['L', 'M', 'M', 'G', 'V', 'S', 'D'].map(function (x, i) { return html`<span key=${i}>${x}</span>`; })}</div><div class="cm__grid">${month}</div>`
            : html`<div class="cm__week">${weekRow}</div>`}
          <button class="cm__grab" onPointerDown=${function (e) { var el = e.currentTarget, card = el.parentNode, y0 = e.clientY, k = (el.getBoundingClientRect().height / el.offsetHeight) || 1, dy = 0, moved = false;
            el.setPointerCapture(e.pointerId); card.classList.add('is-drag');
            var mv = function (ev) { dy = (ev.clientY - y0) / k; if (Math.abs(dy) > 4) moved = true; var r = open ? Math.min(0, dy) : Math.max(0, dy); card.style.setProperty('--pull', (r > 0 ? Math.pow(r, 0.8) : -Math.pow(-r, 0.8)) + 'px'); };
            var up = function () { el.removeEventListener('pointermove', mv); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up); card.classList.remove('is-drag'); card.style.setProperty('--pull', '0px');
              el.__moved = moved; if (moved && ((!open && dy > 28) || (open && dy < -28))) set({ calMonth: !open }); };
            el.addEventListener('pointermove', mv); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up); }}
          onClick=${function (e) { if (e.currentTarget.__moved) { e.currentTarget.__moved = false; return; } set({ calMonth: !open }); }} aria-label=${open ? 'Mostra solo la settimana' : 'Mostra tutto il mese'} aria-expanded=${open ? 'true' : 'false'}><i></i></button>
        </div>
        <p class="cal-rate">${CI('info', 16)}<span>Si dona sangue intero da 2 a 4 volte l’anno. ${s.booked ? 'Dopo il ' + s.day + ' dicembre potrai tornare da metà marzo.' : 'Hai una finestra aperta adesso.'}</span></p>
        <div class="h2-sec cal-sec"><h2>${wdOf(sel).charAt(0).toUpperCase() + wdOf(sel).slice(1)} ${sel} dicembre</h2></div>
        ${dayItems.length ? html`<div class="stack-12">${dayItems.map(function (it) { return it === 'book' ? ecBooked('d') : ecEvent(it, 'd'); })}</div>`
          : !s.booked && parseInt(sel, 10) >= 8 ? html`<button class="dcta dcta--cal" onClick=${function () { set({ day: DAYS[sel] ? sel : '12' }); nav('tipo'); }}><img class="dcta__drop" src=${A['bt-o-pos']} alt="" /><span class="dcta__t"><b>Dona ora</b><small>Libero il ${sel} dicembre · 0 Rh+</small></span><span class="dcta__go">${CI('arrow-right', 20)}</span></button>`
          : html`<div class="cal-empty"><p>Niente in programma.</p></div>`}
      </${Scroll}>`;
    }

    /* ---- dettaglio ---- */
    else if (screen === 'det') {
      body = html`<${Scroll} k=${screen}>
        ${h(B.TopBar, { onBack: back, eyebrow: longCap, title: s.booked ? 'Donazione di ' + TIPO_SHORT[s.tipo] : 'Nessuna prenotazione' })}
        ${s.booked ? html`<div class="stack-24">
          ${h(B.StatusBadge, { tone: 'brand', icon: 'clock' }, 'Prenotato · ' + s.slot)}
          <${Glass} style=${{ padding: '4px 20px' }}>${h(B.InfoList, { items: [{ label: 'Centro', value: center.name }, { label: 'Indirizzo', value: center.address.replace(', Torino', '') }, { label: 'Orario', value: s.slot }, { label: 'Durata', value: DURATA[s.tipo] }] })}</${Glass}>
          <${Section} title="Come prepararti"><${Tips} items=${['Il giorno prima bevi molta acqua e dormi bene.', 'La mattina fai una colazione leggera.', 'Porta un documento e la tessera donatore.']} /></${Section}>
          <div class="stack-8">${h(B.Button, { block: true, variant: 'secondary', icon: 'calendar', onClick: function () { set({ centerOpen: true, flow: true }); nav('centri'); } }, 'Sposta la prenotazione')}
            <button type="button" class="bw-btn bw-btn--text bw-btn--md bw-btn--block danger" onClick=${function () { set({ dialog: true }); }}><span>Annulla prenotazione</span></button></div>
        </div>` : h(B.EmptyState, { imageSrc: A.calm, title: 'Nessuna prenotazione', action: h(B.Button, { size: 'md', onClick: go('tipo') }, 'Prenota ora') }, 'Quando prenoti una donazione la trovi qui.')}
      </${Scroll}>`;
    }

    /* ---- salute ---- */
    else if (screen === 'salute') {
      tab = 'salute';
      var tile = function (i) { var p = PARAMS[i]; return h(B.ParamTile, { key: i, name: p.name, value: p.value, unit: p.unit, icon: p.icon, history: p.history, min: p.min, max: p.max, status: OK, onClick: function () { set({ sheet: 'param', param: i }); } }); };
      body = html`<${Scroll} k=${screen} tab=${true} cls="sal">
        <div class="th"><div class="th__t"><h1 class="hx-title">Salute</h1><p class="hx-sub">Ultimo controllo: 23 novembre</p></div>${avatar}</div>
        ${(function () {
          var SEG = [{ n: 'Pressione', v: 92 }, { n: 'Battito', v: 88 }, { n: 'Emoglobina', v: 84 }, { n: 'Ferritina', v: 78 }, { n: 'Emocromo', v: 90 }];
          var score = Math.round(SEG.reduce(function (t, x) { return t + x.v; }, 0) / SEG.length);
          var C = 160, R = 122, gap = 7, span = 360 / SEG.length - gap;
          var pt = function (deg, r) { var a = (deg - 90) * Math.PI / 180; return [C + r * Math.cos(a), C + r * Math.sin(a)]; };
          var arc = function (d0, d1, r) { var p0 = pt(d0, r), p1 = pt(d1, r); return 'M' + p0[0].toFixed(1) + ' ' + p0[1].toFixed(1) + ' A' + r + ' ' + r + ' 0 ' + (d1 - d0 > 180 ? 1 : 0) + ' 1 ' + p1[0].toFixed(1) + ' ' + p1[1].toFixed(1); };
          var arcR = function (d0, d1, r) { var p0 = pt(d1, r), p1 = pt(d0, r); return 'M' + p0[0].toFixed(1) + ' ' + p0[1].toFixed(1) + ' A' + r + ' ' + r + ' 0 0 0 ' + p1[0].toFixed(1) + ' ' + p1[1].toFixed(1); };
          return html`<section class="hs" aria-label=${'Salute del cuore ' + score + ' su 100'}>
            <div class="hs__ring">
              <svg viewBox="0 0 320 320" class="hs__svg" aria-hidden="true">
                <defs><linearGradient id="hsg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff9a8a" /><stop offset="1" stop-color="#e23a2e" /></linearGradient></defs>
                ${SEG.map(function (x, i) { var d0 = i * (span + gap) + gap / 2, d1 = d0 + span, df = d0 + span * x.v / 100;
                  var mid = (d0 + d1) / 2, bottom = mid > 100 && mid < 260;
                  return html`<g key=${i}><path d=${arc(d0, d1, R)} class="hs__track" /><path d=${arc(d0, df, R)} class="hs__fill" style=${{ animationDelay: (i * 90) + 'ms' }} pathLength="100" />
                    <path id=${'hsl' + i} d=${bottom ? arcR(d0, d1, R + 26) : arc(d0, d1, R + 17)} fill="none" />
                    <text class="hs__seg"><textPath href=${'#hsl' + i} startOffset="50%" text-anchor="middle">${x.n} · ${x.v}</textPath></text></g>`; })}
              </svg>
              <img src=${A.heart} alt="Cuore 3D" class="hs__heart" />
            </div>
            <div class="hs__score"><b>${score}</b><span>/100</span></div>
            <p class="hs__lbl">Salute del cuore · ottima</p>
          </section>`;
        })()}
        ${(function () {
          var op = function (i) { return function () { set({ sheet: 'param', param: i }); }; };
          var fmt = function (v) { return String(v).replace('.', ','); };
          var SI = function (n, z) { return h(B.Icon, { name: n, size: z || 20 }); };
          /* emoglobina: barre delle ultime 6 donazioni, stile "Your week" */
          var HB = [{ m: 'mag', v: 14.0 }, { m: 'set', v: 14.3 }, { m: 'feb', v: 14.1 }, { m: 'mag', v: 14.6 }, { m: 'set', v: 13.9 }, { m: 'nov', v: 14.4 }];
          var lo = 12, hi = 15.4, bh = function (v) { return Math.round((v - lo) / (hi - lo) * 100); };
          var hbCard = html`<button class="sv" onClick=${op(0)}>
            <div class="sv__top"><span class="sv__lbl">Emoglobina · g/dL</span><span class="sv__chip"><span aria-hidden="true">↗</span> +0,5 da settembre</span></div>
            <p class="sv__num">14,4</p>
            <div class="sv__bars" role="img" aria-label="Emoglobina nelle ultime 6 donazioni: 14,0, 14,3, 14,1, 14,6, 13,9, 14,4. Soglia per donare 13,5">
              <span class="sv__thr" style=${{ bottom: 'calc(' + (bh(13.5) / 100) + ' * (100% - 42px) + 20px)', marginBottom: 0 }}><em>soglia 13,5</em></span>
              ${HB.map(function (d, i) { var last = i === HB.length - 1; return html`<div key=${i} class=${'sv__col' + (last ? ' is-now' : '')}><div class="sv__track"><i style=${{ height: bh(d.v) + '%' }}>${last ? html`<b>${fmt(d.v)}</b>` : null}</i></div><span>${d.m}</span></div>`; })}
            </div></button>`;
          /* 4 piccole, stile "Workouts / Weight" */
          var mini = function (i, ic, tone, val, unit, lbl, delta, dTone) { return html`<button class="sm4" onClick=${op(i)}><span class=${'sm4__ico sm4__ico--' + tone}>${SI(ic, 20)}</span>
            <span class="sm4__m"><b>${val}<small>${unit}</small></b><span>${lbl} <em class=${'sm4__d sm4__d--' + dTone}>${delta}</em></span></span></button>`; };
          /* emocromo: card morbide con oggetto 3D, chip e righello, stile "Treatment plan" */
          var ruler = function (p, lo2, hi2) {
            var N = 25, pos = function (v) { return Math.max(0, Math.min(100, (v - lo2) / (hi2 - lo2) * 100)); }, at = pos(p.value);
            var ticks = []; for (var k = 0; k < N; k++) { var t = k / (N - 1) * 100, inR = t >= pos(p.min) && t <= pos(p.max); ticks.push(html`<i key=${k} class=${inR ? 'in' : ''}></i>`); }
            return html`<div class="rl" role="img" aria-label=${p.name + ' ' + fmt(p.value) + ', intervallo ' + fmt(p.min) + '–' + fmt(p.max)}>
              <span class="rl__tag" style=${{ left: at + '%' }}>Nella norma</span><span class="rl__needle" style=${{ left: at + '%' }}></span>
              <div class="rl__ticks">${ticks}</div>
              <div class="rl__lbl"><span style=${{ left: pos(p.min) + '%' }}>${fmt(p.min)}</span><span style=${{ left: pos(p.max) + '%' }}>${fmt(p.max)}</span></div></div>`;
          };
          var cell = function (i, img, glow, chip, note, lo2, hi2) { var p = PARAMS[i]; return html`<button class="so" onClick=${op(i)}>
            <div class="so__top"><div class="so__art"><span class="so__glow" style=${{ background: glow }}></span><img src=${img} alt="" /><span class="so__ok">${SI('check', 14)}</span></div>
              <div class="so__r"><span class="so__chip">${chip}</span><b class="so__num">${fmt(p.value)}<small>${p.unit}</small></b></div></div>
            ${ruler(p, lo2, hi2)}</button>`; };
          return html`
          <div class="h2-sec"><h2>Prima della donazione</h2></div>
          ${hbCard}
          <div class="sm4-grid">
            ${mini(1, 'gauge', 'red', '118/76', '', 'Pressione', 'ok', 'ok')}
            ${mini(2, 'activity', 'blue', '64', 'bpm', 'Battito', '−4', 'ok')}
            ${mini(3, 'flask', 'amber', '86', 'ng/mL', 'Ferritina', '+6', 'ok')}
            ${mini(5, 'drop', 'lav', '43', '%', 'Ematocrito', 'stabile', 'mute')}
          </div>
          <div class="h2-sec"><h2>Emocromo</h2></div>
          <div class="so-list">
            ${cell(4, A.calm, 'radial-gradient(circle, rgba(255,120,100,.55), rgba(255,120,100,0) 70%)', 'Globuli rossi', 'Portano l’ossigeno', 4, 6.4)}
            ${cell(6, A.leuco, 'radial-gradient(circle, rgba(140,170,255,.6), rgba(140,170,255,0) 70%)', 'Globuli bianchi', 'Le tue difese', 2, 12)}
            ${cell(7, A.piastrina, 'radial-gradient(circle, rgba(90,200,255,.55), rgba(90,200,255,0) 70%)', 'Piastrine', 'La coagulazione', 100, 450)}
          </div>
          `;
        })()}
        <${Section} title="Storico donazioni" action=${h(B.Button, { variant: 'text', size: 'md', onClick: openSheet('referti') }, 'Referti')}><div class="stack-12">
          ${[
            { day: '23', month: 'nov', year: '2026', type: 'Plasma', center: 'Ospedale Molinette', volume: '600 mL', values: [{ label: 'Hb', value: '14,4' }, { label: 'PA', value: '118/76' }], more: [['Ferritina', '62 ng/mL'], ['Ematocrito', '42%'], ['Pulsazioni', '68 bpm'], ['Durata', '46 min']] },
            { day: '8', month: 'set', year: '2026', type: 'Sangue intero', center: 'Ospedale Molinette', volume: '450 mL', values: [{ label: 'Hb', value: '13,9' }, { label: 'PA', value: '124/80' }], more: [['Ferritina', '48 ng/mL'], ['Ematocrito', '41%'], ['Pulsazioni', '72 bpm'], ['Durata', '11 min']] },
            { day: '12', month: 'mag', year: '2026', type: 'Plasma', center: 'Ospedale Mauriziano', volume: '600 mL', values: [{ label: 'Hb', value: '14,6' }, { label: 'PA', value: '117/75' }], more: [['Ferritina', '58 ng/mL'], ['Ematocrito', '43%'], ['Pulsazioni', '66 bpm'], ['Durata', '44 min']] }
          ].map(ecPast)}
        </div></${Section}>
        <${Fine}>Valori di esempio. Fa fede il referto del laboratorio.</${Fine}>
      </${Scroll}>`;
    }

    /* ---- profilo ---- */
    else if (screen === 'profilo') {
      tab = null;
      var row = function (label, icon, onClick, value) { return h(B.MenuRow, { key: label, label: label, icon: icon, onClick: onClick, value: value }); };
      body = html`<${Scroll} k=${screen}>
        ${h(B.TopBar, { onBack: back, title: 'Ciao Pierpaolo', subtitle: 'Donatore dal 2022 · Torino', actions: [h(B.IconButton, { key: 'n', icon: 'bell', label: 'Notifiche', variant: 'glass', badge: true, onClick: go('notif') })] })}
        ${h(B.StatGroup, { className: 'bw-glass', items: [{ label: 'Donazioni', value: '9' }, { label: 'Gruppo', value: '0 Rh+' }, { label: 'Stato', value: h(B.StatusBadge, { tone: 'success' }, 'Idoneo') }] })}
        <div class="pa">
          <div class="pa__head"><img src=${A['emi-medal']} alt="" class="pa__emi" /><div><p class="hc__eyebrow">I tuoi traguardi</p><p class="pa__t">${ACH_ON.length} su ${ACH_ALL.length}</p><p class="pa__s">Il prossimo: 10 donazioni, te ne manca una.</p></div></div>
          ${ACH.map(function (g) { return html`<p class="pa__g">${g.g}</p><div class="pa__grid">${g.items.map(function (x) {
            return html`<div class=${'pb' + (x.on ? '' : ' is-lock')}><img src=${A[x.img]} alt="" /><b>${x.t}</b><span>${x.d}</span>${x.on ? null : html`<i class="pb__bar"><em style=${{ width: Math.round((x.p || 0) * 100) + '%' }}></em></i>`}</div>`;
          })}</div>`; })}
        </div>
        ${h(B.MenuList, { title: 'Il tuo percorso' }, row('Impatto di comunità', 'impact', go('impatto'), 'Torino 70%'), row('Referti', 'report', openSheet('referti')), row('Storico donazioni', 'history', go('salute')))}
        ${h(B.MenuList, { title: 'Impostazioni' }, row('Notifiche', 'bell', go('notif'), '1 nuova'), row('Centro di riferimento', 'hospital', null, 'Molinette'), row('Dati personali', 'user', null))}
        ${h(B.MenuList, { title: 'Aiuto' }, row('Domande frequenti', 'faq', go('faq')), row('Parla con Emi', 'chat', go('chat')))}
      </${Scroll}>`;
    }

    /* ---- impatto ---- */
    else if (screen === 'impatto') {
      var group = function (name, meta, done, goal, people) {
        return html`<${Glass} style=${{ padding: '20px' }}><div class="between"><p class="t18">${name}</p><span class="accent15">${done} di ${goal}</span></div>
          <p class="muted14" style=${{ margin: '4px 0 12px' }}>${meta}</p><${Bar} pct=${Math.round(done / goal * 100)} /><p class="muted14" style=${{ marginTop: '8px' }}>${people}</p></${Glass}>`;
      };
      var tappa = function (t, sub, done) {
        return html`<li class="tappa"><span style=${{ color: done ? 'var(--success)' : 'var(--accent-text)' }}>${h(B.Icon, { name: done ? 'check' : 'award' })}</span>
          <span class="stack-0"><span class="t17">${t}</span><span class="muted14">${sub}</span></span></li>`;
      };
      body = html`<${Scroll} k=${screen}>
        ${h(B.TopBar, { onBack: back, eyebrow: 'Torino · dicembre 2026', title: 'Impatto di comunità', subtitle: 'Quello che stiamo facendo insieme.' })}
        <div class="bw-glass hero28 card--dark">
          <img src=${A.trio} alt="" class="trio" />
          <p class="overline" style=${{ margin: 0 }}>Obiettivo del mese</p>
          <p class="big"><span>842</span><span>di 1.200 donazioni</span></p>
          <${Bar} pct=${70} />
          <p class="muted16">Mancano 358 donazioni a fine mese. Ogni prenotazione conta.</p>
        </div>
        <${Section} title="I tuoi gruppi"><div class="stack-12">${group('Quartiere San Salvario', 'Sfida di dicembre', 41, 60, '19 persone hanno già donato')}${group('Studio Lumen', 'Sfida aziendale di dicembre', 12, 20, '7 colleghi hanno già donato')}</div></${Section}>
        <${Section} title="Le tue tappe"><${Glass}><ul class="tappe">${tappa('1ª donazione', 'marzo 2022', true)}${tappa('5ª donazione', 'luglio 2024', true)}${tappa('10ª donazione', 'ti manca una donazione', false)}</ul></${Glass}></${Section}>
        <${Fine}>Dati di esempio. Nessuna classifica: ogni donazione conta allo stesso modo.</${Fine}>
      </${Scroll}>`;
    }

    /* ---- notifiche ---- */
    else if (screen === 'notif') {
      body = html`<${Scroll} k=${screen}>
        ${h(B.TopBar, { onBack: back, title: 'Notifiche' })}
        <div class="stack-12">
          ${h(B.NotificationItem, { icon: 'drop', title: 'Puoi donare di nuovo', time: '2 ore fa', unread: !s.booked, onClick: go('tipo') }, 'Sono passati i giorni di attesa: puoi prenotare sangue intero o plasma.')}
          ${h(B.NotificationItem, { icon: 'report', title: 'Nuovo referto disponibile', time: '3 giorni fa', onClick: openSheet('referti') }, 'Esami del 23 novembre, Ospedale Molinette.')}
          ${h(B.NotificationItem, { icon: 'impact', title: 'Torino al 70% dell’obiettivo', time: '5 giorni fa', onClick: go('impatto') }, '842 donazioni su 1.200 a dicembre.')}
        </div>
        <${Section} title="Ricevi avvisi per"><${Glass} style=${{ padding: '4px 0' }}><${SwitchRow} label="Quando posso donare" /><div class="div"></div><${SwitchRow} label="Eventi e campagne a Torino" /><div class="div"></div><${SwitchRow} label="Impatto di comunità" on=${false} /></${Glass}></${Section}>
      </${Scroll}>`;
    }

    /* ---- faq ---- */
    else if (screen === 'faq') {
      body = html`<${Scroll} k=${screen}>
        ${h(B.TopBar, { onBack: back, title: 'Domande frequenti' })}
        ${h(B.Accordion, { items: [
          { title: 'Posso donare se ho il raffreddore?', content: 'Meglio aspettare di stare bene. Il medico del centro valuta il giorno della donazione.', open: true },
          { title: 'Quanto dura una donazione?', content: 'Il sangue intero pochi minuti, plasma e piastrine di più. Con visita e ristoro calcola circa un’ora.' },
          { title: 'Cosa mangio prima?', content: 'Una colazione leggera. Segui le indicazioni del tuo centro.' },
          { title: 'Ogni quanto posso donare?', content: 'Dipende dal tipo di donazione e da te: l’app ti avvisa quando puoi tornare.' },
          { title: 'Che differenza c’è tra plasma e piastrine?', content: 'Sono parti diverse del sangue, raccolte con una macchina che ti restituisce il resto.' }] })}
        <${Fine}>Risposte di esempio da validare con il centro.</${Fine}>
        ${h(B.EmiBar, { mascotSrc: A.wave, label: 'Parla con Emi', hint: 'Non trovi la risposta? Chiedi a me', onClick: go('chat') })}
      </${Scroll}>`;
    }

    /* ---- chat ---- */
    else if (screen === 'chat') {
      body = html`<${Chat} chat=${s.chat} back=${back} say=${say} />`;
    }

    /* ---- grazie ---- */
    else if (screen === 'grazie') {
      body = html`<${Scroll} k=${screen} cls="scr--fix">
        <div class="ft"><span></span><span></span><button type="button" class="hx-avatar ft__back" aria-label="Chiudi" onClick=${go('home')}>${h(B.Icon, { name: 'close', size: 18 })}</button></div>
        <img src=${A.love} alt="Emi" class="grazie__img" />
        <div class="stack-8 tc grazie-head"><h1 class="bw-top__title">Grazie, Pierpaolo <${HeartB} w=${30} /></h1><p class="muted18">Oggi hai donato plasma.<br />Adesso tocca a te riposare un po’.</p></div>
        <div class="gz">
          <div class="gz__pills">${['Plasma', '600 mL', 'Molinette', '12 dic'].map(function (t) { return html`<span class="gz__pill">${t}</span>`; })}</div>
          <div class="gz__in"><span class="gz__lbl">Nelle prossime 24 ore</span>
            <ul class="gz__tips">${['Bevi molta acqua', 'Niente sport fino a domani', 'Tieni il cerotto qualche ora', 'Capogiro? Siediti e avvisa il centro'].map(function (t) { return html`<li>${t}</li>`; })}</ul></div>
          <div class="gz__next"><span class="gz__pill gz__pill--soft">Prossimo plasma dal 26 dic</span></div>
        </div>
        <${Fine}>Consigli di esempio: segui sempre quelli del tuo centro.</${Fine}>
        ${h(B.Button, { block: true, onClick: go('home') }, 'Torna alla home')}
      </${Scroll}>`;
    }

    /* ---- overlay ---- */
    var pd = PARAMS[s.param];
    var closeSheet = function () { set({ sheet: null }); };
    var sheet = null;
    if (s.sheet === 'param') sheet = h(B.Sheet, { title: pd.name, subtitle: 'Ospedale Molinette, prima della donazione', onClose: closeSheet },
      h(B.ParamDetail, { value: pd.value, unit: pd.unit, min: pd.min, max: pd.max, date: '23 novembre 2026', status: OK, description: pd.description, why: pd.why,
        history: ['gen', 'mag', 'set', 'nov'].map(function (l, i) { return { label: l, value: pd.history[i] }; }),
        note: 'L’intervallo viene dal referto del laboratorio. Per dubbi parlane con il medico del centro.' }));
    if (s.sheet === 'referti') sheet = h(B.Sheet, { title: 'Referti', subtitle: 'Gli esami delle tue donazioni', onClose: closeSheet,
      footer: h(B.Button, { block: true, variant: 'secondary', icon: 'download', onClick: function () { closeSheet(); toast('success', 'Referti scaricati'); } }, 'Scarica tutti') },
      h(B.Select, { label: 'Anno', options: ['2026', '2025', '2024', '2023', '2022'], defaultValue: '2026' }),
      [['23 novembre 2026', 'Ospedale Molinette · plasma'], ['8 settembre 2026', 'Ospedale Molinette · sangue intero'], ['12 maggio 2026', 'Ospedale Mauriziano · plasma'], ['20 gennaio 2026', 'Ospedale Molinette · sangue intero']].map(function (r) {
        return h(B.ReportItem, { key: r[0], date: r[0], place: r[1], onDownload: function () { toast('success', 'Referto del ' + r[0] + ' scaricato'); } });
      }));
    if (s.sheet === 'tessera') sheet = h(B.Sheet, { title: 'Tessera donatore', subtitle: 'Mostrala all’accettazione del centro', onClose: closeSheet },
      h(B.DonorCard, { name: 'Pierpaolo Frascato', code: 'TO-0098-2214', bloodType: '0 Rh+', issuerName: 'b-wave', issuerLogo: A.wm3d }),
      h(B.InfoList, { items: [{ label: 'Prima donazione', value: '14 marzo 2022' }, { label: 'Donazioni', value: '9' }, { label: 'Centro', value: 'Ospedale Molinette' }, { label: 'Valida fino al', value: '31 dicembre 2027' }] }));
    if (s.sheet === 'setupCenter') { var pc = CENTERS.filter(function (c) { return c.id === s.pinC; })[0] || CENTERS[0];
      sheet = h(B.Sheet, { title: pc.name, subtitle: pc.address, onClose: closeSheet, className: 'sh-spring',
        footer: h(B.Button, { block: true, onClick: function () { set({ center: pc.id, sheet: null, setupStep: 3 }); } }, 'Seleziona centro preferito') },
        h(B.MenuList, { title: 'Il centro' },
          h(B.MenuRow, { key: 'd', label: 'Distanza', icon: 'pin', value: pc.distance + ' da te' }),
          h(B.MenuRow, { key: 'o', label: 'Orari prelievi', icon: 'clock', value: 'Lun – Sab, 7:30 – 11' }),
          h(B.MenuRow, { key: 'c', label: 'Chiuso questa settimana', icon: 'calendar', value: pc.closed.map(function (d) { return d + ' dic'; }).join(', ') })),
        html`<div class="bw-menu"><p class="bw-menu__title">Puoi donare</p><div class="pd3">${[['drop', 'Sangue', '10 min'], ['drop-half', 'Plasma', '40 min'], ['activity', 'Piastrine', '60 min']].map(function (x) {
          return html`<div class="pd3__c" key=${x[1]}><span class="pd3__i">${h(B.Icon, { name: x[0], size: 20 })}</span><b>${x[1]}</b><span>${x[2]}</span></div>`; })}</div></div>`); }
    var dialog = s.dialog ? h(B.Dialog, { title: 'Annullare la prenotazione?', imageSrc: A.calm, onClose: function () { set({ dialog: false }); },
      actions: [h(B.Button, { key: 'k', block: true, onClick: function () { set({ dialog: false }); } }, 'Mantieni la prenotazione'),
        h(B.Button, { key: 'c', block: true, variant: 'text', className: 'danger', onClick: function () { set({ booked: false, dialog: false, screen: 'cal', calFilter: 'all' }); toast('neutral', 'Prenotazione annullata'); } }, 'Sì, annulla')] },
      html`<p>Liberi il posto di ${long} alle ${s.slot} per un altro donatore. Puoi prenotare di nuovo quando vuoi.</p>`) : null;

    var TABMAP = { home: 'home', cal: 'calendar', centri: 'map', salute: 'health', impara: 'learn', profilo: 'profile' };
    var REV = { home: 'home', calendar: 'cal', map: 'centri', health: 'salute', learn: 'impara', profile: 'profilo' };
    return html`<div class="app">
      ${body}
      ${tab && !s.sheet && !s.dialog ? html`<div class="tabwrap">${h(B.TabBar, { tabs: [{ id: 'home', label: 'Home', icon: 'home' }, { id: 'calendar', label: 'Calendario', icon: 'calendar' }, { id: 'map', label: 'Centri', icon: 'map' }, { id: 'health', label: 'Salute', icon: 'heart' }, { id: 'learn', label: 'Impara', icon: 'journal' }], value: TABMAP[tab], onChange: function (id) { if (id === 'map') set({ centerOpen: false, flow: false }); nav(REV[id]); } })}</div>` : null}
      ${s.toast ? html`<div class=${'toastwrap' + (tab ? '' : ' toastwrap--low')}>${h(B.Toast, { tone: s.toast.tone }, s.toast.text)}</div>` : null}
      ${sheet}${dialog}
    </div>`;
  }

  function Chat(p) {
    var ref = useRef(null);
    useEffect(function () { if (ref.current) ref.current.scrollTop = ref.current.scrollHeight; }, [p.chat.length]);
    return html`<div class="chat">
      <div class="chat__head">${h(B.IconButton, { icon: 'back', label: 'Indietro', variant: 'glass', onClick: p.back })}${h(B.Avatar, { name: 'Emi', src: A.wave, size: 44 })}
        <div class="stack-0"><h1 class="chat__name">Emi</h1><span class="muted13">Assistente AI · può sbagliare</span></div></div>
      <div class="chat__list scr-noscroll" ref=${ref}>
        ${h(B.Banner, { tone: 'info', title: 'Cosa posso fare' }, 'Ti aiuto con preparazione, prenotazioni e recupero. Non faccio diagnosi: per la salute ti metto in contatto con il centro.')}
        ${p.chat.map(function (m, i) { return h(B.ChatBubble, { key: i, from: m.from, avatarSrc: A.wave, time: m.time }, m.text); })}
        ${h(B.QuickReplies, { options: ['Sì, apri la prenotazione', 'Come mi preparo?', 'Trova un centro', 'Parla con un operatore'], onPick: p.say, label: 'Risposte suggerite' })}
      </div>
      <div class="chat__input">${h(B.ChatInput, { placeholder: 'Scrivi a Emi', label: 'Messaggio per Emi', onSend: p.say })}</div>
    </div>`;
  }

  ReactDOM.createRoot(document.getElementById('app')).render(h(App));
})();
