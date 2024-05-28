import {View, TouchableOpacity, Text, Linking} from 'react-native';
import BackArrow from '../../../assets/common/backArrow.svg';

const HelpAndSupportScreen = ({navigation}) => {
  return (
    <View className="bg-white h-full">
      <View
        className="basis-15p mx-4 flex flex-row space-between items-center"
        key="header">
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <BackArrow />
        </TouchableOpacity>
      </View>
      <View className="mx-6 flex flex-col space-y-4">
        <Text className="text-tertiary text-3xl">Help & Support</Text>
      </View>
      <View className="p-6">
        <Text className="text-black text-base font-normal">
          Our support team is available 24/7 to ensure you have a seamless
          experience. Whether you have a question, need troubleshooting help, or
          just want to give feedback, we're just a click away. Reach out to us
          anytime, and we'll be happy to assist you!
        </Text>
        <Text className="text-black text-base font-normal mt-2">
          Feel free to contact our support team via email
        </Text>
        <TouchableOpacity
          clas
          onPress={() => Linking.openURL(`mailto:support@octowaste.com`)}>
          <Text className="text-primary text-base font-bold">
            support@octowaste.com
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default HelpAndSupportScreen;
