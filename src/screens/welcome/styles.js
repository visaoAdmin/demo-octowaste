import {StyleSheet} from 'react-native';
import {COLOR_PRIMARY, COLOR_LIGHT_GREY} from '../../styles/style-constants';

export default StyleSheet.create({
  dotStyle: {
    width: 26,
    backgroundColor: COLOR_PRIMARY,
    height: 9,
    borderRadius: 50,
  },
  inactiveDotStyle: {
    backgroundColor: COLOR_LIGHT_GREY,
    width: 10,
    height: 9,
    width: 10,
  },
});
