import {View, Text, TouchableOpacity} from 'react-native';
import PlusIcon from '../../../../assets/icons/common/plus.svg';

const JobEntitySection = ({
  label,
  onClickIcon,
  icon,
  children,
  errorMessage,
  isIcon = true,
}) => {
  return (
    <View className="mb-7 space-y-2">
      <View
        className="border  border-selectedprimary rounded-lg	"
        style={{minHeight: 96}}>
        <TouchableOpacity  onPress={onClickIcon} className="h-12 flex flex-row justify-between items-center px-4 bg-backgroundprimary">
          <Text className="text-textprimary text-base font-medium">
            {label}
          </Text>
          {isIcon && (
            <TouchableOpacity onPress={onClickIcon} className=" px-1.5 py-2">
              {icon ? icon : <PlusIcon />}
            </TouchableOpacity>
          )}
        </TouchableOpacity>
        <View className="">{children}</View>
      </View>
      <Text className="text-red-500">{errorMessage ? errorMessage : ''}</Text>
    </View>
  );
};

export default JobEntitySection;
