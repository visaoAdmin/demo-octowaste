import {useState} from 'react';
import {View, Text} from 'react-native';
import DropDownPicker from 'react-native-dropdown-picker';
import JobEntitySection from '../jobEntitySection';
import Overlay from '../../../common/overlay';
import InputPrimary from '../../../common/inputPrimary';
import PlusIcon from '../../../../assets/icons/common/plus.svg';
import ButtonPrimary from '../../../common/buttonPrimary';

const JobItem = () => {
  const [visible, setVisible] = useState(false);
  const toggleModal = () => {
    setVisible(!visible);
  };

  return (
    <View>
      <JobEntitySection label="Items" onClickIcon={toggleModal}>
        <Text>hello</Text>
      </JobEntitySection>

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
        <DropDownPicker
          value={'apple'}
          items={[
            {label: 'Apple', value: 'apple'},
            {label: 'Banana', value: 'banana'},
          ]}
          setOpen={() => {}}
          setValue={() => {}}
          setItems={() => {}}
        />
        <InputPrimary label={'Category'} />
        <InputPrimary label={'Quantity'} />
        <Text className="text-sm font-normal text-label">
          Package dimensions : inches
        </Text>
        <View className="flex flex-row">
          <View className="basis-1/3 p-1">
            <InputPrimary
              label={'Width'}
              extraProps={{
                keyboardType: 'numeric',
              }}
            />
          </View>
          <View className=" basis-1/3 p-1">
            <InputPrimary
              label={'Length'}
              extraProps={{
                keyboardType: 'numeric',
              }}
            />
          </View>
          <View className=" basis-1/3 p-1">
            <InputPrimary
              label={'Height'}
              extraProps={{
                keyboardType: 'numeric',
              }}
            />
          </View>
        </View>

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

export default JobItem;
