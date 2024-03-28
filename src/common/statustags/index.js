import {View, Text} from 'react-native';

const StatusTag = ({type}) => {
  let chipStyle = 'bg-tagAccepted';
  switch (type) {
    case 'Accepted':
      chipStyle = 'bg-tagAccepted';
      break;

    case 'Pending':
      chipStyle = 'bg-tagPending';
      break;

    case 'Completed':
      chipStyle = 'bg-tagComplete';
      break;
  }
  return (
    <View
      className={`w-24 justify-center items-center h-5  rounded ${chipStyle}`}>
      <Text className="text-xs text-label font-semibold leading-4">{type}</Text>
    </View>
  );
};

export default StatusTag;
