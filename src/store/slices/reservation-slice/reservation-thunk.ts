// src/store/slices/reservation-slice/reservation-thunk.ts
import { createAppAsyncThunk } from "../../create-thunk";
import { getReservations, deleteReservation } from "../../../api/reservation";
import { TReservation } from "../../../types/reservation";

export const fetchReservations = createAppAsyncThunk<
  TReservation[],
  void,
  { rejectValue: string }
>('reservation/fetchAll',
  async (_, { extra: api, rejectWithValue }) => {

    try {
    return await getReservations(api);
  } catch (error) {
    return rejectWithValue("Не удалось загрузить ваши бронирования");
  }
});

export const removeReservation = createAppAsyncThunk<
  void,
  string,
  { rejectValue: string }
>('reservation/delete',
  async (reservationId, { extra: api, rejectWithValue }) => {

    try {
      await deleteReservation(api, reservationId);
    } catch (error) {
      return rejectWithValue("Не удалось отменить бронирование");
    }
  },
);
