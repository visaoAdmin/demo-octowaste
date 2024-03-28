import get from 'lodash/get';
import map from 'lodash/map';
import assign from 'lodash/assign';
import JobValidator from './validators/jobsValidator';

export const getitemsInitialValues = (edit, item) => {
  const itemInitialValue = {
    item_type: {
      value: edit ? get(item, 'item_type') : undefined,
      errorMessage: null,
    },
    brand: {value: edit ? get(item, 'brand') : undefined, errorMessage: null},
    category: {
      value: edit ? get(item, 'category') : undefined,
      errorMessage: null,
    },
    quantity: {
      value: edit ? get(item, 'quantity') : undefined,
      errorMessage: null,
    },
    package_type: {
      value: edit ? get(item, 'package_type') : undefined,
      errorMessage: null,
    },
    width: {value: edit ? get(item, 'width') : undefined, errorMessage: null},
    height: {value: edit ? get(item, 'height') : undefined, errorMessage: null},
    length: {value: edit ? get(item, 'length') : undefined, errorMessage: null},
    serial_number: {
      value: edit ? get(item, 'serial_number') : undefined,
      errorMessage: null,
    },
  };
  return itemInitialValue;
};

export const validatejobStep1 = (job, setJob) => {
  let payload = {};
  map(job, (obj, key) =>
    assign(payload, {
      [`${key}`]: get(obj, 'value'),
    }),
  );
  let validatorObj = new JobValidator().validate(
    payload,
    'create-job-step1',
    payload,
  );
  let isError = false;
  if (get(validatorObj, 'error')) {
    isError = true;
    map(job, (obj, key) => {
      job[`${key}`].errorMessage = null;
    });
    map(get(validatorObj, 'errorMessage'), (message, index) => {
      job[`${index}`].errorMessage = message[0];
    });
    setJob({...job});
  }
  return isError;
};

export const validatejobStep2 = (job, setJob) => {
  let payload = {};
  map(job, (obj, key) =>
    assign(payload, {
      [`${key}`]: get(obj, 'value'),
    }),
  );
  let validatorObj = new JobValidator().validate(
    payload,
    'create-job-step2',
    payload,
  );
  let isError = false;
  if (get(validatorObj, 'error')) {
    isError = true;
    map(job, (obj, key) => {
      job[`${key}`].errorMessage = null;
    });
    map(get(validatorObj, 'errorMessage'), (message, index) => {
      job[`${index}`].errorMessage = message[0];
    });
    setJob({...job});
  }
  return isError;
};
