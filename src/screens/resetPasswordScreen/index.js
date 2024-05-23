import React, {useState} from 'react';
import {View, TouchableOpacity, Text} from 'react-native';
import assign from 'lodash/assign';
import get from 'lodash/get';
import map from 'lodash/map';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useDispatch} from 'react-redux';
import OTPTextView from 'react-native-otp-textinput';

import ButtonPrimary from '../../common/buttonPrimary';
import InputPrimary from '../../common/inputPrimary';
import AuthValidator from '../../utilities/validators/AuthValidors.js';
import {LOGIN_SCREEN} from '../../constants/routes';
import Loader from '../../common/Loader/index.js';
import {COLOR_PRIMARY} from '../../styles/style-constants.js';
import {
  VERIFICATION_CODE_SENT_SUCCESS,
  CODE_VERIFY_SUCCESS,
  CHANGE_PASSWORD_SUCCESS,
} from '../../constants/messages.js';
import {showMessage} from '../../utilities/helpers.js';
import {
  forgotPassword,
  verifyforgotPassword,
  updateforgotPassword,
} from '../../redux/actions/userAction.js';

const VerifyPassword = ({
  formValues,
  handleInput,
  onSubmitEmail,
  onVerifyCode,
}) => {
  return (
    <View className="space-y-10">
      <View>
        <Text className="mb-5 text-5xl">📩</Text>
        <Text className="text-3xl font-normal text-label mb-2">Email Sent</Text>
        <Text className="text-sm">
          Enter your 4 digit verification code sent on{' '}
          <Text className="text-textprimary font-bold underline">
            {get(formValues, 'email.value')}
          </Text>
        </Text>
      </View>
      <View className="space-y-11  h-32">
        <OTPTextView
          tintColor={COLOR_PRIMARY}
          handleTextChange={code => {
            handleInput(code, 'code');
          }}
        />
        {get(formValues, 'code.errorMessage') && (
          <Text className="text-red-500">
            {get(formValues, 'code.errorMessage')}
          </Text>
        )}
      </View>

      <TouchableOpacity
        onPress={() => {
          onSubmitEmail();
        }}>
        <Text className="text-textprimary text-sm font-semibold">
          Forgot Password?
        </Text>
      </TouchableOpacity>
      <View>
        <ButtonPrimary onClick={onVerifyCode} title="Verify" type="primary" />
      </View>
    </View>
  );
};

const ChangePassword = ({
  formValues,
  setFormValues,
  handleInput,
  onChangePassword,
}) => {
  return (
    <View className="space-y-8">
      <View className=" space-y-4">
        <Text className="text-4xl">🔐</Text>
        <Text className="text-3xl text-textprimary">Enter New Password</Text>
      </View>

      <View className="space-y-5 h-full">
        <InputPrimary
          label="Password"
          rightIcon={get(formValues, 'password.secureText') ? 'eye-off' : 'eye'}
          onClickRightIcon={() => {
            assign(get(formValues, 'password'), {
              secureText: !get(formValues, 'password.secureText'),
            });
            setFormValues({...formValues});
          }}
          placeholder="Type your password"
          errorMessage={
            get(formValues, 'password.errorMessage')
              ? get(formValues, 'password.errorMessage')
              : null
          }
          required={true}
          Props={{
            value: get(formValues, 'password.value'),
            secureTextEntry: get(formValues, 'password.secureText'),
            onChangeText: text => {
              handleInput(text, 'password');
            },
          }}
        />
        <InputPrimary
          label="Confirm Password"
          rightIcon={
            get(formValues, 'confirm_password.secureText') ? 'eye-off' : 'eye'
          }
          onClickRightIcon={() => {
            assign(get(formValues, 'confirm_password'), {
              secureText: !get(formValues, 'confirm_password.secureText'),
            });
            setFormValues({...formValues});
          }}
          
          placeholder="Type your confirm password"
          errorMessage={
            get(formValues, 'confirm_password.errorMessage')
              ? get(formValues, 'confirm_password.errorMessage')
              : null
          }
          required={true}
          Props={{
            value: get(formValues, 'confirm_password.value'),
            secureTextEntry: get(formValues, 'confirm_password.secureText'),
            onChangeText: text => {
              handleInput(text, 'confirm_password');
            },
          }}  
        />
        <View className="pt-8">
          <ButtonPrimary
            onClick={onChangePassword}
            title="Change Password"
            type="primary"
          />
        </View>
      </View>
    </View>
  );
};

const EmailSection = ({formValues, handleInput, onSubmitEmail}) => {
  return (
    <View className="space-y-9">
      <View>
        <Text className="text-7xl py-2">🔐</Text>
        <Text className="text-2xl">Password Reset </Text>
        <Text>Enter your email and we will send you a verification code</Text>
      </View>

      <View>
        <Text className="text-base text-label mb-2">Registered Email</Text>
        <InputPrimary
          label="Registered Email"
          placeholder="Enter your email address"
          errorMessage={
            get(formValues, 'email.errorMessage')
              ? get(formValues, 'email.errorMessage')
              : null
          }
          required={true}
          Props={{
            value: get(formValues, 'email.value'),
            onChangeText: text => {
              handleInput(text, 'email');
            },
          }}
        />
        <View className="mt-5">
          <ButtonPrimary
            onClick={onSubmitEmail}
            title="Reset Password"
            type="primary"
          />
        </View>
      </View>
    </View>
  );
};

