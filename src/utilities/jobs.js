import get from 'lodash/get';
import map from 'lodash/map';
import assign from 'lodash/assign';
import compact from 'lodash/compact';
import JobValidator from './validators/jobsValidator';

export const getitemsInitialValues = (edit, item) => {
  const itemInitialValue = {
    item_type: {
      value: edit ? get(item, 'type') : undefined,
      name: edit ? get(item, 'type_name') : undefined,
      errorMessage: null,
    },
    brand: {value: edit ? get(item, 'brand') : undefined, errorMessage: null},
    category: {
      value: edit ? get(item, 'category') : undefined,
      errorMessage: null,
    },
    quantity: {
      value: edit ? get(item, 'qty') : undefined,
      errorMessage: null,
    },
    package_type: {
      value: edit ? get(item, 'packaging_type') : undefined,
      errorMessage: null,
    },
    dimension: {
      value: edit ? get(item, 'package_dimension.size') : [0, 0, 0],
      errorMessage: null,
      show: true,
      unit: edit ? get(item, 'package_dimension,unit') : 1,
    },
    weight: {
      value: edit ? get(item, 'weight.value') : undefined,
      errorMessage: null,
      unit: edit ? get(item, 'weight.unit') : 1,
    },
    width: {
      value: edit ? get(item, 'package_dimension.size.0') : undefined,
      errorMessage: null,
    },
    height: {
      value: edit ? get(item, 'package_dimension.size.1') : undefined,
      errorMessage: null,
    },
    length: {
      value: edit ? get(item, 'package_dimension.size.2') : undefined,
      errorMessage: null,
    },
    serial_number: {
      value: edit ? get(item, 'serial_no') : [''],
      errorMessage: null,
      show: true,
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

export const validatejobitem = (formValues, setFormValues) => {
  let payload = {};
  console;
  map(get(formValues, 'data'), (obj, key) => {
    if (key === 'serial_number') {
      assign(payload, {
        [`${key}`]: compact(get(obj, 'value')),
      });
      return;
    }
    assign(payload, {
      [`${key}`]: get(obj, 'value'),
    });
  });

  let validatorObj = new JobValidator().validate(payload, 'job-item', payload);
  let isError = false;
  if (get(validatorObj, 'error')) {
    isError = true;

    map(get(formValues, 'data'), (obj, key) => {
      get(formValues, 'data')[`${key}`].errorMessage = null;
    });
    map(get(validatorObj, 'errorMessage'), (message, index) => {
      get(formValues, 'data')[`${index}`].errorMessage = message[0];
    });
    setFormValues({...formValues});
  }

  return isError;
};

export const getItemPayload = item => {
  return {
    type: get(item, 'item_type.value'),
    type_name: get(item, 'item_type.name'),
    serial_no: get(item, 'serial_number.value'),
    brand: get(item, 'brand.value'),
    category: get(item, 'category.value'),
    packaging_type: get(item, 'package_type.value'),
    qty: get(item, 'quantity.value'),
    weight: {
      unit: get(item, 'weight.unit'),
      value: get(item, 'weight.value'),
    },
    package_dimension: {
      unit: get(item, 'dimension.unit'),
      size: get(item, 'dimension.value'),
    },
  };
};

export const getJobStep1Payload = job => {
  return {
    price: get(job, 'price.value'),
    items: get(job, 'items.value'),
  };
};
