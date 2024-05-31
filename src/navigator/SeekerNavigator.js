import React from 'react';

import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {
  HOME_SCREEN,
  JOB_DETAILS_SCREEN,
  BUSINESS_PROFILE_SCREEN,
  CHANGE_PASSWORD_SCREEN,
  NOTIFICATION_SCREEN,
  ADD_JOB_SCREEN,
  PAYMENTS,
  QUATATION_SCREEN,
  HELP_AND_SUPPORT_SCREEN,
  RECYCLER_PAYMENT_SCREEN
} from '../constants/routes';
import MyTabs from './BottomNavigator';
import PaymentNavigator from './PaymentNavigator';

import BusinessProfileScreen from '../screens/businessProfileScreen';
import PasswordScreen from '../screens/changePasswordScreen';
import NotificationScreen from '../screens/notificationScreen';
import AddJobScreen from '../screens/addJobScreen';
import JobDetailsScreen from '../screens/jobDetailsScreen';
import QuatationScreen from '../screens/QuatationScreen';
import HelpAndSupportScreen from '../screens/helpAndSupportScreen';
import RecyclerPaymentScreen from '../screens/recyclerPaymentScreen';

const OnBoardkNavigator = () => {
  const Stack = createNativeStackNavigator();

  return (
    <Stack.Navigator
      screenOptions={{headerShown: false}}
      initialRouteName={HOME_SCREEN}>
      <Stack.Screen name={HOME_SCREEN} component={MyTabs} />
      <Stack.Screen
        name={BUSINESS_PROFILE_SCREEN}
        component={BusinessProfileScreen}
      />
      <Stack.Screen name={CHANGE_PASSWORD_SCREEN} component={PasswordScreen} />
      <Stack.Screen name={HELP_AND_SUPPORT_SCREEN} component={HelpAndSupportScreen} />
      <Stack.Screen name={PAYMENTS} component={PaymentNavigator} />
      <Stack.Screen name={RECYCLER_PAYMENT_SCREEN} component={RecyclerPaymentScreen} />
      <Stack.Screen name={NOTIFICATION_SCREEN} component={NotificationScreen} />
      <Stack.Screen name={ADD_JOB_SCREEN} component={AddJobScreen} />
      <Stack.Screen name={JOB_DETAILS_SCREEN} component={JobDetailsScreen} />
      <Stack.Screen name={QUATATION_SCREEN} component={QuatationScreen} />
    </Stack.Navigator>
  );
};

export default OnBoardkNavigator;
