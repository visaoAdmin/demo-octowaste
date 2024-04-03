import {View, Text, Linking, TouchableOpacity} from 'react-native';
import LocationIcon from '../../../assets/common/navigation.svg';
import PhoneIcon from '../../../assets/common/phone.svg';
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
  return (
    <View className="bg-selectedprimary px-5 flex-row items-center rounded-b-lg justify-between h-8">
      <Text className="text-label text-xs font-normal">
        Pickup by : {get(job, 'recyler.name')}
      </Text>
      <TouchableOpacity
        onPress={() => Linking.openURL(`tel:${get(job, 'seeker.phone')}`)}>
        <PhoneIcon />
      </TouchableOpacity>
    </View>
  );
};

export const RecyclerJobCardFooter = ({job}) => {
  return (
    <View className="bg-selectedprimary px-5 flex-row items-center rounded-b-lg justify-between h-8">
      <Text className="text-label text-xs font-normal">
        Created by: {get(job, 'seeker.name')}
      </Text>
      <TouchableOpacity
        onPress={() => Linking.openURL(`tel:${get(job, 'seeker.phone')}`)}>
        <PhoneIcon />
      </TouchableOpacity>
    </View>
  );
};

export const AdminJobCardFooter = ({job}) => {
  return (
    <View className="bg-selectedprimary px-5 flex-row items-center rounded-b-lg justify-between h-8">
      <Text className="text-label text-xs font-normal">
        Created by : {get(job, 'contact_person_details.name')}
      </Text>
      <TouchableOpacity
        onPress={() => Linking.openURL(`tel:${get(job, 'seeker.phone')}`)}>
        <PhoneIcon />
      </TouchableOpacity>
    </View>
  );
};
