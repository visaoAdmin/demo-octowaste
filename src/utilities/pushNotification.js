import messaging from '@react-native-firebase/messaging';
import {PermissionsAndroid, Platform} from 'react-native';
import get from 'lodash/get';
import {navigate} from './rootNavigation';
import {showMessage} from './helpers';
import {HOME_SCREEN} from '../constants/routes';
import {
  NEW_USER_ONBOARD,
  APPLIED_FOR_JOB,
  DELCINE_JOB,
  MARK_JOB_STARTED,
  MARK_JOB_ENDED,
  NEW_JOB_ADDED,
  NEW_QUOTE_ARRIVED,
  QUOTE_ACCEPTED,
  QUOTE_REJECTED,
  QUOTE_UPDATED
} from '../constants';
import {JOB_DETAILS_SCREEN, QUATATION_SCREEN} from '../constants/routes';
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
    notificationEnabled = await IOSPermission(getFMCToken, isHomeScreen);
  } else {
    notificationEnabled = await AndroidPermission(getFMCToken, isHomeScreen);
  }
  
  if (notificationEnabled) {
    console.log('before message token');
    try {
      return await messaging().getToken();
    } catch (e) {
      console.log('Error======>', e);
    }
  }

  return undefined;
}

const markReadNotification = id => {
  if(!id) return
  instance
    .put('/notifications/mark-seen', {notification_ids: [id]})
    .then(() => {})
    .catch(error => {
      console.error('Error:', error);
    });
};


export const notificationListner = () => {
  messaging().setBackgroundMessageHandler(async remoteMessage => {
    const data = get(remoteMessage, 'data');
    notificationNavigationRedirect(
      get(data, 'notification_type'),
      parseInt(get(data, 'notification_id')),
      get(data, 'job_id'),
    );
  });

  messaging().onMessage(async remoteMessage => {
    showMessage(
      get(remoteMessage, 'notification.title'),
      'info',
      'top',
      4000,
      get(remoteMessage, 'notification.body'),
    );
  });
};

const notificationNavigationRedirect = (type, id, jobId) => {
  switch (type) {
    case NEW_USER_ONBOARD:
      navigate(HOME_SCREEN, {
        screen: 'Users',
      });

      markReadNotification(id);

      break;
    case APPLIED_FOR_JOB:
    case DELCINE_JOB:
    case MARK_JOB_STARTED:
    case MARK_JOB_ENDED:
    case NEW_JOB_ADDED:
      navigate(JOB_DETAILS_SCREEN, {
        jobId: jobId,
      });
      markReadNotification(id);
      break;
    case NEW_QUOTE_ARRIVED:
    case QUOTE_REJECTED:
    case QUOTE_ACCEPTED:
    case QUOTE_UPDATED:
      navigate(QUATATION_SCREEN, {
        jobId: jobId,
      });
      markReadNotification(id);
  }
};

export const notificationRedirect = item => {
  const type = get(item, 'notification.data.notification_type');
  notificationNavigationRedirect(
    type,
    get(item, 'id'),
    get(item, 'notification.data.job_id'),
  );
};
