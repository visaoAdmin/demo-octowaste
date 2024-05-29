import {useEffect, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {View, Text, TouchableOpacity} from 'react-native';
import get from 'lodash/get';
import round from 'lodash/round'
import moment from 'moment';
import {Badge} from 'react-native-paper';
import {useIsFocused} from '@react-navigation/native';
import Popover from 'react-native-popover-view';

import DateRangePicker from '../../common/dateRangePicker';
import OvalIcon from '../../../assets/icons/common/oval.svg';
import BellIcon from '../../../assets/common/bell.svg';
import CalendarIcon from '../../../assets/icons/tabicons/calendar.svg';
import InfoIcon from '../../../assets/common/info.svg';
import {HOME_SCREEN, NOTIFICATION_SCREEN} from '../../constants/routes';
import Loader from '../../common/Loader';
import {subscribeFcmToken} from '../../redux/actions/authAction';
import {
  requestUserPermission,
  notificationListner,
} from '../../utilities/pushNotification';
import {fetchDashBoardStats} from '../../redux/actions/authAction';
import {getStatusArr} from '../../utilities/dashboard';
import {getFontSize} from '../../utilities/helpers';
import EntypoIcon from 'react-native-vector-icons/Entypo';
import {COLOR_PRIMARY} from '../../styles/style-constants';

const StatsCard = ({icon, title, value, prefix, onClickCard, infoText}) => {
  return (
    <TouchableOpacity
      onPress={onClickCard}
      className="flex-1 rounded bg-selectedprimary ml-2 mr-2 p-2 justify-around">
      <View className="flex flex-row justify-between">
        {icon ? icon : <InfoIcon />}
        <Popover
          from={(sourceRef, showPopover) => (
            <TouchableOpacity
              className=" pl-4 pb-4 "
              onPress={showPopover}>
              <EntypoIcon
                name={'info-with-circle'}
                size={20}
                style={{color: COLOR_PRIMARY}}
              />
            </TouchableOpacity>
          )}>
          <View className="p-2">
            <Text className="text-base text-black">{infoText}</Text>
          </View>
        </Popover>
      </View>

      <Text
        className={`${getFontSize(value)}	text-label font-bold text-ellipsis`}
        numberOfLines={2}>
        {prefix}
        {value ? value : 0}
      </Text>
      <Text className="text-sm font-medium">{title}</Text>
    </TouchableOpacity>
  );
};

const DashboardScreen = ({navigation}) => {
  const dispatch = useDispatch();
  const isFocused = useIsFocused();
  const user = useSelector(state => get(state, 'user.user'));
  const [statistics, setStatistics] = useState({
    data: null,
    filter: {
      start_date: moment().startOf('month').format('YYYY-MM-DD'),
      end_date: moment().endOf('month').format('YYYY-MM-DD'),
    },
  });

  const [loader, setLoader] = useState(false);

  const getDashBoardStats = (filter = {}) => {
    setLoader(true);
    dispatch(fetchDashBoardStats(filter))
      .then(result => {
        setStatistics({
          data: result,
          filter,
        });
        setLoader(false);
      })
      .catch(() => {
        setLoader(false);
      });
  };

  const listeinNotification = async () => {
    const token = await requestUserPermission();
    if (token) {
      dispatch(subscribeFcmToken(token))
        .then(() => {})
        .catch(() => {});
      notificationListner();
    }
  };

  const onSelectDate = date => {
    const dates = {
      start_date: get(date, 'start'),
      end_date: get(date, 'end'),
    };
    getDashBoardStats({...get(statistics, 'filter'), ...dates});
  };

  const onClickCard = (redirect, params = {}) => {
    navigation.navigate(HOME_SCREEN, {
      screen: redirect,
      params: {...get(statistics, 'filter'), ...params},
    });
  };

  useEffect(() => {
    if (isFocused) {
      listeinNotification();
      getDashBoardStats(get(statistics, 'filter'));
    }
  }, [isFocused]);

  const statsArr = getStatusArr(get(user, 'role.value'));

  return (
    <View className="bg-white flex flex-1">
      <Loader loading={loader} />

      <View className="basis-1/12 flex-row justify-between items-center px-5">
        <Text className="text-2xl text-label">Home</Text>
        <TouchableOpacity
          onPress={() => {
            navigation.navigate(NOTIFICATION_SCREEN);
          }}
          className="relative  w-14 h-10 items-end  justify-center ">
          <>
            {get(statistics, `data.notification_counts`) > 0 && (
              <Badge size={16} className="absolute -top-0.5 -right-1 z-10">
                {get(statistics, `data.notification_counts`)}
              </Badge>
            )}

            <BellIcon />
          </>
        </TouchableOpacity>
      </View>
      <View className="basis-1/12 justify-center">
        <View className="flex flex-row items-center basis-2/3  px-5 space-x-4 ">
          <DateRangePicker
            label={
              <View className="flex-row item-center justify-center">
                <View className=" pt-1">
                  <OvalIcon height={14} width={14} />
                </View>

                <Text className="text-sm text-label font-semibold mb-2">
                  {` ${moment(
                    get(statistics, 'filter.start_date'),
                    'YYYY-MM-DD',
                  ).format('DD-MM-YYYY')} -  ${moment(
                    get(statistics, 'filter.end_date'),
                    'YYYY-MM-DD',
                  ).format('DD-MM-YYYY')}`}
                </Text>
                <View className="pt-1 ml-1">
                  <CalendarIcon height={14} width={14} />
                </View>
              </View>
            }
            onSelectDate={onSelectDate}
            statistics={statistics}
          />
        </View>
      </View>
      <View className="basis-11/12 flex flex-col mt-20 ">
        <View className="flex flex-row basis-3/12 p-3">
          <StatsCard
            icon={get(statsArr, `0.icon`)}
            title={get(statsArr, `0.label`)}
            prefix={get(statsArr, `0.prefix`)}
            value={get(statistics, `data.${get(statsArr, `0.key`)}`)}
            onClickCard={() =>
              onClickCard(
                get(statsArr, `0.redirect`),
                get(statsArr, `0.filter`),
              )
            }
            infoText={get(statsArr, `0.infoText`)}
          />
          <StatsCard
            icon={get(statsArr, `1.icon`)}
            title={get(statsArr, `1.label`)}
            prefix={get(statsArr, `1.prefix`)}
            value={round(get(statistics, `data.${get(statsArr, `1.key`)}`),2)}
            onClickCard={() =>
              onClickCard(
                get(statsArr, `1.redirect`),
                get(statsArr, `1.filter`),
              )
            }
            infoText={get(statsArr, `1.infoText`)}
          />
        </View>
        <View className="flex flex-row basis-3/12 p-3">
          <StatsCard
            icon={get(statsArr, `2.icon`)}
            title={get(statsArr, `2.label`)}
            prefix={get(statsArr, `2.prefix`)}
            value={get(statistics, `data.${get(statsArr, `2.key`)}`)}
            onClickCard={() =>
              onClickCard(
                get(statsArr, `2.redirect`),
                get(statsArr, `2.filter`),
              )
            }
            infoText={get(statsArr, `2.infoText`)}
          />
          <StatsCard
            icon={get(statsArr, `3.icon`)}
            title={get(statsArr, `3.label`)}
            prefix={get(statsArr, `3.prefix`)}
            value={get(statistics, `data.${get(statsArr, `3.key`)}`)}
            onClickCard={() =>
              onClickCard(
                get(statsArr, `3.redirect`),
                get(statsArr, `3.filter`),
              )
            }
            infoText={get(statsArr, `3.infoText`)}
          />
        </View>
      </View>
    </View>
  );
};

export default DashboardScreen;
