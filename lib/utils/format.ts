// lib/utils/format.ts
export const formatPrice = (value: number) =>
  "S/ " + value.toFixed(2);

export const formatDate = (d: string) =>
  new Date(d).toLocaleDateString("es-PE", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
