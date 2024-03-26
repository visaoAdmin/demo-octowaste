import {useState} from 'react';
import {View, Text} from 'react-native';
import JobEntitySection from '../jobEntitySection';
import Overlay from '../../../common/overlay';
import InputPrimary from '../../../common/inputPrimary';
import ButtonPrimary from '../../../common/buttonPrimary';

const JobPoc = () => {
  const [visible, setVisible] = useState(false);
  const toggleModal = () => {
    setVisible(!visible);
  };

  return (
    <View>
      <JobEntitySection label="Person of contact" onClickIcon={toggleModal} />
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
          Add person of contact
        </Text>
        <InputPrimary label={'Name'} extraProps={{}} />
        <InputPrimary
          label={'Contact Number'}
          extraProps={{
            keyboardType: 'phone-pad',
          }}
        />
      </Overlay>
    </View>
  );
};

export default JobPoc;
