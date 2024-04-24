import React from 'react';

import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {PAYMENTS, PAYMENTS_ADD_CARD} from '../constants/routes';

import PaymentScreen from '../screens/paymentScreen';
import AddCardScreen from '../screens/paymentScreen/addCardScreen';

const PaymentNavigator = () => {
  const Stack = createNativeStackNavigator();

  return (
    <Stack.Navigator
      screenOptions={{headerShown: false}}
      initialRouteName={PAYMENTS}>
      <Stack.Screen name={PAYMENTS} component={PaymentScreen} />
      <Stack.Screen name={PAYMENTS_ADD_CARD} component={AddCardScreen} />
    </Stack.Navigator>
  );
};

export default PaymentNavigator;
