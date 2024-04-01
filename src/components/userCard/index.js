import {View, Text, TouchableOpacity} from 'react-native';
import get from 'lodash/get';
import assign from 'lodash/assign';
import OvalIcon from '../../../assets/icons/common/oval.svg';
import StatusTag from '../../common/statustags';
import {Avatar} from 'react-native-paper';

import Icon from 'react-native-vector-icons/Entypo';
import BottomModal from '../../common/bottomModal';
import {useState} from 'react';
import ConfirmationModal from '../../common/confirmationModal';

export const Action = ({title, extraClass, onClick}) => {
  return (
    <TouchableOpacity
      onPress={onClick}
      className={`basis-1/2  border border-primary rounded-3xl h-8 justify-center items-center ${extraClass}`}>
      <Text className="text-primary">{title}</Text>
    </TouchableOpacity>
  );
};

const UserCard = ({user}) => {
  const [actionModal, setActionModal] = useState({
    visible: false,
    data: {},
  });

  const [confirmationModal, setConfirmationModal] = useState({
    visible: false,
    message: '',
  });

  const toggleActionModal = (data = {}) => {
    assign(actionModal, {
      data: data,
      visible: !get(actionModal, 'visible'),
    });
    setActionModal({...actionModal});
  };

  const toggleConfirmationModal = (message = '', onOk) => {
    assign(confirmationModal, {
      visible: !get(confirmationModal, 'visible'),
      message: message,
      onOk,
    });
    setConfirmationModal({...confirmationModal});
  };

  const onReject = () => {
    console.log('on reject ->');
  };

  const onSuccess = () => {
    console.log('onsucess ');
  };

  return (
    <>
      <View className="border border-selectedprimary rounded-lg mt-4 mb-2.5 h-44 flex flex-col">
        <View className="basis-3/12 items-center  flex flex-row ">
          <View className="flex flex-row items-center basis-4/5 pl-4  ">
            <OvalIcon />
            <Text className="text-xs text-label font-semibold">
              {' '}
              {get(user, 'created_at_formatted')}
            </Text>
          </View>
          <View className="basis-1/5  ml-8">
            <Icon
              name="dots-three-vertical"
              size={24}
              onPress={() => {
                toggleActionModal(user);
              }}
            />
          </View>
        </View>
        <View className="basis-9/12 flex-row ">
          <View className=" basis-4/12 flex-col">
            <View className=" basis-3/4 items-center justify-center">
              <Avatar.Text
                size={70}
                label={get(user, 'name').slice(0, 2).toUpperCase()}
              />
            </View>
            <View className="justify-center items-center">
              <StatusTag type="pending" />
            </View>
          </View>
          <View className=" basis-8/12 items-center p-2 rounded-lg  ">
            <View className="bg-selectedprimary h-full w-full rounded-lg justify-center">
              <View className="p-2">
                <Text>Name : {get(user, 'name')}</Text>
                <Text>Email : {get(user, 'email')}</Text>
                <Text>Phone : {get(user, 'phone')}</Text>
                <Text>Role : {get(user, 'role.name')}</Text>
              </View>
            </View>
          </View>

        </View>
      </View>
      {get(actionModal, 'visible') && (
        <BottomModal
          isVisible={get(actionModal, 'visible')}
          onBackdropPress={toggleActionModal}>
          <TouchableOpacity
            className="flex-row py-3.5 item-center border-2 border-y-zinc-500 rounded-lg mb-2.5 px-2.5"
            onPress={() => {
              toggleConfirmationModal(
                'Are you sure you want to accept this request',
                onSuccess,
              );
            }}>
            <Text>Accept</Text>
          </TouchableOpacity>
          <TouchableOpacity
            className="flex-row py-3.5 item-center border-2 border-y-zinc-500 rounded-lg mb-2.5 px-2.5"
            onPress={() => {
              toggleConfirmationModal(
                'Are you sure you want to reejct this request',
                onReject,
              );
            }}>
            <Text>Reject</Text>
          </TouchableOpacity>
        </BottomModal>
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
