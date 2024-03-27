import {USER_LOGGED_IN} from '../../constants/actions';
import get from 'lodash/get';
import axiosInstance from '../../remote/axios';

function initializeState() {
  return {
    accessToken: null,
    isLoggedIn: false,
    user: null,
    showOnBoarding: false,
    invitations: [],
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

    case 'persist/REHYDRATE':
      const token = get(action.payload, 'userState.accessToken', null);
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
