import React, { createContext, useContext, useMemo, useState } from 'react';

export type SupportedCurrency = 'USD' | 'AMD' | 'EUR' | 'GBP';

export interface CurrencyConfig {
  code: SupportedCurrency;
  label: string;
  symbol: string;
  flag: string;
  approxUsdRate: number;
}

export const SUPPORTED_CURRENCIES: CurrencyConfig[] = [
  { code: 'USD', label: 'US Dollar', symbol: '$', flag: 'US', approxUsdRate: 1 },
  { code: 'AMD', label: 'Armenian Dram', symbol: '֏', flag: 'AM', approxUsdRate: 390 },
  { code: 'EUR', label: 'Euro', symbol: '€', flag: 'EU', approxUsdRate: 0.92 },
  { code: 'GBP', label: 'British Pound', symbol: '£', flag: 'UK', approxUsdRate: 0.79 },
];

export const PAYMENT_METHODS = [
  {
    id: 'Pay on Arrival (Yerevan Desk)',
    label: 'Pay on Arrival in Yerevan',
    description: 'Settle in AMD, USD, or EUR upon vehicle handover or airport arrival pickup.',
  },
  {
    id: 'Online Card Link Request (Armenia Gateway)',
    label: 'Online Card Payment Link Request',
    description: 'Request a secure Visa / Mastercard settlement link after itinerary confirmation.',
  },
  {
    id: 'Bank Wire / Invoice Settlement',
    label: 'Bank Wire / Corporate Invoice',
    description: 'Proforma company invoice in USD, EUR, GBP, or AMD for tours and business setup.',
  },
] as const;

interface CurrencyContextValue {
  currency: SupportedCurrency;
  setCurrency: (next: SupportedCurrency) => void;
  activeConfig: CurrencyConfig;
  formatRateDisplay: (rateText: string) => string;
}

const CurrencyContext = createContext<CurrencyContextValue | null>(null);

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrency] = useState<SupportedCurrency>('USD');

  const activeConfig = useMemo(
    () => SUPPORTED_CURRENCIES.find((c) => c.code === currency) || SUPPORTED_CURRENCIES[0],
    [currency]
  );

  const formatRateDisplay = useMemo(
    () =>
      (rateText: string): string => {
        const trimmed = (rateText || '').trim();
        // Keep editable placeholders clean when no numeric rate is configured yet
        if (!trimmed || trimmed.includes('[') || /quote|placeholder|request/i.test(trimmed)) {
          return `${trimmed || 'Custom Quote'} · ${currency}`;
        }

        const numericMatch = trimmed.match(/([\d,]+(?:\.\d+)?)/);
        if (!numericMatch) {
          return `${trimmed} · ${currency}`;
        }

        const baseUsd = Number.parseFloat(numericMatch[1].replace(/,/g, ''));
        if (!Number.isFinite(baseUsd)) {
          return `${trimmed} · ${currency}`;
        }

        const converted = Math.round(baseUsd * activeConfig.approxUsdRate);
        const formatted = new Intl.NumberFormat('en-US', {
          maximumFractionDigits: 0,
        }).format(converted);

        return `${activeConfig.symbol}${formatted} ${currency}`;
      },
    [activeConfig, currency]
  );

  return (
    <CurrencyContext.Provider
      value={{
        currency,
        setCurrency,
        activeConfig,
        formatRateDisplay,
      }}
    >
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency(): CurrencyContextValue {
  const ctx = useContext(CurrencyContext);
  if (!ctx) {
    throw new Error('useCurrency must be used inside CurrencyProvider');
  }
  return ctx;
}
