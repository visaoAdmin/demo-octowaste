import {useEffect, useState} from 'react';
import {View, Text, FlatList, TouchableOpacity} from 'react-native';
import {List} from 'react-native-paper';
import {useDispatch} from 'react-redux';
import {SegmentedButtons} from 'react-native-paper';
import get from 'lodash/get';
import isNull from 'lodash/isNull';
import assign from 'lodash/assign';
import BackArrow from '../../../assets/common/backArrow.svg';
import ChevronRightArrow from '../../../assets/common/chevron_right.svg';
import NotificationIcon from '../../../assets/common/notification.svg';
import {
  fetchNotifications,
  markReadNotification,
} from '../../redux/actions/authAction';
import Loader from '../../common/Loader';
import style from './styles';
import {notificationRedirect} from '../../utilities/pushNotification';

const Filters = [
  {
    value: null,
    label: 'All',
    showSelectedCheck: true,
  },
  {
    value: 0,
    label: 'Unread',
    showSelectedCheck: true,
  },
  {value: 1, label: 'Read', showSelectedCheck: true},
];

const NotificationScreen = ({navigation}) => {
  const dispatch = useDispatch();
  const [notifications, setNotifications] = useState({
    data: [],
    pagination: {per_page: 20, current_page: 1},
    seen: null,
  });
  const [loading, setLoading] = useState(false);

  const getNotification = (page = 1, seen = null) => {
    setLoading(true);
    const params = {
      page,
      limit: get(notifications, 'pagination.per_page'),
    };
    if (!isNull(seen)) {
      assign(params, {
        seen,
      });
    }
    dispatch(fetchNotifications(params))
      .then(result => {
        setNotifications({
          data: 
          page === 1
            ? get(result, 'data')
            : [...get(notifications, 'data'), ...get(result, 'data')],
          pagination: get(result, 'meta.pagination'),
          seen,
        });
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  };

  const onMarkReadNotification = id => {
    setLoading(true);
    dispatch(markReadNotification({notification_ids: [id]}))
      .then(() => {
        getNotification(1);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  };

  const onClickNotification = item => {
    notificationRedirect(item, navigation, onMarkReadNotification);
  };

  useEffect(() => {
    getNotification(1);
  }, []);

  return (
    <View className="bg-white flex flex-1">
      <Loader loading={loading} />
      <View className="basis-1/12 flex-row items-center px-3">
        <TouchableOpacity
          onPress={() => {
            navigation.goBack();
          }}>
          <BackArrow />
        </TouchableOpacity>
        <Text className="ml-2 text-2xl text-label">Notification</Text>
      </View>

      <View className="basis-1/12 flex-row items-center px-3">
        <SegmentedButtons
          value={get(notifications, 'seen')}
          onValueChange={val => {
            getNotification(1, val);
          }}
          buttons={Filters}
        />
      </View>

      <View className="basis-10/12 flex flex-col pt-2">
        {get(notifications, 'data', []).length > 0 ? (
          <FlatList
            data={get(notifications, 'data', [])}
            keyExtractor={item => get(item, 'id')}
            onEndReachedThreshold={0.3}
            onEndReached={() => {
              if (
                get(notifications, 'pagination.current_page') <
                get(notifications, 'pagination.total_pages')
              ) {
                getNotification(
                  get(notifications, 'pagination.current_page') + 1,
                  get(notifications, 'seen'),
                );
              }
            }}
            renderItem={({item, index}) => (
              <List.Item
                onPress={() => onClickNotification(item)}
                key={index}
                title={get(item, 'notification.notification.title')}
                titleStyle={style.listTitle}
                descriptionStyle={style.listDescriptiom}
                description={() => (
                  <View className="mt-2">
                    <Text>{get(item, 'notification.notification.body')}</Text>
                  </View>
                )}
                className={`${
                  !get(item, 'seen') ? 'bg-backgroundprimary' : 'bg-white'
                } py-2 pl-4 pr-6 border-b	border-selectedprimary `}
                right={() => <ChevronRightArrow />}
              />
            )}
          />
        ) : (
          <View className=" h-full justify-center items-center space-y-5">
            <View className="justify-center items-center">
              <NotificationIcon />
            </View>
            <View className="justify-center items-center w-48 ">
              <Text className="text-xl text-tertiary">
                No Notiifcation here
              </Text>
              <Text className="text-center">
                There is no notification to show right now{' '}
              </Text>
              <Text></Text>
            </View>
          </View>
        )}
      </View>
    </View>
  );
};

export default NotificationScreen;
