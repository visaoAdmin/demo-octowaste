import isEmpty from 'lodash/isEmpty';
import startsWith from 'lodash/startsWith';
import countBy from 'lodash/countBy';


export const checkValidMobileNumber = value => {
  const pattern = /^(\+61|0)4\d{8}$/;
  if (pattern.test(value)) {
    return true;
  } else {
    return false;
  }
};

export const checkConfirmPassword = (value, requirement) => {
  const password = requirement.slice(9);

  if (password !== value) {
    return false;
  }
  return true;
};

export const checkPassword = (value, requirement) => {
  const password = requirement.slice(9);

  if (password !== value) {
    return true;
  }
  return false;
};

export const checkStrongPassword = password => {
  const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  return regex.test(password);
};

export const validateGreaterThanZero=value=>{
  return value > 0
}

export const validateAlphaNumeric=(value)=>{
  const regex = /^[a-zA-Z0-9 ]*$/
  return regex.test(value);
}
