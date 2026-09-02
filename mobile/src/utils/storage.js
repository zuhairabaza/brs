import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '../config';

export const storage = {
  async getToken() {
    return AsyncStorage.getItem(STORAGE_KEYS.TOKEN);
  },

  async setToken(token) {
    return AsyncStorage.setItem(STORAGE_KEYS.TOKEN, token);
  },

  async getUser() {
    const json = await AsyncStorage.getItem(STORAGE_KEYS.USER);
    return json ? JSON.parse(json) : null;
  },

  async setUser(user) {
    return AsyncStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
  },

  async clear() {
    return AsyncStorage.multiRemove([STORAGE_KEYS.TOKEN, STORAGE_KEYS.USER]);
  },
};
