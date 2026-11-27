export async function fetchCsrfToken(): Promise<string> {
  const res = await fetch('/api/csrf-token', {
    method: 'GET',
    credentials: 'same-origin',
  });
  if (!res.ok) {
    throw new Error('Unable to obtain security token.');
  }
  const data = (await res.json()) as { csrfToken?: string };
  if (!data.csrfToken) {
    throw new Error('Security token missing in server response.');
  }
  return data.csrfToken;
}

export async function apiRequest<T>(
  url: string,
  options: {
    method?: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE';
    body?: unknown;
    authToken?: string | null;
    requiresCsrf?: boolean;
  } = {}
): Promise<T> {
  const method = options.method || 'GET';
  const headers: Record<string, string> = {
    'X-Requested-With': 'XMLHttpRequest',
  };

  if (options.body !== undefined) {
    headers['Content-Type'] = 'application/json';
  }
  if (options.authToken) {
    headers['Authorization'] = `Bearer ${options.authToken}`;
  }

  if (
    options.requiresCsrf !== false &&
    ['POST', 'PATCH', 'PUT', 'DELETE'].includes(method)
  ) {
    headers['X-CSRF-Token'] = await fetchCsrfToken();
  }

  const res = await fetch(url, {
    method,
    headers,
    credentials: 'same-origin',
    body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
  });

  const contentType = res.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    const payload = (await res.json()) as T & { error?: string };
    if (!res.ok) {
      throw new Error(payload.error || `Request failed (${res.status}).`);
    }
    return payload;
  }

  if (!res.ok) {
    throw new Error(`Request failed (${res.status}).`);
  }
  return {} as T;
}
