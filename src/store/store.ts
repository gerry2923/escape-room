import { combineReducers, configureStore } from '@reduxjs/toolkit';
import { createAPI } from '../api';
import { NameSpace } from '../const';
import { userReducer } from './slices/user-slice';
import { questsReducer } from './slices/quests-slice';
import { questReducer } from './slices/quest-slice';
import { bookingReducer } from './slices/booking-slice';
import { reservationReducer } from './slices/reservation-slice';

export const api = createAPI();
const reducer = combineReducers({
  [NameSpace.User]: userReducer,
  [NameSpace.Quests]: questsReducer,
  [NameSpace.Quest]: questReducer,
  [NameSpace.Booking]: bookingReducer,
  [NameSpace.Reservation]: reservationReducer,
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
