import {View} from 'react-native';
import {useState} from 'react';
import {useDispatch} from 'react-redux';
import get from 'lodash/get';
import assign from 'lodash/assign';
import map from 'lodash/map';

import AccountDetails from '../../components/forms/registrationForm/accountDetails';
import BusinessType from '../../components/forms/registrationForm/businessType';
import UserDetails from '../../components/forms/registrationForm/userDetails';
import BusinessDetails from '../../components/forms/registrationForm/businessDetails';
import RegistrationFooter from '../../components/registrationFooter';
import RegistrationHeader from '../../components/registrationHeader';
import SuccessRegistration from '../../components/forms/registrationForm/sucessRegistration';

import Loader from '../../common/Loader';
import {
  validateAccountDetails,
  validateUserDetails,
  validateBusinessDetails,
  getSignupPayload,
  getButtonDisabledState,
} from '../../utilities/auth';

import {validateRegistrationStep, signup} from '../../redux/actions/authAction';

const initialFormValues = {
  email: {value: undefined, errorMessage: null},
  password: {value: undefined, errorMessage: null, secureText: true},
  confirm_password: {value: undefined, errorMessage: null, secureText: true},
  business_type: {value: 'recycler', errorMessage: null},
  name: {value: undefined, errorMessage: null},
  phone: {value: undefined, errorMessage: null},
  company_name: {value: undefined, errorMessage: null},
  trade_name: {value: undefined, errorMessage: null},
  abn_number: {value: undefined, errorMessage: null},
  // account_number: {value: undefined, errorMessage: null},
};

const RegistrationScreen = ({navigation}) => {
  const [registration, setRegistration] = useState({
    screen: 1,
  });
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [registrationSuccess, setRegistrationSuccess] = useState(false);
  const [isCheckedPolicy, setIsCheckedPolicy] = useState(false);

  const [formValues, setFormValues] = useState({...initialFormValues});

  const onSignup = payload => {
    setLoading(true);
    dispatch(signup(payload))
      .then(() => {
        setRegistrationSuccess(true);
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

  const onValidateStep = (payload, step) => {
    setLoading(true);
    dispatch(validateRegistrationStep(payload, step))
      .then(() => {
        if (step === 4) {
          onSignup(getSignupPayload(payload));
          return;
        }
        assign(registration, {
          screen: get(registration, 'screen') + 1,
        });
        setRegistration({...registration});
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

  const onNext = () => {
    let payload = {};
    map(formValues, (obj, key) =>
      assign(payload, {
        [`${key}`]: get(obj, 'value'),
      }),
    );
    switch (get(registration, 'screen')) {
      case 1:
        if (validateAccountDetails(formValues, setFormValues)) return;
        else onValidateStep(payload, 1);
        break;
      case 2:
        assign(registration, {
          screen: get(registration, 'screen') + 1,
        });
        setRegistration({...registration});
        break;
      case 3:
        if (validateUserDetails(formValues, setFormValues)) return;
        else onValidateStep(payload, 3);
        break;
      case 4:
        if (validateBusinessDetails(formValues, setFormValues)) return;
        else onValidateStep(payload, 4);
        break;
      default:
        break;
    }
  };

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

  const getregistrationForm = screen => {
    switch (screen) {
      case 1:
        return (
          <AccountDetails
            registration={registration}
            setRegistration={setRegistration}
            formValues={formValues}
            setFormValues={setFormValues}
            handleInput={handleInput}
          />
        );
      case 2:
        return (
          <BusinessType
            registration={registration}
            setRegistration={setRegistration}
            formValues={formValues}
            handleInput={handleInput}
          />
        );
      case 3:
        return (
          <UserDetails
            registration={registration}
            setRegistration={setRegistration}
            formValues={formValues}
            handleInput={handleInput}
          />
        );
      case 4:
        return (
          <BusinessDetails
            registration={registration}
            setRegistration={setRegistration}
            formValues={formValues}
            handleInput={handleInput}
            isCheckedPolicy={isCheckedPolicy}
            setIsCheckedPolicy={setIsCheckedPolicy}
          />
        );
    }
  };

  return (
    <View className="bg-white">
      <Loader loading={loading} />
      <View
        className="basis-1/6 mx-4 flex flex-row space-between  items-center"
        key="header">
        <RegistrationHeader
          registration={registration}
          setRegistration={setRegistration}
          navigation={navigation}
        />
      </View>
      <View className="basis-5/6 justify-between">
        {getregistrationForm(get(registration, 'screen'))}
        <RegistrationFooter
          isDisabled={getButtonDisabledState(
            get(registration, 'screen'),
            formValues, 
            isCheckedPolicy
          )}
          registration={registration}
          onNext={onNext}
        />
      </View>
      {registrationSuccess && (
        <SuccessRegistration
          visible={registrationSuccess}
          navigation={navigation}
          message="Profile Submitted"
          type="registration"
          setVisible={setRegistrationSuccess}
        />
      )}
    </View>
  );
};

export default RegistrationScreen;
