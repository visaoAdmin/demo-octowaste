import {StyleSheet} from 'react-native';
import {COLOR_PRIMARY} from '../../styles/style-constants';

export default StyleSheet.create({
  secondayButton: {
    borderColor: COLOR_PRIMARY,
    borderWidth: 2,
    color: COLOR_PRIMARY,
    
  },
  primaryButton: {
    backgroundColor: COLOR_PRIMARY,
    color: 'white',
  },
  defaultStyle:{
    borderRadius: 25,
  },
  contentStyle:{
    height:50
  }
});
