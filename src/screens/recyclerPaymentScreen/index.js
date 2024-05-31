import {useEffect, useState} from 'react';
import {useSelector, useDispatch} from 'react-redux';
import {View, Text, TouchableOpacity, SafeAreaView} from 'react-native';
import {ActivityIndicator} from 'react-native-paper';
import Modal from 'react-native-modal';
import {WebView} from 'react-native-webview';
import {showMessage} from '../../utilities/helpers';

import get from 'lodash/get';
import assign from 'lodash/assign';
import toUpper from 'lodash/toUpper';
import BackArrow from '../../../assets/common/backArrow.svg';
import EntypoIcon from 'react-native-vector-icons/Entypo';

import ButtonPrimary from '../../common/buttonPrimary';
import BankIcon from '../../../assets/common/bank.svg';
import {COLOR_PRIMARY} from '../../styles/style-constants';
import Config from 'react-native-config';
import {UPDATE_BANK_DETAILS} from '../../constants/messages';
import {fetchBankDetails} from '../../redux/actions/paymentAction';
import Loader from '../../common/Loader';
import {getUserProfile} from '../../redux/actions/userAction';

const PaymentFailed = ({setIsAddAccountFailed}) => {
  return (
    <View className="border border-[#ffccc7] bg-[#fff2f0] p-2 rounded-lg">
      <View className="flex flex-row justify-between">
        <Text className="text-black text-lg font-semibold opacity-80">
          Bank Account Updation Failed
        </Text>
        <EntypoIcon
          name="cross"
          size={25}
          onPress={() => setIsAddAccountFailed(false)}
        />
      </View>
      <Text className="text-black font-normal opacity-80">
        We couldn't add your bank account at this time. Please ensure correct
        bank details and internet connectivity.
      </Text>
    </View>
  );
};

const RecyclerPaymentScreen = ({navigation}) => {
  const dispatch = useDispatch();
  const user = useSelector(state => get(state, 'user.user'));
  const [isAddAccountFailed, setIsAddAccountFailed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [bankDetails, setBankDetails] = useState(null);
  const [bankForm, setBankForm] = useState({
    visible: false,
  });
  const toggleBankForm = () => {
    assign(bankForm, {
      visible: !get(bankForm, 'visible'),
    });
    setBankForm({...bankForm});
  };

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

  const onSuccess = () => {
    setLoading(true);
    dispatch(getUserProfile())
      .then(() => {
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  };

  const getBankDetails = () => {
    setLoading(true);
    dispatch(fetchBankDetails())
      .then(res => {
        setBankDetails(res);
        onSuccess();
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    getBankDetails();
  }, []);

  const injectedJavaScript = `
    document.querySelector('button').style.display = 'none'
      document.querySelectorAll('[data-test-id="return-to-platform-link"]')[0].style.display="none";
    `;


  return (
    <View className="h-full bg-white">
      <Loader loading={loading} />
      <View
        className="h-20 mx-4 flex flex-row space-between items-center"
        key="header">
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <BackArrow />
        </TouchableOpacity>
      </View>

      <View className=" px-4 pb-4 mx-4 flex flex-col space-y-4">
        <Text className="text-tertiary text-3xl">Bank Details</Text>
      </View>

      {!bankDetails ? (
        <>
          {isAddAccountFailed && (
            <View className="flex flex-col p-5">
              <PaymentFailed setIsAddAccountFailed={setIsAddAccountFailed} />
            </View>
          )}
          <View className="flex-1  py-4  bg-white justify-center items-center">
            <View className="justify-center items-center">
              <BankIcon name="bank icon" width={50} height={50} />
            </View>
            <View className="justify-center items-center w-50 mt-6 ">
              <Text className="text-xl text-tertiary">
                No Bank details added
              </Text>
            </View>
            <View className="mt-6">
              <ButtonPrimary
                title="Add Bank Account"
                icon="plus"
                onClick={toggleBankForm}
              />
            </View>
          </View>
        </>
      ) : (
        <View className="flex-1 bg-slate-100 p-2 ">
          <View className="p-2 py-7 justify-between bg-white flex flex-row items-center rounded-xl">
            <View className="flex flex-row space-x-5 items-center ">
              <View className="bg-[#e4ecec] p-2">
                <BankIcon name="bank icon" width={40} height={40} />
              </View>
              <View className="flex-1">
                <View className="flex-1 flex-row items-center justify-between  ">
                  <View>
                    <Text className="text-black text-lg font-medium">
                      {get(bankDetails, 'bank_name')}
                    </Text>
                  </View>
                  <View className="border border-[#B2BEB5] w-fit rounded-md p-1 px-4 bg-[#e4ecec]">
                    <Text className="text-black font-bold">
                      {toUpper(get(bankDetails, 'currency'))}
                    </Text>
                  </View>
                </View>
                <View className="flex flex-row space-x-5 items-center">
                  <View>
                    <Text className="text-sm text-[#808080] font-bold ">
                      {get(bankDetails, 'routing_number')}
                    </Text>
                  </View>
                  <View className="flex flex-row items-center">
                    <View className="mt-1">
                      <EntypoIcon
                        className="mt-5"
                        name="dots-three-horizontal"
                        size={20}
                        color={'#808080'}
                      />
                    </View>
                    <Text className="text-sm text-[#808080] font-bold">
                      {get(bankDetails, 'last4')}
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          </View>
          {isAddAccountFailed && (
            <View className="flex flex-col pt-5">
              <PaymentFailed setIsAddAccountFailed={setIsAddAccountFailed} />
            </View>
          )}

          <View className="justify-end flex-1 p-5">
            <ButtonPrimary
              title="Update Bank Account"
              icon="plus"
              onClick={toggleBankForm}
              type="primary"
            />
          </View>
        </View>
      )}
      {get(bankForm, 'visible') && (
        <SafeAreaView>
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
                  Bank Details
                </Text>
              </View>
              <WebView
                javaScriptEnabled={true}
                source={{
                  uri: `${Config.API_URL}/stripe/user/${get(
                    user,
                    'id',
                  )}/onboard`,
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
        </SafeAreaView>
      )}
    </View>
  );
};

export default RecyclerPaymentScreen;
