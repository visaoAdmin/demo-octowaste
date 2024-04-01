import {View, Text} from 'react-native';
import InputPrimary from '../../../../common/inputPrimary';
import get from 'lodash/get';
const BusinessDetails = ({formValues, handleInput}) => {
  return (
    <View className="flex flex-col space-y-4 mx-4">
      <Text className="text-tertiary text-3xl">Enter Business Details</Text>
      <View>
        <InputPrimary
          label="Company Name"
          errorMessage={get(formValues, 'company_name.errorMessage', null)}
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
          Props={{
            value: get(formValues, 'abn_number.value') || null,
            onChangeText: text => {
              handleInput(text, 'abn_number');
            },
          }}
        />
      </View>
      <View>
        <InputPrimary
          label="BSB Number"
          errorMessage={get(formValues, 'bsb_number.errorMessage', null)}
          Props={{
            value: get(formValues, 'bsb_number.value') || null,
            onChangeText: text => {
              handleInput(text, 'bsb_number');
            },
          }}
        />
      </View>
      <View>
        <InputPrimary
          label="Account Number"
          errorMessage={get(formValues, 'account_number.errorMessage', null)}
          Props={{
            value: get(formValues, 'account_number.value') || null,
            onChangeText: text => {
              handleInput(text, 'account_number');
            },
          }}
        />
      </View>
    </View>
  );
};

export default BusinessDetails;
