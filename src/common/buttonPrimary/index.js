import React from 'react';
import {Button} from '@react-native-material/core';
import {COLOR_PRIMARY} from '../../styles/style-constants';
import {StyleSheet} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const getVariant = type => {
  switch (type) {
    case 'secondary':
      return 'outlined';
    case 'text':
      return 'text';
    default:
      return undefined;
  }
};

const ButtonPrimary = props => {
  const {disabled, type, title, onClick, buttonStyle, leftIcon, rightIcon} =
    props;

  return (
    <Button
      title={title}
      uppercase={false}
      leading={props => leftIcon && <Icon name={leftIcon} {...props} />}
      trailing={props => rightIcon && <Icon name={rightIcon} {...props} />}
      onPress={onClick}
      disabled={disabled}
      color={COLOR_PRIMARY}
      variant={getVariant(type)}
      style={[
        type === 'primary' && styles.primary,
        type === 'secondary' && styles.secondayButton,
        {
          ...buttonStyle,
        },
      ]}
    />
  );
};

const styles = StyleSheet.create({
  secondayButton: {
    borderColor: COLOR_PRIMARY,
    borderWidth: 2,
  },
  primaryButton: {
    backgroundColor: COLOR_PRIMARY,
  },
});

export default ButtonPrimary;
