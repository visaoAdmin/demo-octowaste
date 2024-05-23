import {useState} from 'react';
import {View, Text} from 'react-native';
import Overlay from '../../../common/overlay';
import InputPrimary from '../../../common/inputPrimary';
import ButtonPrimary from '../../../common/buttonPrimary';
import {QUATATION_SCREEN} from '../../../constants/routes';

import get from 'lodash/get';
import assign from 'lodash/assign';

export const QuatationForm = ({visible, toggleModal, navigation}) => {
  const [formValues, setFormValues] = useState({
    price: {
      value: undefined,
      errorMessage: null,
    },
    description: {
      value: undefined,
      errorMessage: null,
    },
  });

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

  const onSubmit = () => {};

  return (
    <Overlay
      visible={visible}
      toggle={toggleModal}
      footer={
        <ButtonPrimary
          title="Save"
          type="primary"
          extraProps={{className: 'w-full'}}
          onClick={() => {
            navigation.navigate(QUATATION_SCREEN);
            toggleModal()
          }}
        />
      }>
      <View className="mb-3">
        <Text className="mb-4 text-base	font-normal text-textprimary">
          Enter Quote Price
        </Text>
        <InputPrimary
          label={'Quote Price'}
          errorMessage={get(formValues, 'price.errorMessage')}
          required={true}
          Props={{
            keyboardType: 'numeric',
            placeholder: 'Enter Price (in AUD)',
            value: get(formValues, 'price') || null,
            onChangeText: text => {
              handleInput(text, 'price');
            },
          }}
        />
      </View>
      <View className="mb-3">
        <Text className="mb-4 text-base	font-normal text-textprimary">
          Quote Description
        </Text>
        <InputPrimary
          label={'Description'}
          style={{height: 115}}
          errorMessage={get(formValues, 'description.errorMessage')}
          Props={{
            multiline: true,
            numberOfLines: 4,
            value: get(formValues, 'description') || null,
            onChangeText: text => {
              handleInput(text, 'comment');
            },
          }}
        />
      </View>
    </Overlay>
  );
};

export default QuatationForm;
