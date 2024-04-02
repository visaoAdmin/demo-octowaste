import {View, Text} from 'react-native';
import JobEntitySection from '../../job/jobEntitySection';

const JobComment = ({comments}) => {
  return (
    <JobEntitySection label="Additional Comments" isIcon={false}>
      <View className="p-4">
        <Text className="text-sm text-label">{comments}</Text>
      </View>
    </JobEntitySection>
  );
};

export default JobComment;
