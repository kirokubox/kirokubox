export const LAST_OPENED_KEY = "kirokubox-last-opened";

export type LastOpenedMap = Record<string, string>;

export function readLastOpened(): LastOpenedMap {
  try {
    const rawValue = window.localStorage.getItem(LAST_OPENED_KEY);
    if (!rawValue) {
      return {};
    }

    const parsed = JSON.parse(rawValue);
    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
  } catch {
    return {};
  }
}

export function saveLastOpened(appId: string, date = new Date()): LastOpenedMap {
  const nextValue = {
    ...readLastOpened(),
    [appId]: toLocalIsoString(date),
  };

  window.localStorage.setItem(LAST_OPENED_KEY, JSON.stringify(nextValue));
  return nextValue;
}

function toLocalIsoString(date: Date): string {
  const offsetMinutes = -date.getTimezoneOffset();
  const sign = offsetMinutes >= 0 ? "+" : "-";
  const absoluteOffset = Math.abs(offsetMinutes);
  const hours = String(Math.floor(absoluteOffset / 60)).padStart(2, "0");
  const minutes = String(absoluteOffset % 60).padStart(2, "0");
  const localTime = new Date(date.getTime() - date.getTimezoneOffset() * 60_000);

  return `${localTime.toISOString().slice(0, -1)}${sign}${hours}:${minutes}`;
}

export function formatLastOpened(value?: string): string {
  if (!value) {
    return "まだ開いていません";
  }

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return "まだ開いていません";
  }

  const now = new Date();
  const datePart = new Intl.DateTimeFormat("ja-JP", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
  const timePart = new Intl.DateTimeFormat("ja-JP", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(date);

  if (isSameDay(date, now)) {
    return `今日 ${timePart}`;
  }

  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);

  if (isSameDay(date, yesterday)) {
    return `昨日 ${timePart}`;
  }

  return `${datePart} ${timePart}`;
}

export function formatLastOpenedCompact(value?: string): string {
  if (!value) {
    return "未起動";
  }

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return "未起動";
  }

  const now = new Date();
  const timePart = new Intl.DateTimeFormat("ja-JP", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(date);

  if (isSameDay(date, now)) {
    return `今日 ${timePart}`;
  }

  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);

  if (isSameDay(date, yesterday)) {
    return `昨日 ${timePart}`;
  }

  return `${date.getMonth() + 1}/${date.getDate()} ${timePart}`;
}

function isSameDay(first: Date, second: Date): boolean {
  return (
    first.getFullYear() === second.getFullYear() &&
    first.getMonth() === second.getMonth() &&
    first.getDate() === second.getDate()
  );
}
