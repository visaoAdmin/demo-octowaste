import {
    checkValidMobileNumber,
    checkConfirmPassword,
    checkPassword,
  } from './auth';
  
  export default [
    {
      name: 'validate_phone', 
      callback: checkValidMobileNumber,
      message:
        'Invalid phone number format, Make sure phone number start with Country code Ex +61XXXXX!',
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
  ];
  