import React from 'react';

import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {WELCOME_SCREEN} from '../constants/routes';
import WelcomeScreen from '../screens/welcome';

const OnBoardkNavigator = () => {
  const Stack = createNativeStackNavigator();

  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name={WELCOME_SCREEN} component={WelcomeScreen} />
    </Stack.Navigator>
  );
};

export default OnBoardkNavigator;
