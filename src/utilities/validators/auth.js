import find from 'lodash/find';
import isEmpty from 'lodash/isEmpty';
import startsWith from 'lodash/startsWith';
import countBy from 'lodash/countBy'; 

export const checkValidMobileNumber = value => {
  if (!value || isEmpty(value)) {
    return true;
  }
  const dashCount = countBy(value)['-'] || 0;

  if (dashCount > 3) {
    return false;
  }

  const plusCount = countBy(value)['+'] || 0;
  if (plusCount > 1) {
    return false;
  }

  if (plusCount && !startsWith(value, '+')) {
    return false;
  }

  return true;
};

export const checkConfirmPassword = (value, requirement) => {
  // requirment --> password@UserPasswrord@12
  // requirement.split('@') --> [password,Userpassword,12]
  // requirement.slice(9) --> UserPassword@12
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
