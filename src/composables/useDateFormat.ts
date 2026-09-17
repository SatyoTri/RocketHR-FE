/**
 * Format ISO date ke format yyyy-mm-dd (atau sederhana)
 * @param dateStr ISO string / Date object
 * @param format Contoh 'YYYY-MM-DD', 'DD MMM YYYY'
 */
export function useDateFormat(
  dateStr?: string | number | Date | null,
  format = 'YYYY-MM-DD'
) {
  if (!dateStr) return '';

  const d =
    typeof dateStr === 'string' || typeof dateStr === 'number'
      ? new Date(dateStr)
      : dateStr;

  if (Number.isNaN(d.getTime())) return '';

  const pad = (n: number) => (n < 10 ? `0${n}` : `${n}`);

  const padYear = (y: number) => y.toString().padStart(4, '0');

  const map: Record<string, string> = {
    YYYY: padYear(d.getFullYear()),
    MM: pad(d.getMonth() + 1),
    DD: pad(d.getDate()),
  };

  if (format === 'YYYY-MM-DD') {
    return `${map.YYYY}-${map.MM}-${map.DD}`;
  }

  if (format === 'DD/MM/YYYY') {
    return `${map.DD}/${map.MM}/${map.YYYY}`;
  }

  if (format === 'DD MMM YYYY') {
    const monthNames = [
      'Jan',
      'Feb',
      'Mar',
      'Apr',
      'May',
      'Jun',
      'Jul',
      'Aug',
      'Sep',
      'Oct',
      'Nov',
      'Dec',
    ];

    return `${map.DD} ${monthNames[d.getMonth()]} ${map.YYYY}`;
  }

  return `${map.YYYY}-${map.MM}-${map.DD}`;
}

/**
 * @param dateString
 */
export function formatDateID(dateString: string) {
  const date = new Date(dateString);
  return date.toLocaleDateString('id-ID', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
}
