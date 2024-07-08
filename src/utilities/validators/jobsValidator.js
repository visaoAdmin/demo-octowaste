import get from 'lodash/get';
import BaseValidator from './BaseValidator';

export default class JobValidator extends BaseValidator {
  getRules(type, data = {}) {
    let rules = {};

    switch (type) {
      case 'create-job-step1':
        rules = {
          items: 'required',
          price: 'required|numeric|max:2147483647',
        };
        break;
      case 'create-job-step2':
        rules = {
          name: 'required',
          phone: 'required|numeric',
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
          quantity: 'required|numeric|max:2147483647|min:1',
          weight: 'required|numeric|max:2147483647|validate_greater_than_0',
        };
        break;
      case 'job-item-with-dimension':
        rules = {
          item_type: 'required',
          brand: 'required',
          category: 'required',
          package_type: 'required',
          quantity: 'required|numeric|min:1|max:2147483647',
          weight: 'required|numeric|max:2147483647|validate_greater_than_0',
          width: 'required|numeric|max:2147483647|validate_greater_than_0',
          length: 'required|numeric|max:2147483647|validate_greater_than_0',
          height: 'required|numeric|max:2147483647|validate_greater_than_0',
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
      case 'quote':
        rules = {
          price: 'required',
          // description: 'required',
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
      case 'settle-amount':
        rules = {
          settled_amount: 'required|numeric',
          commission: 'required|numeric',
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
