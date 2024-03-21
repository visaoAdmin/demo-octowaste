import React from 'react';

import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {WELCOME_SCREEN,LOGIN_SCREEN,REGISTRATION_SCREEN} from '../constants/routes';
import WelcomeScreen from '../screens/welcome';
import LoginScreen from '../screens/loginScreen';
import RegistrationScreen from '../screens/registrationScreen';

const OnBoardkNavigator = () => {
  const Stack = createNativeStackNavigator();

  return (
    <Stack.Navigator screenOptions={{headerShown: false}} initialRouteName={WELCOME_SCREEN}>
      <Stack.Screen name={WELCOME_SCREEN} component={WelcomeScreen} />
      <Stack.Screen name={LOGIN_SCREEN} component={LoginScreen} />
      <Stack.Screen name={REGISTRATION_SCREEN} component={RegistrationScreen} />
    </Stack.Navigator>
  );
};

export default OnBoardkNavigator;
