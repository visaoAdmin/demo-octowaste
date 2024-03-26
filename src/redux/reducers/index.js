import {combineReducers} from 'redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {persistReducer} from 'redux-persist';

import {USER_LOGGED_OUT} from '../../constants/actions';
import * as UserReducer from './userReducer';


const STORAGE_KEY_ROOT = 'StudyTorchApp';
const STORAGE_PERSIST_PREFIX = 'persist';

const indexPersistConfig = {
  key: STORAGE_KEY_ROOT,
  storage: AsyncStorage,
  whitelist: ['userState'],
};

const AppReducer = combineReducers({
  userState: UserReducer.reduce,
});

const IndexReducer = (state, action) => {
  if (action.type === USER_LOGGED_OUT) {
    const clearAsyncStorage = async () => {
      try {
        const keys = await AsyncStorage.getAllKeys();
        await AsyncStorage.multiRemove(
          keys.filter(key => key.startsWith(STORAGE_PERSIST_PREFIX)),
        );
        return AppReducer(undefined, action);
      } catch (error) {
        return AppReducer(state, action);
      }
    };
    clearAsyncStorage();
  } else {
    return AppReducer(state, action);
  }
};

export default persistReducer(indexPersistConfig, IndexReducer);
