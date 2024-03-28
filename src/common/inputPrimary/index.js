import React from 'react';
import {View, Text} from 'react-native';
import {COLOR_LIGHT_GREY} from '../../styles/style-constants';
import {TextInput} from 'react-native-paper';
import styles from './styles';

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
  } = props;
  return (
    <View className="space-y-0">
      <TextInput
        {...Props}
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
        label={label}
      />
      <Text className="text-red-500">{errorMessage ? errorMessage : ''}</Text>
    </View>
  );
};

export default InputPrimary;
