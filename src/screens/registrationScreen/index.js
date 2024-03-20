import {View, Text, Radio} from 'react-native';
import AccountDetails from '../../components/registrationForm/accountDetails';
import ButtonPrimary from '../../common/buttonPrimary';

const Header = () => {
  return (
    <View className="basis-15p mx-4 flex flex-row space-between bg-orange-100" key="header">
      <Text>arrow Icons</Text>
      <Text className="justify-end">Indicator</Text>
    </View>
  );
};

const Footer = () => {
  return (
    <View className="basis-15p justify-end  ">
      <View className="border-b-4 border-gray-300" />
      <View className="m-4">
        <ButtonPrimary title="Next" type="primary" />
      </View>
    </View>
  );
};

const RegistrationScreen = () => {
  return (
    <View className="bg-white h-full">
      <View className=" flex flex-col">
        <Header />
        <AccountDetails />
        <Footer />
      </View>
      <Text>registration page</Text>
    </View>
  );
};

export default RegistrationScreen;
