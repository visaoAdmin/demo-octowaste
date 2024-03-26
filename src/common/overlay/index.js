import Modal from 'react-native-modal';
import {useState} from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import {Menu, Button, Divider} from 'react-native-paper';
const {height: windowHeight} = Dimensions.get('window');

const Test = () => {
  const [visible, setVisible] = useState(false);

  const openMenu = () => setVisible(true);

  const closeMenu = () => setVisible(false);

  return (
    <View
      style={{
        paddingTop: 50,
        flexDirection: 'row',
        justifyContent: 'center',
      }}>
      <Menu
        visible={visible}
        onDismiss={closeMenu}
        anchor={
          <View style={{zIndex:1001}}>
            <Button onPress={openMenu}>Show menu</Button>
          </View>
        }>
        <Menu.Item onPress={() => {}} title="Item 1" />
        <Menu.Item onPress={() => {}} title="Item 2" />
        <Divider />
        <Menu.Item onPress={() => {}} title="Item 3" />
      </Menu>
    </View>
  );
};

const Overlay = ({children, visible, toggle, footer}) => {
  return (
    <Modal transparent visible={visible} className="m-0" style={{zIndex: 1000}}>
      <View
        className="flex-1 h-full  bg-overlaybackground bg-opacity-50 justify-end items-center"
        style={{zIndex: 1002}}>
        <View
          className="bg-white w-full rounded-t-3xl"
          style={styles.modalBody}>
          <View className="justify-center items-center p-4">
            <TouchableOpacity onPress={toggle} className="px-8 py-2">
              <View className="w-8 h-1 rounded-full bg-textprimary" />
            </TouchableOpacity>
          </View>
          <ScrollView>
            <View className="px-4 py-5">{children}</View>
          </ScrollView>
          <View className="h-20 justify-center items-center px-6 border border-selectedprimary">
            {footer}
          </View>
        </View>
      </View>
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
