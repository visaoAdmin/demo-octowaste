import {Text, View, Linking, TouchableOpacity} from 'react-native';
import JobEntitySection from '../../job/jobEntitySection';
import get from 'lodash/get';
import Icon from 'react-native-vector-icons/FontAwesome';
import {getAddress} from '../../../utilities/helpers';
import MapIcon from '../../../../assets/common/google-maps.svg';

const JobPickupAddress = ({pickupAddress, isIcon = true, label}) => {
  const handleMapLink = () => {
    const mapUrl = `https://www.google.com/maps/search/?api=1&query=${get(
      pickupAddress,
      'lat',
    )},${get(pickupAddress, 'lng')}`;
    Linking.openURL(mapUrl);
  };
  return (
    <JobEntitySection label={label} isIcon={false}>
      <View className="py-1">
        <View className="flex-row">
          <View className="basis-3/4 px-4 py-2 ">
            <View className="flex-row space-x-3 ">
              <Text className="text-tertiaryLight text-sm">
                {getAddress(pickupAddress)}
              </Text>
            </View>
          </View>
          {isIcon && (
            <View className="basis-1/4 flex-row items-center justify-center space-x-3">
              <TouchableOpacity onPress={handleMapLink}>
                <MapIcon />
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>
    </JobEntitySection>
  );
};

export default JobPickupAddress;
