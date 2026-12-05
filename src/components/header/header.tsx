import { Link, NavLink, useLocation } from 'react-router-dom';
import { AppRoute } from '../../const';
import { useActionCreators, useAuth } from '../../hooks';
import { userActions } from '../../store/slices/user-slice';


const PHONE = '8 (000) 111-11-11';
const PHONE_LINK = 'tel:88003335599';

type AuthButtonProps = {
  isAuth: boolean;
};

function AuthButton({ isAuth }: AuthButtonProps): JSX.Element | null {
  const { pathname } = useLocation();
  const { logout } = useActionCreators(userActions);
  if (pathname === AppRoute.Login as string) {
    return null;
  }

  return isAuth ? (
    <Link
      className='btn btn--accent header__side-item'
      onClick={() => logout()}
      to={AppRoute.Main}
    >
      Выйти
    </Link>
  ) : (
    <Link
      className='btn header__side-item header__login-btn'
      to={AppRoute.Login}
    >
      Вход
    </Link>
  );
}

function Header(): JSX.Element {
  const isAuth = useAuth();

  return (
    <header className='header'>
      <div className='container container--size-l'>
        <span className='logo header__logo'>
          <svg width='134' height='52' aria-hidden>
            <use xlinkHref='#logo'></use>
          </svg>
        </span>
        <nav className='main-nav header__main-nav'>
          <ul className='main-nav__list'>

            <li className='main-nav__item'>
              <NavLink
                className={({ isActive }) => `link${isActive ? ' active' : ''}`}
                to={AppRoute.Main}
              >
              Квесты
              </NavLink>
            </li>

            <li className='main-nav__item'>
              <NavLink
                className={({ isActive }) => `link${isActive ? ' active' : ''}`}
                to={AppRoute.Contacts}
              >
              Контакты
              </NavLink>
            </li>

            {isAuth && (
              <li className='main-nav__item'>
                <NavLink
                  className={({ isActive }) => `link${isActive ? ' active' : ''}`}
                  to={AppRoute.UserBookings}
                >
                  Мои бронирования
                </NavLink>
              </li>
            )}

          </ul>
        </nav>
        <div className='header__side-nav'>
          <AuthButton isAuth={isAuth} />
          <a
            className='link header__side-item header__phone-link'
            href={PHONE_LINK}
          >{PHONE}
          </a>
        </div>
      </div>
    </header>
  );
}

export default Header;
