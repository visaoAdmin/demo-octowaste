import axios from 'axios';
import Config from 'react-native-config';
import get from 'lodash/get';
import Toast from 'react-native-toast-message';

console.log('Config.API_URL', Config.API_URL);

const instance = axios.create({
  baseURL: "http://192.168.29.158:4000/api/v1",
  timeout: 30000,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
});

instance.interceptors.request.use(
  function (config) {
    return config;
  },
  function (error) {
    return Promise.reject(error);
  },
);

instance.interceptors.response.use(
  function (response) {
    return get(response, 'data.data');
  },

  function (error) {
    if (!get(error, 'response')) {
      Toast.show({
        type: 'error',
        position: 'top',
        text1: 'Something Went wrong',
        text2: 'Please try again or contact technical team',
        visibilityTime: 4000,
      });
    } else {
      Toast.show({
        type: 'error',
        position: 'top',
        text1: get(error, 'response.data.message'),
        visibilityTime: 4000,
      });
    }
    return Promise.reject(get(error, 'response.data'));
  },
);

export default instance;

export function setAccessToken(axiosInstance, accessToken) {
  axiosInstance.defaults.headers.common.Authorization = `Bearer ${accessToken}`;
}
