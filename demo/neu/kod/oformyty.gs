// 3. Оформлення аркуша «Бюджет» у Google-таблиці (Apps Script).
// Кольори NEU, формати чисел, підсвітка відхилень понад 5%.
const BLUE = '#0057B8', YELLOW = '#FFF3B0', INK = '#0B2545';

function onOpen() {
  SpreadsheetApp.getUi().createMenu('NEU').addItem('Оформити бюджет', 'formatBudget').addToUi();
}

function formatBudget() {
  const sh = SpreadsheetApp.getActive().getSheetByName('Бюджет');
  const last = sh.getLastRow();
  sh.getRange('A1').setFontSize(14).setFontWeight('bold').setFontColor(INK);
  sh.getRange('A4:G4').setBackground(BLUE).setFontColor('#FFFFFF').setFontWeight('bold');
  sh.getRange(5, 4, last - 4, 3).setNumberFormat('#,##0;(#,##0);"–"');   // План, Факт, Відхилення
  sh.getRange(5, 7, last - 4, 1).setNumberFormat('0.0%;(0.0%);"–"');
  sh.getRange(last, 1, 1, 7).setFontWeight('bold').setBorder(true, null, null, null, null, null);
  sh.setFrozenRows(4);

  const dev = sh.getRange(5, 7, last - 5, 1);                               // без рядка «Разом»
  const rule = SpreadsheetApp.newConditionalFormatRule()
    .whenFormulaSatisfied('=ABS($G5)>0.05')                                 // відхилення > 5%
    .setBackground(YELLOW).setFontColor(INK).setBold(true)
    .setRanges([dev]).build();
  sh.setConditionalFormatRules([rule]);
}
