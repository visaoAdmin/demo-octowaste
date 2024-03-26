import {View, Text} from 'react-native';
import InputPrimary from '../../../../common/inputPrimary';
import get from 'lodash/get';

const AccountDetails = ({formValues, handleInput}) => {
  return (
    <View className="mx-4 flex flex-col space-y-4">
      <Text className="text-tertiary text-3xl">Setup Account</Text>
      <View>
        <InputPrimary
          label="Email Address"
          errorMessage={get(formValues, 'email.errorMessage') || null}
          Props={{
            value:get(formValues, 'email.value') || null,
            onChangeText: text => {
              handleInput(text.trim().toLowerCase(), 'email');
            },
          }}
        />
      </View>
      <View>
        <InputPrimary
          label="Setup Password"
          errorMessage={get(formValues, 'password.errorMessage') || null}
          Props={{
            value:get(formValues, 'password.value') || null,
            secureTextEntry: true,
            onChangeText: text => {
              handleInput(text.trim().toLowerCase(), 'password');
            },
          }}
        />
      </View>
      <View>
        <InputPrimary
          label="Confirm Password"
          errorMessage={get(formValues, 'confirm_password.errorMessage') || null}
          Props={{
            value:get(formValues, 'confirm_password.value') || null,
            secureTextEntry: true,
            onChangeText: text => {
              handleInput(text.trim().toLowerCase(), 'confirm_password');
            },
          }}
        />
      </View>
      <View></View>
    </View>
  );
};

export default AccountDetails;
