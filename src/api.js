import {useEffect, useState} from 'react';

export async function request(url, options) {
  const response = await fetch(url, options);
  const result = await response.json();
  if (!response.ok) throw new Error(result.error);
  return result;
}

export function useList(url) {
  const [items, setItems] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    setItems(null);
    setError('');
    request(url, {signal: controller.signal})
      .then(setItems)
      .catch(() => {
        if (!controller.signal.aborted) setError('Không tải được dữ liệu. Vui lòng tải lại trang.');
      });
    return () => controller.abort();
  }, [url]);

  return {items, setItems, error};
}
