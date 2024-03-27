import {useState} from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import get from 'lodash/get';
import DatePicker from 'react-native-date-picker';

import JobEntitySection from '../jobEntitySection';
import Overlay from '../../../common/overlay';
import InputPrimary from '../../../common/inputPrimary';
import ButtonPrimary from '../../../common/buttonPrimary';

const JobPickUpDate = () => {
  const [visible, setVisible] = useState(false);
  const [clockVisible, setClockVisible] = useState({
    visible: false,
    type: 'date',
  });
  const [dateTime, setDateTime] = useState({
    data: {
      date: {value: undefined, errorMessage: null},
      time: {value: undefined, errorMessage: null},
    },
    edit: false,
    visible: false,
  });
  const toggleModal = () => {
    setVisible(!visible);
  };

  const toggleClock = (visible, type) => {
    setClockVisible({
      visible,
      type,
    });
  };

  return (
    <View>
      <JobEntitySection label="Pick-up Date & Time" onClickIcon={toggleModal}>
        <View>
          <View className="p-4">
            <Text>date</Text>
          </View>
          <View className="border  border-selectedprimary" />
          <View className="p-4">
            <Text>time</Text>
          </View>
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
          />
        }>
        <Text
          onPress={() => {
            setClockVisible(true);
          }}
          className="mb-4 text-base	font-normal text-textprimary">
          Pick-up detailss
        </Text>
        <TouchableOpacity
          onPress={() => {
            toggleClock(true, 'date');
          }}>
          <InputPrimary
            label={'Select Date'}
            extraProps={{
              disabled: true,
            }}
          />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            toggleClock(true, 'time');
          }}>
          <InputPrimary
            extraProps={{
              disabled: true,
            }}
            label={'Select Time'}
          />
        </TouchableOpacity>
        <DatePicker
          modal
          mode={get(clockVisible, 'type')}
          open={get(clockVisible, 'visible')}
          date={new Date()}
          onConfirm={() => {
            setClockVisible(false);
          }}
          onCancel={() => {
            setClockVisible(false);
          }}
        />
      </Overlay>
    </View>
  );
};

export default JobPickUpDate;
