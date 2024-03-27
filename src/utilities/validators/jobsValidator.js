import get from 'lodash/get';
import BaseValidator from './BaseValidator';

export default class JobValidator extends BaseValidator {
  getRules(type, data = {}) {
    let rules = {};

    switch (type) {
      case 'create-job-step1':
        rules = {
          items: 'required',
          price: 'required|numeric',
        };
        break;
      case 'person-contact':
        rules = {
          name: 'required',
          phone: 'required|numeric|validate_phone',
        };
        break;
      case 'date-time':
        rules = {
          date: 'required',
          time: 'required',
        };
        break;
    }
    return rules;
  }

  getMessages(type, data = {}) {
    let messages = {};
    switch (type) {
    }

    return messages;
  }
}
