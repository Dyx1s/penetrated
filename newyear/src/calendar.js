export function moscowToday() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Moscow",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

export function previewDate(search = window.location.search) {
  const raw = new URLSearchParams(search).get("snezhinka");
  if (!raw) return null;
  if (raw === "all") return "2026-12-31";
  if (/^2026-12-(2[5-9]|3[01])$/.test(raw)) return raw;
  return null;
}

export function effectiveToday(search) {
  return previewDate(search) || moscowToday();
}

export function dayState(day, today, opened) {
  if (today < day.date) return "locked";
  if (opened.has(day.date)) return "opened";
  return "openable";
}

export function todayNoteText(today) {
  if (today < "2026-12-26") {
    return "Сегодня ещё можно просто греться этим письмом. Дверцы подождут до завтра.";
  }
  if (today > "2026-12-31") {
    return "Все дверцы уже можно открывать снова. Загадки остаются, а любовь — тем более.";
  }
  return "Сегодняшняя дверца уже ждёт. Открой её, когда будет минутка только для себя.";
}

export function readOpened() {
  try {
    return new Set(JSON.parse(localStorage.getItem("dashulya-newyear-opened-2026") || "[]"));
  } catch {
    return new Set();
  }
}

export function saveOpened(set) {
  localStorage.setItem("dashulya-newyear-opened-2026", JSON.stringify([...set]));
}
