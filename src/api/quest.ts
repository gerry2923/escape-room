import { AxiosInstance } from 'axios';
import { APIRoute } from '../const';
import type { TQuestInfo } from '../types';
import { generatePath } from 'react-router-dom';

export const getQuest = async (
  api: AxiosInstance,
  questId: string,
): Promise<TQuestInfo> => {

  const url = generatePath(APIRoute.Quest, { id: questId });
  const { data } = await api.get<TQuestInfo>(url);
  return data;
};
