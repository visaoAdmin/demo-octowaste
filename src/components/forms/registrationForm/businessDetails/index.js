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
        <View className="flex flex-row w-full break-words overflow-auto justify-start items-start">
          <Checkbox.Android
            status={isCheckedPolicy ? 'checked' : 'unchecked'}
            style={{borderRadius: 50}}
            onPress={() => {
              setIsCheckedPolicy(!isCheckedPolicy);
            }}
          />
          <View className="">
            <Text className="break-all text-xs break-words pt-2 text-[#728197]">
              I confirm that I will not export solar components to overseas
              destinations.{' '}
            </Text>
          </View>
        </View>
        <Text className="break-all text-xs break-words pt-2 text-[#728197] opacity-90">
          By checking this box, you acknowledge and agree that you will not
          export any solar components obtained through octowaste to any overseas
          destinations. This includes, but is not limited to, selling, shipping,
          or transferring solar components outside of the country. Failure to
          comply with this agreement may result in legal action and termination
          of your account.
        </Text>
        <View className="py-4 w-full">
          <TouchableOpacity
            onPress={() => {
              Linking.openURL('https://www.octowaste.com/terms-of-service');
            }}>
            <Text className="text-[12px] text-primary text-left">
              Terms of Service
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              Linking.openURL('https://www.octowaste.com/privacy-policy');
            }}>
            <Text className="text-[12px] text-primary text-left pt-2">
              Privacy Policy
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

export default BusinessDetails;
