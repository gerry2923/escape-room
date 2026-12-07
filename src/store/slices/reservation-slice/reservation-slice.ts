import { createSlice } from '@reduxjs/toolkit';
import { TReservation } from '../../../types/reservation';
import { fetchReservations, removeReservation } from './reservation-thunk';
import type { RootState } from '../../store';
import { NameSpace } from '../../../const';

export interface ReservationState {
  reservations: TReservation[];
  isReservationsLoading: boolean;
  reservationsError: string | null;
  deletingReservationId: string | null;
  deleteError: string | null;
}

const initialState: ReservationState = {
  reservations: [],
  isReservationsLoading: false,
  reservationsError: null,
  deletingReservationId: null,
  deleteError: null,
};

export const reservationSlice = createSlice({
  name: "reservation",
  initialState,
  reducers: {
    resetReservationState: (state) => {
      state.reservations = [];
      state.reservationsError = null;
      state.deleteError = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchReservations.pending, (state) => {
        state.isReservationsLoading = true;
        state.reservationsError = null;
      })
      .addCase(fetchReservations.fulfilled, (state, action) => {
        state.isReservationsLoading = false;
        state.reservations = action.payload;
      })
      .addCase(fetchReservations.rejected, (state, action) => {
        state.isReservationsLoading = false;
        state.reservationsError =
          action.payload ?? "Ошибка загрузки бронирований";
      })


      .addCase(removeReservation.pending, (state, action) => {
        state.deletingReservationId = action.meta.arg; // Запоминаем ID удаляемого
        state.deleteError = null;
      })
      .addCase(removeReservation.fulfilled, (state, action) => {
        state.deletingReservationId = null;
        // Удаляем карточку из массива на клиенте (согласно ТЗ п. 1.1.6)
        state.reservations = state.reservations.filter(
          (reservation) => reservation.id !== action.meta.arg,
        );
      })
      .addCase(removeReservation.rejected, (state, action) => {
        state.deletingReservationId = null;
        state.deleteError = action.payload ?? "Ошибка при удалении";
      });
  },
});

export const reservationActions = {...reservationSlice.actions};
export default reservationSlice.reducer;

export const selectReservations = (state: RootState) =>
  state[NameSpace.Reservation].reservations;

export const selectReservationsLoading = (state: RootState) =>
  state[NameSpace.Reservation].isReservationsLoading;

export const selectReservationsError = (state: RootState) =>
  state[NameSpace.Reservation].reservationsError;

export const selectDeletingReservationId = (state: RootState) =>
  state[NameSpace.Reservation].deletingReservationId;

export const selectDeleteError = (state: RootState) =>
  state[NameSpace.Reservation].deleteError;
