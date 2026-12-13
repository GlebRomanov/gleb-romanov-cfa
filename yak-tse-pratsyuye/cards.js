/*
  Дані сторінки «Як це працює»: шари і картки. Один файл для всіх кейсів.
  Верстка — у card.js. Шаблон картки — kartka-shablon.md (13 полів).

  stan: 'gotovo' — повна картка (є сторінка yak-tse-pratsyuye/<id>/);
        'skoro'  — заглушка: мітка · заголовок · питання власника · «Скоро».
  nastupna: true — картка першої хвилі, виділяється рамкою «Наступна».
  Готова картка замінює заглушку: змінити stan на 'gotovo' і додати поля шаблону.
  Шляхи — від кореня сайту (без «/» на початку).
*/
window.PORTFOLIO = {
  shary: [
    { id: 'tsyfry', nazva: 'Цифри', pytannia: 'Що відбувається і що буде?' },
    { id: 'komunikatsiia', nazva: 'Комунікація і презентація', pytannia: 'Поясніть мені за 5 хвилин' },
    { id: 'pamiat', nazva: "Пам'ять і знання", pytannia: 'Що ми вирішили і чи це виконано?' },
    { id: 'rishennia', nazva: 'Рішення', pytannia: 'Що мені робити?' }
  ],

  kartky: [
    // 1. Цифри
    {
    id: 'c1',
    shar: 'tsyfry',
    stan: 'gotovo',
    mitka: 'Цифри · збір',
    zaholovok: 'Бюджет за місяць — через кілька годин після виписки, а не 15-го числа',
    bulo: 'Бюджет у файлі Excel із 17 аркушів; ~6,5 години на місяць ручного рознесення; звіт — на 15-те число.',
    zrobleno: 'Банківські виписки → скрипт і правила довідника → ШІ для решти → Google-таблиця → дашборд.',
    stalo: 'Економіст підтверджує за 15–20 хвилин; власник і директор бачать план-факт через кілька годин після вивантаження.',
    fakty: [
      ['97%', 'операцій правилами'],
      ['15–20 хв', 'роботи людини'],
      ['3 з 3', 'рахунки звірені']
    ],
    shi: 'Пропонує статтю для 3% операцій, які не впізнали правила, і пояснює чому; економіст підтверджує — правило потрапляє в довідник. Готує чернетку пояснень до відхилень план-факт.',
    kartynky: [
      ['yak-tse-pratsyuye/img/c1-bulo-excel.png', 'Було: 1 486 операцій вручну, 17 аркушів, звіт на 15-те'],
      ['yak-tse-pratsyuye/img/c1-khto-shcho-robyt.png', 'Людина лишається там, де потрібне рішення'],
      ['yak-tse-pratsyuye/img/c1-dashbord.png', 'Бюджет доходів і витрат: план і факт по місяцях']
    ],
    video: '',            // посилання на ролик (YouTube); поки порожньо — показується «Відео — скоро»
    knopky: {
      demo: 'demo/neu/dashbord/',
      prezentatsiia: 'demo/neu/prezentatsiia/',
      dani: 'https://docs.google.com/spreadsheets/d/1GqMdt99ZwK8OBBIBUoivdNksBdlaRxnw7RuWhzMhJpo/edit?usp=sharing'
    },
    yak: {
      skhema: 'банк / облікова система → папка з виписками → скрипт (читання, звірка залишків) → правила довідника → ШІ + економіст → Google-таблиця → дашборд.',
      instrumenty: 'Python · Google Sheets і Apps Script · дашборд у браузері · ШІ (Claude).',
      metodyka: [
        'Довідник статей і контрагентів.',
        'Правила за словами в призначенні платежу, потім за контрагентом.',
        'Перевірка напрямку платежу.',
        'ШІ пропонує — людина підтверджує — правило дописується.',
        'Звірка залишків з банком щомісяця.'
      ],
      kod: {
        pidpys: 'roznesty.py · функція classify',
        tekst: [
          "def classify(op):",
          "    text = op['purpose'].lower()",
          "    for words, art in WORDS:                           # 1) технічні і особливі платежі",
          "        if words in text:",
          "            return art, 'слова'",
          "    art = BY_CODE.get(op['code']) or BY_NAME.get(op['cpty'])   # 2) контрагент",
          "    if art:",
          "        inflow = art.startswith('Н')",
          "        if (op['amount'] > 0) != inflow and not art.startswith('Т'):",
          "            return None, 'напрямок не той'             # 3) підозріле — людині",
          "        return art, 'довідник'",
          "    if op['account'] == 'R3' and op['amount'] < 0:     # 4) валютне списання — імпорт комірок",
          "        return 'В1', 'рахунок'",
          "    return None, 'немає в довіднику'"
        ].join('\n')
      },
      skrypty: 'demo/neu/pid-kapotom/'
    },
    prymitka: 'Компанія «Незламна Енергія України» вигадана, дані синтетичні.'
  },
    { id: 'c2', shar: 'tsyfry', stan: 'skoro', nastupna: true, zaholovok: 'Дашборд власника: продажі і гроші на одній сторінці' },
    { id: 'c4', shar: 'tsyfry', stan: 'skoro', zaholovok: 'Гроші під графік витрат' },

    // 2. Комунікація і презентація
    { id: 'pd1', shar: 'komunikatsiia', stan: 'skoro', nastupna: true, zaholovok: 'Звіт власнику як веб-документ' },
    { id: 'pd3', shar: 'komunikatsiia', stan: 'skoro', zaholovok: 'Аналітичний дайджест' },

    // 3. Пам'ять і знання
    { id: 'p2', shar: 'pamiat', stan: 'skoro', nastupna: true, zaholovok: 'Рішення наради не губляться' },
    { id: 'p5', shar: 'pamiat', stan: 'skoro', zaholovok: 'Навігатор закону' },
    { id: 'p4', shar: 'pamiat', stan: 'skoro', zaholovok: 'База рішень регулятора' },

    // 4. Рішення
    { id: 'r1', shar: 'rishennia', stan: 'skoro', nastupna: true, zaholovok: 'Інвестпроєкт: чи відкривати новий напрям' },
    { id: 'r4', shar: 'rishennia', stan: 'skoro', zaholovok: 'Оцінка компанії: скільки коштує бізнес' },
    { id: 'r3', shar: 'rishennia', stan: 'skoro', zaholovok: 'Фінансово-економічна модель підприємства' } // флагман, остання на сторінці
  ]
};
