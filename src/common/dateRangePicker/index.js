import {useState} from 'react';
import {Text, TouchableOpacity, View, Dimensions} from 'react-native';
import moment from 'moment';
import {Calendar} from 'react-native-calendars';
import Overlay from '../overlay';
import ButtonPrimary from '../buttonPrimary';
import get from 'lodash/get';
import assign from 'lodash/assign';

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

const DateRangePicker = ({label, statistics, onSelectDate}) => {
  const [selectedDates, setSelectedDates] = useState({
    start: get(statistics, 'filter.start_date'),
    end: get(statistics, 'filter.end_date'),
  });

  const [calender, setCalender] = useState(false);
  const toggleCalender = () => {
    setCalender(!calender);
  };

  const handleDayPress = day => {
    const {dateString} = day;

    if (get(selectedDates, 'start') && get(selectedDates, 'end')) {
      assign(selectedDates, {
        start: dateString,
        end: null,
      });
    } else if (
      get(selectedDates, 'start') &&
      moment(selectedDates.start).isSameOrBefore(moment(dateString))
    ) {
      assign(selectedDates, {
        end: dateString,
      });
    } else {
      assign(selectedDates, {
        start: dateString,
      });
    }
    setSelectedDates({...selectedDates});
  };

  return (
    <>
      <TouchableOpacity onPress={() => toggleCalender()}>
        {label}
      </TouchableOpacity>
      <Overlay visible={calender} toggle={() => toggleCalender()}>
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
              onClick={() => {
                onSelectDate(selectedDates);
                toggleCalender();
              }}
              disabled={
                !get(selectedDates, 'start') || !get(selectedDates, 'end')
              }
            />
          </View>
        </View>
      </Overlay>
    </>
  );
};

export default DateRangePicker;
