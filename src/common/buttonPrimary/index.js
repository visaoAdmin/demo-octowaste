import React from 'react';
import {Button} from '@react-native-material/core';
import * as StyleConstants from '../../styles/style-constants';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import styles from './styles';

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
      color={StyleConstants.COLOR_PRIMARY}
      variant={getVariant(type)}
      style={[
        type === 'primary' && styles.primaryButton,
        type === 'secondary' && styles.secondayButton,
        {
          ...buttonStyle,
        },
      ]}
    />
  );
};

export default ButtonPrimary;