const ChangePasswordSuccess = ({navigation}) => {
  return (
    <View className="space-y-12 justify-center">
      <View className="space-y-7">
        <Text className="text-4xl">🔐</Text>
        <Text className="text-3xl text-label">
          Password Changed successfully
        </Text>
      </View>
      <View>
        <ButtonPrimary
          onClick={() => {
            navigation.navigate(LOGIN_SCREEN);
          }}
          title="Go to login"
          type="primary"
        />
      </View>
    </View>
  );
};

export default function ResetPasswordScreen({navigation}) {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [state, setState] = useState({
    emailSection: true,
    verifyCodeSection: false,
    showChangePasswordSection: false,
    passwordChangedSuccessSection: false,
  });

  const [formValues, setFormValues] = useState({
    email: {value: undefined, errorMessage: null},
    code_id: {value: undefined, errorMessage: null},
    code: {value: undefined, errorMessage: null},
    password: {value: undefined, errorMessage: null, secureText: true},
    confirm_password: {value: undefined, errorMessage: null, secureText: true},
  });

  const verifyPayload = (type, payload) => {
    let validatorObj = new AuthValidator().validate(payload, type, payload);

    if (get(validatorObj, 'error')) {
      map(get(validatorObj, 'errorMessage'), (message, index) => {
        formValues[`${index}`].errorMessage = message[0];
      });
      setFormValues({...formValues});
      return false;
    }
    return true;
  };

  const onSubmitEmail = () => {
    let payload = {};
    map(formValues, (obj, key) =>
      assign(payload, {
        [`${key}`]: get(obj, 'value'),
      }),
    );
    if (!verifyPayload('forgot-password', payload)) {
      return;
    }
    setLoading(true);
    dispatch(forgotPassword(payload))
      .then(() => {
        showMessage(VERIFICATION_CODE_SENT_SUCCESS);
        setState({
          ...state,
          emailSection: false,
          verifyCodeSection: true,
        });
        setLoading(false);
      })
      .catch(error => {
        map(get(error, 'errors'), (message, index) => {
          formValues[`${index}`].errorMessage = message[0];
        });
        setFormValues({...formValues});
        setLoading(false);
      });
  };

  const handleInput = (value, key) => {
    const obj = {};
    assign(obj, {
      ...formValues[`${key}`],
      value,
      errorMessage: null,
    });
    formValues[`${key}`] = obj;
    setFormValues({...formValues});
  };

  const onVerifyCode = () => {
    const payload = {
      email: get(formValues, 'email.value'),
      code: get(formValues, 'code.value'),
    };
    if (!verifyPayload('verify-code', payload)) {
      return;
    }
    setLoading(true);
    dispatch(verifyforgotPassword(payload))
      .then(result => {
        showMessage(CODE_VERIFY_SUCCESS);
        setState({
          ...state,
          verifyCodeSection: false,
          showChangePasswordSection: true,
        });
        handleInput(get(result, 'code_id'), 'code_id');
        setLoading(false);
      })
      .catch(error => {
        setLoading(false);
        formValues.code.errorMessage = get(error, 'message');
        setFormValues({...formValues});
      });
  };

  const onChangePassword = () => {
    const payload = {
      password: get(formValues, 'password.value'),
      confirm_password: get(formValues, 'confirm_password.value'),
      code_id: get(formValues, 'code_id.value'),
    };
    if (!verifyPayload('verify-new-password', payload)) {
      return;
    }
    setLoading(true);
    dispatch(updateforgotPassword(payload))
      .then(() => {
        showMessage(CHANGE_PASSWORD_SUCCESS);
        setState({
          ...state,
          verifyCodeSection: false,
          showChangePasswordSection: false,
          passwordChangedSuccessSection: true,
        });
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  };

  return (
    <SafeAreaView className="flex h-full bg-white">
      <View className="h-full px-5 py-12">
        <Loader loading={loading} />
        {get(state, 'emailSection') && (
          <EmailSection
            formValues={formValues}
            handleInput={handleInput}
            onSubmitEmail={onSubmitEmail}
          />
        )}

        {get(state, 'verifyCodeSection') && (
          <VerifyPassword
            formValues={formValues}
            handleInput={handleInput}
            onSubmitEmail={onSubmitEmail}
            onVerifyCode={onVerifyCode}
          />
        )}

        {get(state, 'showChangePasswordSection') && (
          <ChangePassword
            formValues={formValues}
            handleInput={handleInput}
            onChangePassword={onChangePassword}
            setFormValues={setFormValues}
          />
        )}

        {get(state, 'passwordChangedSuccessSection') && (
          <ChangePasswordSuccess navigation={navigation} />
        )}
      </View>
    </SafeAreaView>
  );
}
