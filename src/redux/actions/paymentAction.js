import get from 'lodash/get';
import {
  PAYMENT_CONFIG,
  SETUP_PAYMENT_INTENT,
  PAYMENT_METHODS,
} from '../../constants/apis';

export const fetchPaymentConfig =
  () =>
  (dispatch, getState, {api}) => {
    return api
      .get(PAYMENT_CONFIG)
      .then(result => {
        return result;
      })
      .catch(error => {
        throw error;
      });
  };

export const fetchClientSecret =
  () =>
  (dispatch, getState, {api}) => {
    return api
      .get(SETUP_PAYMENT_INTENT)
      .then(result => {
        return get(result, 'client_secret');
      })
      .catch(error => {
        throw error;
      });
  };

export const fetchPaymentMethods =
  () =>
  (dispatch, getState, {api}) => {
    return api
      .get(PAYMENT_METHODS)
      .then(result => {
        return result;
      })
      .catch(error => {
        throw error;
      });
  };

export const markDefaultPaymentMethods =
  id =>
  (dispatch, getState, {api}) => {
    return api
      .put(`${PAYMENT_METHODS}/${id}`)
      .then(result => {
        return result;
      })
      .catch(error => {
        throw error;
      });
  };

export const detachPaymentMethods =
  id =>
  (dispatch, getState, {api}) => {
    return api
      .delete(`${PAYMENT_METHODS}/${id}`)
      .then(result => {
        return result;
      })
      .catch(error => {
        throw error;
      });
  };


