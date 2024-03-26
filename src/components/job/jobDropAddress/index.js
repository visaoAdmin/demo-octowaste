import {useState} from 'react';
import {View, Text} from 'react-native';
import JobEntitySection from '../jobEntitySection';
import Overlay from '../../../common/overlay';
import InputPrimary from '../../../common/inputPrimary';
import ButtonPrimary from '../../../common/buttonPrimary';
import AddressPicker from '../../../components/addressPicker'

const JobDropUpAddress = () => {
  const [visible, setVisible] = useState(false);
  const toggleModal = () => {
    setVisible(!visible);
  };

  return (
    <View>
      <JobEntitySection label="Drop off address (optional)" onClickIcon={toggleModal} />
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
          Add Drop address
        </Text>
        <AddressPicker/>
        <InputPrimary label={'Address 1'} extraProps={{}} />
        <InputPrimary label={'Address 2'} extraProps={{}} />
        <InputPrimary label={'Postal code'} extraProps={{}} />
        <InputPrimary label={'Suburb'} extraProps={{}} />
        <InputPrimary label={'City'} extraProps={{}} />
      </Overlay>
    </View>
  );
};

export default JobDropUpAddress;
