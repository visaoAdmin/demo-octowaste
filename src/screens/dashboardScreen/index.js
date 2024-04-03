import {useEffect} from 'react';
import {useDispatch} from 'react-redux';
import {View, Text, TouchableOpacity} from 'react-native';

import BellIcon from '../../../assets/common/bell.svg';
import InfoIcon from '../../../assets/common/info.svg';
import {NOTIFICATION_SCREEN} from '../../constants/routes';
import {subscribeFcmToken} from '../../redux/actions/authAction';
import {
  requestUserPermission,
  notificationListner,
} from '../../utilities/pushNotification';

const StatsCard = () => {
  return (
    <View className="flex-1 rounded bg-selectedprimary ml-2 mr-2 p-2 justify-around">
      <InfoIcon />
      <Text className="text-3xl	text-label font-bold	">$3000</Text>
      <Text className="text-sm font-medium	">Total Sales</Text>
    </View>
  );
};

const DashboardScreen = ({navigation}) => {
  const dispatch = useDispatch();

  useEffect(async () => {
    const token = await requestUserPermission();
    if (token) {
      dispatch(subscribeFcmToken(token))
        .then(() => {})
        .catch(() => {});
      notificationListner();
    }
  }, []);
  return (
    <View className="bg-white flex flex-1">
      <View className="basis-1/12 flex-row justify-between items-center px-5">
        <Text className="text-2xl text-label">Home</Text>
        <TouchableOpacity
          onPress={() => {
            navigation.navigate(NOTIFICATION_SCREEN);
          }}>
          <BellIcon />
        </TouchableOpacity>
      </View>

      <View className="basis-11/12 flex flex-col ">
        <View className="flex flex-row basis-3/12 p-3">
          <StatsCard />
          <StatsCard />
        </View>
        <View className="flex flex-row basis-3/12 p-3">
          <StatsCard />
          <StatsCard />
        </View>
      </View>
    </View>
  );
};

export default DashboardScreen;
