#!/usr/bin/python3

import sys

def generate(dest, url):
    import json
    import requests

    currencies: dict[str, dict] = requests.get(url).json()
    for currency in currencies.values():
        del currency['code']
        currency['symbol'] = currency.pop('native')
        del currency['title']
        del currency['min_amount']
        del currency['max_amount']
        del currency['drop_zeros']

    beginning = ''
    ending = ''
    with open(dest, 'r') as f:
        while line := f.readline():
            beginning += line
            if line.startswith('// Auto-generated file part'):
                break
        f.readline()
        ending = f.read()

    with open(dest, 'w') as f:
        f.write(beginning)
        json.dump(currencies, f, ensure_ascii=False, separators=(',', ':'))
        f.write('\n' + ending)

if __name__ == '__main__':
    DEFAULT_CURRENCIES_URL = 'https://core.telegram.org/bots/payments/currencies.json'
    if 2 <= len(sys.argv) <= 3:
        generate(sys.argv[1], sys.argv[2] if len(sys.argv) >= 3 else DEFAULT_CURRENCIES_URL)
    else:
        print(f'Usage: {sys.argv[0]} path/to/currencies.js ["{DEFAULT_CURRENCIES_URL}"]')