// src/store/slices/booking-slice/booking-slice.ts
import { createSlice } from '@reduxjs/toolkit';
import { TPlace } from '../../../types/booking';
import { fetchBookingInfo, submitBooking } from './booking-thunk';
import type { RootState } from '../../store';
import { NameSpace } from '../../../const';

export interface BookingState {
  bookingInfo: TPlace[] | null;
  isBookingInfoLoading: boolean;
  bookingInfoError: string | null;

  isSubmitting: boolean;
  submitError: string | null;
  isSuccess: boolean;
}

const initialState: BookingState = {
  bookingInfo: null,
  isBookingInfoLoading: false,
  bookingInfoError: null,
  isSubmitting: false,
  submitError: null,
  isSuccess: false,
};

export const bookingSlice = createSlice({
  name: "booking",
  initialState,
  reducers: {
    resetBookingState: (state) => {
      state.bookingInfo = null;
      state.isBookingInfoLoading = false;
      state.bookingInfoError = null;
      state.isSubmitting = false;
      state.submitError = null;
      state.isSuccess = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchBookingInfo.pending, (state) => {
        state.isBookingInfoLoading = true;
        state.bookingInfoError = null;
      })
      .addCase(fetchBookingInfo.fulfilled, (state, action) => {
        state.isBookingInfoLoading = false;
        state.bookingInfo = action.payload;
      })
      .addCase(fetchBookingInfo.rejected, (state, action) => {
        state.isBookingInfoLoading = false;
        state.bookingInfoError =
          action.payload ?? "Не удалось загрузить данные для бронирования";
      })
      .addCase(submitBooking.pending, (state) => {
        state.isSubmitting = true;
        state.submitError = null;
        state.isSuccess = false;
      })
      .addCase(submitBooking.fulfilled, (state) => {
        state.isSubmitting = false;
        state.isSuccess = true;
      })
      .addCase(submitBooking.rejected, (state, action) => {
        state.isSubmitting = false;
        state.submitError =
          action.payload ?? "Ошибка при отправке бронирования";
      });
  },
});

export const bookingActions = {
  ...bookingSlice.actions,
  fetchBookingInfo,
  submitBooking,
};


export const selectPlaceInfo = (state: RootState) =>
  state[NameSpace.Booking].bookingInfo;
export const selectPlaceInfoLoading = (state: RootState) =>
  state[NameSpace.Booking].isBookingInfoLoading;
export const selectPlaceInfoError = (state: RootState) =>
  state[NameSpace.Booking].bookingInfoError;

export const selectBookingSubmitting = (state: RootState) =>
  state[NameSpace.Booking].isSubmitting;
export const selectBookingSubmitError = (state: RootState) =>
  state[NameSpace.Booking].submitError;
export const selectBookingSuccess = (state: RootState) =>
  state[NameSpace.Booking].isSuccess;

export default bookingSlice.reducer;
