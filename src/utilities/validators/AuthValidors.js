import get from 'lodash/get';
import BaseValidator from './BaseValidator';

export default class AuthValidator extends BaseValidator {
  getRules(type, data = {}) {
    let rules = {};

    switch (type) {
      case 'login':
        rules = {
          email: 'required|email|regex:/^[^+]+$/',
          password: 'required|min:6',
        };
        break;

      case 'signup_account_details':
        rules = {
          email: 'required|email|regex:/^[^+]+$/',
          password: `required|min:6|validate_strong_password:${get(
            data,
            'password',
          )}`,
          confirm_password: `required|min:6|validate_confirm_password:password@${get(
            data,
            'password',
          )}|validate_strong_password:${get(data, 'confirm_password')}`,
        };
        break;
      case 'change_password':
        rules = {
          current_password: 'required',
          new_password: `required|min:6|validate_strong_password:${get(
            data,
            'password',
          )}`,
          confirm_password: `required|min:6|validate_confirm_password:password@${get(
            data,
            'new_password',
          )}|validate_strong_password:${get(data, 'confirm_password')}`,
        };
        break;

      case 'signup_business_details':
        rules = {
          company_name: 'required',
          trade_name: 'required',
          abn_number: 'required|min:11|max:11|validate_aplha_numeric',
        };
        break;
      case 'signup_user_details':
        rules = {
          name: 'required',
          phone: 'required|numeric|validate_phone',
        };
        break;

      case 'sign-up':
        rules = {
          name: 'required',
          email: 'required|email|regex:/^[^+]+$/',
          phone: 'required|numeric|validate_phone',
          password: `required|min:6|validate_strong_password:${get(
            data,
            'password',
          )}`,
          confirm_password: `required|min:6|validate_confirm_password:password@${get(
            data,
            'password',
          )}|validate_strong_password:${get(data, 'confirm_password')}`,
        };

        break;
      case 'forgot-password':
        rules = {
          email: 'required|email',
        };
        break;
      case 'verify-new-password':
        rules = {
          password: `required|min:6|validate_strong_password:${get(
            data,
            'password',
          )}`,
          confirm_password: `required|min:6|validate_confirm_password:password@${get(
            data,
            'password',
          )}|validate_strong_password:${get(data, 'password')}`,
        };
        break;
    }
    return rules;
  }

  getMessages(type, data = {}) {
    let messages = {};
    switch (type) {
      case 'login':
        messages = {
          'required.email': 'Please enter your registered email!',
        };
        break;
      case 'sign-up':
        messages = {
          'regex.username':
            'Username should not contain any special character!',
          'regex.email': 'Email should not contain + character!',
        };
        break;
      case 'update-profile':
        messages = {
          'regex.username':
            'Username should not contain any special character!',
          'regex.email': 'Email should not contain + character!',
        };
        break;
      case 'verify-code':
        messages = {
          'required.code': 'Enter your 4 digit verification code!',
        };
        break;
    }

    return messages;
  }
}
