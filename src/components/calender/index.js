import React, {useState} from 'react';
import {View, Text} from 'react-native';
import {Agenda, ExpandableCalendar, CalendarProvider} from 'react-native-calendars';

const JobCalender = () => {
  
 

  const onDayPress = (day) => {
    console.log('Selected date:', day.dateString);
  };
  const [items, setItems] = useState({
    '2024-04-02': [{ name: 'Item 1 - any js object' }],
    '2024-04-03': [{ name: 'Item 2 - any js object', height: 80 }],
    '2024-04-04': [],
    '2024-04-05': [
      { name: 'Item 3 - any js object' },
      { name: 'Item 4 - any js object' },
    ],
  });


  const renderItems=()=>{
    return(
      <View>
        <Text></Text>
      </View>
    )
  }

  return (
    <View style={{flex: 1, zIndex:100}}>
        {/* <View  className="basis-1/2"> */}
        <CalendarProvider  date={Date.now()}>

        <ExpandableCalendar />
        </CalendarProvider>
        {/* <Agenda
        // item={items}
        selected={'2024-04-03'}
        onDayPress={onDayPress}
        loadItemsForMonth={undefined}
        // renderItem={renderItems}
      /> */}
        {/* </View>
      
      <View className="basis-1/2">
        <Text>
            hello
        </Text>
      </View> */}
    </View>
  );
};

export default JobCalender;
