import {View, Text, TouchableOpacity} from 'react-native';
import AccountDetails from '../../components/forms/registrationForm/accountDetails';
import ButtonPrimary from '../../common/buttonPrimary';
import get from 'lodash/get';
import assign from 'lodash/assign';
import {useState, useCallback} from 'react';
import BusinessType from '../../components/forms/registrationForm/businessType';
import UserDetails from '../../components/forms/registrationForm/userDetails';
import BusinessDetails from '../../components/forms/registrationForm/businessDetails';
import {COLOR_PRIMARY, COLOR_LIGHT_GREY_1} from '../../styles/style-constants';
import {AnimatedCircularProgress} from 'react-native-circular-progress';
import BackArrow from '../../../assets/svg/backArrow.svg';

const Header = ({registration, setRegistration}) => {
  return (
    <View
      className="basis-15p mx-4 flex flex-row space-between  items-center"
      key="header">
      <TouchableOpacity
        className="basis-3/4"
        onPress={() => {
          console.log('onc lick-->');
          assign(registration, {
            screen: get(registration, 'screen') - 1,
          });
          setRegistration({...registration});
        }}>
        <BackArrow />
      </TouchableOpacity>

      <View className="basis-1/4 justify-end">
        <AnimatedCircularProgress
          style={{display: 'block'}}
          size={80}
          width={7}
          fill={get(registration, 'screen') * 25}
          tintColor={COLOR_PRIMARY}
          onAnimationComplete={() => console.log('onAnimationComplete')}
          backgroundColor={COLOR_LIGHT_GREY_1}>
          {() => (
            <Text className="text-primary text-xl">
              {get(registration, 'screen')}/4
            </Text>
          )}
        </AnimatedCircularProgress>
      </View>
    </View>
  );
};

const Footer = ({setRegistration, registration}) => {
  return get(registration, 'screen') !== 4 ? (
    <View className="basis-15p justify-end  ">
      <View className="border-b-4 border-gray-300" />
      <View className="m-4">
        <ButtonPrimary
          title="Next"
          type="primary"
          onClick={() => {
            assign(registration, {
              screen: get(registration, 'screen') + 1,
            });
            setRegistration({...registration});
          }}
        />
      </View>
    </View>
  ) : (
    <View className="basis-15p justify-end  ">
      <View className="border-b-2 border-gray-300" />
      <View className="flex-row">
        <View className="flex-1 m-4 h-full ">
          <ButtonPrimary title="Skip" type="secondary" onClick={() => {}} />
        </View>
        <View className=" flex-1 m-4">
          <ButtonPrimary title="Submit" type="primary" onClick={() => {}} />
        </View>
      </View>
    </View>
  );
};

const RegistrationScreen = () => {
  const [registration, setRegistration] = useState({
    screen: 1,
  });

  const getregistrationForm = useCallback(
    screen => {
      switch (screen) {
        case 1:
          return (
            <AccountDetails
              registration={registration}
              setRegistration={setRegistration}
            />
          );
        case 2:
          return (
            <BusinessType
              registration={registration}
              setRegistration={setRegistration}
            />
          );
        case 3:
          return (
            <UserDetails
              registration={registration}
              setRegistration={setRegistration}
            />
          );
        case 4:
          return (
            <BusinessDetails
              registration={registration}
              setRegistration={setRegistration}
            />
          );
      }
    },
    [get(registration, 'screen')],
  );

  return (
    <View className="bg-white h-full">
      <View className=" flex flex-col">
        <View>
          <Header
            registration={registration}
            setRegistration={setRegistration}
          />
        </View>
        <View>{getregistrationForm(get(registration, 'screen'))}</View>
        <View>
          <Footer
            setRegistration={setRegistration}
            registration={registration}
          />
        </View>
      </View>
    </View>
  );
};

export default RegistrationScreen;
