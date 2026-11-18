/**
 * Format date ke beberapa format
 *
 * @param dateStr ISO string / Date object / timestamp
 * @param format Contoh:
 * - 'YYYY-MM-DD'
 * - 'YYYY-MM-DD HH:mm'
 * - 'YYYY-MM-DD HH:mm:ss'
 * - 'DD/MM/YYYY HH:mm'
 * - 'DD MMM YYYY HH:mm'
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

  const pad = (n: number) => n.toString().padStart(2, '0');

  const padYear = (y: number) => y.toString().padStart(4, '0');

  const monthNames = [
    'Januari',
    'Februari',
    'Maret',
    'April',
    'Mei',
    'Juni',
    'Juli',
    'Agustus',
    'September',
    'Oktober',
    'November',
    'Desember',
  ];

  const map: Record<string, string> = {
    YYYY: padYear(d.getFullYear()),
    MM: pad(d.getMonth() + 1),
    DD: pad(d.getDate()),
    HH: pad(d.getHours()),
    mm: pad(d.getMinutes()),
    ss: pad(d.getSeconds()),
  };

  switch (format) {
    case 'YYYY-MM-DD':
      return `${map.YYYY}-${map.MM}-${map.DD}`;

    case 'YYYY-MM-DD HH:mm':
      return `${map.YYYY}-${map.MM}-${map.DD} ${map.HH}:${map.mm}`;

    case 'YYYY-MM-DD HH:mm:ss':
      return `${map.YYYY}-${map.MM}-${map.DD} ${map.HH}:${map.mm}:${map.ss}`;

    case 'DD/MM/YYYY':
      return `${map.DD}/${map.MM}/${map.YYYY}`;

    case 'DD/MM/YYYY HH:mm':
      return `${map.DD}/${map.MM}/${map.YYYY} ${map.HH}:${map.mm}`;

    case 'DD/MM/YYYY HH:mm:ss':
      return `${map.DD}/${map.MM}/${map.YYYY} ${map.HH}:${map.mm}:${map.ss}`;

    case 'DD MMM YYYY':
      return `${map.DD} ${monthNames[d.getMonth()]} ${map.YYYY}`;

    case 'DD MMM YYYY HH:mm':
      return `${map.DD} ${monthNames[d.getMonth()]} ${map.YYYY} ${map.HH}:${
        map.mm
      }`;

    case 'DD MMM YYYY HH:mm:ss':
      return `${map.DD} ${monthNames[d.getMonth()]} ${map.YYYY} ${map.HH}:${
        map.mm
      }:${map.ss}`;

    default:
      return `${map.YYYY}-${map.MM}-${map.DD}`;
  }
}

/**
 * Format date Indonesia
 *
 * @param dateString ISO date string
 * @param withTime Jika true, menampilkan jam
 */
export function formatDateID(dateString: string, withTime = false) {
  const date = new Date(dateString);

  if (Number.isNaN(date.getTime())) return '';

  return date.toLocaleDateString('id-ID', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    ...(withTime && {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }),
  });
}
