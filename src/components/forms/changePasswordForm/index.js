import get from 'lodash/get';
import assign from 'lodash/assign';
import map from 'lodash/map';

import {View, Text, TouchableOpacity} from 'react-native';
import InputPrimary from '../../../common/inputPrimary';
import ButtonPrimary from '../../../common/buttonPrimary';

import BackArrow from '../../../../assets/common/backArrow.svg';
import AuthValidator from '../../../utilities/validators/AuthValidors';

const ChangePasswordForm = ({
  navigation,
  updatePassword,
  formValues,
  setFormValues,
}) => {
  const handleInput = (value, key) => {
    const obj = {};
    assign(obj, {
      ...get(formValues, key),
      value,
      errorMessage: null,
    });
    formValues[`${key}`] = obj;
    setFormValues({...formValues});
  };

  const onUpdate = () => {
    let payload = {};
    map(formValues, (obj, key) =>
      assign(payload, {
        [`${key}`]: get(obj, 'value'),
      }),
    );
    let validatorObj = new AuthValidator().validate(
      payload,
      'change_password',
      payload,
    );
    if (get(validatorObj, 'error')) {
      map(formValues, (obj, key) => {
        formValues[`${key}`].errorMessage = null;
      });
      map(get(validatorObj, 'errorMessage'), (message, index) => {
        formValues[`${index}`].errorMessage = message[0];
      });
      setFormValues({...formValues});
      return;
    }
    updatePassword(payload);
  };
  return (
    <View>
      <View
        className="basis-15p mx-4 flex flex-row space-between items-center"
        key="header">
        <TouchableOpacity
          className="basis-3/4"
          onPress={() => navigation.goBack()}>
          <BackArrow />
        </TouchableOpacity>
      </View>

      <View className="basis-70p mx-4 flex flex-col space-y-4">
        <Text className="text-tertiary text-3xl">Change password</Text>
        <View>
          <InputPrimary
            label="Existing password"
            errorMessage={
              get(formValues, 'current_password.errorMessage') || null
            }
            rightIcon={
              get(formValues, 'current_password.secureText') ? 'eye-off' : 'eye'
            }
            onClickRightIcon={() => {
              assign(get(formValues, 'current_password'), {
                secureText: !get(formValues, 'current_password.secureText'),
              });
              setFormValues({...formValues});
            }}
            required={true}
            Props={{
              secureTextEntry: get(formValues, 'current_password.secureText'),
              value: get(formValues, 'current_password.value') || null,
              onChangeText: text => {
                handleInput(text.trim(), 'current_password');
              },
            }}
          />
        </View>
        <View>
          <InputPrimary
            label="New password"
            rightIcon={
              get(formValues, 'new_password.secureText') ? 'eye-off' : 'eye'
            }
            onClickRightIcon={() => {
              assign(get(formValues, 'new_password'), {
                secureText: !get(formValues, 'new_password.secureText'),
              });
              setFormValues({...formValues});
            }}
            errorMessage={get(formValues, 'new_password.errorMessage') || null}
            required={true}
            Props={{
              value: get(formValues, 'new_password.value') || null,
              secureTextEntry: get(formValues, 'new_password.secureText'),
              onChangeText: text => {
                handleInput(text.trim(), 'new_password');
              },
            }}
          />
        </View>
        <View>
          <InputPrimary
            label="Confirm password"
            rightIcon={
              get(formValues, 'confirm_password.secureText') ? 'eye-off' : 'eye'
            }
            onClickRightIcon={() => {
              assign(get(formValues, 'confirm_password'), {
                secureText: !get(formValues, 'confirm_password.secureText'),
              });
              setFormValues({...formValues});
            }}
            errorMessage={
              get(formValues, 'confirm_password.errorMessage') || null
            }
            required={true}
            Props={{
              value: get(formValues, 'confirm_password.value') || null,
              secureTextEntry: get(formValues, 'confirm_password.secureText'),
              onChangeText: text => {
                handleInput(text.trim(), 'confirm_password');
              },
            }}
          />
        </View>
      </View>
      <View className="basis-15p justify-end  ">
        <View className="border-b-4 border-gray-300" />
        <View className="m-4">
          <ButtonPrimary title="save" type="primary" onClick={onUpdate} />
        </View>
      </View>
    </View>
  );
};

export default ChangePasswordForm;
