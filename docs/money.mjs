// ECB reference rates for December 11, 2026, in units per euro.
export const rates = {USD:1.082, EUR:1, CZK:24.495, CHF:.9297, PLN:4.4675, HUF:368.43};

export function convert(amount, from, to) {
  return amount / rates[from] * rates[to];
}

export function dualPrice(euros, currency) {
  const price = code => new Intl.NumberFormat('en-US',{
    style:'currency',currency:code,currencyDisplay:'code',
    maximumFractionDigits:['CZK','HUF'].includes(code)?0:2
  }).format(convert(euros,'EUR',code));
  return price('USD')+' / '+price(currency);
}
