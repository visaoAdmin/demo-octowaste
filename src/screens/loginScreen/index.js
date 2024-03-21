import {View, Text, Image} from 'react-native';
import LogoImage from '../../../assets/images/Logo.png';
import InputPrimary from '../../common/inputPrimary';
import ButtonPrimary from '../../common/buttonPrimary';

const LoginScreen = () => {
  return (
    <View className="bg-white h-full ">
      <View className="mx-4 flex flex-col">
        <View className=" basis-1/6  justify-center items-center">
          <Image source={LogoImage} resizeMode="cover" />
        </View>

        <View className=" basis-4/6 my-5 flex flex-col space-y-4">
          <Text className="text-tertiary text-xl">Login</Text>
          <View>
            <InputPrimary label="Email Address" />
          </View>
          <View>
            <InputPrimary
              label="Password"
              extraProps={{
                secureTextEntry: true,
              }}
              errorMessage=""
              rightIcon="account-eye"
            />
          </View>
          <View>
            <ButtonPrimary
              title="Login"
              type="primary"
              rightIcon="account-eye"
            />
          </View>
          <View>
            <ButtonPrimary title="Forgot Password ?" type="text" />
          </View>
        </View>
        <View className="basis-1/6">
          <ButtonPrimary title="Create new account" type="text" />
        </View>
      </View>
    </View>
  );
};

export default LoginScreen;
