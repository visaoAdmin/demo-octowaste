import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {
  HOME_SCREEN,
  BUSINESS_PROFILE_SCREEN,
  CHANGE_PASSWORD_SCREEN,
  NOTIFICATION_SCREEN,
  ADD_JOB_SCREEN,
  JOB_DETAILS_SCREEN,
  JOB_SCHEDULE_SCREEN,
  HELP_AND_SUPPORT_SCREEN
} from '../constants/routes';
import BusinessProfileScreen from '../screens/businessProfileScreen';
import PasswordScreen from '../screens/changePasswordScreen';
import NotificationScreen from '../screens/notificationScreen';
import AddJobScreen from '../screens/addJobScreen';
import JobDetailsScreen from '../screens/jobDetailsScreen';
import AdminTabs from './adminTabs';
import JobScheduleScreen from '../screens/jobScheduleScreen';
import HelpAndSupportScreen from '../screens/helpAndSupportScreen';

const AdminNavigator = () => {
  const Stack = createNativeStackNavigator();

  return (
    <Stack.Navigator
      screenOptions={{headerShown: false}}
      initialRouteName={HOME_SCREEN}>
      <Stack.Screen name={HOME_SCREEN} component={AdminTabs} />
      <Stack.Screen
        name={BUSINESS_PROFILE_SCREEN}
        component={BusinessProfileScreen}
      />
      <Stack.Screen name={CHANGE_PASSWORD_SCREEN} component={PasswordScreen} />
      <Stack.Screen name={HELP_AND_SUPPORT_SCREEN} component={HelpAndSupportScreen} />
      <Stack.Screen name={NOTIFICATION_SCREEN} component={NotificationScreen} />
      <Stack.Screen name={ADD_JOB_SCREEN} component={AddJobScreen} />
      <Stack.Screen name={JOB_DETAILS_SCREEN} component={JobDetailsScreen} />
      <Stack.Screen name={JOB_SCHEDULE_SCREEN} component={JobScheduleScreen} />
    </Stack.Navigator>
  );
};

export default AdminNavigator;
