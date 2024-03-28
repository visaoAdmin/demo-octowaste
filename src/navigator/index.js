import React from 'react';
import {useSelector} from 'react-redux';
import AuthNavigator from './AuthNavigator';
import SeekerNavigator from './SeekerNavigator';

import get from 'lodash/get'

export default function MainNavigator() {
  const isLoggedIn = useSelector((state) => get(state, 'user.isLoggedIn'));
  return (
    !isLoggedIn ? <SeekerNavigator/> :  <AuthNavigator />
  );
}
