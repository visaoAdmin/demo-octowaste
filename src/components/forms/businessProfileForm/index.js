import {View, Text, TouchableOpacity} from 'react-native';
import get from 'lodash/get';
import map from 'lodash/map';
import assign from 'lodash/assign';

import InputPrimary from '../../../common/inputPrimary';
import ButtonPrimary from '../../../common/buttonPrimary';
import {validateBusinessDetails} from '../../../utilities/auth';
import {getBusinessProfilePayload} from '../../../utilities/user';

import BackArrow from '../../../../assets/common/backArrow.svg';

const BusinessDetailsForm = ({
  navigation,
  onUpdate,
  formValues,
  setFormValues,
}) => {
  const handleInput = (value, key) => {
    const obj = {};
    assign(obj, {
      ...get(formValues, key),
      value,
      errorMessage: null,
    });
    formValues[`${key}`] = obj;
    setFormValues({...formValues});
  };

  const onSave = () => {
    if (validateBusinessDetails(formValues, setFormValues)) {
      return;
    }
    
    
    
    let payload = {};
    map(formValues, (obj, key) =>
      assign(payload, {
        [`${key}`]: get(obj, 'value'),
      }),
    );
    onUpdate(getBusinessProfilePayload(payload));
  };

  return (
    <View>
      <View
        className="basis-15p mx-4 flex flex-row space-between items-center"
        key="header">
        <TouchableOpacity
          className="basis-3/4"
          onPress={() => navigation.goBack()}>
          <BackArrow />
        </TouchableOpacity>
      </View>

      <View className="basis-70p mx-4 flex flex-col space-y-4">
        <Text className="text-tertiary text-3xl">Enter Business Details</Text>
        <View>
          <InputPrimary
            label="Company Name"
            errorMessage={get(formValues, 'company_name.errorMessage',null)}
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
            errorMessage={get(formValues, 'trade_name.errorMessage',null)}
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
            errorMessage={get(formValues, 'abn_number.errorMessage',null)}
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
            errorMessage={get(formValues, 'bsb_number.errorMessage',null)}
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
            errorMessage={get(formValues, 'account_number.errorMessage',null)}
            Props={{
              value: get(formValues, 'account_number.value') || null,
              onChangeText: text => {
                handleInput(text, 'account_number');
              },
            }}
          />
        </View>
      </View>
      <View className="basis-15p justify-end  ">
        <View className="border-b-4 border-gray-300" />
        <View className="m-4">
          <ButtonPrimary title="Update" type="primary" onClick={onSave} />
        </View>
      </View>
    </View>
  );
};

export default BusinessDetailsForm;
