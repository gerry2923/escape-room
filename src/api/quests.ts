import type { AxiosInstance } from 'axios';
import { APIRoute } from '../const';
import type { TQuest } from '../types';

export const getQuests = async (api: AxiosInstance): Promise<TQuest[]> => {
  const { data } = await api.get<TQuest[]>(APIRoute.Quests);
  return data;
};
