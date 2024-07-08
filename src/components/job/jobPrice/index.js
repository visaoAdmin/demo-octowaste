import {useState} from 'react';
import {View, Text} from 'react-native';
import JobEntitySection from '../jobEntitySection';
import Overlay from '../../../common/overlay';
import InputPrimary from '../../../common/inputPrimary';
import ButtonPrimary from '../../../common/buttonPrimary';
import Icon from 'react-native-vector-icons/MaterialIcons';

import get from 'lodash/get';
import assign from 'lodash/assign';

export const JobPriceForm = ({visible, toggleModal, onSubmitValue, initialValue}) => {
  const [price, setPrice] = useState(initialValue ? `${initialValue}` : 0);
  const [errorMessage, setErrorMessage] = useState(undefined);

  const onSubmit = () => {
    if (!price || price <= 0 ) {
      setErrorMessage('Please input a valid price....for job! ');
      return;
    }35
    if(price > 2147483647){
      setErrorMessage('Price should be less than 2147483647');
      return
    }
    onSubmitValue(price);
  };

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
            onSubmit();
          }}
        />
      }>
      <View className="mb-3">
        <Text className="mb-4 text-base	font-normal text-textprimary">
          Enter Price for the job
        </Text>
        <InputPrimary
          label={'Price'}
          errorMessage={errorMessage}
          required={true}
          Props={{
            keyboardType: 'numeric',
            placeholder: 'Enter Price (in AUD)',
            value: price || null,
            onChangeText: text => {
              setPrice(text);
              setErrorMessage(undefined);
            },
          }}
        />
      </View>
    </Overlay>
  );
};

const JobPrice = ({job, setJob}) => {
  const [visible, setVisible] = useState(false);
  const toggleModal = () => {
    setVisible(!visible);
  };

  return (
    <View>
      <JobEntitySection
        label="Price (AUD)"
        onClickIcon={toggleModal}
        errorMessage={get(job, 'price.errorMessage')}
        icon={
          get(job, 'price.value') && (
            <Icon
              name="mode-edit"
              size={24}
              onPress={() => toggleModal(true)}
            />
          )
        }>
        <View className="p-4">
          <Text className="text-sm text-tertiaryLight">
            {get(job, 'price.value')
              ? `$${get(job, 'price.value')}`
              : 'Add job price'}
          </Text>
        </View>
      </JobEntitySection>
      {visible && (
        <JobPriceForm
          visible={visible}
          toggleModal={toggleModal}
          initialValue={get(job, 'price.value')}
          onSubmitValue={price => {
            assign(get(job, 'price'), {
              value: parseFloat(price),
              errorMessage: null,
            });
            setJob({...job});
            setVisible(false);
          }}
        />
      )}
    </View>
  );
};

export default JobPrice;
