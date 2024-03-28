import {View, Text} from 'react-native';
import {Button} from 'react-native-paper';
import OvalIcon from '../../../assets/icons/common/oval.svg';
import StatusTag from '../../common/statustags';

const JobCard = () => {
  return (
    <View className="border border-selectedprimary rounded-lg mt-2.5 mb-2.5 h-56 flex flex-col">
      <View className="basis-2/12 items-center flex flex-row">
        <View className="flex flex-row items-center basis-2/3  px-5 ">
          <OvalIcon />
          <Text className="text-xs text-label font-semibold">
            {' '}
            10:00-12:00 - 07/03/2024
          </Text>
        </View>
        <View className="basis-1/3 items-end px-2 ">
          <StatusTag type="Completed" />
        </View>
      </View>

      <View className="basis-6/12   flex flex-row px-5">
        <View className="basis-1/2 justify-between py-1 ">
          <View className=" basis-1/2 h-full justify-center">
            <Text className="text-sm font-normal text-tertiaryLight">
              Solar Batteries
            </Text>
            <Text className="text-xs text-tertiaryLight">1 Qty</Text>
          </View>
          <View className=" basis-1/2 h-full justify-center">
            <Text className="text-sm font-normal text-tertiaryLight">
              Solar Batteries
            </Text>
            <Text className="text-xs text-tertiaryLight">1 Qty</Text>
          </View>
        </View>

        <View className="basis-1/2 bg-selectedprimary justify-center items-center rounded-lg m-3 ">
          <Text className="text-base font-semibold text-label">50$</Text>
          <Text className="text-xs font-normal text-primary">Job price</Text>
        </View>
      </View>

      <View className="basis-4/12  flex flex-row flex-1 justify-around py-1  items-center">
        <View className="basis-1/2 px-2 ">
          <Button mode="outlined">More options</Button>
        </View>
        <View className="basis-1/2 px-2">
          <Button mode="outlined">More options</Button>
        </View>
      </View>
      <View className="basis-1/12 bg-selectedprimary px-5 rounded-b-lg justify-center">
        <Text className="text-label text-xs font-normal">
          Pickup by : Desiree Renner{' '}
        </Text>
      </View>
    </View>
  );
};

export default JobCard;
