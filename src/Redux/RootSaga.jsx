import { all } from 'redux-saga/effects';
import userSaga from './Saga_File/UserSaga';
import containerSaga from './Saga_File/CountainerSaga';

export default function* rootSaga() {
  yield all([userSaga(),
    containerSaga(),
  
  ]);
}