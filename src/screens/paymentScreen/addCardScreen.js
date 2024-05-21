import get from 'lodash/get';
import {useDispatch} from 'react-redux';
import {useState} from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {
  StripeProvider,
  CardField,
  useConfirmSetupIntent,
} from '@stripe/stripe-react-native';

import {
  ADD_PAYMENT_FAILURE,
  CARDHOLDER_NAME_REQUIRED,
  COMPLETE_CARD_REQUIRED,
  ADD_CARD_SUCCESS,
} from '../../constants/messages';
import ButtonPrimary from '../../common/buttonPrimary';
import Loader from '../../common/Loader';
import {
  fetchClientSecret,
  markDefaultPaymentMethods,
} from '../../redux/actions/paymentAction';
import {getUserProfile} from '../../redux/actions/userAction';
import {showMessage} from '../../utilities/helpers';
import BackArrow from '../../../assets/common/backArrow.svg';
import InputPrimary from '../../common/inputPrimary';

const AddPaymentCard = ({navigation, route}) => {
  const params = get(route, 'params', {});
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const publishableKey = get(params, 'publishableKey');
  const {confirmSetupIntent, addcardstatus} = useConfirmSetupIntent();
  const [name, setName] = useState({
    value: undefined,
    errorMessage: undefined,
  });
  const [cardDetails, setCardDetails] = useState(undefined);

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

  const onAddCard = async () => {
    if (!get(name, 'value')) {
      setName({
        ...name,
        errorMessage: CARDHOLDER_NAME_REQUIRED,
      });
      return;
    }

    if (!get(cardDetails, 'complete')) {
      showMessage(COMPLETE_CARD_REQUIRED, 'error');
      return;
    }

    const billingDetails = {
      name: get(name, 'value'),
    };

    setLoading(true);
    dispatch(fetchClientSecret())
      .then(async clientSecret => {
        const {setupIntent, error} = await confirmSetupIntent(clientSecret, {
          paymentMethodType: 'Card',
          paymentMethodData: {
            billingDetails,
          },
        });
        console.log('error', error);
        if (error) {
          showMessage(
            'Card Declined',
            'error',
            'top',
            4000,
            ADD_PAYMENT_FAILURE,
          );
          setLoading(false);
          return;
        }
        showMessage(ADD_CARD_SUCCESS);
        dispatch(markDefaultPaymentMethods('default')).then(() => {
          onSuccess();
        });
        navigation.goBack();
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  };

  return (
    <StripeProvider publishableKey={publishableKey}>
      <View className=" bg-white p-4  h-full ">
        <Loader loading={loading} />
        <View className=" h-20  justify-center" key="back">
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <BackArrow />
          </TouchableOpacity>
        </View>

        <View className=" p-4 bg-white h-20 justify-center" key="header">
          <Text className="text-tertiary text-3xl">Add Card </Text>
        </View>
        <InputPrimary
          label="Cardholder Name"
          errorMessage={get(name, 'errorMessage') || null}
          required={true}
          Props={{
            value: get(name, 'value'),
            onChangeText: text => {
              setName({
                value: text,
                errorMessage: undefined,
              });
            },
          }}
        />
        <CardField
          placeholders={{
            number: 'Card Number',
          }}
          cardStyle={{
            backgroundColor: '#FFFFFF',
            textColor: '#000000',
            borderWidth: 1,
            borderRadius: 8,
            borderColor: 'black',
          }}
          style={{
            width: '100%',
            height: 50,
            marginVertical: 30,
            flexDirection: 'row',
          }}
          onCardChange={cardDetails => {
            setCardDetails(cardDetails);
          }}
        />
        <ButtonPrimary type="secondary" title="Add Card" onClick={onAddCard} />
      </View>
    </StripeProvider>
  );
};

export default AddPaymentCard;
