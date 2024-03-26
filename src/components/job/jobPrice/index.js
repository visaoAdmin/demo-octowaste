import {useState} from 'react';
import {View, Text} from 'react-native';
import JobEntitySection from '../jobEntitySection';
import Overlay from '../../../common/overlay';
import InputPrimary from '../../../common/inputPrimary';
import ButtonPrimary from '../../../common/buttonPrimary';

const JobPrice = () => {
  const [visible, setVisible] = useState(false);
  const toggleModal = () => {
    setVisible(!visible);
  };

  return (
    <View>
      <JobEntitySection label="Price (AUD)" onClickIcon={toggleModal} />
      <Overlay
        visible={visible}
        toggle={toggleModal}
        footer={
          <ButtonPrimary
            title="Save"
            type="primary"
            extraProps={{className: 'w-full'}}
          />
        }>
        <Text className="mb-4 text-base	font-normal text-textprimary">
          Enter Price for the job
        </Text>
        <InputPrimary
          label={'Price'}
          extraProps={{
            keyboardType: 'numeric',
            placeholder: 'Enter Price (in AUD)',
          }}
        />
      </Overlay>
    </View>
  );
};

export default JobPrice;
