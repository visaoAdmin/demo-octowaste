import {View, Text, Linking} from 'react-native';
import LocationIcon from '../../../assets/common/navigation.svg';
import Icon from 'react-native-vector-icons/FontAwesome';
import get from 'lodash/get';

export const EmptyLocation = () => {
  return (
    <View className="justify-center items-center h-96	space-y-4		">
      <LocationIcon />
      <Text className="text-lg text-label">please select location</Text>
    </View>
  );
};

export const SeekerJobCardFooter = ({job}) => {
  console.log('check job->',job)
  return (
    <View className="bg-selectedprimary px-5 flex-row items-center rounded-b-lg justify-between h-8">
      <Text className="text-label text-xs font-normal">
        Pickup by : {get(job, 'recyler.name')}
      </Text>
      <Icon
        name="phone"
        size={25}
        onPress={() => Linking.openURL(`tel:${get(job, 'recyler.phone')}`)}
      />
    </View>
  );
};

export const RecyclerJobCardFooter = ({job}) => {
  return (
    <View className="bg-selectedprimary px-5 flex-row items-center rounded-b-lg justify-between h-8">
      <Text className="text-label text-xs font-normal">
        Created by : {get(job, 'seeker.name')}
      </Text>
      <Icon
        name="phone"
        size={25}
        onPress={() => Linking.openURL(`tel:${get(job, 'seeker.phone')}`)}
      />
    </View>
  );
};

export const AdminJobCardFooter = ({job}) => {
  return (
    <View className="bg-selectedprimary px-5 flex-row items-center rounded-b-lg justify-between h-8">
      <View className="flex-row">
      <Text className="text-label text-xs font-normal">
        Created by : {get(job, 'seeker.name')}
      </Text>
      
      </View>
      <View className="flex-row">
      <Text className="text-label text-xs font-normal">
        Pickup by : {get(job, 'recyler.name')}
      </Text>
      
      </View>
     
    </View>
  );
};
