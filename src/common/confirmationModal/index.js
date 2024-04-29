import * as React from 'react';
import {View, TouchableOpacity} from 'react-native';
import Modal from 'react-native-modal';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import ButtonPrimary from '../buttonPrimary';
import Toast from 'react-native-toast-message';
import ToastComponent from '../Toast';

export default function ConfirmationModal({
  closeHandler,
  isVisible,
  onBackdropPress,
  children,
  footerShow,
  onPressOk,
  labelYes = 'Yes',
  labelNo = 'Cancel',
}) {
  return (
    <Modal
      isVisible={isVisible}
      className="m-4 justify-center"
      onBackdropPress={onBackdropPress}>
      <View className="bg-white min-h-1/4 rounded-xl px-4 overflow-hidden">
        {closeHandler && (
          <TouchableOpacity
            onPress={closeHandler}
            className="absolute top-4 right-4 z-10">
            <Icon name="close" size={20} />
          </TouchableOpacity>
        )}
        <View className="py-5">{children}</View>

        {footerShow && (
          <View className="flex-row justify-end pb-4 px-4 mt-4 space-x-4">
            <View className="flex-1">
              <ButtonPrimary
                title={labelNo}
                type="secondary"
                onClick={closeHandler}
              />
            </View>
            <View className="flex-1">
              <ButtonPrimary
                title={labelYes}
                type="primary"
                onClick={onPressOk}
              />
            </View>

            
          </View>
        )}
      </View>
      <ToastComponent />
    </Modal>
  );
}
