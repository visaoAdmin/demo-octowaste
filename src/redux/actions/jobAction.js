import {
  VALIDATE_JOB,
  JOBS_CONFIG,
  JOBS,
  APLLY_JOB,
  REJECT_JOB,
  MARK_JOB_COMPLETED,
  MARK_JOB_STARTED,
} from '../../constants/apis';
import {getUrl} from '../../utilities/helpers';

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
  params =>
  (dispatch, getState, {api}) => {
    return api
      .get(getUrl(JOBS, params))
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
      .get(`${JOBS_CONFIG}/1`)
      .then(result => {
        return result;
      })
      .catch(error => {
        throw error;
      });
  };

export const getJobsConfig2 =
  params =>
  (dispatch, getState, {api}) => {
    return api
      .get(getUrl(`${JOBS_CONFIG}/2`, params))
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

export const deleteJob =
  id =>
  (dispatch, getState, {api}) => {
    return api
      .delete(`${JOBS}/${id}`)
      .then(result => {
        return result;
      })
      .catch(error => {
        throw error;
      });
  };

export const applyJob =
  payload =>
  (dispatch, getState, {api}) => {
    return api
      .put(APLLY_JOB, payload)
      .then(result => {
        return result;
      })
      .catch(error => {
        throw error;
      });
  };

export const rejectJob =
  payload =>
  (dispatch, getState, {api}) => {
    return api
      .put(REJECT_JOB, payload)
      .then(result => {
        return result;
      })
      .catch(error => {
        throw error;
      });
  };

export const markJobStarted =
  payload =>
  (dispatch, getState, {api}) => {
    return api
      .put(MARK_JOB_STARTED, payload)
      .then(result => {
        return result;
      })
      .catch(error => {
        throw error;
      });
  };

export const markJobCompleted =
  payload =>
  (dispatch, getState, {api}) => {
    return api
      .put(MARK_JOB_COMPLETED, payload)
      .then(result => {
        return result;
      })
      .catch(error => {
        throw error;
      });
  };

export const updateJob =
  (uuid, payload) =>
  (dispatch, getState, {api}) => {
    return api
      .put(`${JOBS}/${uuid}`, payload)
      .then(result => {
        return result;
      })
      .catch(error => {
        throw error;
      });
  };
