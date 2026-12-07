// src/api/booking.ts
import { AxiosInstance } from 'axios';
import { generatePath } from 'react-router-dom';
import { APIRoute } from '../const';
import { TPlace, TBookingPayload } from '../types/booking';


export const geTPlace = async (
  api: AxiosInstance,
  questId: string,
): Promise<TPlace[]> => {

  const url = generatePath(APIRoute.Booking, { id: questId });
  const { data } = await api.get<TPlace[]>(url);
  return data;
};


export const createBooking = async (
  api: AxiosInstance,
  questId: string,
  bookingData: TBookingPayload,
): Promise<void> => {

  const url = generatePath(APIRoute.Booking, { id: questId });
  await api.post(url, bookingData);
};
