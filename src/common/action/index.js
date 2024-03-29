import { Text, TouchableOpacity} from 'react-native';


const Action = ({title, extraClass, onClick}) => {
    return (
      <TouchableOpacity
        onPress={onClick}
        className={`basis-1/2  border border-primary rounded-3xl h-8 justify-center items-center ${extraClass}`}>
        <Text className="text-primary">{title}</Text>
      </TouchableOpacity>
    );
  };

export default Action