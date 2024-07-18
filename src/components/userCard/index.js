import {useState} from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {Avatar} from 'react-native-paper';
import MaterialIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import FeatherIcon from 'react-native-vector-icons/Feather';
import get from 'lodash/get';
import assign from 'lodash/assign';

import {StatusTag, getUserTag} from '../../common/statustags';
import ConfirmationModal from '../../common/confirmationModal';
import Overlay from '../../common/overlay';
import UserDetails from '../userDetails';
import {truncateText} from '../../utilities/helpers';

export const Action = ({title, extraClass, onClick}) => {
  return (
    <TouchableOpacity
      onPress={onClick}
      className={`basis-1/2  border border-primary rounded-3xl h-8 justify-center items-center ${extraClass}`}>
      <Text className="text-primary">{title}</Text>
    </TouchableOpacity>
  );
};

const UserCard = ({user, onRefresh}) => {
  const [confirmationModal, setConfirmationModal] = useState({
    visible: false,
    message: '',
  });

  const [userDetails, setUserDetails] = useState({
    data: {},
    visible: false,
  });

  const toggleUserDetailsModal = (data = {}) => {
    assign(userDetails, {
      data,
      visible: !get(userDetails, 'visible'),
    });
    setUserDetails({...userDetails});
  };

  const toggleConfirmationModal = (message = '', onOk) => {
    assign(confirmationModal, {
      visible: !get(confirmationModal, 'visible'),
      message: message,
      onOk,
    });
    setConfirmationModal({...confirmationModal});
  };

  return (
    <>
      <View className="border border-selectedprimary rounded-lg mt-4 mb-2.5 h-28 px-1 py-1 flex flex-col  overflow-hidden">
        <View className="flex flex-row basis-3/4  h-full p-2">
          <View className="basis-2/12   ">
            <Avatar.Text
              size={35}
              label={get(user, 'name').slice(0, 2).toUpperCase()}
              style={{backgroundColor: '#D2E8D4'}}
            />
          </View>
          <View className="basis-10/12 ">
            <View className="flex-row justify-between">
              <Text className="text-xl text-tertiary">
                {truncateText(get(user, 'name'), 26)}
              </Text>
              <FeatherIcon
                name="eye"
                size={18}
                onPress={() => {
                  toggleUserDetailsModal(user);
                }}
              />
            </View>

            <View className="flex-row items-center space-x-1">
              <MaterialIcon name="email"></MaterialIcon>
              <Text>{get(user, 'email')}</Text>
              <Text>{get(user, 'user_id')}</Text>
            </View>
          </View>
        </View>
        <View className="basis-1/4 h-full flex-row space-x-2 items-center p-2 justify-between">
          {getUserTag(user)}
          <View className="justify-center items-center h-full">
            <StatusTag
              value={
                get(user, 'status.value') === 2 ? -1 : get(user, 'status.value')
              }
              name={get(user, 'status.name')}
            />
          </View>
        </View>
      </View>
      {get(userDetails, 'visible') && (
        <Overlay
          visible={get(userDetails, 'visible')}
          toggle={toggleUserDetailsModal}>
          <UserDetails
            user={get(userDetails, 'data')}
            toggleModal={toggleUserDetailsModal}
            onRefresh={onRefresh}
          />
        </Overlay>
      )}

      {get(confirmationModal, 'visible') && (
        <ConfirmationModal
          cancelHanlder={toggleConfirmationModal}
          closeHandler={toggleConfirmationModal}
          isVisible={confirmationModal}
          onPressOk={get(confirmationModal, 'onOk')}
          footerShow>
          <Text>{get(confirmationModal, 'message')}</Text>
        </ConfirmationModal>
      )}
    </>
  );
};

export default UserCard;
