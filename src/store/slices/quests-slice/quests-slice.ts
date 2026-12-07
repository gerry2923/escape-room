import { createSlice } from '@reduxjs/toolkit';
import type { TQuest } from '../../../types';
import { fetchQuests } from './quests-thunk';
import type { RootState } from '../../store';
import { NameSpace } from '../../../const';

export interface QuestsState {
  quests: TQuest[];
  isQuestsLoading: boolean;
  isQuestsError: boolean;
}

const initialState: QuestsState = {
  quests: [],
  isQuestsLoading: false,
  isQuestsError: false,
};


export const questsSlice = createSlice({
  name: 'quests',
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(fetchQuests.pending, (state) => {
        state.isQuestsLoading = true;
        state.isQuestsError = false;
      })
      .addCase(fetchQuests.fulfilled, (state, action) => {
        state.quests = action.payload;
        state.isQuestsLoading = false;
      })
      .addCase(fetchQuests.rejected, (state) => {
        state.isQuestsError = true;
        state.isQuestsLoading = false;
      });
  },
});


export const questsActions = {fetchQuests};

export const selectQuests = (state: RootState) => state[NameSpace.Quests].quests;

export const selectQuestsLoading = (state: RootState) => state[NameSpace.Quests].isQuestsLoading;

export const selectQuestsError = (state: RootState) => state[NameSpace.Quests].isQuestsError;

export default questsSlice.reducer;
