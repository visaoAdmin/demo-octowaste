import {View, Text, TouchableOpacity} from 'react-native';

import InputPrimary from '../../../common/inputPrimary';
import ButtonPrimary from '../../../common/buttonPrimary';

import BackArrow from '../../../../assets/common/backArrow.svg';

const BusinessDetailsForm = ({navigation}) => {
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
        <Text className="text-tertiary text-3xl">Enter Business Details</Text>
        <View>
          <InputPrimary label="Company Name" />
        </View>
        <View>
          <InputPrimary label="ABN Number" />
        </View>
        <View>
          <InputPrimary label="BSB Number" />
        </View>
        <View>
          <InputPrimary label="Account Number" />
        </View>
      </View>
      <View className="basis-15p justify-end  ">
        <View className="border-b-4 border-gray-300" />
        <View className="m-4">
          <ButtonPrimary title="Update" type="primary" onClick={() => {}} />
        </View>
      </View>
    </View>
  );
};

export default BusinessDetailsForm;
