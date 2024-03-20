import {View, Text, Image} from 'react-native';
import LogoImage from '../../assets/images/Logo.png';
import InputPrimary from '../../common/inputPrimary';

const LoginScreen = () => {
  const a = 0;
  return (
    <View className="mx-6">
      <View className=" flex  justify-center items-center my-10">
        <Image source={LogoImage} resizeMode="cover" />
      </View>
      <Text className="text-darkprimary text-xl">Login</Text>

      <View className='my-5 flex flex-col space-y-4'>
        <View>
        <InputPrimary label = "Email Address" errorMessage="label is required" />
        </View>
        <View>
        <InputPrimary label = "Password" errorMessage="label is required" />
        </View>
        
        
      </View>
    </View>
  );
};

export default LoginScreen;
