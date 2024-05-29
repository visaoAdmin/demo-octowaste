import React from 'react';

import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {
  WELCOME_SCREEN,
  LOGIN_SCREEN,
  REGISTRATION_SCREEN,
  TEST_SCREEN,
  PROFILE_SCREEN,
  BUSINESS_PROFILE_SCREEN,
  CHANGE_PASSWORD_SCREEN,
  ADD_JOB_SCREEN,
  RESET_PASSWORD_SCREEN,
  HELP_AND_SUPPORT_SCREEN
} from '../constants/routes';
import WelcomeScreen from '../screens/welcome';
import LoginScreen from '../screens/loginScreen';
import RegistrationScreen from '../screens/registrationScreen';
import TestScreen from '../screens/testScreen';
import BusinessProfileScreen from '../screens/businessProfileScreen';
import PasswordScreen from '../screens/changePasswordScreen';
import ProfileScreen from '../screens/profileScreen';
import AddJobScreen from '../screens/addJobScreen';
import ResetPasswordScreen from '../screens/resetPasswordScreen';
import HelpAndSupportScreen from '../screens/helpAndSupportScreen';

const OnBoardkNavigator = () => {
  const Stack = createNativeStackNavigator();

  return (
    <Stack.Navigator
      screenOptions={{headerShown: false}}
      initialRouteName={WELCOME_SCREEN}>
      <Stack.Screen name={PROFILE_SCREEN} component={ProfileScreen} />
      <Stack.Screen
        name={BUSINESS_PROFILE_SCREEN}
        component={BusinessProfileScreen}
      />
      <Stack.Screen name={CHANGE_PASSWORD_SCREEN} component={PasswordScreen} />
      <Stack.Screen name={WELCOME_SCREEN} component={WelcomeScreen} />
      <Stack.Screen name={LOGIN_SCREEN} component={LoginScreen} />
      <Stack.Screen name={RESET_PASSWORD_SCREEN} component={ResetPasswordScreen} />
      <Stack.Screen name={HELP_AND_SUPPORT_SCREEN} component={HelpAndSupportScreen} />
      <Stack.Screen name={REGISTRATION_SCREEN} component={RegistrationScreen} />
      <Stack.Screen name={TEST_SCREEN} component={TestScreen} />
      <Stack.Screen name={ADD_JOB_SCREEN} component={AddJobScreen} />
    </Stack.Navigator>
  );
};

export default OnBoardkNavigator;
