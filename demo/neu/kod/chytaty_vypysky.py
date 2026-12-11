# 1. Читаємо виписки з папки і звіряємо залишки з банком.
# Вхід: CSV з клієнт-банку (роздільник «;», десяткова кома, UTF-8 з BOM).
import csv, pathlib

def number(s):                      # "14 537 247,38" -> 14537247.38
    return float(s.replace(' ', '').replace(',', '.')) if s else 0.0

def read_folder(folder):
    ops, bad = [], []
    for f in sorted(pathlib.Path(folder).glob('*.csv')):
        rows = list(csv.DictReader(open(f, encoding='utf-8-sig'), delimiter=';'))
        prev = None
        for r in rows:
            amount = number(r['Зарахування']) - number(r['Списання'])
            balance = number(r['Залишок'])
            if prev is not None and abs(prev + amount - balance) > 0.01:
                bad.append((f.name, r['Номер документа']))   # залишок не сходиться
            prev = balance
            ops.append({'date': r['Дата операції'], 'account': f.stem.split('_')[1],
                        'cpty': r['Контрагент'], 'code': r['Код контрагента'],
                        'purpose': r['Призначення платежу'], 'amount': amount})
    return ops, bad

if __name__ == '__main__':
    ops, bad = read_folder('vypysky')
    print(f'Операцій: {len(ops)}; розривів у залишках: {len(bad)}')
