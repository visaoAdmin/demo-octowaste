import {useState} from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import DropDown from 'react-native-paper-dropdown';
import {PaperProvider, DefaultTheme} from 'react-native-paper';
import {
  COLOR_PRIMARY,
  COLOR_BACKGROUND_PRIMARY,
} from '../../styles/style-constants';
import { editable } from 'deprecated-react-native-prop-types/DeprecatedTextInputPropTypes';

const DropDownPrimary = ({
  label,
  list,
  value,
  onSelectValue,
  disabled = false,
  errorMessage,
  toggleField,
  required,
}) => {
  const [showDropDown, setShowDropDown] = useState(false);

  const toggleDropDown = () => {
    !disabled && setShowDropDown(!showDropDown);
  };
  const theme = {
    ...DefaultTheme,
    mode: 'adaptive',
    disabled: {
      opacity: 0.5,
    },
  };

  return (
    <PaperProvider theme={theme}>
      <DropDown
        label={
          <Text>
            {label}{' '}
            {required && <Text className="text-red-500">*</Text>}
          </Text>
        }
        inputProps={{
          style: {
            backgroundColor: 'white',
          },
          editable: !disabled,
        }}
        mode={'outlined'}
        dropDownStyle={style.dropDownStyle}
        dropDownItemStyle={style.dropDownItemStyle}
        dropDownItemSelectedTextStyle={style.dropDownItemSelectedTextStyle}
        dropDownItemSelectedStyle={style.dropDownItemSelectedStyle}
        visible={!disabled && showDropDown}
        showDropDown={toggleDropDown}
        onDismiss={toggleDropDown}
        value={value}
        setValue={onSelectValue}
        list={list}
      />
      <View className="flex-row justify-between mt-1">
        <Text className="text-red-500">{errorMessage ? errorMessage : ''}</Text>
        {toggleField && !disabled && (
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
