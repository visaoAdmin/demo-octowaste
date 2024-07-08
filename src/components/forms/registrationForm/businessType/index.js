import {View, TouchableOpacity, Text} from 'react-native';
import {RadioButton} from 'react-native-paper';
import {COLOR_PRIMARY} from '../../../../styles/style-constants';
import get from 'lodash/get';

const BusinessType = ({formValues, handleInput}) => {
  return (
    <View className="basis-70p mx-4 flex flex-col space-y-4">
      <Text className="text-tertiary text-3xl mb-5">Select Businesses</Text>
      <RadioButton.Group
        onValueChange={value => {
          handleInput(value, 'business_type');
        }}
        value={get(formValues, 'business_type.value')}>
        <View className="space-y-4 ">
          <TouchableOpacity
            className="h-20 flex-row rounded-md border-2 align-center"
            onPress={() => handleInput('recycler', 'business_type')}>
            <View className="align-center justify-center mx-4">
              <RadioButton.Android value="recycler" color={COLOR_PRIMARY} />
            </View>
            <View className="justify-center ">
              <Text className="text-2xl text-tertiary">
                Register as Recycler
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            className="h-20 flex-row rounded-md border-2 align-center"
            onPress={() => handleInput('seeker', 'business_type')}>
            <View className="align-center justify-center mx-4 ">
              <RadioButton.Android value="seeker" color={COLOR_PRIMARY} />
            </View>
            <View className="justify-center ">
              <Text className="text-2xl text-tertiary">Register as Seeker</Text>
            </View>
          </TouchableOpacity>
        </View>
      </RadioButton.Group>
    </View>
  );
};

export default BusinessType;
