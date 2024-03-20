import React from 'react';
import {TextInput} from '@react-native-material/core';
import {View, Text} from 'react-native';
import * as StyleConstants from '../../styles/style-constants';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const InputPrimary = props => {
  const {
    label,
    errorMessage,
    secure,
    keyboardType = 'default',
    edit,
    numberOfLines = 1,
    leftIcon,
    rightIcon,
  } = props;
  return (
    <View>
      <TextInput
        secureTextEntry={secure}
        keyboardType={keyboardType}
        numberOfLines={numberOfLines}
        leading={props => leftIcon && <Icon name={leftIcon} {...props} />}
        trailing={props => rightIcon && <Icon name={rightIcon} {...props} />}
        editable={edit}
        placeholder={label}
        placeholderTextColor={StyleConstants.COLOR_LIGHT_GREY}
        variant="outlined"
        label={label}
      />
      {errorMessage && <Text className="text-red-500">{errorMessage}</Text>}
    </View>
  );
};

export default InputPrimary;
