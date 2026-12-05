// import { createAsyncThunk } from '@reduxjs/toolkit';
// import { AxiosInstance } from 'axios';

// export const createAppAsyncThunk = createAsyncThunk
// .withTypes<{
//   extra : AxiosInstance;
// }>();

import { createAsyncThunk } from '@reduxjs/toolkit';
import type { AxiosInstance } from 'axios';

import type { RootState } from './store';

type ThunkExtraArguments = AxiosInstance;

const createAppAsyncThunk = createAsyncThunk.withTypes<{
  state: RootState;
  extra: ThunkExtraArguments;
  rejectValue: string;
}>();

export { createAppAsyncThunk };
