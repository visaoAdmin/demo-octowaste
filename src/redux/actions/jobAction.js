import {VALIDATE_JOB, JOBS_CONFIG} from '../../constants/apis';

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

export const getJobsConfig =
  () =>
  (dispatch, getState, {api}) => {
    return api
      .get(JOBS_CONFIG)
      .then(result => {
        return result;
      })
      .catch(error => {
        throw error;
      });
  };
