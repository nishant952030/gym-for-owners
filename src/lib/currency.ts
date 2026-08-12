export interface CurrencyConfig {
  symbol: string;
  code: string;
  isIndia: boolean;
  proPriceMonthly: string;
  proPriceAnnual: string;
}

export function detectUserCurrency(): CurrencyConfig {
  if (typeof window === 'undefined') {
    return {
      symbol: '₹',
      code: 'INR',
      isIndia: true,
      proPriceMonthly: '₹799',
      proPriceAnnual: '₹599',
    };
  }

  try {
    const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    const userLanguages = navigator.languages || [navigator.language || ''];
    
    const isIndiaTimeZone = timeZone.includes('Kolkata') || timeZone.includes('Calcutta') || timeZone.includes('Asia/Colombo');
    const isIndiaLanguage = userLanguages.some((lang) => lang.toLowerCase().includes('in') || lang.toLowerCase().includes('hi'));

    if (isIndiaTimeZone || isIndiaLanguage) {
      return {
        symbol: '₹',
        code: 'INR',
        isIndia: true,
        proPriceMonthly: '₹799',
        proPriceAnnual: '₹599',
      };
    }
  } catch (err) {
    console.error('Error detecting location:', err);
  }

  return {
    symbol: '$',
    code: 'USD',
    isIndia: false,
    proPriceMonthly: '$12',
    proPriceAnnual: '$9',
  };
}
