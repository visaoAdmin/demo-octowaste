import {VALIDATE_SIGNUP_1, SIGNUP} from '../../constants/apis';
import {USER_LOGGED_IN} from '../../constants/actions';
import get from 'lodash/get';

export const signup =
  payload =>
  (dispatch, getState, {api}) => {
    return api
      .post(SIGNUP, payload)
      .then(user => {
        api.defaults.headers.common.authorization = `Bearer ${get(
          user,
          'token',
        )}`;
        dispatch({
          type: USER_LOGGED_IN,
          payload: {...user, showOnBoarding: true},
        });
      })
      .catch(error => {
        throw error;
      });
  };

export const validaetStep1 =
  payload =>
  (dispatch, getState, {api}) => {
    return api
      .post(VALIDATE_SIGNUP_1, payload)
      .then(result => {
        return result;
      })
      .catch(error => {
        throw error;
      });
  };
