import React from 'react';

import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {PAYMENT_LIST, PAYMENTS_ADD_CARD} from '../constants/routes';

import PaymentScreen from '../screens/paymentScreen';
import AddCardScreen from '../screens/paymentScreen/addCardScreen';

const PaymentNavigator = () => {
  const Stack = createNativeStackNavigator();

  return (
    <Stack.Navigator
      screenOptions={{headerShown: false}}
      initialRouteName={PAYMENT_LIST}>
      <Stack.Screen name={PAYMENT_LIST} component={PaymentScreen} />
      <Stack.Screen name={PAYMENTS_ADD_CARD} component={AddCardScreen} />
    </Stack.Navigator>
  );
};

export default PaymentNavigator;
