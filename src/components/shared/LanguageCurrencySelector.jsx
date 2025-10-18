import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Globe, DollarSign } from 'lucide-react';
import { User } from '@/api/entities';

const LANGUAGES = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  { code: 'pt', name: 'Português', flag: '🇧🇷' },
  { code: 'zh', name: '中文', flag: '🇨🇳' },
  { code: 'ja', name: '日本語', flag: '🇯🇵' },
  { code: 'ko', name: '한국어', flag: '🇰🇷' },
  { code: 'ar', name: 'العربية', flag: '🇸🇦' },
  { code: 'hi', name: 'हिन्दी', flag: '🇮🇳' },
];

const CURRENCIES = [
  { code: 'USD', symbol: '$', name: 'US Dollar', flag: '🇺🇸' },
  { code: 'EUR', symbol: '€', name: 'Euro', flag: '🇪🇺' },
  { code: 'GBP', symbol: '£', name: 'British Pound', flag: '🇬🇧' },
  { code: 'CAD', symbol: 'C$', name: 'Canadian Dollar', flag: '🇨🇦' },
  { code: 'AUD', symbol: 'A$', name: 'Australian Dollar', flag: '🇦🇺' },
  { code: 'JPY', symbol: '¥', name: 'Japanese Yen', flag: '🇯🇵' },
  { code: 'CNY', symbol: '¥', name: 'Chinese Yuan', flag: '🇨🇳' },
  { code: 'INR', symbol: '₹', name: 'Indian Rupee', flag: '🇮🇳' },
  { code: 'BRL', symbol: 'R$', name: 'Brazilian Real', flag: '🇧🇷' },
  { code: 'MXN', symbol: '$', name: 'Mexican Peso', flag: '🇲🇽' },
  { code: 'SAR', symbol: 'SR', name: 'Saudi Riyal', flag: '🇸🇦' },
  { code: 'AED', symbol: 'د.إ', name: 'UAE Dirham', flag: '🇦🇪' },
  { code: 'KRW', symbol: '₩', name: 'South Korean Won', flag: '🇰🇷' },
];

// Map languages to their default currencies
const LANGUAGE_TO_CURRENCY = {
  'en': 'USD',
  'es': 'MXN',
  'fr': 'EUR',
  'de': 'EUR',
  'pt': 'BRL',
  'zh': 'CNY',
  'ja': 'JPY',
  'ko': 'KRW',
  'ar': 'SAR',
  'hi': 'INR',
};

// Map currencies to their default languages
const CURRENCY_TO_LANGUAGE = {
  'USD': 'en',
  'EUR': 'fr',
  'GBP': 'en',
  'CAD': 'en',
  'AUD': 'en',
  'JPY': 'ja',
  'CNY': 'zh',
  'INR': 'hi',
  'BRL': 'pt',
  'MXN': 'es',
  'SAR': 'ar',
  'AED': 'ar',
  'KRW': 'ko',
};

