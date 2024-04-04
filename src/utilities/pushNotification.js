import messaging from '@react-native-firebase/messaging';
import {PermissionsAndroid, Platform} from 'react-native';
import get from 'lodash/get';

import {showMessage} from './helpers';
import {navigate} from './rootNavigation';

import {HOME_SCREEN} from '../constants/routes';
import {
  NEW_USER_ONBOARD,
  APPLIED_FOR_JOB,
  DELCINE_JOB,
  MARK_JOB_STARTED,
  MARK_JOB_ENDED,
  NEW_JOB_ADDED,
} from '../constants';
import {JOB_DETAILS_SCREEN, NOTIFICATION_SCREEN} from '../constants/routes';
import instance from '../remote/axios';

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

    if (granted) {
      return true;
    }
  } catch (error) {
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

const markReadNotification=(id)=>{
  instance.post('/mark-seen', {notification_ids : [id]})
  .then(() => {
  })
  .catch(error => {
    console.error('Error:', error);
  });
}

const notificationNavigation = (type, id) => {
  navigate(HOME_SCREEN, {screen: 'Users'});
};

export const notificationListner = () => {
  messaging().setBackgroundMessageHandler(async remoteMessage => {
    const data = get(remoteMessage, 'data');
    console.log('check dat->',data)
    notificationNavigation();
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

export const notificationRedirect = (
  item,
  navigation,
) => {
  const type = get(item, 'notification.data.notification_type');
  console.log('check type value-->', type);
  switch (type) {
    case NEW_USER_ONBOARD:
      navigation.navigate(HOME_SCREEN, {
        screen: 'Users',
      });
      console.log('otside seen-->', item);
      if (!get(item, 'seen')) {
        console.log('in seen');
        markReadNotification(get(item, 'id'));
      }
      break;
    case APPLIED_FOR_JOB:
    case DELCINE_JOB:
    case MARK_JOB_STARTED:
    case MARK_JOB_ENDED:
    case NEW_JOB_ADDED:
      navigation.navigate(JOB_DETAILS_SCREEN, {
        navigation: navigation,
        jobId: get(item, 'notification.data.job_id'),
        onBack: NOTIFICATION_SCREEN,
      });
      if (!get(item, 'seen')) {
        markReadNotification(get(item, 'id'));
      }
      break
  }
};
