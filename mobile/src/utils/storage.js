import AsyncStorage from '@react-native-async-storage/async-storage';

const TOKEN_KEY = 'brs_token';
const USER_KEY = 'brs_user';

export const storage = {
  async getToken() {
    return AsyncStorage.getItem(TOKEN_KEY);
  },

  async setToken(token) {
    return AsyncStorage.setItem(TOKEN_KEY, token);
  },

  async getUser() {
    const json = await AsyncStorage.getItem(USER_KEY);
    return json ? JSON.parse(json) : null;
  },

  async setUser(user) {
    return AsyncStorage.setItem(USER_KEY, JSON.stringify(user));
  },

  async clear() {
    return AsyncStorage.multiRemove([TOKEN_KEY, USER_KEY]);
  },
};
