import { combineReducers, configureStore } from '@reduxjs/toolkit';
import { createAPI } from '../api';
import { NameSpace } from '../const';
import { userReducer } from './slices/user-slice';
import { questsReducer } from './slices/quests-slice';

export const api = createAPI();
const reducer = combineReducers({
  [NameSpace.User]: userReducer,
  [NameSpace.Quests]: questsReducer,

});

export const store = configureStore({
  reducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      thunk: {
        extraArgument: api,
      }
    }),

});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
