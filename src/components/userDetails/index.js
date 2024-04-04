import {useState} from 'react';
import {useDispatch} from 'react-redux';
import {View, Text} from 'react-native';
import {Avatar} from 'react-native-paper';
import MaterialIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import OctIcon from 'react-native-vector-icons/Octicons';
import get from 'lodash/get';
import assign from 'lodash/assign';

import ButtonPrimary from '../../common/buttonPrimary';
import {updateUserStatus} from '../../redux/actions/userAction';
import Loader from '../../common/Loader';
import ConfirmationModal from '../../common/confirmationModal';

const UserDetails = ({user, toggleModal, onRefresh}) => {
  const dispatch = useDispatch();

  const [loading, setLoading] = useState(false);

  const [confirmationModal, setConfirmationModal] = useState({
    visible: false,
    message: '',
    onOk: () => {},
    status: undefined,
  });

  const toggleConfirmationModal = (
    message = '',
    onOk = () => {},
    status = undefined,
  ) => {
    assign(confirmationModal, {
      visible: !get(confirmationModal, 'visible'),
      message,
      onOk,
      status,
    });
    setConfirmationModal({...confirmationModal});
  };

  const onUpdateUserStatus = () => {
    const payload = {
      uuid: get(user, 'id'),
      status: get(confirmationModal, 'status'),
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
            style={{backgroundColor: '#D2E8D4'}}
          />
        </View>
        <View className=" basis-3/4 space-y-2 ">
          <View className="space-y-1">
            <Text className="text-2xl text-textprimary">
              {get(user, 'name')}
            </Text>
            <View className="flex-row items-center space-x-1">
              <MaterialIcon name="email"></MaterialIcon>
              <Text>{get(user, 'email')}</Text>
            </View>
            <View className="flex-row items-center space-x-1">
              <MaterialIcon name="phone"></MaterialIcon>
              <Text>{get(user, 'phone')}</Text>
            </View>
          </View>
          <View className="space-y-1">
            <View className="flex-row items-center space-x-1">
              <OctIcon name="organization" size={21}></OctIcon>
              <Text className="text-lg text-label">
                {get(user, 'organisation.name')}
              </Text>
            </View>

            <View className="flex-row basis-1/2 ">
              <Text className="text-sm text-label">ABN : </Text>
              <Text className="text-sm text-tertiary">
                {' '}
                {get(user, 'organisation.abn')}
              </Text>
            </View>
            <View className="flex-row basis-1/2">
              <Text className="text-sm text-label">Trade no. : </Text>
              <Text className="text-sm text-tertiary">
                {' '}
                {get(user, 'organisation.trade_number')}
              </Text>
            </View>

            {get(user, 'organisation.bsb') && (
              <View className="flex-row basis-1/2">
                <Text className="text-sm text-label">Bsb : </Text>
                <Text className="text-sm text-tertiary">
                  {' '}
                  {get(user, 'organisation.bsb')}
                </Text>
              </View>
            )}
            {get(user, 'organisation.account_details') && (
              <View className="flex-row basis-1/2">
                <Text className="text-sm text-label">Account Details : </Text>
                <Text className="text-sm text-tertiary">
                  {' '}
                  {get(user, 'organisation.account_details')}
                </Text>
              </View>
            )}
          </View>
        </View>
      </View>
      <View className="flex-row p-2 justify-between w-full space-x-3 mt-4">
        {get(user, 'status.value') !== -1 && (
          <View className="w-full flex-1 h-full">
            <ButtonPrimary
              title={get(user, 'status.value') === 1 ? 'De-Activate' : 'Reject'}
              type="secondary"
              onClick={() =>
                toggleConfirmationModal(
                  `Are you sure you want to ${
                    get(user, 'status.value') === 1 ? 'De-Activate this User' : 'Reject'
                  } ?`,
                  onUpdateUserStatus,
                  -1,
                )
              }
            />
          </View>
        )}
        {get(user, 'status.value') !== 1 && (
          <View className="w-full flex-1 h-full">
            <ButtonPrimary
              title={get(user, 'status.value') === -1 ? 'Activate' : 'Accept'}
              type="primary"
              onClick={() =>
                toggleConfirmationModal(
                  `Are you sure you want to ${
                    get(user, 'status.value') === -1 ? 'activate' : 'accept'
                  } ?`,
                  onUpdateUserStatus,
                  1,
                )
              }
            />
          </View>
        )}
      </View>
      {get(confirmationModal, 'visible') && (
        <ConfirmationModal
          cancelHanlder={toggleConfirmationModal}
          closeHandler={toggleConfirmationModal}
          isVisible={get(confirmationModal, 'visible')}
          onPressOk={get(confirmationModal, 'onOk')}
          footerShow>
          <Text className="text-label text-base">
            {get(confirmationModal, 'message')}
          </Text>
        </ConfirmationModal>
      )}
    </>
  );
};

export default UserDetails;
