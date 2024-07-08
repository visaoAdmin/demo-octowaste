import {StyleSheet} from 'react-native';
import {COLOR_PRIMARY} from '../../styles/style-constants';

export default StyleSheet.create({
  secondaryButton: {
    borderColor: COLOR_PRIMARY,
    borderWidth: 1,
    color: COLOR_PRIMARY,
  },
  primaryButton: {
    backgroundColor: COLOR_PRIMARY,
    color: 'white',
  },
  disbaledButton: {
    backgroundColor: '#1D1B201F',
    color: '#181D18',
    // opacity:0.38
  },
  defaultStyle: {
    borderRadius: 25,
  },
  contentStyle: {
    height: 43,
  },
});
