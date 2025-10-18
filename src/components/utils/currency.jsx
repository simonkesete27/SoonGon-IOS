// Currency conversion rates (update these regularly or use an API)
const EXCHANGE_RATES = {
  USD: 1.0,
  EUR: 0.92,
  GBP: 0.79,
  CAD: 1.36,
  AUD: 1.53,
  JPY: 149.50,
  CNY: 7.24,
  INR: 83.12,
  BRL: 4.97,
  MXN: 17.08,
  SAR: 3.75,
  AED: 3.67,
  KRW: 1320.50,
};

const CURRENCY_SYMBOLS = {
  USD: '$',
  EUR: '€',
  GBP: '£',
  CAD: 'C$',
  AUD: 'A$',
  JPY: '¥',
  CNY: '¥',
  INR: '₹',
  BRL: 'R$',
  MXN: '$',
  SAR: 'SR',
  AED: 'د.إ',
  KRW: '₩',
};

export const SUPPORTED_CURRENCIES = {
  USD: { symbol: '$', name: 'US Dollar', flag: '🇺🇸' },
  EUR: { symbol: '€', name: 'Euro', flag: '🇪🇺' },
  GBP: { symbol: '£', name: 'British Pound', flag: '🇬🇧' },
  CAD: { symbol: 'C$', name: 'Canadian Dollar', flag: '🇨🇦' },
  AUD: { symbol: 'A$', name: 'Australian Dollar', flag: '🇦🇺' },
  JPY: { symbol: '¥', name: 'Japanese Yen', flag: '🇯🇵' },
  CNY: { symbol: '¥', name: 'Chinese Yuan', flag: '🇨🇳' },
  INR: { symbol: '₹', name: 'Indian Rupee', flag: '🇮🇳' },
  BRL: { symbol: 'R$', name: 'Brazilian Real', flag: '🇧🇷' },
  MXN: { symbol: '$', name: 'Mexican Peso', flag: '🇲🇽' },
  SAR: { symbol: 'SR', name: 'Saudi Riyal', flag: '🇸🇦' },
  AED: { symbol: 'د.إ', name: 'UAE Dirham', flag: '🇦🇪' },
  KRW: { symbol: '₩', name: 'South Korean Won', flag: '🇰🇷' },
};

export function convertCurrency(amountUSD, targetCurrency) {
  const rate = EXCHANGE_RATES[targetCurrency] || 1.0;
  return amountUSD * rate;
}

export function formatPrice(amountUSD, currency = 'USD') {
  const convertedAmount = convertCurrency(amountUSD, currency);
  const symbol = CURRENCY_SYMBOLS[currency] || '$';
  
  // Format based on currency
  if (currency === 'JPY' || currency === 'KRW') {
    return `${symbol}${Math.round(convertedAmount).toLocaleString()}`;
  }
  
  // For Arabic currencies, put symbol after the number
  if (currency === 'SAR' || currency === 'AED') {
    return `${convertedAmount.toFixed(2)} ${symbol}`;
  }
  
  return `${symbol}${convertedAmount.toFixed(2)}`;
}

export function getCurrency() {
  return localStorage.getItem('soongon_currency') || 'USD';
}

export function setCurrency(currency) {
  localStorage.setItem('soongon_currency', currency);
}

export function getCurrencySymbol(currency = null) {
  const curr = currency || getCurrency();
  return CURRENCY_SYMBOLS[curr] || '$';
}

export function getLanguageForCurrency(currency) {
  const currencyToLanguage = {
    'USD': 'en', 'EUR': 'fr', 'GBP': 'en', 'CAD': 'en',
    'AUD': 'en', 'JPY': 'ja', 'CNY': 'zh', 'INR': 'hi',
    'BRL': 'pt', 'MXN': 'es', 'SAR': 'ar', 'AED': 'ar',
    'KRW': 'ko'
  };
  return currencyToLanguage[currency] || 'en';
}