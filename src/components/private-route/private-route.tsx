import { Navigate, useLocation, type Location } from 'react-router-dom';
import { AppRoute } from '../../const';
import { selectUser } from '../../store/slices/user-slice';
import { useAppSelector } from '../../hooks';


type TPrivateRoute = {
  onlyUnAuth?: boolean;
  children: JSX.Element;
};

type TLocationState = {
  from?: Location;
};

const PrivateRoute = ({ children, onlyUnAuth = false }: TPrivateRoute) => {
  const location = useLocation();
  const user = useAppSelector(selectUser);

  if (onlyUnAuth && user) {
    const state = location.state as TLocationState | null;
    const from = state?.from?.pathname ?? AppRoute.Main;

    return <Navigate to={ from } />;
  }

  if (!onlyUnAuth && !user) {
    return <Navigate to={ AppRoute.Login } state={{ from: location }} />;
  }

  return children;
};

export default PrivateRoute;
