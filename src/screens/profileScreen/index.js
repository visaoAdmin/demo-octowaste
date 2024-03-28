import {useState, useEffect} from 'react';
import {useDispatch} from 'react-redux';
import {View, Text, Image, TouchableOpacity} from 'react-native';
import map from 'lodash/map';
import get from 'lodash/get';

import Avatar from '../../../assets/images/Avatars.png';
import ButtonPrimary from '../../common/buttonPrimary';
import UserIcon from '../../../assets/common/user.svg';
import LockIcon from '../../../assets/common/lock.svg';
import PrivacyIcon from '../../../assets/common/privacy.svg';
import HelpIcon from '../../../assets/common/help.svg';
import RightArrowIcon from '../../../assets/common/rightArrow.svg';
import {getUserProfile} from '../../redux/actions/userAction';
import {useIsFocused} from '@react-navigation/native';
import Loader from '../../common/Loader';
import { USER_LOGGED_OUT } from '../../constants/actions';

import {
  BUSINESS_PROFILE_SCREEN,
  CHANGE_PASSWORD_SCREEN,
} from '../../constants/routes';

import styles from './styles';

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

const ProfileScreen = props => {
  const buttons = [
    {
      text: 'Business Profile',
      icon: <UserIcon width={35} height={35} />,
      redirect: () =>
        props.navigation.navigate(BUSINESS_PROFILE_SCREEN, {
          profile: profile,
        }),
    },
    {
      text: 'Change Password',
      icon: <LockIcon width={35} height={35} />,
      redirect: () => props.navigation.navigate(CHANGE_PASSWORD_SCREEN),
    },
    {
      text: 'Privacy Policy',
      icon: <PrivacyIcon width={35} height={35} />,
      redirect: () => {},
    },
    {
      text: 'Help & Support',
      icon: <HelpIcon width={35} height={35} />,
      redirect: () => {},
    },
  ];
  const dispatch = useDispatch();
  const isFocused = useIsFocused();

  const [loading, setLoading] = useState(false);
  const [profile, setProfile] = useState(null);

  const fetchUserProfile = () => {
    setLoading(true);
    dispatch(getUserProfile())
      .then(result => {
        setProfile(result);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  };

  const onLogout=()=>{
    dispatch({
      type: USER_LOGGED_OUT,
    });
  }

  useEffect(() => {
    isFocused && fetchUserProfile();
  }, [isFocused]);

  return (
    <View className="flex flex-col p-3 h-full space-y-1 bg-white">
      <Loader loading={loading} />
      <View className="basis-10p justify-center">
        <Text className="text-3xl text-tertiary">Profile</Text>
      </View>
      <View className="basis-10p bg-backgroundprimary rounded-3xl  flex-row align-center">
        <View className="basis-1/4  items-center justify-center">
          <Image source={Avatar} resizeMode="cover" />
        </View>
        <View className="basis-3/4  justify-center">
          <Text className="text-lg text-tertiary font-medium">
            {get(profile, 'name')}
          </Text>
          <Text>{get(profile, 'email')}</Text>
        </View>
      </View>
      <View className="basis-3/6 pt-6">
        {map(buttons, button => (
          <ProfileButtons
            icon={get(button, 'icon')}
            text={get(button, 'text')}
            redirect={get(button, 'redirect')}
          />
        ))}
      </View>
      <View className=" justify-center items-center ">
        <View className="w-30">
          <ButtonPrimary
            title="logout"
            type="secondary"
            textStyle={styles.buttonText}
            onClick={onLogout}
          />
        </View>
      </View>
    </View>
  );
};

export default ProfileScreen;
