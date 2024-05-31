import {View, Text, TouchableOpacity, SafeAreaView} from 'react-native';
import {useSelector} from 'react-redux';

import get from 'lodash/get';
import {ActivityIndicator} from 'react-native-paper';
import Modal from 'react-native-modal';
import {WebView} from 'react-native-webview';
import Config from 'react-native-config';
import BackArrow from '../../../assets/common/backArrow.svg';
import {COLOR_PRIMARY} from '../../styles/style-constants';
import {showMessage} from '../../utilities/helpers';
import {UPDATE_BANK_DETAILS} from '../../constants/messages';

const ManagePaymentModal = ({
  bankForm,
  toggleBankForm,
  getBankDetails,
  setIsAddAccountFailed,
}) => {
  const user = useSelector(state => get(state, 'user.user'));

  const injectedJavaScript = `
  (function() {
    const style = document.createElement('style');
    style.innerHTML = \`
      .db-ConsumerUIWrapper-left .UnstyledLink {
        display: none;
      }
    \`;
    document.head.appendChild(style);
  })();
  true; // Required to prevent silent failures
   `;

  const handleStateChange = title => {
    const titleArray = title ? title.split('|') : [];
    if (get(titleArray, '0') === 'success') {
      toggleBankForm();
      getBankDetails();
      showMessage(UPDATE_BANK_DETAILS);
    }
    if (get(titleArray, '0') === 'cancel') {
      toggleBankForm();
      setIsAddAccountFailed(true);
    }
  };

  return (
    <Modal
      isVisible={get(bankForm, 'visible')}
      animationIn="slideInRight"
      animationOut="slideOutRight"
      style={{
        backgroundColor: 'white',
        margin: 0,
      }}>
      <SafeAreaView style={{flex: 1}}>
        <View className="flex flex-row  items-center space-x-5 p-5">
          <TouchableOpacity className="" onPress={() => toggleBankForm()}>
            <BackArrow />
          </TouchableOpacity>
          <Text className="text-black text-2xl font-semibold">
            Manage Payments
          </Text>
        </View>
        <WebView
          javaScriptEnabled={true}
          source={{
            uri: `${Config.API_URL}/stripe/user/${get(user, 'id')}/onboard`,
          }}
          style={{flex: 1}}
          startInLoadingState={true}
          renderLoading={() => (
            <View style={{flex: 1}}>
              <ActivityIndicator size="large" color={COLOR_PRIMARY} />
            </View>
          )}
          onMessage={event => {
            handleStateChange(event.nativeEvent.data);
          }}
          injectedJavaScript={injectedJavaScript}
        />
      </SafeAreaView>
    </Modal>
  );
};

export default ManagePaymentModal;
