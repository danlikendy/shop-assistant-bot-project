export function formatPrice(rub: number): string {
  return new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency: "RUB",
    maximumFractionDigits: 0,
  }).format(rub);
}

export function formatDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat("ru-RU", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function formatDateTime(iso: string): string {
  try {
    return new Intl.DateTimeFormat("ru-RU", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function orderStatusClass(status: string): string {
  switch (status) {
    case "ready":
      return "badge badge-ready";
    case "processing":
      return "badge badge-processing";
    case "completed":
      return "badge badge-completed";
    case "cancelled":
      return "badge badge-cancelled";
    default:
      return "badge badge-created";
  }
}

export function badgeLabel(b: string): string {
  switch (b) {
    case "NEW":
      return "Новинка";
    case "HIT":
      return "Хит продаж";
    case "SALE":
      return "Скидка";
    case "LIMITED":
      return "Ограниченно";
    default:
      return b;
  }
}

export function badgeClass(b: string): string {
  switch (b) {
    case "NEW":
      return "product-badge badge-new";
    case "HIT":
      return "product-badge badge-hit";
    case "SALE":
      return "product-badge badge-sale";
    case "LIMITED":
      return "product-badge badge-limited";
    default:
      return "product-badge";
  }
}

export function starPath(full: boolean): string {
  return full
    ? "M10 1.5l2.6 5.3 5.9.9-4.3 4.2 1 5.9L10 15l-5.2 2.8 1-5.9L1.5 7.7l5.9-.9z"
    : "M10 1.5l2.6 5.3 5.9.9-4.3 4.2 1 5.9L10 15l-5.2 2.8 1-5.9L1.5 7.7l5.9-.9z";
}

export function formatRating(r: number): string {
  return r.toFixed(1).replace(".", ",");
}

export function declension(n: number, forms: [string, string, string]): string {
  const mod100 = n % 100;
  const mod10 = n % 10;
  if (mod100 >= 11 && mod100 <= 14) return forms[2];
  if (mod10 === 1) return forms[0];
  if (mod10 >= 2 && mod10 <= 4) return forms[1];
  return forms[2];
}
