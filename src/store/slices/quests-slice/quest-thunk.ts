import { getQuests } from '../../../api/quests';
import { TQuest } from '../../../types';
import { createAppAsyncThunk } from '../../create-thunk';

export const fetchQuests = createAppAsyncThunk<TQuest[], undefined>(
  'quests/fetchQuests',
  async (_, { extra: api }) => {
    const quests = await getQuests(api);
    return quests;
  }

);
