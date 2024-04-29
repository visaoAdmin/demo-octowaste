import React from 'react';
import {useSelector} from 'react-redux';
import AuthNavigator from './AuthNavigator';
import SeekerNavigator from './SeekerNavigator';
import AdminNavigator from './adminNavigator';

import get from 'lodash/get';

export default function MainNavigator() {
  const isLoggedIn = useSelector(state => get(state, 'user.isLoggedIn'));
  const user = useSelector(state => get(state, 'user.user'));

  const getNavigator = () => {
    switch (get(user, 'role.value')) {
      case 1:
        return <AdminNavigator />;
      default:
        return <SeekerNavigator />;
    }
  };
  return isLoggedIn ? getNavigator() : <AuthNavigator />;
}
