import * as SecureStore from 'expo-secure-store';

const KEYS = { token: 'brs_token', user: 'brs_user', apiUrl: 'brs_api_url' } as const;

async function getItem(key: string): Promise<string | null> {
  try {
    return await SecureStore.getItemAsync(key);
  } catch {
    return null;
  }
}
async function setItem(key: string, value: string): Promise<void> {
  try {
    await SecureStore.setItemAsync(key, value);
  } catch {
    // Storage failures shouldn't crash the app; the session simply won't persist.
  }
}
async function deleteItem(key: string): Promise<void> {
  try {
    await SecureStore.deleteItemAsync(key);
  } catch {
    // ignore
  }
}

export const storage = {
  getToken: () => getItem(KEYS.token),
  setToken: (v: string) => setItem(KEYS.token, v),
  clearToken: () => deleteItem(KEYS.token),
  getUserRaw: () => getItem(KEYS.user),
  setUserRaw: (v: string) => setItem(KEYS.user, v),
  clearUserRaw: () => deleteItem(KEYS.user),
  getApiUrl: () => getItem(KEYS.apiUrl),
  setApiUrl: (v: string) => setItem(KEYS.apiUrl, v),
};
