import {
  VALIDATE_SIGNUP_1,
  SIGNUP,
  LOGIN,
  CHANGE_PASSWORD,
  FCM,
  NOTIFICATIONS,
  DASHBOARD,
  DELETE_ACCOUNT,
} from '../../constants/apis';
import {USER_LOGGED_IN, UPDATE_FCM} from '../../constants/actions';
import get from 'lodash/get';
import {getSource, getUrl} from '../../utilities/helpers';

export const signup =
  payload =>
  (dispatch, getState, {api}) => {
    return api
      .post(SIGNUP, payload)
      .then(user => {
        return user;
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

export const changePassword =
  payload =>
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

export const subscribeFcmToken =
  fcm =>
  (dispatch, getState, {api}) => {
    return api
      .post(`${FCM}/`, {
        fcm_id: fcm,
        source: getSource(),
      })
      .then(result => {
        dispatch({
          type: UPDATE_FCM,
          payload: {fcm},
        });
        return result;
      })
      .catch(error => {
        throw error;
      });
  };

export const unSubscribeFcmToken =
  fcm =>
  (dispatch, getState, {api}) => {
    return api
      .delete(`${FCM}/`, {
        data: {fcm_id: fcm, source: getSource()},
      })
      .then(result => {
        return result;
      })
      .catch(error => {
        throw error;
      });
  };

export const fetchNotifications =
  (params = {}) =>
  (dispatch, getState, {api}) => {
    const url = getUrl(NOTIFICATIONS, params);
    return api
      .get(url)
      .then(result => {
        return result;
      })
      .catch(error => {
        throw error;
      });
  };

export const markReadNotification =
  payload =>
  (dispatch, getState, {api}) => {
    return api
      .put(`${NOTIFICATIONS}/mark-seen`, payload)
      .then(result => {
        return result;
      })
      .catch(error => {
        throw error;
      });
  };

export const fetchDashBoardStats =
  (filter = {}) =>
  (dispatch, getState, {api}) => {
    const url = getUrl(DASHBOARD, filter);
    return api
      .get(`${url}`)
      .then(result => {
        return result;
      })
      .catch(error => {
        throw error;
      });
  };

export const deleteAccount =
  () =>
  (dispatch, getState, {api}) => {
    return api
      .delete(DELETE_ACCOUNT)
      .then(result => {
        return result;
      })
      .catch(error => {
        throw error;
      });
  };
