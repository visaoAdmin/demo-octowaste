import {View, Text} from 'react-native';
import InputPrimary from '../../../../common/inputPrimary';
import get from 'lodash/get';

const UserDetails = ({formValues, handleInput}) => {
  return (
    <View className="basis-70p mx-4 flex flex-col space-y-4">
      <Text className="text-tertiary text-3xl">Tell us more...</Text>
      <View>
        <InputPrimary
          label="Name"
          errorMessage={get(formValues, 'name.errorMessage') || null}
          required={true}
          Props={{
            value: get(formValues, 'name.value') || null,
            onChangeText: text => {
              handleInput(text, 'name');
            },
          }}
        />
      </View>
      <View>
        <InputPrimary
          label="Mobile Number"
          errorMessage={get(formValues, 'phone.errorMessage') || null}
          required={true}
          Props={{
            returnKeyType: 'done',
            keyboardType: 'phone-pad',
            value: get(formValues, 'phone.value') || null,
            onChangeText: text => {
              handleInput(text, 'phone');
            },
          }}
        />
      </View>
    </View>
  );
};

export default UserDetails;
