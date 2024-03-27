import {createStore, applyMiddleware} from 'redux';
import {persistStore, persistReducer} from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';
import thunk from 'redux-thunk';
import logger from 'redux-logger';
import rootReducer from './reducers'; // import your root reducer
import axiosInstance from '../remote/axios';

const persistConfig = {
  key: 'Octawaste-app',
  storage: AsyncStorage,
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

// Apply middleware including thunk and logger
const middleware = applyMiddleware(
  thunk.withExtraArgument({
    api: axiosInstance,
  }),
  logger,
);

export const store = createStore(persistedReducer, middleware);
export const persistor = persistStore(store);
