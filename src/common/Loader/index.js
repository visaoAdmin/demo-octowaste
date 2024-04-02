import React from 'react';
import {View, ActivityIndicator} from 'react-native';
import { COLOR_PRIMARY } from '../../styles/style-constants';

export default function Loader(props) {
  let {loading} = props;
  return (
    <View style={{zIndex:1000}}  className={loading && "inset-x-0 inset-y-0 p-0 absolute z-50 justify-center align-center bg-slate-100"} >
      {loading && (
        <ActivityIndicator animating={true} color={COLOR_PRIMARY} size="large" />
      )}
    </View>
  );
}
