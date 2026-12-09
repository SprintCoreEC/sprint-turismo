export function formatDate(date: Date | string, locale?: string, options?: Intl.DateTimeFormatOptions): string {
  return new Intl.DateTimeFormat(locale, options ?? { year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(date));
}
export function formatTime(date: Date | string, locale?: string): string {
  return new Intl.DateTimeFormat(locale, { hour: "2-digit", minute: "2-digit" }).format(new Date(date));
}
export function combineDateAndTime(date: Date, time: Date): Date {
  const result = new Date(date); result.setHours(time.getHours(), time.getMinutes(), time.getSeconds(), time.getMilliseconds()); return result;
}
export function isValidDateRange(start?: Date | null, end?: Date | null): boolean {
  return !start || !end || start.getTime() <= end.getTime();
}
export function toIsoOrNull(date?: Date | null): string | null { return date ? date.toISOString() : null; }
