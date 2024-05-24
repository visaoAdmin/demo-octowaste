import {QUOTES, SEEKER_QUOTES, RECYCLER_QUOTES} from '../../constants/apis';

export const createQuote =
  payload =>
  (dispatch, getState, {api}) => {
    return api
      .post(QUOTES, payload)
      .then(result => {
        return result;
      })
      .catch(error => {
        throw error;
      });
  };

export const updateQuote =
  (payload, uuid) =>
  (dispatch, getState, {api}) => {
    return api
      .put(`${QUOTES}/${uuid}`, payload)
      .then(result => {
        return result;
      })
      .catch(error => {
        throw error;
      });
  };

export const accpetQuote =
  (payload, uuid) =>
  (dispatch, getState, {api}) => {
    return api
      .put(`${QUOTES}/${uuid}/accept`, payload)
      .then(result => {
        return result;
      })
      .catch(error => {
        throw error;
      });
  };

export const rejectQuote =
  (payload, uuid) =>
  (dispatch, getState, {api}) => {
    return api
      .put(`${QUOTES}/${uuid}/reject`, payload)
      .then(result => {
        return result;
      })
      .catch(error => {
        throw error;
      });
  };

export const fetchSeekerQuotes =
  ( uuid) =>
  (dispatch, getState, {api}) => {
    return api
      .get(SEEKER_QUOTES.replace('{uuid}', uuid))
      .then(result => {
        return result;
      })
      .catch(error => {
        throw error;
      });
  };

export const fetchRecyclerQuotes =
  ( uuid) =>
  (dispatch, getState, {api}) => {
    return api
      .get(RECYCLER_QUOTES.replace('{uuid}', uuid))
      .then(result => {
        return result;
      })
      .catch(error => {
        throw error;
      });
  };
