import {VALIDATE_SIGNUP_1, SIGNUP, LOGIN, CHANGE_PASSWORD} from '../../constants/apis';
import {USER_LOGGED_IN} from '../../constants/actions';
import get from 'lodash/get';

export const signup =
  payload =>
  (dispatch, getState, {api}) => {
    return api
      .post(SIGNUP, payload)
      .then(user => {
        return user
      })
      .catch(error => {
        throw error;
      });
  };

export const login =
  payload =>
  (dispatch, getState, {api}) => {
    return api
      .post(LOGIN, payload)
      .then(user => {
        console.log('check token-->',get(
          user,
          'token',
        ))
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

export const validateRegistrationStep =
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

  export const changePassword=
  (payload) =>
  (dispatch, getState, {api}) => {
    return api
      .put(`${CHANGE_PASSWORD}/`, payload)
      .then(result => {
        return result;
      })
      .catch(error => {
        throw error;
      });
  };