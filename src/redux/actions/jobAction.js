import {VALIDATE_JOB} from '../../constants/apis';

export const validateJobStep =
  (payload, step) =>
  (dispatch, getState, {api}) => {
    return api
      .post(`${VALIDATE_JOB}/${step}`, payload)
      .then(result => {
        return result;
      })
      .catch(error => {
        throw error;
      });
  };
