import React from 'react';
import {Button} from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import styles from './styles';
import {COLOR_PRIMARY} from '../../styles/style-constants';

const getVariant = type => {
  switch (type) {
    case 'secondary':
      return 'outlined';
    case 'text':
      return 'text';
    case 'primary':
      return 'contained';
    default:
      return;
  }
};

const ButtonPrimary = props => {
  const {disabled, type, title, onClick, buttonStyle, leftIcon, rightIcon} =
    props;

  return (
    <Button
      uppercase={false}
      leading={props => leftIcon && <Icon name={leftIcon} {...props} />}
      trailing={props => rightIcon && <Icon name={rightIcon} {...props} />}
      onPress={onClick}
      disabled={disabled}
      contentContainerStyle={{borderRadius: 100}}
      mode={getVariant(type)}
      textColor={type !== 'primary' ? COLOR_PRIMARY : 'white'}
      style={[
        type === 'primary' && styles.primaryButton,
        type === 'secondary' && styles.secondayButton,
        {
          borderRadius: 25,
          ...buttonStyle,
        },
      ]}>
      {title}
    </Button>
  );
};

export default ButtonPrimary;
