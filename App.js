/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import {LogBox} from 'react-native';
import {
  DefaultTheme,
  Provider as PaperProvider,
} from 'react-native-paper';
import {Provider as StoreProvider} from 'react-redux';
import {PersistGate} from 'redux-persist/integration/react';
import Toast from 'react-native-toast-message';

import {NavigationContainer} from '@react-navigation/native';
import MainNavigator from './src/navigator';
import {
  COLOR_PRIMARY,
  COLOR_SELECTED_PRIMARY,
  COLOR_LABEL
} from './src/styles/style-constants';
import {store, persistor} from './src/redux/store';

const theme = {
  ...DefaultTheme,
  dark: false,
  colors: {
    ...DefaultTheme.colors,
    primary: COLOR_PRIMARY,
    secondaryContainer: COLOR_SELECTED_PRIMARY,
    onSecondaryContainer:COLOR_LABEL
  },
};

function App() {
  LogBox.ignoreAllLogs();
  return (
    <StoreProvider store={store}>
      <PersistGate persistor={persistor}>
        <PaperProvider theme={theme}>
          <NavigationContainer>
            <MainNavigator />
            <Toast bottomOffset={10} coverScreen={false} />
          </NavigationContainer>
        </PaperProvider>
      </PersistGate>
    </StoreProvider>
  );
}

export default App;
