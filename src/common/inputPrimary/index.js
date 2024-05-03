import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {COLOR_LIGHT_GREY} from '../../styles/style-constants';
import {TextInput} from 'react-native-paper';
import styles from './styles';
import get from 'lodash/get';
import {truncateText} from '../../utilities/helpers';

const InputPrimary = props => {
  const {
    label,
    errorMessage,
    edit,
    leftIcon,
    rightIcon,
    Props,
    style,
    onClickLeftIcon,
    onClickRightIcon,
    toggleField,
    textLimit = 45,
    required
  } = props;
  return (
    <View className="space-y-0 relative ">
      <TextInput
        {...Props}
        value={
          edit
            ? get(Props, 'value')
            : truncateText(
                get(Props, 'value') ? get(Props, 'value') : '',
                textLimit,
              )
        }
        theme={{
          colors: {
            background: 'white',
          },
        }}
        style={[styles.textStyle, style]}
        left={
          leftIcon && (
            <TextInput.Icon name={leftIcon} onPress={onClickLeftIcon} />
          )
        }
        right={
          rightIcon && (
            <TextInput.Icon icon={rightIcon} onPress={onClickRightIcon} />
          )
        }
        editable={edit}
        placeholderTextColor={COLOR_LIGHT_GREY}
        mode="outlined"
        label={
          <Text>
            {label} {required && <Text className="text-red-500">*</Text>}
          </Text>
        }
      />
      <View className="flex-row justify-between">
        <Text className="text-red-500">{errorMessage ? errorMessage : ''}</Text>
        {toggleField && (
          <TouchableOpacity onPress={toggleField}>
            <Text className="text-green-900 underline">Select existing</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export default InputPrimary;
