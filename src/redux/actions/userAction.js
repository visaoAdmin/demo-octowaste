import {BUSINESS_PROFILE, PROFILE} from '../../constants/apis';
import { UPDATE_PROFILE } from '../../constants/actions';
export const updateBusinessDetails =
  payload =>
  (dispatch, getState, {api}) => {
    return api
      .put(`${BUSINESS_PROFILE}/`, payload)
      .then(result => {
        return result;
      })
      .catch(error => {
        throw error;
      });
  };

export const getUserProfile =
  () =>
  (dispatch, getState, {api}) => {
    return api
      .get(PROFILE)
      .then(user => {
        dispatch({
          type: UPDATE_PROFILE,
          payload: user,
        });
        return user;
      })
      .catch(error => {
        throw error;
      });
  };
