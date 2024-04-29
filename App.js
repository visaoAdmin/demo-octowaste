/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import {LogBox, SafeAreaView} from 'react-native';
import {Provider as PaperProvider} from 'react-native-paper';
import {Provider as StoreProvider} from 'react-redux';
import {PersistGate} from 'redux-persist/integration/react';
import {navigationRef} from './src/utilities/rootNavigation';
import {NavigationContainer} from '@react-navigation/native';
import MainNavigator from './src/navigator';
import {THEME} from './src/styles/style-constants';
import {store, persistor} from './src/redux/store';
import ToastComponent from './src/common/Toast';

function App() {
  LogBox.ignoreAllLogs();
  return (
      <SafeAreaView className="h-full">
        <StoreProvider store={store}>
          <PersistGate persistor={persistor}>
            <PaperProvider theme={THEME}>
              <NavigationContainer ref={navigationRef}>
                <MainNavigator />
                <ToastComponent />
              </NavigationContainer>
            </PaperProvider>
          </PersistGate>
        </StoreProvider>
      </SafeAreaView>
  );
}

export default App;
