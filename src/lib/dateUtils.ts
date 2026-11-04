import { format } from 'date-fns';
import { id as idLocale } from 'date-fns/locale';
import { Locale } from '@/i18n/dictionaries';

export function formatProjectDate(
  startDate?: Date | string,
  endDate?: Date | string,
  isOngoing?: boolean,
  locale: Locale = 'en'
) {
  if (!startDate) return '';

  const options = locale === 'id' ? { locale: idLocale } : undefined;
  const start = new Date(startDate);
  const startStr = format(start, 'MMM yyyy', options);

  if (isOngoing) {
    return `${startStr} - ${locale === 'id' ? 'Sekarang' : 'Present'}`;
  }

  if (endDate) {
    const end = new Date(endDate);
    const endStr = format(end, 'MMM yyyy', options);
    return `${startStr} - ${endStr}`;
  }

  return startStr;
}
