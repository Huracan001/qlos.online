export const BOLIVIA_CITIES = [
  "Cochabamba",
  "La Paz",
  "Santa Cruz",
  "Oruro",
  "Sucre",
  "Tarija",
  "Potosí",
  "Beni",
  "Pando",
] as const;

export type BoliviaCity = (typeof BOLIVIA_CITIES)[number];

export const QUOTE_DAYS = [
  { value: "1", label: "1" },
  { value: "2", label: "2" },
  { value: "3", label: "3" },
  { value: "4", label: "4" },
  { value: "5", label: "5" },
  { value: "6", label: "6" },
  { value: "7", label: "7" },
  { value: "more_than_7", label: "Más de 7" },
] as const;

export const AVAILABILITY_OPTIONS = [
  { value: "available", label: "Disponible" },
  { value: "busy", label: "Ocupada" },
  { value: "unavailable", label: "No disponible" },
] as const;

export const QUOTE_STATUS_OPTIONS = [
  { value: "new", label: "Nueva" },
  { value: "contacted", label: "Contactada" },
  { value: "closed", label: "Cerrada" },
] as const;
