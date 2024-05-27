import get from 'lodash/get';
import {useDispatch, useSelector} from 'react-redux';
import {useEffect, useState} from 'react';
import {FAB} from 'react-native-paper';
import Icon from 'react-native-vector-icons/AntDesign';
import {View, Text, TouchableOpacity, FlatList, Dimensions} from 'react-native';
import {useIsFocused} from '@react-navigation/native';
import assign from 'lodash/assign';

import {getUserProfile} from '../../redux/actions/userAction';
import ConfirmationModal from '../../common/confirmationModal';
import Loader from '../../common/Loader';
import {
  fetchPaymentMethods,
  detachPaymentMethods,
  markDefaultPaymentMethods,
  fetchPaymentConfig,
} from '../../redux/actions/paymentAction';

import BackArrow from '../../../assets/common/backArrow.svg';
import {PAYMENTS_ADD_CARD} from '../../constants/routes';
import {ADD_DEFAULT_CARD, DELETE_DEFAULT_CARD} from '../../constants/messages';
import ButtonPrimary from '../../common/buttonPrimary';
import PaymentCard from '../../components/paymentCard';

const {height: windowHeight} = Dimensions.get('window');

const EmptyComponent = ({onAdd}) => {
  return (
    <View className=" h-1/2 flex-1 py-4  bg-white justify-center items-center">
      <View className="justify-center items-center">
        <Icon name="creditcard" size={50} />
      </View>
      <View className="justify-center items-center w-50 mt-6 ">
        <Text className="text-xl text-tertiary">No Payment Method Added</Text>
      </View>
      <View className="mt-6">
        <ButtonPrimary title="Add Card" icon="plus" onClick={onAdd} />
      </View>
    </View>
  );
};

const PaymentScreen = ({navigation}) => {
  const [loading, setLoading] = useState(true);
  const [confirmationModal, setConfirmationModal] = useState({
    visible: false,
    message: ADD_DEFAULT_CARD,
  });
  const [publishableKey, setPublishableKey] = useState(undefined);
  const [paymentMethods, setPaymentMethods] = useState([]);
  const user = useSelector(state => get(state, 'user.user'));
  const dispatch = useDispatch();
  const isFocused = useIsFocused();

  const getPaymentMethods = () => {
    setLoading(true);
    dispatch(fetchPaymentMethods())
      .then(result => {
        setPaymentMethods(result);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  };

  const toggleConfirmationModal = (
    message = '',
    onOk = undefined,
    id = undefined,
  ) => {
    assign(confirmationModal, {
      visible: !get(confirmationModal, 'visible'),
      message: message,
      onOk,
      id,
    });
    setConfirmationModal({...confirmationModal});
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

  const deleteSavedCard = id => {
    setLoading(true);
    toggleConfirmationModal();
    dispatch(detachPaymentMethods(id))
      .then(() => {
        if (id === get(user, 'default_payment_method')) {
          onSuccess();
        }
        getPaymentMethods();
      })
      .catch(() => {
        setLoading(false);
      });
  };

  const setCardAsDefault = id => {
    setLoading(true);
    toggleConfirmationModal();
    dispatch(markDefaultPaymentMethods(id))
      .then(() => {
        onSuccess();
      })
      .catch(() => {
        setLoading(false);
      });
  };

  const getPaymentConfig = () => {
    setLoading(true);
    dispatch(fetchPaymentConfig())
      .then(result => {
        setLoading(false);
        setPublishableKey(get(result, 'publishable_key'));
      })
      .catch(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    if (isFocused) {
      getPaymentMethods();
      getPaymentConfig();
    }
  }, [isFocused]);

  const isSeeker = get(user, 'role.value') === 2;

  const navigateToAddCard = () => {
    navigation.navigate(PAYMENTS_ADD_CARD, {
      publishableKey,
    });
  };

  return (
    <View className=" h-full ">
      <Loader loading={loading} />
      <View className=" h-20 bg-white p-4 justify-center" key="back">
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <BackArrow />
        </TouchableOpacity>
      </View>

      <View className=" p-4 bg-white h-20 justify-center" key="header">
        <Text className="text-tertiary text-3xl">Payment Methods </Text>
      </View>

      <View className="h-10 justify-center items-end pr-4">
        {paymentMethods.length > 0 && (
          <Text className="text-slate-400 font-medium">Default</Text>
        )}
      </View>

      <View className="bg-slate-100 " key="body">
        <FlatList
          className="px-4 mb-52"
          data={paymentMethods}
          keyExtractor={item => item.id}
          contentContainerStyle={{paddingBottom: windowHeight * 0.4}}
          ListEmptyComponent={
            <EmptyComponent
              onAdd={() => {
                navigateToAddCard();
              }}
            />
          }
          renderItem={({item}) => (
            <PaymentCard
              cardDetails={get(item, 'card')}
              name={get(item, 'billing_details.name')}
              checked={get(item, 'id') === get(user, 'default_payment_method')}
              showDelete={paymentMethods.length > 1}
              onChecked={() => {
                toggleConfirmationModal(
                  ADD_DEFAULT_CARD,
                  setCardAsDefault,
                  get(item, 'id'),
                );
              }}
              onDelete={() => {
                toggleConfirmationModal(
                  DELETE_DEFAULT_CARD,
                  deleteSavedCard,
                  get(item, 'id'),
                );
              }}
            />
          )}
        />
      </View>
      {get(confirmationModal, 'visible') && (
        <ConfirmationModal
          cancelHanlder={() => toggleConfirmationModal()}
          closeHandler={() => toggleConfirmationModal()}
          isVisible={get(confirmationModal, 'visible')}
          onPressOk={() =>
            get(confirmationModal, 'onOk')(get(confirmationModal, 'id'))
          }
          footerShow>
          <View className="pt-6 px-2">
            <Text>{get(confirmationModal, 'message')}</Text>
          </View>
        </ConfirmationModal>
      )}
      {isSeeker && paymentMethods.length > 0 && (
        <FAB
          icon="plus"
          label="Add Card"
          className="bg-backgroundprimary  absolute bottom-4 right-4"
          onPress={() => {
            navigateToAddCard();
          }}
        />
      )}
    </View>
  );
};
export default PaymentScreen;
