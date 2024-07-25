import map from 'lodash/map';
import get from 'lodash/get';
import assign from 'lodash/assign';
import pick from 'lodash/pick';
import replace from 'lodash/replace';
import AuthValidator from './validators/AuthValidors';
import {getButtonDisabled} from './helpers';

export const validateAccountDetails = (formValues, setFormValues) => {
  let payload = {};
  map(formValues, (obj, key) =>
    assign(payload, {
      [`${key}`]: get(obj, 'value'),
    }),
  );
  let validatorObj = new AuthValidator().validate(
    payload,
    'signup_account_details',
    payload,
  );
  let isError = false;
  if (get(validatorObj, 'error')) {
    isError = true;
    map(get(validatorObj, 'errorMessage'), (message, index) => {
      formValues[`${index}`].errorMessage = message[0];
    });
    setFormValues({...formValues});
  }
  return isError;
};

export const validateUserDetails = (formValues, setFormValues) => {
  let payload = {};
  map(formValues, (obj, key) =>
    assign(payload, {
      [`${key}`]: get(obj, 'value'),
    }),
  );
  let validatorObj = new AuthValidator().validate(
    payload,
    'signup_user_details',
    payload,
  );
  let isError = false;
  if (get(validatorObj, 'error')) {
    isError = true;
    map(get(validatorObj, 'errorMessage'), (message, index) => {
      formValues[`${index}`].errorMessage = message[0];
    });
    setFormValues({...formValues});
  }
  return isError;
};

export const validateBusinessDetails = (formValues, setFormValues) => {
  let payload = {};
  map(formValues, (obj, key) =>
    assign(payload, {
      [`${key}`]:
        key === 'abn_number'
          ? replace(get(obj, 'value'), /\s+/g, '')
          : get(obj, 'value'),
    }),
  );
  let validatorObj = new AuthValidator().validate(
    payload,
    'signup_business_details',
    payload,
  );
  let isError = false;
  if (get(validatorObj, 'error')) {
    isError = true;
    map(get(validatorObj, 'errorMessage'), (message, index) => {
      formValues[`${index}`].errorMessage = message[0];
    });
    setFormValues({...formValues});
  }
  return isError;
};

export const getSignupPayload = (payload, isSkip = false) => {
  const signupPayload = {
    ...pick(payload, [
      'email',
      'name',
      'phone',
      'password',
      'confirm_password',
    ]),
    role: get(payload, 'business_type') !== 'recycler' ? 2 : 3,
  };
  return isSkip
    ? signupPayload
    : {
        ...signupPayload,
        organisation: {
          name: get(payload, 'company_name'),
          abn: get(payload, 'abn_number'),
          // account_details: get(payload, 'account_number'),
          trade_name: get(payload, 'trade_name'),
        },
      };
};

export const getButtonDisabledState = (step, values, isCheckedPolicy) => {
  switch (step) {
    case 1:
      return getButtonDisabled(values, [
        'email',
        'password',
        'confirm_password',
      ]);
    case 3:
      return getButtonDisabled(values, ['name', 'phone']);
    case 4:
      return (
        (getButtonDisabled(values, [
          'company_name',
          'trade_name',
          'abn_number',
        ]) || !isCheckedPolicy)
      );
    default:
      return false;
  }
};
