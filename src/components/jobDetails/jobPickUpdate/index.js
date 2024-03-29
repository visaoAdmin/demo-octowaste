import {View, Text} from 'react-native';
import JobEntitySection from '../../job/jobEntitySection';
import moment from 'moment';

const JobPickUpdate = ({pickupDate}) => {
  const time = moment(pickupDate).format('hh:mm A');
  const date = moment(pickupDate).format('DD-MMM-YYYY');
  console.log('check date ->', date, pickupDate);
  return (
    <JobEntitySection label="Pick-up date & time" isIcon={false}>
      <View>
        <View className="p-4">
          <Text>{date}</Text>
        </View>
        <View className="border  border-selectedprimary" />
        <View className="p-4">
          <Text>{time}</Text>
        </View>
      </View>
    </JobEntitySection>
  );
};

export default JobPickUpdate;
