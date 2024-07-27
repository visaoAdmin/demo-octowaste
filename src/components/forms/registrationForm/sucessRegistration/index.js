import React from 'react';
import {View, Text, Image} from 'react-native';
import Modal from 'react-native-modal';
import ButtonPrimary from '../../../../common/buttonPrimary';
import userImage from '../../../../../assets/images/user.png';
import {WELCOME_SCREEN} from '../../../../constants/routes';
import ToastComponent from '../../../../common/Toast';

const SuccessRegistration = ({
  visible,
  navigation,
  message,
  type,
  setVisible,
}) => {
  return (
    <Modal
      isVisible={visible}
      animationIn="slideInUp"
      animationOut="slideOutDown"
      backdropOpacity={0.5}
      className=" m-0 justify-end p-0 ">
      <View className="flex, flex-Col rounded-t-3xl bg-white h-72 px-6">
        <View className=" basis-9/12  flex justify-center align-middle items-center">
          <Image source={userImage} resizeMode="cover" />
          <Text className="text-lg text-tertiary font-medium">{message}</Text>
          <Text className="text-sm">
            Your profile is currently under review
          </Text>
          <Text className="text-sm text-center break-words">
            We will notify you once the review is complete, which may take up to
            24 hours.
          </Text>
        </View>
        <View className="basis-3/12 mx-5 mt-2">
          <ButtonPrimary
            title="Done"
            type="primary"
            onClick={() =>
              type === 'login'
                ? setVisible(false)
                : navigation.navigate(WELCOME_SCREEN)
            }
          />
        </View>
      </View>
      <ToastComponent />
    </Modal>
  );
};

export default SuccessRegistration;
