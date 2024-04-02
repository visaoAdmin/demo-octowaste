import {useState} from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import DropDown from 'react-native-paper-dropdown';
import {PaperProvider} from 'react-native-paper';
import {
  COLOR_PRIMARY,
  COLOR_BACKGROUND_PRIMARY,
  theme,
} from '../../styles/style-constants';

const DropDownPrimary = ({
  label,
  list,
  value,
  onSelectValue,
  disabled = false,
  errorMessage,
  toggleField,
}) => {
  const [showDropDown, setShowDropDown] = useState(false);

  return (
    <PaperProvider>
      <DropDown
        label={label}
        inputProps={{
          style: {
            backgroundColor: 'white',
          },
        }}
        theme={theme}
        mode={'outlined'}
        dropDownStyle={style.dropDownStyle}
        dropDownItemStyle={style.dropDownItemStyle}
        activeColor="red"
        dropDownItemSelectedTextStyle={style.dropDownItemSelectedTextStyle}
        dropDownItemSelectedStyle={style.dropDownItemSelectedStyle}
        visible={showDropDown}
        showDropDown={() => setShowDropDown(true)}
        onDismiss={() => setShowDropDown(false)}
        value={value}
        setValue={onSelectValue}
        list={list}
      />
      <View className="flex-row justify-between mt-1">
        <Text className="text-red-500">{errorMessage ? errorMessage : ''}</Text>
        {toggleField && (
          <TouchableOpacity onPress={toggleField}>
            <Text className="text-green-900 text-sm underline">Add custom</Text>
          </TouchableOpacity>
        )}
      </View>
    </PaperProvider>
  );
};

const style = StyleSheet.create({
  dropDownStyle: {
    position: 'absolute',
    top: 0,
    left: 0,
    zIndex: 999,
    backgroundColor: 'white',
  },
  dropDownItemStyle: {
    backgroundColor: 'white',
  },
  dropDownItemSelectedTextStyle: {
    color: COLOR_PRIMARY,
  },
  dropDownItemSelectedStyle: {
    backgroundColor: COLOR_BACKGROUND_PRIMARY,
    color: COLOR_PRIMARY,
  },
});

export default DropDownPrimary;
