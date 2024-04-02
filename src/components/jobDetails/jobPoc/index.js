import {Text, View,Linking} from 'react-native';
import JobEntitySection from '../../job/jobEntitySection';
import get from 'lodash/get';
import Icon from 'react-native-vector-icons/FontAwesome';


const JobPoc = ({contact}) => {
  return (
    <JobEntitySection label="Person of contact" isIcon={false}>
      <View className="py-1">
        <View className="flex-row">
          <View className="basis-3/4 px-4 py-2 space-y-1">
            <View className="flex-row">
              <Text className="text-tertiaryLight text-sm">{get(contact, 'name')}</Text>
            </View>
            <View>
              <Text className="text-tertiaryLight text-xs">{get(contact, 'phone')}</Text>
            </View>
          </View>

          <View className="basis-1/4 flex-row items-center justify-center space-x-3">
            <Icon
              name="phone"
              size={24}
              onPress={() => Linking.openURL(`tel:${get(contact, 'phone')}`)}
            />
          </View>
        </View>
        
      </View>
    </JobEntitySection>
  );
};

export default JobPoc;
