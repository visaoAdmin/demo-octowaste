import React from 'react';
import {View, Text} from 'react-native';
import {COLOR_LIGHT_GREY} from '../../styles/style-constants';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {TextInput} from 'react-native-paper';
import styles from './styles';

const InputPrimary = props => {
  const {label, errorMessage, edit, leftIcon, rightIcon, extraProps, style} =
    props;
  return (
    <View className="space-y-0">
      <TextInput
        {...extraProps}
        theme={{
          colors: {
            background: 'white',
          },
        }}
        style={[styles.textStyle, style]}
        leading={props => leftIcon && <Icon name={leftIcon} {...props} />}
        trailing={props => rightIcon && <Icon name={rightIcon} {...props} />}
        editable={edit}
        placeholder={label}
        placeholderTextColor={COLOR_LIGHT_GREY}
        mode="outlined"
        label={label}
      />
      <Text className="text-red-500">{errorMessage ? errorMessage : ''}</Text>
    </View>
  );
};

export default InputPrimary;
