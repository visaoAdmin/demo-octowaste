import {combineReducers} from 'redux';
import userReducer from './userReducer'; // import your reducer

const rootReducer = combineReducers({
  user: userReducer, // add your reducer here
});

export default rootReducer;
