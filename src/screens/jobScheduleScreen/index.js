import React, {useState} from 'react';
import {View, Text} from 'react-native';
import {Agenda} from 'react-native-calendars';

const JobScheduleScreen = () => {
  const [items, setItems] = useState({
    '2024-04-02': [{name: 'Item 1 - any js object'}],
    '2024-04-03': [{name: 'Item 2 - any js object', height: 80}],
    '2024-04-04': [],
    '2024-04-05': [
      {name: 'Item 3 - any js object'},
      {name: 'Item 4 - any js object'},
    ],
  });

  const loadItems = day => {
    setTimeout(() => {
      setItems({
        ...items,
        '2024-04-06': [
          {name: 'Item 5 - any js object'},
          {name: 'Item 6 - any js object'},
        ],
      });
    }, 1000);
  };

  const renderItem = item => {
    return (
      <View
        style={{
          backgroundColor: 'white',
          padding: 20,
          borderBottomWidth: 1,
          borderBottomColor: 'red',
        }}>
        <Text>{item.name}</Text>
      </View>
    );
  };

  return (
    <View style={{flex: 1}}>
      <Agenda
        items={items}
        loadItemsForMonth={loadItems}
        selected={'2024-04-03'}
        renderItem={renderItem}
      />
    </View>
  );
};

export default JobScheduleScreen;
