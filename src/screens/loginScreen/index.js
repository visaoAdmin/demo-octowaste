import {useState} from 'react';
import {View, Text, Image, TouchableOpacity, Linking} from 'react-native';
import {useDispatch} from 'react-redux';
import get from 'lodash/get';
import assign from 'lodash/assign';
import map from 'lodash/map';
import Config from 'react-native-config';
import LogoImage from '../../../assets/images/Logo.png';
import InputPrimary from '../../common/inputPrimary';
import ButtonPrimary from '../../common/buttonPrimary';

import {
  REGISTRATION_SCREEN,
  RESET_PASSWORD_SCREEN,
} from '../../constants/routes';

import {login} from '../../redux/actions/authAction';
import SuccessRegistration from '../../components/forms/registrationForm/sucessRegistration';
import Loader from '../../common/Loader';
import AuthValidator from '../../utilities/validators/AuthValidors';
import {getButtonDisabled} from '../../utilities/helpers';

const keys = ['email', 'password'];

const LoginScreen = ({navigation}) => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [formValues, setFormValues] = useState({
    email: {value: undefined, errorMessage: null},
    password: {value: undefined, errorMessage: null, secureText: true},
  });

  const [loginPending, setLoginPending] = useState(false);

  const handleInput = (value, key) => {
    const obj = {};
    assign(obj, {
      ...get(formValues, key),
      value,
      errorMessage: null,
    });
    formValues[`${key}`] = obj;
    setFormValues({...formValues});
  };

  const onLogin = payload => {
    setLoading(true);
    dispatch(login(payload))
      .then(() => {
        setLoading(false);
      })
      .catch(error => {
        if (get(error, 'code') === 1) setLoginPending(true);
        setLoading(false);
      });
  };

  const validateLogin = () => {
    let payload = {};
    map(formValues, (obj, key) =>
      assign(payload, {
        [`${key}`]: get(obj, 'value'),
      }),
    );
    let validatorObj = new AuthValidator().validate(payload, 'login', payload);
    if (get(validatorObj, 'error')) {
      map(get(validatorObj, 'errorMessage'), (message, index) => {
        formValues[`${index}`].errorMessage = message[0];
      });
      setFormValues({...formValues});
      return;
    }
    onLogin(payload);
  };

  const isButtonDisabled = getButtonDisabled(formValues, keys);
  return (
    <View className="bg-white h-full ">
      <Loader loading={loading} />
      <View className="mx-4 flex flex-col">
        <View className=" basis-1/6  justify-center items-center">
          <Image source={LogoImage} resizeMode="cover" />
        </View>
        <View className=" basis-5/6 py-5 flex flex-col justify-between">
          <View className="space-y-4">
            <Text className="text-tertiary text-xl">Login</Text>
            <Text>{Config.API_URL}</Text>
            <View>
              <InputPrimary
                label="Email Address"
                errorMessage={get(formValues, 'email.errorMessage') || null}
                required={true}
                Props={{
                  value: get(formValues, 'email.value') || null,
                  onChangeText: text => {
                    handleInput(text.trim().toLowerCase(), 'email');
                  },
                }}
              />
            </View>
            <View>
              <InputPrimary
                label="Password"
                errorMessage={get(formValues, 'password.errorMessage') || null}
                rightIcon={
                  get(formValues, 'password.secureText') ? 'eye-off' : 'eye'
                }
                onClickRightIcon={() => {
                  assign(get(formValues, 'password'), {
                    secureText: !get(formValues, 'password.secureText'),
                  });
                  setFormValues({...formValues});
                }}
                required={true}
                Props={{
                  value: get(formValues, 'password.value') || null,
                  secureTextEntry: get(formValues, 'password.secureText'),
                  onChangeText: text => {
                    handleInput(text, 'password');
                  },
                }}
              />
            </View>
            <View>
              <ButtonPrimary
                title="Login"
                disabled={isButtonDisabled}
                type={isButtonDisabled ? 'disabled' : 'primary'}
                rightIcon="account-eye"
                onClick={validateLogin}
              />
            </View>
            <View>
              <ButtonPrimary
                title="Forgot Password ?"
                type="text"
                onClick={() => navigation.navigate(RESET_PASSWORD_SCREEN)}
              />
            </View>
          </View>
          <View className="">
            <ButtonPrimary
              title="Create new account"
              type="text"
              onClick={() => {
                navigation.navigate(REGISTRATION_SCREEN);
              }}
            />
            <TouchableOpacity
              onPress={() => {
                Linking.openURL('https://www.octowaste.com/terms-of-service');
              }}>
              <Text className="text-[12px] text-primary text-center">
                Terms of Service
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                Linking.openURL('https://www.octowaste.com/privacy-policy');
              }}>
              <Text className="text-[12px] text-primary text-center pt-2">
                Privacy Policy
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
      {loginPending && (
        <SuccessRegistration
          visible={loginPending}
          setVisible={setLoginPending}
          navigation={navigation}
          message="Profile under review"
          type="login"
        />
      )}
    </View>
  );
};

export default LoginScreen;
