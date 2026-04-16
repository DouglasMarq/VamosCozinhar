export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:8080/v1';

export const SUPPORTED_LOCALES = ['pt-BR', 'en-US'] as const;
export type Locale = (typeof SUPPORTED_LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'pt-BR';
export const LOCALE_COOKIE = 'locale';

export function isLocale(value: unknown): value is Locale {
  return (
    typeof value === 'string' &&
    (SUPPORTED_LOCALES as readonly string[]).includes(value)
  );
}

export function apiUrl(path: string): string {
  const suffix = path.startsWith('/') ? path : `/${path}`;
  return `${API_BASE_URL}${suffix}`;
}

export type ApiRequestOptions = Omit<RequestInit, 'body' | 'method'> & {
  body?: unknown;
  language?: Locale;
  auth?: boolean;
};

function readClientLocaleCookie(): Locale | null {
  if (typeof document === 'undefined') return null;
  const match = document.cookie.match(
    new RegExp(`(?:^|; )${LOCALE_COOKIE}=([^;]*)`)
  );
  const v = match ? decodeURIComponent(match[1]) : null;
  return isLocale(v) ? v : null;
}

export class ApiClient {
  constructor(protected readonly baseUrl: string = API_BASE_URL) {}

  protected async resolveLanguage(override?: Locale): Promise<Locale> {
    if (override) return override;
    return readClientLocaleCookie() ?? DEFAULT_LOCALE;
  }

  protected async resolveAuthToken(): Promise<string | null> {
    return null;
  }

  async request(
    method: string,
    path: string,
    opts: ApiRequestOptions = {}
  ): Promise<Response> {
    const { body, language, auth, headers, ...rest } = opts;
    const finalHeaders = new Headers(headers);
    finalHeaders.set('Accept-Language', await this.resolveLanguage(language));

    if (auth) {
      const token = await this.resolveAuthToken();
      if (token) finalHeaders.set('Authorization', `Bearer ${token}`);
    }

    let finalBody: BodyInit | undefined;
    if (body !== undefined && body !== null) {
      const isRaw =
        typeof body === 'string' ||
        body instanceof FormData ||
        body instanceof URLSearchParams ||
        body instanceof Blob ||
        body instanceof ArrayBuffer;
      if (isRaw) {
        finalBody = body as BodyInit;
      } else {
        finalBody = JSON.stringify(body);
        if (!finalHeaders.has('Content-Type')) {
          finalHeaders.set('Content-Type', 'application/json');
        }
      }
    }

    return fetch(apiUrl(path), {
      ...rest,
      method,
      headers: finalHeaders,
      body: finalBody,
    });
  }

  get(path: string, opts?: ApiRequestOptions) {
    return this.request('GET', path, opts);
  }
  post(path: string, body?: unknown, opts?: ApiRequestOptions) {
    return this.request('POST', path, { ...opts, body });
  }
  patch(path: string, body?: unknown, opts?: ApiRequestOptions) {
    return this.request('PATCH', path, { ...opts, body });
  }
  put(path: string, body?: unknown, opts?: ApiRequestOptions) {
    return this.request('PUT', path, { ...opts, body });
  }
  delete(path: string, opts?: ApiRequestOptions) {
    return this.request('DELETE', path, opts);
  }
}

export const api = new ApiClient();
