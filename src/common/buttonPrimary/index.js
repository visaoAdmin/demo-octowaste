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
      contentContainerStyle={{borderRadius: 100}}
      variant={getVariant(type)}
      style={[
        type === 'primary' && styles.primaryButton,
        type === 'secondary' && styles.secondayButton,
        {
          borderRadius: 25,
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
    height: 32,
  },
  primaryButton: {
    backgroundColor: 'red',
    borderRadius: 10,
    height: 32,
  },
});

export default ButtonPrimary;
