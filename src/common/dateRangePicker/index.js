import {useState} from 'react';
import {Text, TouchableOpacity, View, Dimensions} from 'react-native';
import moment from 'moment';
import {Calendar} from 'react-native-calendars';
import Overlay from '../overlay';
import ButtonPrimary from '../buttonPrimary';

const {width: windowWidth} = Dimensions.get('window');

const getRangeDates = (startDate, endDate) => {
  const rangeDates = {};
  if (startDate && endDate) {
    const currentDate = moment(startDate);
    while (currentDate.isSameOrBefore(endDate)) {
      const dateStr = currentDate.format('YYYY-MM-DD');
      rangeDates[dateStr] = {color: '#2E6A44', textColor: 'white'};
      currentDate.add(1, 'day');
    }
  }
  return rangeDates;
};

const DateRangePicker = ({label}) => {
  const [visible, setVisible] = useState(false);
  const [selectedDates, setSelectedDates] = useState({
    start: '2024-04-01',
    end: '2024-04-10',
  });

  const handleDayPress = day => {
    const {dateString} = day;
    const newSelectedDates = {...selectedDates};

    if (newSelectedDates.start && newSelectedDates.end) {
      newSelectedDates.start = dateString;
      newSelectedDates.end = null;
    } else if (newSelectedDates.start && !newSelectedDates.end) {
      newSelectedDates.end = dateString;
    } else {
      newSelectedDates.start = dateString;
    }
    setSelectedDates(newSelectedDates);
  };

  const toggleModal = () => {
    setVisible(!visible);
  };

  return (
    <>
      <TouchableOpacity onPress={toggleModal}>
        {label}
      </TouchableOpacity>
      <Overlay visible={visible} toggle={toggleModal}>
        <Text>Select Dates</Text>
        <View className="justify-center items-center">
          <Calendar
            markingType={'period'}
            style={{width: windowWidth * 0.85}}
            markedDates={{
              [selectedDates.start]: {
                selected: true,
                startingDay: true,
                color: '#2E6A44',
              },
              [selectedDates.end]: {
                selected: true,
                endingDay: true,
                color: '#2E6A44',
              },
              ...getRangeDates(selectedDates.start, selectedDates.end),
            }}
            onDayPress={day => handleDayPress(day)}
          />
          <View className="w-full my-4">
            <ButtonPrimary
              title={'Apply'}
              type="secondary"
              extraProps={{className: 'w-full'}}
              onClick={() => {}}
            />
          </View>
        </View>
      </Overlay>
    </>
  );
};

export default DateRangePicker;
