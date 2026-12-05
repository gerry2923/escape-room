import { HelmetProvider } from 'react-helmet-async';
import { Route, BrowserRouter, Routes } from 'react-router-dom';
import { AppRoute, AuthorizationStatus } from '../../const';
import CatalogPage from '../../pages/catalog-page';
import ContactsPage from '../../pages/contacts-page';
import QuestPage from '../../pages/quest-page';
import LoginPage from '../../pages/login-page';
import UserBookingsPage from '../../pages/user-bookings-page';
import BookingPage from '../../pages/booking-page';
import NotFoundPage from '../../pages/not-found-page';
import { selectAuthorizationStatus, checkAuth } from '../../store/slices/user-slice';
import { useAppSelector } from '../../hooks';
import { getToken } from '../../services';
import { useEffect } from 'react';
import PrivateRoute from '../private-route';
import Spinner from '../spinner';


{/*
  В AppRoute используем Booking = '/quest/:id/booking, а тут
  генерируем id из стора по quest.id
  <Route path={AppRoute.Quest} element={generatePath(AppRoute.Quest, { id: String(quest.id) })} />;
  import { Route, BrowserRouter, Routes, generatePath } from 'react-router-dom';
  */}

function App(): JSX.Element {
  const authorizationStatus = useAppSelector(selectAuthorizationStatus);
  const token = getToken();

  // проверяем есть ли токен. Если есть, то логинимся
  useEffect(() => {
    if (token) {
      checkAuth();
    }
  }, [token]);

  if (authorizationStatus === AuthorizationStatus.Unknown) {
    return <Spinner />;
  }
  return (
    <HelmetProvider>
      <BrowserRouter future={{
        v7_relativeSplatPath: true,
        v7_startTransition: true,
      }}>
        <Routes>
          <Route path={AppRoute.Main} element={<CatalogPage />} />
          <Route path={AppRoute.Contacts} element={<ContactsPage />} />
          {/* <Route path={`${AppRoute.Quest}/:id`} element={<QuestPage />} /> */}
          <Route path={AppRoute.Quest} element={<QuestPage />} />

          <Route path={AppRoute.Login}
            element={
              <PrivateRoute onlyUnAuth>
                <LoginPage />
              </PrivateRoute>
            }
          />

          <Route path={`${AppRoute.UserBookings}`}
            element={
              <PrivateRoute>
                <UserBookingsPage />
              </PrivateRoute>
            }
          />

          <Route path={AppRoute.Booking} element={
            <PrivateRoute>
              <BookingPage />
            </PrivateRoute>
          }
          />

          <Route path='*' element={<NotFoundPage />} />

        </Routes>
      </BrowserRouter>
    </HelmetProvider>
  );
}

export default App;
