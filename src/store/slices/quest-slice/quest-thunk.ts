import { getQuest } from "../../../api";
import { TQuestInfo } from "../../../types";
import { createAppAsyncThunk } from "../../create-thunk";

export const fetchQuest = createAppAsyncThunk<
  TQuestInfo,
  string,
  { rejectValue: string }
>("quest/fetchQuest", async (questId, { extra: api, rejectWithValue }) => {
  try {
    const data = await getQuest(api, questId);
    return data;
  } catch (error) {
    return rejectWithValue(
      "Не удалось загрузить информацию о квесте. Возможно, квест не существует",
    );
  }
});
