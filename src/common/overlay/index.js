import Modal from 'react-native-modal';
import {
  Text,
  View,
  StyleSheet,
  ScrollView,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
const {height: windowHeight} = Dimensions.get('window');
import {Provider} from 'react-native-paper';

const Overlay = ({children, visible, toggle,footer}) => {
  return (
    <Provider>
      <Modal transparent visible={visible} className="m-0">
        <View className="flex-1 h-full  bg-overlaybackground bg-opacity-50 justify-end items-center">
          <View
            className="bg-white w-full rounded-t-3xl"
            style={styles.modalBody}>
            <View className="justify-center items-center p-4">
              <TouchableOpacity onPress={toggle} className="px-8 py-2">
                <View className="w-8 h-1 rounded-full bg-textprimary" />
              </TouchableOpacity>
            </View>
            <ScrollView>
              <View className="px-4 py-5">
                <Text>Hello</Text>
              </View>
            </ScrollView>
            <View className="h-20 justify-center items-center bg-red-500" >
              {footer}
            </View>
          </View>
        </View>
      </Modal>
    </Provider>
  );
};

const styles = StyleSheet.create({
  modalBody: {
    minHeight: 250,
    maxHeight: windowHeight * 0.9,
  },
});
export default Overlay;
