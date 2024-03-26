import { USER_LOGGED_IN } from '../../constants/actions';
import get from 'lodash/get';
import axiosInstance from '../../remote/axios';

function initializeState() {
  return {
    accessToken: null,
    isLoggedIn: false,
    user: null,
  };
}

const reducer = (state = initializeState(), action) => {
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
        // Create a new state object instead of mutating the existing state
        return {
          ...state,
          accessToken: token,
        };
      }
      return state;

    default:
      return state;
  }
};

export default reducer;
