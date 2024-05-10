import {View, Text} from 'react-native';
import styles from './styles';
import get from 'lodash/get';

export const StatusTag = ({type}) => {
  let bgColor = '';
  let borderColor = '';
  let textColor = '';
  switch (type) {
    case 'Approved':
    case 'Accepted':
    case 'Applied':
      textColor = '#08979c';
      borderColor = '#87e8de';
      bgColor = '#e6fffb';
      break;

    case 'Pending':
      textColor = '#d48806';
      borderColor = '#ffe58f';
      bgColor = '#fffbe6';
      break;

    case 'Started':
      textColor = '#7cb305';
      borderColor = '#eaff8f';
      bgColor = '#fcffe6';
      break;
      
    case 'Completed':
      textColor = '#389e0d';
      borderColor = '#b7eb8f';
      bgColor = '#f6ffed';
      break;

    case 'Rejected':
      textColor = '#d4380d';
      borderColor = '#ffbb96';
      bgColor = '#fff2e8';
      break;
  }
  return (
    <View
      style={[
        {
          ...styles.tag,
          borderColor: borderColor,
          backgroundColor: bgColor,
        },
      ]}>
      <Text
        style={[
          {
            ...styles.tagtext,
            color: textColor,
          },
        ]}>
        {type}
      </Text>
    </View>
  );
};

export const getUserTag = user => {
  switch (get(user, 'role.value')) {
    case 2:
      return (
        <View
          className={`w-24 justify-center items-center h-5  rounded
        bg-[#fff0f6] border border-[#ffadd2]
       `}>
          <Text className="text-xs font-semibold leading-4 text-[#c41d7f]">
            {get(user, 'role.name')}
          </Text>
        </View>
      );
    case 3:
      return (
        <View
          className={`w-24 justify-center items-center h-5  rounded
        bg-[#f0f5ff] border border-[#adc6ff]
       `}>
          <Text className="text-xs font-semibold leading-4 text-[#1d39c4]">
            {get(user, 'role.name')}
          </Text>
        </View>
      );
  }
};
