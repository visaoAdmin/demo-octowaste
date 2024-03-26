import {applyMiddleware, compose} from 'redux';
import {configureStore} from '@reduxjs/toolkit';

import persistStore from 'redux-persist/es/persistStore';
import indexReducer from './reducers/index';
import Config from 'react-native-config';
import thunk from 'redux-thunk';
import {createLogger} from 'redux-logger';
import axiosInstance from './../remote/axios';

const logger = createLogger();

/**
 * returns list of middlewares
 *
 * @return Array[]
 */
const configureMiddlewares = () => {
  const middlewares = [
    thunk.withExtraArgument({
      api: axiosInstance,
    }),
  ];

  if (Config.NODE_ENV === 'development') {
    middlewares.push(logger);
  }

  return middlewares;
};

const middlewares = compose(applyMiddleware(...configureMiddlewares()));
const store = configureStore(indexReducer, middlewares);
const persistor = persistStore(store);

export default {
  store,
  persistor,
};
