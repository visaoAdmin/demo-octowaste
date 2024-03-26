import {useState} from 'react';
import {View, Text} from 'react-native';
import JobEntitySection from '../jobEntitySection';
import Overlay from '../../../common/overlay';
import InputPrimary from '../../../common/inputPrimary';
import ButtonPrimary from '../../../common/buttonPrimary';

const JobAdditionalInfo = () => {
  const [visible, setVisible] = useState(false);
  const toggleModal = () => {
    setVisible(!visible);
  };

  return (
    <View>
      <JobEntitySection label="Additional comments" onClickIcon={toggleModal} />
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
          Additional Comments
        </Text>
        <InputPrimary
          label={'Comments'}
          extraProps={{
            multiline: true,
            numberOfLines: 4,
          }}
        />
      </Overlay>
    </View>
  );
};

export default JobAdditionalInfo;
