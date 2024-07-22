import get from 'lodash/get';
import map from 'lodash/map';
import assign from 'lodash/assign';
import compact from 'lodash/compact';
import pick from 'lodash/pick';
import moment from 'moment';
import find from 'lodash/find';
import JobValidator from './validators/jobsValidator';
import {truncateText} from './helpers';
import {RecyclerJobCardFooter, AdminJobCardFooter} from '../components/basic';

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
      customField: edit ? get(item, 'brandCustomField') : false,
    },
    category: {
      value: edit ? get(item, 'category') : undefined,
      errorMessage: null,
      customField: edit ? get(item, 'categoryCustomField') : false,
    },
    quantity: {
      value: edit ? get(item, 'qty') : '',
      errorMessage: null,
    },
    package_type: {
      value: edit ? get(item, 'packaging_type') : undefined,
      errorMessage: null,
      customField: edit ? get(item, 'packageCustomField') : false,
    },
    dimension: {
      value: edit ? get(item, 'package_dimension.size') : ['', '', ''],
      errorMessage: null,
      show: get(item, 'type')===4 ? false : true,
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
      show: get(item, 'type')===4 ? false : true,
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
  const validator = get(formValues, 'dimension.show')
    ? 'job-item-with-dimension'
    : 'job-item';
  let validatorObj = new JobValidator().validate(payload, validator, payload);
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
      value: parseFloat(get(item, 'weight.value')),
    },
    package_dimension: {
      unit: get(item, 'dimension.unit'),
      size: map(get(item, 'dimension.value'), val => parseFloat(val)),
    },
  };
};

export const getJobStep1Payload = job => {
  return {
    price: get(job, 'price.value'),
    items: get(job, 'items.value'),
    additional_info: get(job, 'comments.value', undefined),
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
    drop_off_address: dropOffAddress,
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
    value: undefined,
  },
  {
    name: 'Pending',
    value: 'upcoming',
  },
  {
    name: 'Completed',
    value: 'past',
  },
  {
    name: 'Incomplete',
    value: 'unfinished',
  },
  {
    name: 'Un-Settled',
    value: 'unsettled',
  },
];

export const recyclerJobFilters = [
  {
    name: 'All',
    value: undefined,
  },
  {
    name: 'Pending',
    value: 0,
  },
  {
    name: 'Accepted',
    value: 1,
  },
  {
    name: 'In Progress',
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
    searchPlaceholder: 'Search Brands',
    label: 'Brand',
  },
  {
    name: 'category',
    list: get(jobConfig, 'categories'),
    placeholder: 'Select category',
    searchPlaceholder: 'Search Category',
    label: 'Category',
  },
  {
    name: 'package_type',
    list: get(jobConfig, 'packageTypes'),
    placeholder: 'Select package type',
    searchPlaceholder: 'Search Package Type',
    label: 'Package type',
  },
];

export const getEmptyDataMessage = (type, formValues) => {
  switch (type) {
    case 'item_type':
      return 'No Data found';
    case 'brand':
      return get(formValues, 'item_type.value')
        ? 'No data found. Please select a different type or add a custom brand.'
        : 'Please select the type before choosing a brand.';
    case 'category':
      return get(formValues, 'brand.value')
        ? 'No data found. Please select a different brand or add a custom category.'
        : 'Please select a brand before choosing a category.';
  }
};

export const getJobCardFooter = (role, job) => {
  let renderFooter = '';
  switch (role) {
    case 1:
      renderFooter = <AdminJobCardFooter job={job} />;
      break;
    case 3:
      renderFooter =
        get(job, 'seeker') && get(job, 'status.value') !== 0 ? (
          <RecyclerJobCardFooter job={job} />
        ) : undefined;
      break;
  }
  return renderFooter;
};

export const generateFormattedJobConfig = (jobConfig, result) => {
  assign(jobConfig, {
    itemType: map(get(result, 'item_types'), (item, key) => ({
      ...item,
      label: truncateText(get(item, 'name'), 35),
      key: key,
    })),
    brands: map(get(result, 'brands'), (item, key) => ({
      ...item,
      label: truncateText(get(item, 'name'), 35),
      value: get(item, 'name'),
      key: key,
    })),
    categories: map(get(result, 'categories'), (item, key) => ({
      ...item,
      label: truncateText(get(item, 'name'), 35),
      value: get(item, 'name'),
      key: key,
    })),
    packageTypes: map(get(result, 'packaging_types'), (item, key) => ({
      ...item,
      label: truncateText(get(item, 'name'), 35),
      value: get(item, 'name'),
      key: key,
    })),

    weightUnits: map(get(result, 'weight_units'), (item, key) => ({
      ...item,
      key: key,
      label: get(item, 'name'),
    })),
    dimensionsUnits: map(get(result, 'dimensions_units'), item => ({
      ...item,
      label: get(item, 'name'),
    })),
  });
  return jobConfig;
};

export const dropdownSelect = (
  val,
  key,
  jobConfig,
  formValues,
  setFormValues,
) => {
  switch (key) {
    case 'item_type':
      const selectedItemType = find(
        get(jobConfig, 'itemType'),
        item => get(item, 'value') === val,
      );
      assign(get(formValues, `${key}`), {
        ...get(formValues, `${key}`),
        value: val,
        name: get(selectedItemType, 'label'),
        errorMessage: null,
      });
      assign(get(formValues, `brand`), {
        value: undefined,
        errorMessage: null,
      });
      assign(get(formValues, `category`), {
        value: undefined,
        errorMessage: null,
      });
      assign(get(formValues, `serial_number`), {
        show: get(selectedItemType, 'has_serial_number'),
        value: [''],
      });
      assign(get(formValues, `dimension`), {
        show: get(selectedItemType, 'has_size'),
        value: ['', '', ''],
      });
      break;
    case 'brand':
      assign(get(formValues, `${key}`), {
        ...get(formValues, `${key}`),
        value: val,
        errorMessage: null,
      });
      assign(get(formValues, `category`), {
        value: undefined,
        errorMessage: null,
      });
      break;
    default:
      assign(get(formValues, `${key}`), {
        ...get(formValues, `${key}`),
        value: val,
        errorMessage: null,
      });
      break;
  }
  setFormValues({...formValues});
};

export const getListData = (fields, brands, formValues) => {
  switch (get(fields, 'name')) {
    case 'brand':
      return brands ? brands : [];
    case 'category':
      const selectedBrand = find(
        brands,
        brand => get(brand, 'name') === get(formValues, 'brand.value'),
      );
      return get(selectedBrand, 'brand_categories', []);
    case 'package_type':
      return get(fields, 'list', []);
  }
};
