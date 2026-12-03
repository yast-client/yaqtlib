.pragma library

// Currency info from https://core.telegram.org/bots/payments/currencies.json
// Also see scripts/update-currencies.py
// The following fields are unused and removed: code, title, symbol (replaced with native), min_amount, max_amount, drop_zeros

var TON_EXP = 9

var CURRENCIES

function loadCurrencies() {
    if (!CURRENCIES) CURRENCIES =
// Auto-generated file part. Do not edit manually
{"AED":{"symbol":"د.إ.‏","thousands_sep":",","decimal_sep":".","symbol_left":true,"space_between":true,"exp":2},"AFN":{"symbol":"؋","thousands_sep":",","decimal_sep":".","symbol_left":true,"space_between":false,"exp":2},"ALL":{"symbol":"Lek","thousands_sep":".","decimal_sep":",","symbol_left":false,"space_between":false,"exp":2},"AMD":{"symbol":"դր.","thousands_sep":",","decimal_sep":".","symbol_left":false,"space_between":true,"exp":2},"ARS":{"symbol":"$","thousands_sep":".","decimal_sep":",","symbol_left":true,"space_between":true,"exp":2},"AUD":{"symbol":"$","thousands_sep":",","decimal_sep":".","symbol_left":true,"space_between":false,"exp":2},"AZN":{"symbol":"ман.","thousands_sep":" ","decimal_sep":",","symbol_left":false,"space_between":true,"exp":2},"BAM":{"symbol":"KM","thousands_sep":".","decimal_sep":",","symbol_left":false,"space_between":true,"exp":2},"BDT":{"symbol":"৳","thousands_sep":",","decimal_sep":".","symbol_left":true,"space_between":true,"exp":2},"BGN":{"symbol":"лв.","thousands_sep":" ","decimal_sep":",","symbol_left":false,"space_between":true,"exp":2},"BHD":{"symbol":"د.ب.‏","thousands_sep":",","decimal_sep":".","symbol_left":true,"space_between":true,"exp":3},"BND":{"symbol":"$","thousands_sep":".","decimal_sep":",","symbol_left":true,"space_between":false,"exp":2},"BOB":{"symbol":"Bs","thousands_sep":".","decimal_sep":",","symbol_left":true,"space_between":true,"exp":2},"BRL":{"symbol":"R$","thousands_sep":".","decimal_sep":",","symbol_left":true,"space_between":true,"exp":2},"BYN":{"symbol":"BYN","thousands_sep":" ","decimal_sep":",","symbol_left":false,"space_between":true,"exp":2},"CAD":{"symbol":"$","thousands_sep":",","decimal_sep":".","symbol_left":true,"space_between":false,"exp":2},"CHF":{"symbol":"CHF","thousands_sep":"'","decimal_sep":".","symbol_left":false,"space_between":true,"exp":2},"CLP":{"symbol":"$","thousands_sep":".","decimal_sep":",","symbol_left":true,"space_between":true,"exp":0},"CNY":{"symbol":"CN¥","thousands_sep":",","decimal_sep":".","symbol_left":true,"space_between":false,"exp":2},"COP":{"symbol":"$","thousands_sep":".","decimal_sep":",","symbol_left":true,"space_between":true,"exp":2},"CRC":{"symbol":"₡","thousands_sep":".","decimal_sep":",","symbol_left":true,"space_between":false,"exp":2},"CZK":{"symbol":"Kč","thousands_sep":" ","decimal_sep":",","symbol_left":false,"space_between":true,"exp":2},"DKK":{"symbol":"kr","thousands_sep":"","decimal_sep":",","symbol_left":false,"space_between":true,"exp":2},"DOP":{"symbol":"$","thousands_sep":",","decimal_sep":".","symbol_left":true,"space_between":false,"exp":2},"DZD":{"symbol":"د.ج.‏","thousands_sep":",","decimal_sep":".","symbol_left":true,"space_between":true,"exp":2},"EGP":{"symbol":"ج.م.‏","thousands_sep":",","decimal_sep":".","symbol_left":true,"space_between":true,"exp":2},"ETB":{"symbol":"ብር","thousands_sep":",","decimal_sep":".","symbol_left":true,"space_between":false,"exp":2},"EUR":{"symbol":"€","thousands_sep":" ","decimal_sep":",","symbol_left":false,"space_between":true,"exp":2},"GBP":{"symbol":"£","thousands_sep":",","decimal_sep":".","symbol_left":true,"space_between":false,"exp":2},"GEL":{"symbol":"GEL","thousands_sep":" ","decimal_sep":",","symbol_left":false,"space_between":true,"exp":2},"GHS":{"symbol":"GHS","thousands_sep":",","decimal_sep":".","symbol_left":true,"space_between":false,"exp":2},"GTQ":{"symbol":"Q","thousands_sep":",","decimal_sep":".","symbol_left":true,"space_between":false,"exp":2},"HKD":{"symbol":"$","thousands_sep":",","decimal_sep":".","symbol_left":true,"space_between":false,"exp":2},"HNL":{"symbol":"L","thousands_sep":",","decimal_sep":".","symbol_left":true,"space_between":true,"exp":2},"HRK":{"symbol":"kn","thousands_sep":".","decimal_sep":",","symbol_left":false,"space_between":true,"exp":2},"HUF":{"symbol":"Ft","thousands_sep":" ","decimal_sep":",","symbol_left":false,"space_between":true,"exp":2},"IDR":{"symbol":"Rp","thousands_sep":".","decimal_sep":",","symbol_left":true,"space_between":false,"exp":2},"ILS":{"symbol":"₪","thousands_sep":",","decimal_sep":".","symbol_left":true,"space_between":true,"exp":2},"INR":{"symbol":"₹","thousands_sep":",","decimal_sep":".","symbol_left":true,"space_between":false,"exp":2},"IQD":{"symbol":"د.ع.‏","thousands_sep":",","decimal_sep":".","symbol_left":true,"space_between":true,"exp":3},"IRR":{"symbol":"ريال","thousands_sep":",","decimal_sep":"/","symbol_left":false,"space_between":true,"exp":2},"ISK":{"symbol":"kr","thousands_sep":".","decimal_sep":",","symbol_left":false,"space_between":true,"exp":0},"JMD":{"symbol":"$","thousands_sep":",","decimal_sep":".","symbol_left":true,"space_between":false,"exp":2},"JOD":{"symbol":"JOD","thousands_sep":",","decimal_sep":".","symbol_left":true,"space_between":false,"exp":3},"JPY":{"symbol":"￥","thousands_sep":",","decimal_sep":".","symbol_left":true,"space_between":false,"exp":0},"KES":{"symbol":"Ksh","thousands_sep":",","decimal_sep":".","symbol_left":true,"space_between":false,"exp":2},"KGS":{"symbol":"KGS","thousands_sep":" ","decimal_sep":"-","symbol_left":false,"space_between":true,"exp":2},"KRW":{"symbol":"₩","thousands_sep":",","decimal_sep":".","symbol_left":true,"space_between":false,"exp":0},"KZT":{"symbol":"₸","thousands_sep":" ","decimal_sep":"-","symbol_left":true,"space_between":false,"exp":2},"LBP":{"symbol":"ل.ل.‏","thousands_sep":",","decimal_sep":".","symbol_left":true,"space_between":true,"exp":2},"LKR":{"symbol":"රු.","thousands_sep":",","decimal_sep":".","symbol_left":true,"space_between":true,"exp":2},"MAD":{"symbol":"د.م.‏","thousands_sep":",","decimal_sep":".","symbol_left":true,"space_between":true,"exp":2},"MDL":{"symbol":"MDL","thousands_sep":",","decimal_sep":".","symbol_left":false,"space_between":true,"exp":2},"MMK":{"symbol":"MMK","thousands_sep":",","decimal_sep":".","symbol_left":true,"space_between":false,"exp":2},"MNT":{"symbol":"MNT","thousands_sep":" ","decimal_sep":",","symbol_left":true,"space_between":false,"exp":2},"MOP":{"symbol":"MOP","thousands_sep":",","decimal_sep":".","symbol_left":true,"space_between":false,"exp":2},"MUR":{"symbol":"MUR","thousands_sep":",","decimal_sep":".","symbol_left":true,"space_between":false,"exp":2},"MVR":{"symbol":"MVR","thousands_sep":",","decimal_sep":".","symbol_left":false,"space_between":true,"exp":2},"MXN":{"symbol":"$","thousands_sep":",","decimal_sep":".","symbol_left":true,"space_between":false,"exp":2},"MYR":{"symbol":"RM","thousands_sep":",","decimal_sep":".","symbol_left":true,"space_between":false,"exp":2},"MZN":{"symbol":"MTn","thousands_sep":",","decimal_sep":".","symbol_left":true,"space_between":false,"exp":2},"NGN":{"symbol":"₦","thousands_sep":",","decimal_sep":".","symbol_left":true,"space_between":false,"exp":2},"NIO":{"symbol":"C$","thousands_sep":",","decimal_sep":".","symbol_left":true,"space_between":true,"exp":2},"NOK":{"symbol":"kr","thousands_sep":" ","decimal_sep":",","symbol_left":true,"space_between":true,"exp":2},"NPR":{"symbol":"नेरू","thousands_sep":",","decimal_sep":".","symbol_left":true,"space_between":false,"exp":2},"NZD":{"symbol":"$","thousands_sep":",","decimal_sep":".","symbol_left":true,"space_between":false,"exp":2},"PAB":{"symbol":"B/.","thousands_sep":",","decimal_sep":".","symbol_left":true,"space_between":true,"exp":2},"PEN":{"symbol":"S/.","thousands_sep":",","decimal_sep":".","symbol_left":true,"space_between":true,"exp":2},"PHP":{"symbol":"₱","thousands_sep":",","decimal_sep":".","symbol_left":true,"space_between":false,"exp":2},"PKR":{"symbol":"₨","thousands_sep":",","decimal_sep":".","symbol_left":true,"space_between":false,"exp":2},"PLN":{"symbol":"zł","thousands_sep":" ","decimal_sep":",","symbol_left":false,"space_between":true,"exp":2},"PYG":{"symbol":"₲","thousands_sep":".","decimal_sep":",","symbol_left":true,"space_between":true,"exp":0},"QAR":{"symbol":"ر.ق.‏","thousands_sep":",","decimal_sep":".","symbol_left":true,"space_between":true,"exp":2},"RON":{"symbol":"RON","thousands_sep":".","decimal_sep":",","symbol_left":false,"space_between":true,"exp":2},"RSD":{"symbol":"дин.","thousands_sep":".","decimal_sep":",","symbol_left":false,"space_between":true,"exp":2},"RUB":{"symbol":"₽","thousands_sep":" ","decimal_sep":",","symbol_left":false,"space_between":true,"exp":2},"SAR":{"symbol":"ر.س.‏","thousands_sep":",","decimal_sep":".","symbol_left":true,"space_between":true,"exp":2},"SEK":{"symbol":"kr","thousands_sep":".","decimal_sep":",","symbol_left":false,"space_between":true,"exp":2},"SGD":{"symbol":"$","thousands_sep":",","decimal_sep":".","symbol_left":true,"space_between":false,"exp":2},"SYP":{"symbol":"ل.س.‏","thousands_sep":",","decimal_sep":".","symbol_left":true,"space_between":true,"exp":2},"THB":{"symbol":"฿","thousands_sep":",","decimal_sep":".","symbol_left":true,"space_between":false,"exp":2},"TJS":{"symbol":"TJS","thousands_sep":" ","decimal_sep":";","symbol_left":false,"space_between":true,"exp":2},"TRY":{"symbol":"TL","thousands_sep":".","decimal_sep":",","symbol_left":false,"space_between":true,"exp":2},"TTD":{"symbol":"$","thousands_sep":",","decimal_sep":".","symbol_left":true,"space_between":false,"exp":2},"TWD":{"symbol":"NT$","thousands_sep":",","decimal_sep":".","symbol_left":true,"space_between":false,"exp":2},"TZS":{"symbol":"TSh","thousands_sep":",","decimal_sep":".","symbol_left":true,"space_between":false,"exp":2},"UAH":{"symbol":"₴","thousands_sep":" ","decimal_sep":",","symbol_left":false,"space_between":false,"exp":2},"UGX":{"symbol":"USh","thousands_sep":",","decimal_sep":".","symbol_left":true,"space_between":false,"exp":0},"USD":{"symbol":"$","thousands_sep":",","decimal_sep":".","symbol_left":true,"space_between":false,"exp":2},"UYU":{"symbol":"$","thousands_sep":".","decimal_sep":",","symbol_left":true,"space_between":true,"exp":2},"UZS":{"symbol":"UZS","thousands_sep":" ","decimal_sep":",","symbol_left":false,"space_between":true,"exp":2},"VND":{"symbol":"₫","thousands_sep":".","decimal_sep":",","symbol_left":false,"space_between":true,"exp":0},"YER":{"symbol":"ر.ي.‏","thousands_sep":",","decimal_sep":".","symbol_left":true,"space_between":true,"exp":2},"ZAR":{"symbol":"R","thousands_sep":",","decimal_sep":".","symbol_left":true,"space_between":true,"exp":2}}
// End of auto-generated part
}

