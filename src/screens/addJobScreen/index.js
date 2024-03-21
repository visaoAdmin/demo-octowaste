import {View, Text} from 'react-native';
import BackIcon from '../../../assets/svg/backArrow.svg';
import ButtonPrimary from '../../common/buttonPrimary';

const JobItemCard = () => {
  return (
    <View>
      <Text>sdsd</Text>
    </View>
  );
};

const AddJobScreen = () => {
  return (
    <View className="bg-white flex">
      <View className="bg-primaryColors-200 basis-10p p-5 flex flex-row">
        <View className="flex flex-row items-center flex-1 ">
          <BackIcon />
          <Text className="text-2xl ml-3 text-darkprimary">Add Job</Text>
        </View>
        <View className="flex-1 justify-center items-end">
          <Text className="text-sm text-darkprimary font-medium">
            Steps 1 of 2
          </Text>
        </View>
      </View>
      <View className="basis-4/5">
        <JobItemCard />
      </View>
      <View className="basis-10p">
        <View className="border-b-2 border-gray-300 " />
        <View className=" mx-4 justify-center h-full">
          <ButtonPrimary title="Save" type="primary" />
        </View>
      </View>
    </View>
  );
};

export default AddJobScreen;
