import {View, Text} from 'react-native';
import BackIcon from '../../../assets/common/backArrow.svg';
import ButtonPrimary from '../../common/buttonPrimary';
import JobEntitySection from '../../components/job/jobEntitySection';
import AddItem from '../../components/job/AddItem';
import BackIcon from '../../../assets/svg/backArrow.svg';

const AddJobScreen = () => {
  return (
    <View className="flex-column   bg-white">
      <View className="basis-1/12 bg-backgroundprimary flex-row items-center justify-between relative">
        <View className="flex-row space-x-6 pl-4 ">
          <BackIcon />
          <Text className="text-2xl ml-3 text-tertiary">Add Job</Text>
        </View>

        <View className="pr-6">
          <Text className="text-sm text-tertiary font-medium">
            Steps 1 of 2
          </Text>
        </View>
      </View>
      <View className="basis-5/6 pt-10 px-4 relative">
        <AddItem />

        <JobEntitySection label={'Price (AUD)'} />
        <JobEntitySection label={'Additional comments'} />
      </View>
      <View className="basis-1/12 justify-center px-4 border-t border-t-selectedprimary ">
        <ButtonPrimary title="Save" type="primary" />
      </View>
    </View>
  );
};

export default AddJobScreen;
