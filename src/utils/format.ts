export const formatCurrency = (value: number): string =>
  `$ ${Math.round(value).toLocaleString("en-US")}`;

export const randomBetween = (min: number, max: number): number =>
  min + Math.random() * (max - min);

export const wait = (seconds: number): Promise<void> =>
  new Promise((resolve) => window.setTimeout(resolve, seconds * 1000));
