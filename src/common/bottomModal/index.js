import * as React from 'react';
import {
  StyleSheet,
  View,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import Modal from 'react-native-modal';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {StyleConstants} from '../styles/style-constants';

export default function BottomModal({
  children,
  isVisible,
  onBackdropPress,
  topTitle,
  showCloseBtn,
  titleStyle,
  customModalStyle,
}) {
  return (
    <Modal
      isVisible={isVisible}
      style={styles.modal}
      onBackdropPress={onBackdropPress}>
      <SafeAreaView style={{backgroundColor: 'white'}}>
        <ScrollView>
          <View style={[styles.mainContainer, customModalStyle]}>
            {showCloseBtn && (
              <TouchableOpacity
                onPress={onBackdropPress}
                style={styles.closeButton}>
                <Icon name="close" size={20} />
              </TouchableOpacity>
            )}
            
            {children}
          </View>
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modal: {margin: 0, flex: 1, justifyContent: 'flex-end'},
  closeButton: {
    position: 'absolute',
    right: 20,
    top: 25,
    zIndex: 1,
  },
  mainContainer: {
    backgroundColor: 'white',
    minHeight: 150,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    padding: 20,
  },
  // subText: {
  //   fontSize: 18,
  //   fontFamily: 'Sofia Pro',
  //   marginBottom: 20,
  //   color: StyleConstants.COLOR_TEXT,
  // },
});
