# 2. Розносимо операції по статтях: спершу слова, потім довідник контрагентів.
# Що не розпізнали правила — у чергу для ШІ, далі підтверджує економіст.
import csv
from chytaty_vypysky import read_folder

def load(name):
    return list(csv.reader(open(name, encoding='utf-8'), delimiter=';'))[1:]

WORDS = load('slova.csv')                              # [слова, стаття]
CPTY = load('kontragenty.csv')                         # [назва, код, тип, стаття]
BY_CODE = {code: art for _, code, _, art in CPTY}
BY_NAME = {name: art for name, _, _, art in CPTY}     # податки, зарплата: без коду

def classify(op):
    text = op['purpose'].lower()
    for words, art in WORDS:                           # 1) технічні і особливі платежі
        if words in text:
            return art, 'слова'
    art = BY_CODE.get(op['code']) or BY_NAME.get(op['cpty'])   # 2) контрагент
    if art:
        inflow = art.startswith('Н')
        if (op['amount'] > 0) != inflow and not art.startswith('Т'):
            return None, 'напрямок не той'             # 3) підозріле — людині
        return art, 'довідник'
    if op['account'] == 'R3' and op['amount'] < 0:     # 4) валютне списання — імпорт комірок
        return 'В1', 'рахунок'
    return None, 'немає в довіднику'

ops, _ = read_folder('vypysky')
queue = [op for op in ops if classify(op)[0] is None]
print(f'Правилами: {1 - len(queue) / len(ops):.0%}; у черзі для ШІ: {len(queue)}')
