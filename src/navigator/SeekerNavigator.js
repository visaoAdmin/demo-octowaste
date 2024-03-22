import React from 'react';

import {createNativeStackNavigator} from '@react-navigation/native-stack';
import { HOME_SCREEN,PROFILE_SCREEN, BUSINESS_PROFILE_SCREEN, CHANGE_PASSWORD_SCREEN} from '../constants/routes';
import MyTabs from './BottomNavigator';
import ProfileNavigator from './ProfileNavigator';
import BusinessProfileScreen from '../screens/businessProfileScreen';
import PasswordScreen from '../screens/changePasswordScreen';
import ProfileScreen from '../screens/profileScreen';

const OnBoardkNavigator = () => {
  const Stack = createNativeStackNavigator();

  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name={HOME_SCREEN} component={MyTabs} />
      <Stack.Screen name={PROFILE_SCREEN} component={ProfileScreen} />
      <Stack.Screen
        name={BUSINESS_PROFILE_SCREEN}
        component={BusinessProfileScreen}
      />
      <Stack.Screen name={CHANGE_PASSWORD_SCREEN} component={PasswordScreen} />
    </Stack.Navigator>
  );
};

export default OnBoardkNavigator;
