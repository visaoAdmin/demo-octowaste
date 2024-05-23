import {View, Text, TouchableOpacity} from 'react-native';
import BackIcon from '../../../assets/common/backArrow.svg';
import { StatusTag } from '../../common/statustags';

const QuatationCard = () => {
  return <View className="">
  <View
  className={`border border-selectedprimary rounded-t-lg rounded-bl-lg p-3 mt-2.5 flex flex-col`}>
    <View className="space-y-2">
  <View className="items-center flex flex-row  justify-between ">
    <View className="flex flex-row items-center  ">
      <Text className="text-base text-label font-semibold">
        $70
      </Text>
    </View>
    <View className=" items-end ">
      <StatusTag type={"Rejected"} />
    </View>
    
  </View>
  <View><Text className="text-black">I can buy this product at $50, if you are agree</Text></View>
  </View>
</View>
<View className="bg-selectedprimary ml-5 p-2 border border-selectedprimary rounded-b-lg">
<Text>No, it is in working condition and in warrant also i can easily sell this in 70 dollar</Text>
</View>

</View>;
};

const QuatationScreen = props => {
  const {navigation} = props;
  return (
    <View className="bg-white h-full">
      <TouchableOpacity
        onPress={() => navigation.goBack()}
        className="basis-1/12 bg-backgroundprimary flex-row items-center justify-between relative">
        <View className="flex-row space-x-6 pl-4 ">
          <BackIcon />
          <Text className="text-2xl ml-3 text-tertiary">
            Job Quatations (jobName)
          </Text>
        </View>
      </TouchableOpacity>
      <View className="px-5">
        <QuatationCard />
      </View>
    </View>
  );
};

export default QuatationScreen;
