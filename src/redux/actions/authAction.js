import {VALIDATE_SIGNUP_1, SIGNUP, LOGIN} from '../../constants/apis';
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

export const login =
  payload =>
  (dispatch, getState, {api}) => {
    console.log('--->',api)
    return api
      .post(LOGIN, payload)
      .then(user => {
        api.defaults.headers.common.authorization = `Bearer ${get(
          user,
          'token',
        )}`;
        dispatch({
          type: USER_LOGGED_IN,
          payload: user,
        });
      })
      .catch(error => {
        throw error;
      });
  };

export const validaetRegistrationStep =
  (payload, step) =>
  (dispatch, getState, {api}) => {
    return api
      .post(`${VALIDATE_SIGNUP_1}/${step}`, payload)
      .then(result => {
        return result;
      })
      .catch(error => {
        throw error;
      });
  };
