import React from 'react';
import {Text} from 'react-native';
import {Button} from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialIcon from 'react-native-vector-icons/MaterialIcons';
import styles from './styles';
import {COLOR_PRIMARY, COLOR_WHITE} from '../../styles/style-constants';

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

const getTextColor = type => {
  switch (type) {
    case 'primary':
      return COLOR_WHITE;
    case 'disabled':
      return '#181D18';
    default:
      return COLOR_PRIMARY;
  }
};

const getStyle = type => {
  switch (type) {
    case 'primary':
      return styles.primaryButton;
    case 'disabled':
      return styles.disbaledButton;
    case 'secondary':
      return styles.secondaryButton;
    default:
      return {};
  }
};

const ButtonPrimary = props => {
  const {
    disabled,
    type,
    title,
    onClick,
    buttonStyle,
    leftIcon,
    rightIcon,
    textStyle,
    contentStyle,
    icon,
    libraryName,
  } = props;

  const getIconLibrary = (icon, color, size) => {
    switch (libraryName) {
      case 'material':
        return <MaterialIcon name={icon} color={color} size={size} />;
      default:
        return <Icon name={icon} color={color} size={size} />;
    }
  };

  return (
    <Button
      icon={({color, size}) => getIconLibrary(icon, color, size)}
      className="w-full"
      uppercase={false}
      leading={props => leftIcon && <Icon name={leftIcon} {...props} />}
      trailing={props => rightIcon && <Icon name={rightIcon} {...props} />}
      onPress={onClick}
      disabled={disabled}
      mode={getVariant(type)}
      textColor={getTextColor(type)}
      style={[
        getStyle(type),
        {
          ...styles.defaultStyle,
          ...buttonStyle,
        },
      ]}
      contentStyle={[styles.contentStyle, contentStyle]}>
      <Text style={{textStyle}}>{title}</Text>
    </Button>
  );
};

export default ButtonPrimary;
