const DEV_IP = '192.168.8.25';
const DEV_PORT = '3000';

const DEV_URL = `http://${DEV_IP}:${DEV_PORT}/api`;

const PROD_URL = 'https://your-production-server.com/api';

const isDev = __DEV__;

export const API_BASE_URL = isDev ? DEV_URL : PROD_URL;

export const APP_VERSION = '1.1.0';

export const STORAGE_KEYS = {
  TOKEN: 'brs_token',
  USER: 'brs_user',
  CAMPUS: 'brs_campus',
};
