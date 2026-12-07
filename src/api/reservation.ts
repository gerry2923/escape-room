import { AxiosInstance } from 'axios';
import { generatePath } from 'react-router-dom';
import { APIRoute } from '../const';
import { TReservation } from '../types/reservation';


export const getReservations = async (
  api: AxiosInstance
): Promise<TReservation[]> => {

  const { data } = await api.get<TReservation[]>(APIRoute.Reservations);
  return data;
};


export const deleteReservation = async (
  api: AxiosInstance,
  reservationId: string
): Promise<void> => {

  const url = generatePath(APIRoute.ReservationDelete, { id: reservationId });
  await api.delete(url);
};
