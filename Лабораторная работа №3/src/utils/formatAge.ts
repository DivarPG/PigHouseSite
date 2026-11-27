const monthFormat = new Intl.NumberFormat("ru", {
  style: "unit",
  unit: "month",
  unitDisplay: "long",
});

const yearFormat = new Intl.NumberFormat("ru", {
  style: "unit",
  unit: "year",
  unitDisplay: "long",
});

export const formatAge = (months: number) => {
  if (months >= 12 && months % 12 === 0) {
    return yearFormat.format(months / 12);
  }
  return monthFormat.format(months);
};
