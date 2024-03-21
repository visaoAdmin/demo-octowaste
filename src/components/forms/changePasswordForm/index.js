import {View, Text} from 'react-native';
import InputPrimary from '../../../common/inputPrimary';
import ButtonPrimary from '../../../common/buttonPrimary';

const ChangePasswordForm = () => {
  return (
    <View>
      <View
        className="basis-15p mx-4 flex flex-row space-between items-center"
        key="header">
        <View className="basis-3/4">
          <Text>arrow Icons</Text>
        </View>
      </View>

      <View className="basis-70p mx-4 flex flex-col space-y-4">
        <Text className="text-darkprimary text-3xl">
          Change password
        </Text>
        <View>
          <InputPrimary label="Existing password" />
        </View>
        <View>
          <InputPrimary label="New password" />
        </View>
        <View>
          <InputPrimary label="Confirm password" />
        </View>
       
      </View>
      <View className="basis-15p justify-end  ">
      <View className="border-b-4 border-gray-300" />
      <View className="m-4">
        <ButtonPrimary
          title="save"
          type="primary"
          onClick={() => {
           
          }}
        />
      </View>
    </View>
    </View>
  );
};

export default ChangePasswordForm;
