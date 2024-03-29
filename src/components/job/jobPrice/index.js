import {useState} from 'react';
import {View, Text,ScrollView} from 'react-native';
import JobEntitySection from '../jobEntitySection';
import Overlay from '../../../common/overlay';
import InputPrimary from '../../../common/inputPrimary';
import ButtonPrimary from '../../../common/buttonPrimary';
import Icon from 'react-native-vector-icons/MaterialIcons';


import get from 'lodash/get'
import assign from 'lodash/assign'


const JobPrice = ({job, setJob}) => {
  const [visible, setVisible] = useState(false);
  const [price, setPrice] = useState(0)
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
        }
        >
        <View className="p-4">
          <Text>
            {get(job, 'price.value')
              ? get(job, 'price.value')
              : 'Add job price'}
          </Text>
        </View>
      </JobEntitySection>
      <Overlay
        visible={visible}
        toggle={toggleModal}
        footer={
          <ButtonPrimary
            title="Save"
            type="primary"
            extraProps={{className: 'w-full'}}
            onClick={() => {
              assign(get(job, 'price'), {
                value: parseInt(price),
                errorMessage : null
              });
              setJob({...job});
              setVisible(false);
            }}
          />
        }>
          <ScrollView>
        <Text className="mb-4 text-base	font-normal text-textprimary">
          Enter Price for the job
        </Text>
        <InputPrimary
          label={'Price'}
          Props={{
            keyboardType: 'numeric',
            placeholder: 'Enter Price (in AUD)',
            value: price || null,
            onChangeText: text => {
              setPrice(text);
            },
          }}
        />
        </ScrollView>
      </Overlay>
    </View>
  );
};

export default JobPrice;
