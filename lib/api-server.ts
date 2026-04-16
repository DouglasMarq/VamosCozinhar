import 'server-only';
import { cookies } from 'next/headers';
import {
  ApiClient,
  DEFAULT_LOCALE,
  LOCALE_COOKIE,
  isLocale,
  type Locale,
} from './api';

const ACCESS_TOKEN_COOKIE = 'accessToken';

class ServerApiClient extends ApiClient {
  protected async resolveLanguage(override?: Locale): Promise<Locale> {
    if (override) return override;
    const store = await cookies();
    const v = store.get(LOCALE_COOKIE)?.value;
    return isLocale(v) ? v : DEFAULT_LOCALE;
  }

  protected async resolveAuthToken(): Promise<string | null> {
    const store = await cookies();
    return store.get(ACCESS_TOKEN_COOKIE)?.value ?? null;
  }
}

export const serverApi = new ServerApiClient();

export async function getServerLocale(): Promise<Locale> {
  const store = await cookies();
  const v = store.get(LOCALE_COOKIE)?.value;
  return isLocale(v) ? v : DEFAULT_LOCALE;
}

export async function getAccessToken(): Promise<string | null> {
  const store = await cookies();
  return store.get(ACCESS_TOKEN_COOKIE)?.value ?? null;
}
