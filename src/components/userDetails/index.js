import {useState} from 'react';
import {useDispatch} from 'react-redux';
import {View, Text} from 'react-native';
import {Avatar} from 'react-native-paper';
import MaterialIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import OctIcon from 'react-native-vector-icons/Octicons';
import get from 'lodash/get';

import ButtonPrimary from '../../common/buttonPrimary';
import {updateUserStatus} from '../../redux/actions/userAction';
import Loader from '../../common/Loader';

const UserDetails = ({user, toggleModal, onRefresh}) => {
  const dispatch = useDispatch();

  const [loading, setLoading] = useState(false);

  const onUpdateUserStatus = status => {
    const payload = {
      uuid: get(user, 'id'),
      status,
    };
    setLoading(true);
    dispatch(updateUserStatus(payload))
      .then(() => {
        toggleModal();
        onRefresh();
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  };

  return (
    <>
      <Loader loading={loading} />
      <View className="flex-row">
        <View className=" basis-1/4 items-center">
          <Avatar.Text
            size={35}
            label={get(user, 'name').slice(0, 2).toUpperCase()}
          />
        </View>
        <View className=" basis-3/4 space-y-1">
          <Text className="text-2xl text-textprimary">{get(user, 'name')}</Text>
          <View className="flex-row items-center space-x-1">
            <MaterialIcon name="email"></MaterialIcon>
            <Text>{get(user, 'email')}</Text>
          </View>
          <View className="flex-row items-center space-x-1">
            <MaterialIcon name="phone"></MaterialIcon>
            <Text>{get(user, 'phone')}</Text>
          </View>
          <View className="flex-row items-center space-x-1">
            <OctIcon name="organization"></OctIcon>
            <Text>Visao</Text>
          </View>
        </View>
        <Text>user details-</Text>
      </View>
      <View className="flex-row p-2 justify-between w-full space-x-3">
        {get(user, 'status.value') !== -1 && (
          <View className="w-full flex-1 h-full">
            <ButtonPrimary
              title="Reject"
              type="secondary"
              onClick={() => onUpdateUserStatus(-1)}
            />
          </View>
        )}
        {get(user, 'status.value') !== 1 && (
          <View className="w-full flex-1 h-full">
            <ButtonPrimary
              title="Accept"
              type="primary"
              onClick={() => onUpdateUserStatus(1)}
            />
          </View>
        )}
      </View>
    </>
  );
};

export default UserDetails;
