import get from 'lodash/get';
import {View, Text} from 'react-native';
import {
  StripeProvider,
  CardField,
  useStripe,
  useConfirmSetupIntent
} from '@stripe/stripe-react-native';
import ButtonPrimary from '../../common/buttonPrimary';
import { useSelector } from 'react-redux';

const PaymentScreen = () => {
    const user = useSelector(state => get(state, 'user.user'));
    const { confirmSetupIntent, loading } = useConfirmSetupIntent();

    const onAddCard = async () => {
      // Gather the customer's billing information (for example, email)
      console.log("onAddCard",)
      const billingDetails = {
        email: get(user, 'email'),
        name: get(user, 'name'),
      };
      // Create a setup intent on the backend
      const clientSecret = 'seti_1P5mf3Lc2TXYS5WvCrWrFwCH_secret_Pvdwo2rUAq8x85DwdMoxPAvZ1bmXVF5';//await createSetupIntentOnBackend();
      const {setupIntent, error} = await confirmSetupIntent(clientSecret, {
        paymentMethodType: 'Card',
        paymentMethodData: {
          billingDetails,
        },
      });
      console.log("==============>setupIntent",setupIntent,error)
      if (error) {
        //Handle the error
      }
      // ...
    };
  return (
    <StripeProvider
      publishableKey={
        'pk_test_51P5mM6Lc2TXYS5WviwwSPXL2hopbxhGuDJlI0Z3TNYtLAGPgDiWbIUUHt0esPG2HGqMRKrwJo38isxqS3aYjBdyC00n11DwRYB'
      }>
      <View className="h-full bg-white">
        {/* <Loader loading={loading} /> */}
        <Text>Payments</Text>
        <CardField
          placeholders={{
            number: '4242 4242 4242 4242',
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
          }}
          onCardChange={cardDetails => {
            console.log('cardDetails', cardDetails);
          }}
          onFocus={focusedField => {
            console.log('focusField', focusedField);
          }}
        />
        <ButtonPrimary type='secondary' title='Add Card' onClick={onAddCard}/>
      </View>
      
    </StripeProvider>
  );
};
export default PaymentScreen;
