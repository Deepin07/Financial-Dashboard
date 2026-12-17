
const currencies = {
  INR: {
    locale: "en-IN",
    currency: "INR",
  },
  USD: {
    locale: "en-US",
    currency: "USD",
  },
  EUR: {
    locale: "de-DE",
    currency: "EUR",
  },
  GBP: {
    locale: "en-GB",
    currency: "GBP",
  },
  AED: {
    locale: "en-AE",
    currency: "AED",
  },
  CAD: {
    locale: "en-CA",
    currency: "CAD",
  },
  JPY: {
    locale: "ja-JP",
    currency: "JPY",
  },
};

export function formatCurrency(amount, currency = "INR") {
  const config = currencies[currency] || currencies.INR;

  const formatter = new Intl.NumberFormat(config.locale, {
    style: "currency",
    currency: config.currency,
  });

  return formatter.format(amount);
}

export { currencies };
