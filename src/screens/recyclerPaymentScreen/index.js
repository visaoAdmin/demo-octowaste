import {useEffect, useState} from 'react';
import {useDispatch} from 'react-redux';
import {View, Text, TouchableOpacity, SafeAreaView} from 'react-native';
import {truncateText} from '../../utilities/helpers';

import get from 'lodash/get';
import assign from 'lodash/assign';
import toUpper from 'lodash/toUpper';
import BackArrow from '../../../assets/common/backArrow.svg';
import EntypoIcon from 'react-native-vector-icons/Entypo';

import ButtonPrimary from '../../common/buttonPrimary';
import BankIcon from '../../../assets/common/bank1.svg';
import {fetchBankDetails} from '../../redux/actions/paymentAction';
import Loader from '../../common/Loader';
import {getUserProfile} from '../../redux/actions/userAction';
import ManagePaymentModal from '../../components/managePaymentModal';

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

const UpdateBankDetail = ({
  bankDetails,
  isAddAccountFailed,
  setIsAddAccountFailed,
  toggleBankForm,
}) => {
  return (
    <View className="h-full bg-slate-100 p-2 ">
      <View className="p-2 pt-7 justify-between bg-white rounded-xl">
        <View className=" flex flex-row items-center ">
          <View className="flex flex-row space-x-5 items-center w-full  ">
            <View className="bg-[#e4ecec] p-2 rounded-lg">
              <BankIcon
                name="bank icon"
                width={40}
                height={40}
                color="red"
                style={{color: 'red'}}
              />
            </View>
            <View className="w-full h-full flex-1 flex-col ">
              <View className="flex-row items-center flex justify-between">
                <View className="">
                  <Text className="text-[#808080] text-base font-medium line-clamp-1">
                    {truncateText(get(bankDetails, 'bank_name'), 32)}
                  </Text>
                </View>
              </View>
              <View className="flex flex-row justify-between items-center">
                <View className="flex flex-row space-x-2 items-center">
                  <View>
                    <Text className="text-sm text-[#a1a0a0] font-normal ">
                      {get(bankDetails, 'routing_number')}
                    </Text>
                  </View>
                  <Text className="text-[#a1a0a0]">|</Text>
                  <View className="flex flex-row items-center">
                    <View className="mt-1">
                      <EntypoIcon
                        className="mt-5"
                        name="dots-three-horizontal"
                        size={20}
                        color={'#a1a0a0'}
                      />
                    </View>
                    <Text className="text-sm text-[#a1a0a0] font-normal">
                      {get(bankDetails, 'last4')}
                    </Text>
                  </View>
                  <Text className="text-[#a1a0a0]">|</Text>
                  <View className="border border-[#B2BEB5] rounded-md  px-2 bg-[#e4ecec]">
                    <Text className="text-[#808080] font-semibold text-xs">
                      {toUpper(get(bankDetails, 'currency'))}
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          </View>
        </View>
        <TouchableOpacity
          className="flex justify-end items-end w-full pr-1"
          onPress={() => toggleBankForm()}>
          <Text className="text-lg text-blue-500 font-medium">Edit</Text>
        </TouchableOpacity>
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
  );
};

const AddBankDetails = ({
  isAddAccountFailed,
  setIsAddAccountFailed,
  toggleBankForm,
}) => {
  return (
    <>
      {isAddAccountFailed && (
        <View className="flex flex-col p-5">
          <PaymentFailed setIsAddAccountFailed={setIsAddAccountFailed} />
        </View>
      )}
      <View className=" py-4  bg-white justify-center items-center flex-1">
        <View className="justify-center items-center">
          <BankIcon name="bank icon" width={50} height={50} />
        </View>
        <View className="justify-center items-center w-50 mt-6 ">
          <Text className="text-xl text-tertiary">No Bank details added</Text>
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
  );
};

const RecyclerPaymentScreen = ({navigation}) => {
  const dispatch = useDispatch();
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
        <Text className="text-tertiary text-3xl">Manage Payments</Text>
      </View>

      {!bankDetails ? (
        <AddBankDetails
          isAddAccountFailed={isAddAccountFailed}
          setIsAddAccountFailed={setIsAddAccountFailed}
          toggleBankForm={toggleBankForm}
        />
      ) : (
        <UpdateBankDetail
          bankDetails={bankDetails}
          isAddAccountFailed={isAddAccountFailed}
          setIsAddAccountFailed={setIsAddAccountFailed}
          toggleBankForm={toggleBankForm}
        />
      )}

      {get(bankForm, 'visible') && (
        <SafeAreaView>
          <ManagePaymentModal
            bankForm={bankForm}
            toggleBankForm={toggleBankForm}
            getBankDetails={getBankDetails}
            setIsAddAccountFailed={setIsAddAccountFailed}
          />
        </SafeAreaView>
      )}
    </View>
  );
};

export default RecyclerPaymentScreen;
