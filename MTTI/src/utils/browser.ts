export function getAssetUrl(path: string) {
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;
}

export function safeVibrate(pattern: number | number[]) {
  if (typeof navigator === 'undefined' || typeof navigator.vibrate !== 'function') {
    return false;
  }

  return navigator.vibrate(pattern);
}

export async function shareText(title: string, text: string) {
  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      await navigator.share({ title, text });
      return 'shared' as const;
    } catch {
      return 'dismissed' as const;
    }
  }

  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return 'copied' as const;
    } catch {
      return 'unavailable' as const;
    }
  }

  return 'unavailable' as const;
}

export function ensureRootElement() {
  const existingRoot = document.getElementById('root');
  if (existingRoot) {
    return existingRoot;
  }

  const root = document.createElement('div');
  root.id = 'root';
  document.body.appendChild(root);
  return root;
}
