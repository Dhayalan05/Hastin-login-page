import { configureStore } from '@reduxjs/toolkit';
import rootReducer from '../Redux/RootReducer';  
import rootSaga from './RootSaga';
import createSagaMiddleware from 'redux-saga';
import containerReducer from '../Redux/Reducer_Flie/CountainerReducer';


const sagaMiddleware = createSagaMiddleware();

const store = configureStore({
  reducer: rootReducer, 
  container: containerReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ thunk: false }).concat(sagaMiddleware),
});

sagaMiddleware.run(rootSaga);

export default store;