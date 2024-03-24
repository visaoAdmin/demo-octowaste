import React, {useState} from 'react';
import {View, Text} from 'react-native';

import {COLOR_LIGHT_GREY} from '../../styles/style-constants';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import DropDown from 'react-native-paper-dropdown';

const DropDownPrimary = props => {
  const {label, errorMessage, extraProps} = props;
  const [showDropDown, setShowDropDown] = useState(false);
  const [gender, setGender] = useState('');
  return (
    <View className="space-y-1">
      <DropDown
        {...extraProps}
        label={label}
        mode={'outlined'}
        inputProps={{
          style: {backgroundColor: 'white'},
        }}
        dropDownStyle={{backgroundColor: 'red'}}
        // dropDownItemStyle={{
        //   backgroundColor: 'white',
        // }}
        // dropDownItemSelectedStyle={{
        //   backgroundColor: '#D2E8D4',
        // }}
        visible={showDropDown}
        showDropDown={() => setShowDropDown(true)}
        onDismiss={() => setShowDropDown(false)}
        value={gender}
        setValue={setGender}
        list={[
          {
            label: 'Male',
            value: 'male',
          },
          {
            label: 'Female',
            value: 'female',
          },
          {
            label: 'Others',
            value: 'others',
          },
        ]}
      />

      <Text className="text-red-500">{errorMessage ? errorMessage : ''}</Text>
    </View>
  );
};

export default DropDownPrimary;