export default function LanguageCurrencySelector({ compact = false }) {
  const [language, setLanguage] = useState('en');
  const [currency, setCurrency] = useState('USD');

  useEffect(() => {
    // Load saved preferences
    const savedLang = localStorage.getItem('soongon_language') || 'en';
    const savedCurrency = localStorage.getItem('soongon_currency') || 'USD';
    setLanguage(savedLang);
    setCurrency(savedCurrency);
    
    // Auto-detect if no saved preferences
    if (!localStorage.getItem('soongon_language')) {
      detectUserLocation();
    }
  }, []);

  const detectUserLocation = async () => {
    try {
      const response = await fetch('https://ipapi.co/json/');
      const data = await response.json();
      
      // Set currency based on country
      const currencyMap = {
        'US': 'USD', 'GB': 'GBP', 'CA': 'CAD', 'AU': 'AUD',
        'JP': 'JPY', 'CN': 'CNY', 'IN': 'INR', 'BR': 'BRL',
        'MX': 'MXN', 'FR': 'EUR', 'DE': 'EUR', 'ES': 'EUR',
        'IT': 'EUR', 'NL': 'EUR', 'SA': 'SAR', 'AE': 'AED',
        'KR': 'KRW'
      };
      
      const detectedCurrency = currencyMap[data.country_code] || 'USD';
      setCurrency(detectedCurrency);
      localStorage.setItem('soongon_currency', detectedCurrency);
      
      // Set language based on country
      const languageMap = {
        'ES': 'es', 'MX': 'es', 'AR': 'es',
        'FR': 'fr', 'DE': 'de', 'BR': 'pt',
        'CN': 'zh', 'JP': 'ja', 'KR': 'ko',
        'SA': 'ar', 'AE': 'ar', 'IN': 'hi'
      };
      
      const detectedLang = languageMap[data.country_code] || 'en';
      setLanguage(detectedLang);
      localStorage.setItem('soongon_language', detectedLang);
      
    } catch (error) {
      console.log('Could not detect location, using defaults');
    }
  };

  const handleLanguageChange = async (newLang) => {
    setLanguage(newLang);
    localStorage.setItem('soongon_language', newLang);
    
    // Auto-sync currency based on language
    const suggestedCurrency = LANGUAGE_TO_CURRENCY[newLang] || 'USD';
    setCurrency(suggestedCurrency);
    localStorage.setItem('soongon_currency', suggestedCurrency);
    
    try {
      await User.updateMyUserData({ 
        preferred_language: newLang,
        preferred_currency: suggestedCurrency
      });
    } catch (e) {
      console.log('Could not save preferences');
    }
    window.location.reload(); // Reload to apply changes
  };

  const handleCurrencyChange = async (newCurrency) => {
    setCurrency(newCurrency);
    localStorage.setItem('soongon_currency', newCurrency);
    
    // Auto-sync language based on currency
    const suggestedLanguage = CURRENCY_TO_LANGUAGE[newCurrency] || 'en';
    setLanguage(suggestedLanguage);
    localStorage.setItem('soongon_language', suggestedLanguage);
    
    try {
      await User.updateMyUserData({ 
        preferred_currency: newCurrency,
        preferred_language: suggestedLanguage
      });
    } catch (e) {
      console.log('Could not save preferences');
    }
    window.location.reload(); // Reload to apply changes
  };

  const currentLang = LANGUAGES.find(l => l.code === language);
  const currentCurrency = CURRENCIES.find(c => c.code === currency);

  if (compact) {
    return (
      <div className="flex gap-2">
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline" size="sm" className="gap-2">
              <Globe className="w-4 h-4" />
              <span>{currentLang?.flag}</span>
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-64">
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold mb-2">Language</h4>
                <Select value={language} onValueChange={handleLanguageChange}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="max-h-80">
                    {LANGUAGES.map(lang => (
                      <SelectItem key={lang.code} value={lang.code}>
                        <span className="flex items-center gap-2">
                          <span>{lang.flag}</span>
                          <span>{lang.name}</span>
                        </span>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Currency</h4>
                <Select value={currency} onValueChange={handleCurrencyChange}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="max-h-80">
                    {CURRENCIES.map(curr => (
                      <SelectItem key={curr.code} value={curr.code}>
                        <span className="flex items-center gap-2">
                          <span>{curr.flag}</span>
                          <span>{curr.symbol} {curr.name}</span>
                        </span>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </PopoverContent>
        </Popover>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="space-y-2">
        <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
          <Globe className="w-4 h-4" />
          Language
        </label>
        <Select value={language} onValueChange={handleLanguageChange}>
          <SelectTrigger className="border-2 border-emerald-200 focus:border-emerald-500 rounded-xl">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="max-h-80">
            {LANGUAGES.map(lang => (
              <SelectItem key={lang.code} value={lang.code}>
                <span className="flex items-center gap-2">
                  <span>{lang.flag}</span>
                  <span>{lang.name}</span>
                </span>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <p className="text-xs text-gray-500">Currency will auto-adjust</p>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
          <DollarSign className="w-4 h-4" />
          Currency
        </label>
        <Select value={currency} onValueChange={handleCurrencyChange}>
          <SelectTrigger className="border-2 border-emerald-200 focus:border-emerald-500 rounded-xl">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="max-h-80">
            {CURRENCIES.map(curr => (
              <SelectItem key={curr.code} value={curr.code}>
                <span className="flex items-center gap-2">
                  <span>{curr.flag}</span>
                  <span>{curr.symbol} {curr.name}</span>
                </span>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <p className="text-xs text-gray-500">Language will auto-adjust</p>
      </div>
    </div>
  );
}