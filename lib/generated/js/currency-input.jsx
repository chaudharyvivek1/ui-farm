/**
 * currency-input — JavaScript version.
 * Generated from the TypeScript source by scripts/build-snippets.mjs.
 */
"use client";
import { NumberInput } from "./number-input";
function currencySymbol(locale, currency) {
  try {
    const parts = new Intl.NumberFormat(locale, {
      style: "currency",
      currency
    }).formatToParts(0);
    return parts.find((part) => part.type === "currency")?.value ?? currency;
  } catch {
    return currency;
  }
}
function CurrencyInput({
  symbol,
  currency = "INR",
  locale = "en-IN",
  decimals = 2,
  allowNegative = false,
  ...props
}) {
  const resolvedSymbol = symbol ?? currencySymbol(locale, currency);
  const indian = locale === "en-IN" || locale.endsWith("-IN");
  return <NumberInput
    {...props}
    decimals={decimals}
    allowNegative={allowNegative}
    thousandSeparator
    grouping={indian ? "indian" : "western"}
    prefix={resolvedSymbol}
    step={1}
  />;
}
var stdin_default = CurrencyInput;
export {
  CurrencyInput,
  stdin_default as default
};
