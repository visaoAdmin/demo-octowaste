import React from 'react';

import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {
  WELCOME_SCREEN,
  LOGIN_SCREEN,
  REGISTRATION_SCREEN,
  TEST_SCREEN,
  PROFILE_SCREEN,
  BUSINESS_PROFILE_SCREEN,
  CHANGE_PASSWORD_SCREEN
} from '../constants/routes';
import WelcomeScreen from '../screens/welcome';
import LoginScreen from '../screens/loginScreen';
import RegistrationScreen from '../screens/registrationScreen';
import TestScreen from '../screens/testScreen';
import BusinessProfileScreen from '../screens/businessProfileScreen';
import PasswordScreen from '../screens/passwordScreen';
import ProfileScreen from '../screens/profileScreen';

const OnBoardkNavigator = () => {
  const Stack = createNativeStackNavigator();

  return (
    <Stack.Navigator
      screenOptions={{headerShown: false}}
      initialRouteName={CHANGE_PASSWORD_SCREEN}>
      <Stack.Screen name={PROFILE_SCREEN} component={ProfileScreen} />
      <Stack.Screen name={BUSINESS_PROFILE_SCREEN} component={BusinessProfileScreen} />
      <Stack.Screen name={CHANGE_PASSWORD_SCREEN} component={PasswordScreen} />
      <Stack.Screen name={WELCOME_SCREEN} component={WelcomeScreen} />
      <Stack.Screen name={LOGIN_SCREEN} component={LoginScreen} />
      <Stack.Screen name={REGISTRATION_SCREEN} component={RegistrationScreen} />
      <Stack.Screen name={TEST_SCREEN} component={TestScreen} />
    </Stack.Navigator>
  );
};

export default OnBoardkNavigator;
