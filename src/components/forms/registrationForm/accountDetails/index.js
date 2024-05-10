import {View, Text} from 'react-native';
import InputPrimary from '../../../../common/inputPrimary';
import get from 'lodash/get';
import assign from 'lodash/assign';
import trim from 'lodash/trim';

const AccountDetails = ({formValues, setFormValues, handleInput}) => {
  return (
    <View className="mx-4 flex flex-col space-y-4">
      <Text className="text-tertiary text-3xl">Setup Account</Text>
      <View>
        <InputPrimary
          label="Email Address"
          errorMessage={get(formValues, 'email.errorMessage') || null}
          required={true}
          Props={{
            value: get(formValues, 'email.value') || null,
            onChangeText: text => {
              handleInput(text.trim().toLowerCase(), 'email');
            },
          }}
        />
      </View>
      <View>
        <InputPrimary
          label="Setup Password"
          rightIcon={get(formValues, 'password.secureText') ? 'eye-off' : 'eye'}
          onClickRightIcon={() => {
            assign(get(formValues, 'password'), {
              secureText: !get(formValues, 'password.secureText'),
            });
            setFormValues({...formValues});
          }}
          errorMessage={get(formValues, 'password.errorMessage') || null}
          required={true}
          Props={{
            value: get(formValues, 'password.value') || null,
            secureTextEntry: get(formValues, 'password.secureText'),
            onChangeText: text => {
              handleInput(text, 'password');
            },
            onBlur: () => {
              if (!trim(get(formValues, 'password.value'))) {
                assign(get(formValues, 'password'), {
                  value: undefined,
                  errorMessage: 'Blank spaces are not allowed in password fields',
                });
                setFormValues({...formValues});
              } else {
                assign(get(formValues, 'password'), {
                  value: trim(get(formValues, 'password.value')),
                  errorMessage: undefined,
                });
                setFormValues({...formValues});
              }
            },
          }}
        />
      </View>
      <View>
        <InputPrimary
          label="Confirm Password"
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
              handleInput(text, 'confirm_password');
            },
            onBlur: () => {
              if (!trim(get(formValues, 'confirm_password.value'))) {
                assign(get(formValues, 'confirm_password'), {
                  value: undefined,
                  errorMessage: 'Blank spaces are not allowed in password fields',
                });
                setFormValues({...formValues});
              } else {
                assign(get(formValues, 'confirm_password'), {
                  value: trim(get(formValues, 'confirm_password.value')),
                  errorMessage: undefined,
                });
                setFormValues({...formValues});
              }
            },
          }}
        />
      </View>
      <View></View>
    </View>
  );
};

export default AccountDetails;
