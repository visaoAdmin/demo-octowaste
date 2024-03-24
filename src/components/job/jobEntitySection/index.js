import {View, Text, TouchableOpacity} from 'react-native';
import PlusIcon from '../../../../assets/icons/common/plus.svg';

const JobEntitySection = ({label, onClickIcon}) => {
  return (
    <View
      className="border  border-selectedprimary rounded-lg	mb-10"
      style={{minHeight: 96}}>
      <View className="h-12 flex flex-row justify-between items-center px-4 bg-backgroundprimary">
        <Text className="text-textprimary text-base font-medium">{label}</Text>
        <TouchableOpacity onPress={onClickIcon} className=' px-1.5 py-2'>
          <PlusIcon />
        </TouchableOpacity>
      </View>
      <View className="p-4">
        <Text>Hello</Text>
      </View>
    </View>
  );
};

export default JobEntitySection;
