import {
  checkValidMobileNumber,
  checkConfirmPassword,
  checkPassword,
  checkStrongPassword,
  validateGreaterThanZero,
  validateAlphaNumeric
} from './auth';

export default [
  {
    name: 'validate_phone',
    callback: checkValidMobileNumber,
    message:
      'Invalid phone number format. Please enter a valid Australian mobile number...!',
  },
  {
    name: 'validate_confirm_password',
    callback: checkConfirmPassword,
    message: 'Confirm Password should match with password',
  },
  {
    name: 'validate_new_password',
    callback: checkPassword,
    message: 'New Password should not match with current password',
  },
  {
    name: 'validate_strong_password',
    callback: checkStrongPassword,
    message:
      'Password should contain Lowercase letter, Uppercase letter, Interger and Special symbol. eg : Password@123',
  },
  {
    name: 'validate_greater_than_0',
    callback: validateGreaterThanZero,
    message:
      'Value should be greater than 0 ',
  },
  {
    name: 'validate_aplha_numeric',
    callback: validateAlphaNumeric,
    message:
      'Value should not contain special symbols',
  },

];
