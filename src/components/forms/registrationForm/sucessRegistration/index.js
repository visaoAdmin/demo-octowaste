import React, {useState} from 'react';
import {View, Text, Image} from 'react-native';
import Modal from 'react-native-modal';
import ButtonPrimary from '../../../../common/buttonPrimary';
import userImage from '../../../../../assets/images/user.png';


const SuccessRegistration = () => {
  const [visible, setVisible] = useState(false);
  return (
    <View>
      <ButtonPrimary
        title="Open Modal"
        onClick={() => {
          setVisible(true);
        }}
      />
      <Modal
        isVisible={visible}
        animationIn="slideInUp"
        animationOut="slideOutDown"
        backdropOpacity={0.5}
        onBackdropPress={() => {
          setVisible(false);
        }}
        className=" m-0 justify-end p-0 ">
        <View className="flex, flex-Col rounded-t-3xl bg-white h-72">
          <View className=" basis-9/12  flex justify-center align-middle items-center">
            <Image source={userImage} resizeMode="cover" />
            <Text className="text-lg text-darkprimary font-medium">
              Profile Submitted
            </Text>
            <Text className="text-sm">Your profile is under review.</Text>
            <Text className="text-sm">Please check back in sometime.</Text>
          </View>
          <View className="basis-3/12 mx-5 mt-2">
            <ButtonPrimary title="Done" type="primary" />
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default SuccessRegistration;
