import Modal from 'react-native-modal';
import {
  View,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import Toast from 'react-native-toast-message';

const {height: windowHeight} = Dimensions.get('window');

const Overlay = ({children, visible, toggle, footer}) => {
  return (
    <Modal transparent visible={visible} className="m-0 ">
      <View className="flex-1  bg-overlaybackground bg-opacity-50 justify-end items-center">
        <View
          className="bg-white w-full rounded-t-3xl"
          style={styles.modalBody}>
          <View className="justify-center items-center p-4">
            <TouchableOpacity onPress={toggle} className="px-8 py-2">
              <View className="w-8 h-1 rounded-full bg-textprimary" />
            </TouchableOpacity>
          </View>
          <View className="py-2 ">
            <ScrollView className="px-4 basis-3/4">{children}</ScrollView>
          </View>

          {footer && (
            <View className="h-20 bottom-0 w-full justify-center items-center px-6 border border-selectedprimary">
              {footer}
            </View>
          )}
        </View>
      </View>
      <Toast />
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