function formatAmountNumber(amount, exp, decimalSep, thousandsSep) {
    if (typeof exp === 'undefined') exp = 2

    if (typeof amount === 'string') {
        // JS doesn't support 64-bit integers (and TDLib represents them as string in JSON)
        if (!decimalSep || !thousandsSep) {
            var locale = Qt.locale()
            if (!decimalSep) decimalSep = locale.decimalPoint
            if (!thousandsSep) thousandsSep = locale.groupSeparator
        }

        var res = exp ? amount.slice(0, -exp) : amount
        var parts = []
        for (var i = res.length; i > 0; i -= 3)
            parts.unshift(res.slice(Math.max(0, i-3), i))
        res = parts.join(thousandsSep)

        if (exp) {
            var decimal = amount.slice(-exp).replace(/0+$/, '')
            if (decimal) res += decimalSep + decimal
        }
        return res
    }

    var value = amount / Math.pow(10, exp)
    if (!decimalSep && !thousandsSep)
        return value.toLocaleString()

    var result = value.toLocaleString('en-US')
    if (thousandsSep !== ',' || decimalSep !== '.')
        result = result.split('.')
                        .map(function (s) { return s.replace(/,/g, thousandsSep) })
                        .join(decimalSep)
    return result
}

function fromatTonAmountNumer(amount) {
    return formatAmountNumber(amount, TON_EXP)
}

