import React from 'react';

import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {
  PROFILE_SCREEN,
  BUSINESS_PROFILE_SCREEN,
  CHANGE_PASSWORD_SCREEN,
} from '../constants/routes';

import ProfileScreen from '../screens/profileScreen';

const ProfileNavigator = () => {
  const Stack = createNativeStackNavigator();

  return (
    <Stack.Navigator >
      <Stack.Screen
        name={PROFILE_SCREEN}
        component={ProfileScreen}
      />
     
    </Stack.Navigator>
  );
};

export default ProfileNavigator;
