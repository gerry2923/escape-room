import { createAppAsyncThunk } from '../../create-thunk';
import { geTPlace, createBooking } from '../../../api/booking';
import { TPlace, TBookingPayload } from '../../../types/booking';


export const fetchBookingInfo = createAppAsyncThunk<
  TPlace[],
  string,
  { rejectValue: string }
>(
  'booking/fetchInfo',
  async (questId, { extra: api, rejectWithValue }) => {
    try {

      const data = await geTPlace(api, questId);
      return data;
    } catch (error) {

      return rejectWithValue(
        "Не удалось загрузить информацию о местах проведения квеста",
      );
    }
  },
);


export const submitBooking = createAppAsyncThunk<
  void,
  {
    questId: string;
    bookingData: TBookingPayload
  },
  { rejectValue: string }
>(
  'booking/submit',
  async ({ questId, bookingData }, { extra: api, rejectWithValue }) => {
    try {

      await createBooking(api, questId, bookingData);
    } catch (error) {
      return rejectWithValue(
        "Не удалось забронировать квест. Попробуйте позже.",
      );
    }
  },
);
