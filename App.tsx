/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */
import React from 'react';
import {ThemeProvider, defaultTheme} from '@react-native-material/core';
import {NavigationContainer} from '@react-navigation/native';
import MainNavigator from './src/navigator';
import {
  COLOR_PRIMARY,
  COLOR_SECONDARY,
  COLOR_WHITE,
} from './src/styles/style-constants';

const customTheme = {
  ...defaultTheme,
  palette: {
    ...defaultTheme.palette,
    primary: {main: COLOR_PRIMARY, on: COLOR_WHITE},
    secondary: {main: COLOR_SECONDARY, on: COLOR_WHITE},
  },
  typography: {
    ...defaultTheme.typography,
    fontFamily: 'Roboto',
  },
};

function App(): React.JSX.Element {
  return (
    <ThemeProvider theme={customTheme}>
      <NavigationContainer>
        <MainNavigator />
      </NavigationContainer>
    </ThemeProvider>
  );
}

export default App;
