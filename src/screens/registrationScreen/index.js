import {View, ScrollView} from 'react-native';
import AccountDetails from '../../components/forms/registrationForm/accountDetails';
import get from 'lodash/get';
import {useState, useCallback} from 'react';
import BusinessType from '../../components/forms/registrationForm/businessType';
import UserDetails from '../../components/forms/registrationForm/userDetails';
import BusinessDetails from '../../components/forms/registrationForm/businessDetails';
import RegistrationFooter from '../../components/regsitrationFooter';
import RegistrationHeader from '../../components/regsitrationHeader';

const RegistrationScreen = ({navigation}) => {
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
        <RegistrationHeader
          registration={registration}
          setRegistration={setRegistration}
          navigation={navigation}
        />

        <View className="basis-5/6 grow h-full">
          <ScrollView contentContainerStyle={{flexGrow: 1}} style={{flex: 1}}>
            <View style={{flex: 1}}>
              {getregistrationForm(get(registration, 'screen'))}
            </View>
            <View>
              <RegistrationFooter
                setRegistration={setRegistration}
                registration={registration}
              />
            </View>
          </ScrollView>
        </View>
      </View>
    </View>
  );
};

export default RegistrationScreen;
