import {VALIDATE_JOB, JOBS_CONFIG, JOBS} from '../../constants/apis';
import { getUrl } from '../../utilities/helpers';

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

export const createJob =
  payload =>
  (dispatch, getState, {api}) => {
    return api
      .post(JOBS, payload)
      .then(result => {
        return result;
      })
      .catch(error => {
        throw error;
      });
  };

export const getJobs =
  (params) =>
  (dispatch, getState, {api}) => {
    return api
      .get(getUrl(JOBS,params))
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

export const getJobsDetails =
  id =>
  (dispatch, getState, {api}) => {
    return api
      .get(`${JOBS}/${id}`)
      .then(result => {
        return result;
      })
      .catch(error => {
        throw error;
      });
  };
