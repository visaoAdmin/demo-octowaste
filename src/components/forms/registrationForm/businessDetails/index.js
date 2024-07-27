import {View, Text, ScrollView, TouchableOpacity, Linking} from 'react-native';
import {Checkbox} from 'react-native-paper';
import InputPrimary from '../../../../common/inputPrimary';
import get from 'lodash/get';
import trim from 'lodash/trim';

const BusinessDetails = ({
  formValues,
  handleInput,
  isCheckedPolicy,
  setIsCheckedPolicy,
}) => {
  return (
    <ScrollView
      className="flex flex-col space-y-4 mx-4"
      showsVerticalScrollIndicator={false}>
      <Text className="text-tertiary text-3xl">Enter Business Details</Text>
      <View>
        <InputPrimary
          label="Company Name"
          errorMessage={get(formValues, 'company_name.errorMessage', null)}
          required={true}
          Props={{
            value: get(formValues, 'company_name.value') || null,
            onChangeText: text => {
              handleInput(text, 'company_name');
            },
          }}
        />
      </View>
      <View>
        <InputPrimary
          label="Trade Name"
          errorMessage={get(formValues, 'trade_name.errorMessage', null)}
          required={true}
          Props={{
            value: get(formValues, 'trade_name.value') || null,
            onChangeText: text => {
              handleInput(text, 'trade_name');
            },
          }}
        />
      </View>
      <View>
        <InputPrimary
          label="ABN Number"
          errorMessage={get(formValues, 'abn_number.errorMessage', null)}
          required={true}
          Props={{
            value: get(formValues, 'abn_number.value') || null,
            onChangeText: text => {
              handleInput(trim(text), 'abn_number');
            },
          }}
        />
      </View>

      <View className="mb-5">
        <View className="flex flex-row w-full break-words overflow-auto justify-start items-center">
          <Checkbox.Android
            status={isCheckedPolicy ? 'checked' : 'unchecked'}
            style={{borderRadius: 50}}
            onPress={() => {
              setIsCheckedPolicy(!isCheckedPolicy);
            }}
          />
          <View className="">
            <Text className="break-all text-s break-words pt-2 text-[#728197]">
              I confirm that I will not export solar components to overseas
              destinations.
            </Text>
          </View>
        </View>
        <Text className="break-all text-xs break-words pt-4 text-[#728197] opacity-90">
          <Text className="break-all text-s break-words pt-2 text-[#728197]">
            By checking this box, I agree to the{' '}
            <Text
              onPress={() => {
                Linking.openURL('https://www.octowaste.com/terms-of-service');
              }}
              className="text-primary underline">
              Terms of Service{' '}
            </Text>{' '}
            and{' '}
            <Text
              onPress={() => {
                Linking.openURL('https://www.octowaste.com/privacy-policy');
              }}
              className="text-primary underline">
              Privacy Policy
            </Text>
            .
          </Text>{' '}
          Additionally, I acknowledge and agree not to export any solar
          components obtained through Octowaste to overseas destinations. This
          includes, but is not limited to, selling, shipping, or transferring
          solar components outside the country. Failure to comply with this
          agreement may result in legal action and termination of my account.
        </Text>
      </View>
    </ScrollView>
  );
};

export default BusinessDetails;


