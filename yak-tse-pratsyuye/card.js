/*
  Компонент картки кейсу «Як це працює». Один для всіх карток.
  Дані — у yak-tse-pratsyuye/cards/<id>.js (window.CARDS). Верстка — тут.

  <div data-card="c1"></div>   → повна картка (сторінка кейсу)
  <ul data-card-tiles></ul>    → компактні картки всіх кейсів (сторінка «Як це працює»)

  Порядок полів на екрані (kartka-shablon.md):
  мітка → заголовок → Було / Зроблено / Стало → 3 чипи → Де тут ШІ → 3 картинки → відео → 3 кнопки → «Як це влаштовано» → примітка.
*/
(function () {
  // Корінь сайту: з адреси цього скрипта прибираємо «yak-tse-pratsyuye/card.js».
  const ROOT = document.currentScript.src.replace(/yak-tse-pratsyuye\/card\.js.*$/, '');
  const url = (p) => (/^https?:/.test(p) ? p : ROOT + p);

  function el(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }
  function link(href, cls, text, external) {
    const a = el('a', cls, text);
    a.href = url(href);
    if (external) { a.target = '_blank'; a.rel = 'noopener'; }
    return a;
  }

  function fullCard(c) {
    const art = el('article', 'pcard');
    art.id = c.id;

    // 1–3. Мітка і заголовок
    art.append(el('p', 'pcard__layer', c.mitka));
    art.append(el('h1', 'pcard__title', c.zaholovok));

    // 4–6. Було / Зроблено / Стало
    const rows = el('dl', 'pcard__rows');
    [['Було', c.bulo], ['Зроблено', c.zrobleno], ['Стало', c.stalo]].forEach(([k, v]) => {
      if (!v) return;
      const r = el('div', 'pcard__row');
      r.append(el('dt', '', k), el('dd', '', v));
      rows.append(r);
    });
    art.append(rows);

    // 7. Три чипи-факти
    if (c.fakty && c.fakty.length) {
      const f = el('ul', 'pcard__facts');
      c.fakty.forEach(([num, cap]) => {
        const li = el('li', 'pcard__fact');
        li.append(el('span', 'pcard__fact-num', num), el('span', 'pcard__fact-cap', cap));
        f.append(li);
      });
      art.append(f);
    }

    // 8. Де тут ШІ
    if (c.shi) {
      const p = el('p', 'pcard__ai');
      p.append(el('strong', '', 'Де тут ШІ: '), document.createTextNode(c.shi));
      art.append(p);
    }

    // 9. Три картинки
    if (c.kartynky && c.kartynky.length) {
      const g = el('div', 'pcard__gallery');
      c.kartynky.forEach(([src, cap]) => {
        const fig = el('figure');
        const a = link(src, '', '', true);
        const img = el('img');
        img.src = url(src); img.width = 1600; img.height = 900; img.loading = 'lazy'; img.alt = cap;
        a.append(img);
        fig.append(a, el('figcaption', '', cap));
        g.append(fig);
      });
      art.append(g);
    }

    // 10. Відео: місце є завжди
    if (c.video) {
      const v = link(c.video, 'pcard__video pcard__video--on', '', true);
      v.append(el('span', 'pcard__video-icon'), el('span', '', 'Дивитися відео'));
      art.append(v);
    } else {
      const v = el('p', 'pcard__video');
      v.append(el('span', 'pcard__video-icon'), el('span', '', 'Відео — скоро'));
      art.append(v);
    }

    // 11. Кнопки: однакові назви у всіх карток; немає посилання — кнопки немає
    const k = c.knopky || {};
    const acts = el('div', 'pcard__actions');
    if (k.demo) acts.append(link(k.demo, 'btn btn--main', 'Живе демо'));
    if (k.prezentatsiia) acts.append(link(k.prezentatsiia, 'btn', 'Презентація'));
    if (k.dani) acts.append(link(k.dani, 'btn', 'Дані ↗', true));
    if (acts.children.length) art.append(acts);

    // 12. Як це влаштовано
    const y = c.yak;
    if (y) {
      const d = el('details', 'pcard__how');
      d.append(el('summary', '', 'Як це влаштовано'));
      const body = el('div', 'pcard__how-body');
      const part = (title) => { const s = el('section', 'pcard__how-part'); s.append(el('h2', '', title)); body.append(s); return s; };
      if (y.skhema) part('Схема').append(el('p', '', y.skhema));
      if (y.instrumenty) part('Інструменти').append(el('p', '', y.instrumenty));
      if (y.metodyka && y.metodyka.length) {
        const ol = el('ol');
        y.metodyka.forEach((m) => ol.append(el('li', '', m)));
        part('Методика').append(ol);
      }
      if (y.kod && y.kod.tekst) {
        const s = part('Фрагмент коду');
        const fig = el('figure', 'code');
        const pre = el('pre');
        pre.append(el('code', '', y.kod.tekst));
        if (y.kod.pidpys) fig.append(el('figcaption', '', y.kod.pidpys));
        fig.append(pre);
        s.append(fig);
      }
      if (y.skrypty) {
        const p = el('p');
        p.append(link(y.skrypty, 'link pcard__more', 'Усі скрипти і промпти →'));
        body.append(p);
      }
      d.append(body);
      art.append(d);
    }

    // 13. Примітка
    if (c.prymitka) art.append(el('p', 'pcard__note', c.prymitka));
    return art;
  }

  function tile(c) {
    const li = el('li', 'tile');
    const a = link('yak-tse-pratsyuye/' + c.id + '/', 'tile__link');
    const last = c.kartynky && c.kartynky[c.kartynky.length - 1];
    if (last) {
      const img = el('img', 'tile__img');
      img.src = url(last[0]); img.width = 1600; img.height = 900; img.alt = ''; img.loading = 'lazy';
      a.append(img);
    }
    a.append(el('span', 'tile__layer', c.mitka), el('span', 'tile__title', c.zaholovok));
    if (c.zrobleno) a.append(el('span', 'tile__about', c.zrobleno));
    a.append(el('span', 'tile__more', 'Як це працює →'));
    li.append(a);
    return li;
  }

  function render() {
    const cards = window.CARDS || [];
    document.querySelectorAll('[data-card]').forEach((slot) => {
      const c = cards.find((x) => x.id === slot.dataset.card);
      if (c) slot.replaceWith(fullCard(c));
    });
    document.querySelectorAll('[data-card-tiles]').forEach((list) => {
      cards.forEach((c) => list.append(tile(c)));
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render); else render();
})();
