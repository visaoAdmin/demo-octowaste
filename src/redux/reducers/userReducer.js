import {
  USER_LOGGED_IN,
  USER_LOGGED_OUT,
  UPDATE_PROFILE,
  UPDATE_FCM,
} from '../../constants/actions';
import get from 'lodash/get';
import axiosInstance from '../../remote/axios';

function initializeState() {
  return {
    accessToken: null,
    isLoggedIn: false,
    user: null,
    fcm_id: null,
  };
}

export default function reduce(state = initializeState(), action) {
  switch (action.type) {
    case USER_LOGGED_IN:
      return {
        ...state,
        accessToken: get(action, 'payload.token'),
        user: get(action, 'payload'),
        isLoggedIn: true,
      };
    case UPDATE_FCM:
      return {
        ...state,
        fcm_id: get(action, 'payload.fcm'),
      };
    case USER_LOGGED_OUT:
      return initializeState();

    case UPDATE_PROFILE:
      return {
        ...state,
        user: get(action, 'payload'),
      };

    case 'persist/REHYDRATE':
      const token = get(action.payload, 'user.accessToken', null);
      if (token) {
        axiosInstance.defaults.headers.common.authorization = token
          ? `Bearer ${token}`
          : '';
      }
      return state;

    default:
      return state;
  }
}
