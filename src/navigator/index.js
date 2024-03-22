import React from 'react';
import AuthNavigator from './AuthNavigator';
import SeekerNavigator from './SeekerNavigator';

export default function MainNavigator() {
  const isLoggedIn = true
  return (
    isLoggedIn ? <SeekerNavigator/> :  <AuthNavigator />
      
    
    
  );
}
