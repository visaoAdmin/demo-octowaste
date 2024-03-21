import {View} from 'react-native';
import {Text} from 'react-native-paper';
import Svg, {Image} from 'react-native-svg';

import IconSvg from '../../../assets/images/logo.svg';
const TestScreen = () => {
  return (
    <View className="flex flex-row bg-red-100 flex-1 justify-center items-center">
      <Text>Hello</Text>

      <IconSvg width={200} height={200} />
    </View>
  );
};

export default TestScreen;
