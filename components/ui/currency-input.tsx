'use client';

import * as React from 'react';

import { NumberInput, type NumberInputProps } from './number-input';

/** The symbol a currency code prints in a locale: INR + en-IN → ₹. */
function currencySymbol(locale: string, currency: string): string {
  try {
    const parts = new Intl.NumberFormat(locale, {
      style: 'currency',
      currency,
    }).formatToParts(0);
    return parts.find((part) => part.type === 'currency')?.value ?? currency;
  } catch {
    // An unknown code or locale should not break the field.
    return currency;
  }
}

export interface CurrencyInputProps
  extends Omit<
    NumberInputProps,
    'decimals' | 'prefix' | 'thousandSeparator' | 'step' | 'allowNegative' | 'grouping'
  > {
  /** Symbol shown inside the field. Defaults to the one `currency` implies. */
  symbol?: string;
  /** ISO 4217 code, e.g. "INR", "USD". */
  currency?: string;
  /** BCP 47 locale; decides the symbol and the grouping rule. */
  locale?: string;
  /** Digits after the decimal point. */
  decimals?: number;
  /** Allow a leading minus for refunds and adjustments. */
  allowNegative?: boolean;
}

/**
 * Money field. A NumberInput with the settings that are almost always right
 * for currency: two decimals, grouped thousands, no negatives and the
 * currency's own symbol. Indian grouping (1,24,000) is the default because
 * the locale defaults to en-IN.
 */
export function CurrencyInput({
  symbol,
  currency = 'INR',
  locale = 'en-IN',
  decimals = 2,
  allowNegative = false,
  ...props
}: CurrencyInputProps) {
  const resolvedSymbol = symbol ?? currencySymbol(locale, currency);
  // en-IN groups the Indian way; every other locale groups in threes.
  const indian = locale === 'en-IN' || locale.endsWith('-IN');

  return (
    <NumberInput
      {...props}
      decimals={decimals}
      allowNegative={allowNegative}
      thousandSeparator
      grouping={indian ? 'indian' : 'western'}
      prefix={resolvedSymbol}
      step={1}
    />
  );
}

export default CurrencyInput;
