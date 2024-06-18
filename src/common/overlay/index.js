import Modal from 'react-native-modal';
import {
  View,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  ScrollView,
  SafeAreaView
} from 'react-native';
import ToastComponent from '../Toast';

const {height: windowHeight} = Dimensions.get('window');

const Overlay = ({children, visible, toggle, footer, scrollViewRef=null}) => {
  return (
    <Modal
      onBackdropPress={toggle}
      transparent
      visible={visible}
      avoidKeyboard={true}
      className="m-0  bg-overlaybackground bg-opacity-50 justify-end items-center w-full">
        <SafeAreaView className="w-full ">
      <View
        className=" w-full bg-white rounded-t-3xl"
        style={[styles.modalBody]}>
        <View className="justify-center items-center p-4">
          <TouchableOpacity onPress={toggle} className="px-8 py-2">
            <View className="w-8 h-1 rounded-full bg-textprimary" />
          </TouchableOpacity>
        </View>
        <ScrollView keyboardShouldPersistTaps = 'always' ref={scrollViewRef}>
          <View className="px-4">{children}</View>
          {footer && (
            <View className="h-20 bottom-0 w-full justify-center items-center px-6 border border-selectedprimary">
              {footer}
            </View>
          )}
        </ScrollView>
      </View>
      </SafeAreaView>
      <ToastComponent />
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalBody: {
    minHeight: 250,
    maxHeight: windowHeight * 0.9,
  },
});
export default Overlay;
