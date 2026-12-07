import { createSlice } from '@reduxjs/toolkit';
import { TQuestInfo } from '../../../types';
import { fetchQuest } from './quest-thunk';
import { NameSpace } from '../../../const';
import { RootState } from '../../store';

export interface QuestState {
  questInfo: TQuestInfo | null;
  isQuestLoading: boolean;
  questError: string | null;
}

const initialState: QuestState = {
  questInfo: null,
  isQuestLoading: false,
  questError: null,
};

export const questSlice = createSlice({
  name: 'quest',
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(fetchQuest.pending, (state) => {
        state.isQuestLoading = true;
      })
      .addCase(fetchQuest.fulfilled, (state, action) => {
        state.isQuestLoading = false;
        state.questInfo = action.payload;
      })
      .addCase(fetchQuest.rejected, (state, action) => {
        state.isQuestLoading = false;
        state.questInfo = null;
        state.questError = action.payload || 'Неизвестная ошибка загрузки квеста';
      })
  }
});

export const questActions = {fetchQuest};

export const selectQuest = (state: RootState) => state[NameSpace.Quest].questInfo;

export const selectQuestLoading = (state: RootState) => state[NameSpace.Quest].isQuestLoading;

export const selectQuestError = (state: RootState) => state[NameSpace.Quest].questError;

export default questSlice.reducer;
