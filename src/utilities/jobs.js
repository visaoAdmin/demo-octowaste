import get from 'lodash/get';
import map from 'lodash/map';
import assign from 'lodash/assign';
import compact from 'lodash/compact';
import pick from 'lodash/pick';
import moment from 'moment';
import find from 'lodash/find';
import JobValidator from './validators/jobsValidator';
import {View} from 'react-native';
import {
  SeekerJobCardFooter,
  RecyclerJobCardFooter,
  AdminJobCardFooter,
} from '../components/basic';

export const getitemsInitialValues = (edit, item) => {
  const itemInitialValue = {
    item_type: {
      value: edit ? get(item, 'type') : undefined,
      name: edit ? get(item, 'type_name', '') : undefined,
      errorMessage: null,
    },
    brand: {
      value: edit ? get(item, 'brand') : undefined,
      errorMessage: null,
      customField: false,
    },
    category: {
      value: edit ? get(item, 'category') : undefined,
      errorMessage: null,
      customField: false,
    },
    quantity: {
      value: edit ? get(item, 'qty') : '',
      errorMessage: null,
    },
    package_type: {
      value: edit ? get(item, 'packaging_type') : undefined,
      errorMessage: null,
      customField: false,
    },
    dimension: {
      value: edit ? get(item, 'package_dimension.size') : ['', '', ''],
      errorMessage: null,
      show: true,
      unit: edit ? get(item, 'package_dimension.unit') : 1,
    },
    weight: {
      value: edit ? get(item, 'weight.value') : '',
      errorMessage: null,
      unit: edit ? get(item, 'weight.unit') : 1,
    },
    width: {
      value: edit ? get(item, 'package_dimension.size.0') : '',
      errorMessage: null,
    },
    height: {
      value: edit ? get(item, 'package_dimension.size.1') : '',
      errorMessage: null,
    },
    length: {
      value: edit ? get(item, 'package_dimension.size.2') : '',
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
  map(formValues, (obj, key) => {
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
      formValues[`${key}`].errorMessage = null;
    });
    map(get(validatorObj, 'errorMessage'), (message, index) => {
      formValues[`${index}`].errorMessage = message[0];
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
export const getJobStep2Payload = job => {
  const pickupAddress = {};
  const dropOffAddress = {};
  map(get(job, 'pickup_address.value'), (value, key) => {
    pickupAddress[key] = value;
  });
  map(get(job, 'drop_off_address.value'), (value, key) => {
    dropOffAddress[key] = value;
  });
  return {
    ...pick(pickupAddress, [
      'place_id',
      'suburb',
      'postal_code',
      'state',
      'lat',
      'lng',
    ]),
    pick_up_address: pickupAddress,
    drop_of_address: dropOffAddress,
    contact_person_details: {
      name: get(job, 'name.value'),
      phone: get(job, 'phone.value'),
    },
    pickup_date: moment(
      `${get(job, 'date.value')} ${get(job, 'time.value')}`,
    ).format('YYYY-MM-DD HH:mm:ss'),
  };
};

export const jobFilters = [
  {
    name: 'All',
    value: 'all',
  },
  {
    name: 'Upcoming',
    value: 'upcoming',
  },
  {
    name: 'Past',
    value: 'past',
  },
  {
    name: 'Unfinished',
    value: 'unfinished',
  },
];

export const recyclerJobFilters = [
  {
    name: 'All',
    value: 'all',
  },
  {
    name: 'Pending',
    value: 0,
  },
  {
    name: 'Applied',
    value: 1,
  },
  {
    name: 'Started',
    value: 2,
  },
  {
    name: 'Completed',
    value: 3,
  },
];

export const getDimensionUnitName = (
  dimensionsUnits,
  selectedDimensionsUnit,
) => {
  const selectedDimension = find(
    dimensionsUnits,
    unit => get(unit, 'value') === selectedDimensionsUnit,
  );
  return get(selectedDimension, 'name');
};

export const getWeightUnitName = (weightUnits, selectedWeightUnit) => {
  const selectedWeight = find(
    weightUnits,
    unit => get(unit, 'value') === selectedWeightUnit,
  );
  return get(selectedWeight, 'name');
};

export const getSelectInputFields = jobConfig => [
  {
    name: 'brand',
    list: get(jobConfig, 'brands'),
    placeholder: 'Select brand',
    label: 'Brand',
  },
  {
    name: 'category',
    list: get(jobConfig, 'categories'),
    placeholder: 'Select category',
    label: 'Category',
  },
  {
    name: 'package_type',
    list: get(jobConfig, 'packageTypes'),
    placeholder: 'Select package type',
    label: 'Package type',
  },
];

export const getJobCardFooter = (role, job) => {
  let renderFooter = '';
  switch (role) {
    case 1:
      renderFooter = <View className="basis-2/12 justify-end"><AdminJobCardFooter job={job} /></View>;
      break
    case 2:
      renderFooter = <View className="basis-2/12 justify-end"><SeekerJobCardFooter job={job} /></View>;
      break
    case 3:
      renderFooter = get(job, 'recyler') ? (
        <View className="justify-end">
          <RecyclerJobCardFooter job={job} />
        </View>
        
      ) : (
        undefined
      );
      break
  }
  return renderFooter;
};
