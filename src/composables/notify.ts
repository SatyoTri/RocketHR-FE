export function useNotify() {
  const notify = ({ type, message }: { type?: string; message: string }) => {
    // Minimal notify implementation during Bulma migration.
    // Replace with a proper toast library later.
    if (type === 'positive' || type === 'success') {
      // eslint-disable-next-line no-console
      console.log('NOTIFY:', message);
    } else {
      // eslint-disable-next-line no-console
      console.error('NOTIFY:', message);
    }
    try {
      // also show a browser alert as fallback
      // keep non-blocking for success messages
      if (type !== 'positive') alert(message);
    } catch (e) {
      // ignore
    }
  };

  return { notify };
}
