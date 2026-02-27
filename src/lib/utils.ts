import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Türkçe kurallarına göre küçük harfe çevirir (İ->i, I->ı).
 * Arama ve karşılaştırmalarda standart olarak kullanılmalıdır.
 */
export function turkishToLowerCase(str: string): string {
  if (typeof str !== "string") return "";
  return str.toLocaleLowerCase("tr-TR");
}

/**
 * Türkçe kurallarına göre büyük harfe çevirir (i->İ, ı->I).
 * Arama varyasyonları üretmek için kullanılır.
 */
export function turkishToUpperCase(str: string): string {
  if (typeof str !== "string") return "";
  return str.toLocaleUpperCase("tr-TR");
}

/** Türkçe karakterleri arama için normalize eder: küçük harf + diakritik eşleştirme */
const TURKISH_NORMALIZE_MAP: [string, string][] = [
  ["İ", "i"],
  ["I", "ı"],
  ["Ş", "s"],
  ["ş", "s"],
  ["Ğ", "g"],
  ["ğ", "g"],
  ["Ü", "u"],
  ["ü", "u"],
  ["Ö", "o"],
  ["ö", "o"],
  ["Ç", "c"],
  ["ç", "c"],
];

/**
 * Arama terimi için Türkçe normalizasyon: önce Türkçe küçük harf (İ->i, I->ı),
 * sonra diğer Türkçe karakterlerin eşleştirilmesi (Ş->s, Ğ->g, Ü->u, Ö->o, Ç->c).
 * SQLite'da case-insensitive ve Türkçe-duyarlı eşleşme için kullanılır.
 */
export function normalizeTurkish(str: string): string {
  if (typeof str !== "string" || str.length === 0) return "";
  let s = turkishToLowerCase(str);
  for (const [from, to] of TURKISH_NORMALIZE_MAP) {
    s = s.split(from).join(to);
  }
  return s;
}
