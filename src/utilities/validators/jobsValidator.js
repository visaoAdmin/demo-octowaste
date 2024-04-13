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
      case 'create-job-step2':
        rules = {
          name: 'required',
          phone: 'required|numeric|validate_phone',
          date: 'required',
          time: 'required',
          pickup_address: 'required',
        };
        break;
      case 'job-item':
        rules = {
          item_type: 'required',
          brand: 'required',
          category: 'required',
          package_type: 'required',
          quantity: 'required|numeric',
          weight: 'required|numeric',
        };
        break;
      case 'job-item-with-dimension':
        rules = {
          item_type: 'required',
          brand: 'required',
          category: 'required',
          package_type: 'required',
          quantity: 'required|numeric|min:1',
          weight: 'required|numeric',
          width: 'required|numeric',
          length: 'required|numeric',
          height: 'required|numeric',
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
      case 'address':
        rules = {
          address_1: 'required',
          address_2: 'required',
          postal_code: 'required',
          suburb: 'required',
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
