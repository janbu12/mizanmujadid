import { Locale } from './dictionaries';

/**
 * Pilih konten proyek sesuai locale aktif.
 * Jika locale ID tapi versi ID belum diisi, fallback ke versi EN.
 */
export function localizedField(locale: Locale, en: string, id?: string): string {
  if (locale === 'id' && id) return id;
  return en;
}
