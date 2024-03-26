import {applyMiddleware, compose} from 'redux';
import get from 'lodash/get';
import Config from 'react-native-config';
import {configureStore} from '@reduxjs/toolkit';
import {createLogger} from 'redux-logger';
import {withExtraArgument} from 'redux-thunk';
import persistStore from 'redux-persist/es/persistStore';
import indexReducer from './reducers';
import axiosInstance from './../remote/axios';

const configureMiddlewares = () => {
  const middlewares = [
    withExtraArgument({
      api: axiosInstance,
    }),
  ];

  if (get(Config, 'NODE_ENV') === 'development') {
    const logger = createLogger();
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
