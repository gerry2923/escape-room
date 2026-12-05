import type { AxiosInstance } from 'axios';
import { APIRoute } from '../const';
import { TLoginData, TUser } from '../types';


export const loginRequest = async (
  api: AxiosInstance,
  { email, password }: TLoginData,
): Promise<TUser> => {
  const { data } = await api.post<TUser>(APIRoute.Login, { email, password });
  return data;
};

export const logoutRequest = async (api: AxiosInstance): Promise<void> => {
  await api.delete(APIRoute.Logout);
};

export const fetchUserRequest = async (api: AxiosInstance): Promise<TUser> => {
  const { data } = await api.get<TUser>(APIRoute.Login);
  return data;
};
