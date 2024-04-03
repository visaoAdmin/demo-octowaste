import messaging from '@react-native-firebase/messaging';
import {PermissionsAndroid, Platform} from 'react-native';
import get from 'lodash/get';

import {showMessage} from './helpers';
import {navigate} from './rootNavigation';

import {HOME_SCREEN} from '../constants/routes';

/////Admin
const NEW_USER_ONBOARD = "new-user-onboarded";

/////Seeker
const APPLIED_FOR_JOB = "recycler-applied-job";
const DELCINE_JOB = "recycler-declined-job";
const MARK_JOB_STARTED = "mark-job-started";
const MARK_JOB_ENDED = "mark-job-ended";

///Recycler
const NEW_JOB_ADDED = "new-job-added";

const isIOS = Platform.OS === 'ios';

const IOSPermission = async () => {
  const authStatus = await messaging().requestPermission();
  const enabled =
    authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
    authStatus === messaging.AuthorizationStatus.PROVISIONAL;
  if (enabled) {
    return true;
  }
  return false;
};

const AndroidPermission = async () => {
  try {
    const granted = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
    );
    console.log('granted', granted);
    if (granted) {
      return true;
    }
  } catch (error) {
    console.log('Error', error);
    return false;
  }
};

export async function requestUserPermission(getFMCToken, isHomeScreen) {
  let notificationEnabled = false;
  if (isIOS) {
    notificationEnabled = IOSPermission(getFMCToken, isHomeScreen);
  } else {
    notificationEnabled = AndroidPermission(getFMCToken, isHomeScreen);
  }
  if (notificationEnabled) {
    return await messaging().getToken();
  }

  return undefined;
}

const notificationNavigation = (type, id) => {
  navigate(HOME_SCREEN, {screen: 'Users'});
};

export const notificationListner = () => {
  messaging().setBackgroundMessageHandler(async remoteMessage => {
    const data = get(remoteMessage, 'data');
    console.log('data', remoteMessage, data);
    notificationNavigation()
  });

  messaging().onMessage(async remoteMessage => {
    showMessage(
      get(remoteMessage, 'notification.title'),
      'info',
      'top',
      3000,
      get(remoteMessage, 'notification.body'),
    );
  });
};
