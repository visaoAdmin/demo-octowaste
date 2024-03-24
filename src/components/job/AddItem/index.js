import {useState} from 'react';
import {View} from 'react-native';
import JobEntitySection from '../jobEntitySection';
import Overlay from '../../../common/overlay';
import InputPrimary from '../../../common/inputPrimary';
import PlusIcon from '../../../../assets/icons/common/plus.svg';
import ButtonPrimary from '../../../common/buttonPrimary';

const AddItem = () => {
  const [visible, setVisible] = useState(false);
  const toggleModal = () => {
    setVisible(!visible);
  };

  return (
    <View>
      <JobEntitySection label="Items" onClickIcon={toggleModal} />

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
        <InputPrimary label={'Type'} />
        <InputPrimary label={'Brand'} />
        <InputPrimary label={'Category'} />
        <InputPrimary label={'Quantity'} />
        <InputPrimary label={'Dimensions'} />

        <View className="flex flex-row ">
          <View className="basis-5/6  ">
            <InputPrimary label={'Serial No.'} />
          </View>
          <View className="basis-1/6 justify-center items-end pr-3 pb-3">
            <PlusIcon width={14} height={14} />
          </View>
        </View>
        <View className="px-10">
          <ButtonPrimary title="+ Add panel number" type="secondary" />
        </View>
      </Overlay>
    </View>
  );
};

export default AddItem;
