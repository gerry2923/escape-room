import { fetchUserRequest, loginRequest, logoutRequest } from '../../../api/auth';
import { dropToken, getToken, saveToken } from '../../../services';
import type { TLoginData, TUser } from '../../../types';
import { createAppAsyncThunk } from '../../create-thunk';


export const checkAuth = createAppAsyncThunk<TUser, undefined>(
  'user/checkAuth',
  async (_arg, { extra: api, rejectWithValue }) => {
    if (!getToken()) {
      return rejectWithValue('Нет токена');
    }

    try {
      return await fetchUserRequest(api);
    } catch {
      dropToken();
      return rejectWithValue('Не авторизован');
    }
  }
);

export const login = createAppAsyncThunk<TUser, TLoginData>(
  'user/login',
  async (credentials, { extra: api, rejectWithValue }) => {
    try {
      const user = await loginRequest(api, credentials);
      saveToken(user.token);
      console.log(user);
      return user;
    } catch {
      return rejectWithValue('Неверный email или пароль');
    }
  }
);

export const logout = createAppAsyncThunk<void, undefined>(
  'user/logout',
  async (_arg, { extra: api }) => {
    try {
      await logoutRequest(api);
    } finally {
      dropToken();
    }
  }
);
