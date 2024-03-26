/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */
import {LogBox} from 'react-native';
import {DefaultTheme, Provider as PaperProvider} from 'react-native-paper';
import {Provider as StoreProvider} from 'react-redux';
import {PersistGate} from 'redux-persist/integration/react';

import {NavigationContainer} from '@react-navigation/native';
import MainNavigator from './src/navigator';
import {COLOR_PRIMARY} from './src/styles/style-constants';
// import reduxStore from './src/redux/store';
// const {store, persistor} = reduxStore;

const theme = {
  ...DefaultTheme,
  dark: false,
  colors: {
    ...DefaultTheme.colors,
    primary: COLOR_PRIMARY,
  },
};

function App() {
  LogBox.ignoreAllLogs();
  return (
    // <StoreProvider store={store}>
    //   <PersistGate persistor={persistor}>
        <PaperProvider theme={theme}>
          <NavigationContainer>
            <MainNavigator />
          </NavigationContainer>
        </PaperProvider>
    //   </PersistGate>
    // </StoreProvider>
  );
}

export default App;
