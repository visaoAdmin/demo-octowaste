import {useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import VersionInfo from 'react-native-version-info';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  Linking,
} from 'react-native';
import map from 'lodash/map';
import get from 'lodash/get';
import assign from 'lodash/assign';
import Config from 'react-native-config';

import {
  unSubscribeFcmToken,
  deleteAccount,
} from '../../redux/actions/authAction';
import Avatar from '../../../assets/images/Avatars.png';
import ButtonPrimary from '../../common/buttonPrimary';
import UserIcon from '../../../assets/common/user.svg';
import LockIcon from '../../../assets/common/lock.svg';
import CreditCardIcon from '../../../assets/common/creditCard1.svg';
import HelpIcon from '../../../assets/common/help.svg';
import DollorIcon from '../../../assets/common/dollar.svg';
import RightArrowIcon from '../../../assets/common/rightArrow.svg';
import {USER_LOGGED_OUT} from '../../constants/actions';
import Loader from '../../common/Loader';
import {truncateText} from '../../utilities/helpers';
import ConfirmationModal from '../../common/confirmationModal';

import {
  BUSINESS_PROFILE_SCREEN,
  CHANGE_PASSWORD_SCREEN,
  PAYMENTS,
  HELP_AND_SUPPORT_SCREEN,
  RECYCLER_PAYMENT_SCREEN,
} from '../../constants/routes';

import styles from './styles';
const buttons = (navigation, isSeeker, isRecycler) => {
  const navigationLinks = [
    {
      text: 'Business Profile',
      icon: <UserIcon width={35} height={35} />,
      redirect: () => navigation.navigate(BUSINESS_PROFILE_SCREEN),
    },
    {
      text: 'Change Password',
      icon: <LockIcon width={35} height={35} />,
      redirect: () => navigation.navigate(CHANGE_PASSWORD_SCREEN),
    },
  ];
  if (isSeeker || isRecycler) {
    navigationLinks.push({
      text: 'Manage Cards',
      icon: <CreditCardIcon width={35} height={35} />,
      redirect: () => navigation.navigate(PAYMENTS),
    });
  }
  if (isRecycler || isSeeker) {
    navigationLinks.push({
      text: 'Manage Payments',
      icon: <DollorIcon width={35} height={35} />,
      redirect: () => navigation.navigate(RECYCLER_PAYMENT_SCREEN),
    });
  }
  navigationLinks.push(
    // {
    //   text: 'Privacy Policy',
    //   icon: <PrivacyIcon width={35} height={35} />,
    //   redirect: () => {},
    // },
    {
      text: 'Help & Support',
      icon: <HelpIcon width={35} height={35} />,
      redirect: () => navigation.navigate(HELP_AND_SUPPORT_SCREEN),
    },
  );
  return navigationLinks;
};

const ProfileButtons = ({icon, text, redirect}) => {
  return (
    <TouchableOpacity className="flex-row h-14 my-2" onPress={redirect}>
      <View className="basis-2/12 justify-center">{icon}</View>
      <View className="basis-8/12 justify-center">
        <Text className="text-tertiary text-base font-normal">{text}</Text>
      </View>
      <View className="basis-2/12 justify-center items-end">
        <RightArrowIcon width={35} height={35} />
      </View>
    </TouchableOpacity>
  );
};

const ProfileScreen = ({navigation}) => {
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const user = useSelector(state => get(state, 'user.user'));
  const fcm = useSelector(state => get(state, 'user.fcm_id'));
  const isSeeker = get(user, 'role.value') === 2;
  const isRecycler = get(user, 'role.value') === 3;

  const logout = () => {
    dispatch({
      type: USER_LOGGED_OUT,
    });
  };

  const onLogout = () => {
    if (fcm) {
      setLoading(true);
      dispatch(unSubscribeFcmToken(fcm))
        .then(() => {
          setLoading(false);
          logout();
        })
        .catch(() => {
          setLoading(false);
        });
    } else {
      logout();
    }
  };

  const onDeleteAccount = () => {
    if (fcm) {
      dispatch(unSubscribeFcmToken(fcm));
    }
    dispatch(deleteAccount())
      .then(() => {
        setLoading(false);
        logout();
      })
      .catch(() => {
        setLoading(false);
      });
  };

  const getEnviorment = () => {
    switch (Config.NODE_ENV) {
      case 'development':
        return 'D';
      case 'staging':
        return 'S';
      case 'production':
        return 'P';
    }
  };

  const [confirmationModal, setConfirmationModal] = useState({
    visible: false,
    message: 'Are you sure you want to delete this account ?',
    onOk: onDeleteAccount,
  });

  const toggleConfirmationModal = () => {
    assign(confirmationModal, {
      visible: !get(confirmationModal, 'visible'),
    });
    setConfirmationModal({...confirmationModal});
  };

  return (
    <View className="flex flex-col p-3 h-full space-y-1 bg-white">
      <Loader loading={loading} />
      <View className="basis-1/12 justify-center">
        <Text className="text-3xl text-tertiary">Profile</Text>
      </View>
      <View className="basis-2/12 bg-backgroundprimary rounded-3xl  flex-row align-center">
        <View className="basis-1/4  items-center justify-center">
          <Image source={Avatar} resizeMode="cover" />
        </View>
        <View className="basis-3/4  justify-center">
          <Text className="text-lg text-tertiary font-medium">
            {truncateText(`${get(user, 'name')}`, 22)}
          </Text>
          <Text>{get(user, 'email')}</Text>
          <Text className="font-medium">{get(user, 'role.name')}</Text>
        </View>
      </View>
      <View className="basis-9/12 pt-6">
        <ScrollView showsVerticalScrollIndicator={false}>
          {map(buttons(navigation, isSeeker, isRecycler), button => (
            <ProfileButtons
              icon={get(button, 'icon')}
              text={get(button, 'text')}
              redirect={get(button, 'redirect')}
            />
          ))}

          <View className="justify-center items-center pt-5">
            <View className="w-30">
              <ButtonPrimary
                title="Logout"
                type="secondary"
                textStyle={styles.buttonText}
                onClick={onLogout}
              />
            </View>
            <View className="py-7">
              <Text className="text-primary">
                {' '}
                Version: {VersionInfo.appVersion} ({VersionInfo.buildVersion}) [
                {`${getEnviorment()}`}]
              </Text>
            </View>
            {get(user, 'role.value') !== 1 && (
              <View className="w-30 pb-7">
                <TouchableOpacity onPress={toggleConfirmationModal}>
                  <Text className="text-red-500 underline">Delete Account</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </ScrollView>
      </View>
      {get(confirmationModal, 'visible') && (
        <ConfirmationModal
          cancelHanlder={toggleConfirmationModal}
          closeHandler={toggleConfirmationModal}
          isVisible={confirmationModal}
          onPressOk={get(confirmationModal, 'onOk')}
          okButtonStyle={{backgroundColor: '#d23232'}}
          labelYes="Yes, Delete"
          footerShow>
          <Text className="text-base font-medium">
            {get(confirmationModal, 'message')}
          </Text>
          <Text className="text-tertiaryLight pt-2">
            Deleting your account will permanently remove all of your
            information (including jobs, saved cards, etc.) from our database.
            Please check your balances before deleting. Contact our support team
            at{' '}
            <Text
              className="text-primary text-sm font-semibold underline"
              onPress={() => Linking.openURL(`mailto:support@octowaste.com`)}>
              support@octowaste.com{' '}
            </Text>{' '}
            for assistance. This action cannot be undone.
          </Text>
        </ConfirmationModal>
      )}
    </View>
  );
};

export default ProfileScreen;
