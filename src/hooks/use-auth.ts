import { useAppSelector } from './use-app-hooks';
import { AuthorizationStatus } from '../const';
import { selectAuthorizationStatus } from '../store/slices/user-slice';

export const useAuth = () => {
  const status = useAppSelector(selectAuthorizationStatus);
  return status === AuthorizationStatus.Auth;
};
