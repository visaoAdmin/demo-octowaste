import Validator from 'validatorjs';
import en from 'validatorjs/src/lang/en';
import get from 'lodash/get';
import customFunctions from './CustomFunctions';
import map from 'lodash/map';

Validator.setMessages('en', en);

map(customFunctions, cf => { 
  Validator.register(
    get(cf, 'name'),
    get(cf, 'callback'),
    get(cf, 'message', ''),
  );
});

export default class BaseValidator {
  constructor() {
    this.rule = {};
  }

  validate(inputs, type, meta_data = {}) {
    var validation = new Validator(
      inputs,
      this.getRules(type, meta_data),
      this.getMessages(type, meta_data),
    );

    return {
      error: validation.fails(),
      errorMessage: get(validation, 'errors.errors', null),
    };
  }
}