function getTrAmount(amount, exp) {
    if (typeof amount === 'string') {
        // FIXME: is 9 digits surely enough?
        var digits = 9
        if (!exp) return Number(amount.slice(-digits))
        return Math.round(Number(amount.slice(-exp - digits, -exp) + '.' + amount.slice(-exp)))
    }
    return Math.round(amount / Math.pow(10, exp))
}

function formatAmount(currency, amount) {
    // Number.toLocaleCurrencyString could be used instead, but it isn't as flexible for all the currencies Telegram supports
    switch (currency) {
    case 'TON':
        return qsTr("%1 Grams", "Grams/Toncoins amount", getTrAmount(amount, TON_EXP)).arg(formatAmountNumber(amount, TON_EXP))
    case 'XTR':
        return qsTr("%1 Stars", "Telegram Stars amount", getTrAmount(amount, 0)).arg(formatAmountNumber(amount, 0))
    }

    if (currency) loadCurrencies()
    var currencyInfo = (currency ? CURRENCIES[currency] : null) || {space_between: true, symbol_left: true}

    var formattedAmount = formatAmountNumber(amount, currencyInfo.exp, currencyInfo.decimal_sep, currencyInfo.thousands_sep)
    
    var symbol = currencyInfo.symbol || currency || '$'
    var space = currencyInfo.space_between ? ' ' : ''
    if (currencyInfo.symbol_left)
        return symbol + space + formattedAmount
    return formattedAmount + space + symbol
}

function formatCryptoAlsoRegularAmount(data) {
    var crypto = formatAmount(data.cryptocurrency, data.cryptocurrency_amount)
    if (data.currency && data.amount)
        return qsTr("%1 (%2)", "Paid cryptocurrency amount, with the same amount in a traditional currency")
            .arg(crypto).arg(formatAmount(data.currency, data.amount))
    return crypto
}
