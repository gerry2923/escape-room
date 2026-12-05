import { createSlice } from '@reduxjs/toolkit';
import type { RootState } from '../../store';
import { TUser } from '../../../types';
import { AuthorizationStatus, NameSpace, RequestStatus } from '../../../const';
import { checkAuth, login, logout } from './user-thunk';

const DEFAULT_LOGIN_ERROR_MESSAGE = 'Что-то пошло не так. Попробуйте позже';

export interface UserState {
  user: TUser | null;
  authorizationStatus: AuthorizationStatus;
  requestStatus: RequestStatus;
  loginError: string | null;
}

const initialState: UserState = {
  user: null,
  authorizationStatus: AuthorizationStatus.Unknown,
  requestStatus: RequestStatus.Idle,
  loginError: null,
};

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(checkAuth.pending, (state) => {
        state.requestStatus = RequestStatus.Loading;
      })
      .addCase(checkAuth.fulfilled, (state, action) => {
        state.requestStatus = RequestStatus.Success;
        state.user = action.payload;
        state.authorizationStatus = AuthorizationStatus.Auth;
      })
      .addCase(checkAuth.rejected, (state) => {
        state.requestStatus = RequestStatus.Failed;
        state.authorizationStatus = AuthorizationStatus.NoAuth;
      })
      .addCase(login.pending, (state) => {
        state.requestStatus = RequestStatus.Loading;
        state.authorizationStatus = AuthorizationStatus.Unknown;
        state.loginError = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.requestStatus = RequestStatus.Success;
        state.authorizationStatus = AuthorizationStatus.Auth;
        state.user = action.payload;
      })
      .addCase(login.rejected, (state, action) => {
        state.requestStatus = RequestStatus.Failed;
        state.authorizationStatus = AuthorizationStatus.NoAuth;
        state.loginError = action.payload ?? DEFAULT_LOGIN_ERROR_MESSAGE;
      })
      .addCase(logout.pending, (state) => {
        state.requestStatus = RequestStatus.Loading;
      })
      .addCase(logout.fulfilled, (state) => {
        state.requestStatus = RequestStatus.Success;
        state.authorizationStatus = AuthorizationStatus.NoAuth;
        state.user = null;
      })
      .addCase(logout.rejected, (state) => {
        state.requestStatus = RequestStatus.Failed;
        state.authorizationStatus = AuthorizationStatus.NoAuth;
        state.user = null;
      });
  }
});

export const userActions = { ...userSlice.actions, checkAuth, login, logout };

export const selectAuthorizationStatus = (state: RootState) =>
  state[NameSpace.User].authorizationStatus;

export const selectUser = (state: RootState) =>
  state[NameSpace.User].user;

export const selectRequestStatus = (state: RootState) =>
  state[NameSpace.User].requestStatus;

export const selectLoginError = (state: RootState) =>
  state[NameSpace.User].loginError;

export default userSlice.reducer;
