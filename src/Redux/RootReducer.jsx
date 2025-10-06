
import { combineReducers } from '@reduxjs/toolkit';
import userReducer from './Reducer_Flie/UserReducer';
import containerReducer from './Reducer_Flie/CountainerReducer';

const rootReducer = combineReducers({
  user: userReducer,
  container : containerReducer,
});



export default rootReducer;