// src/pages/booking-page/booking-page.tsx
import { Helmet } from 'react-helmet-async';
import { useNavigate, useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';

// Компоненты
import Header from '../../components/header';
import Footer from '../../components/footer';
import Map from '../../components/map/map';
import BookingForm from '../../components/booking-form';
import Spinner from '../../components/spinner';
import NotFoundPage from '../not-found-page';

// Хуки и Redux
import { useActionCreators, useAppDispatch, useAppSelector } from '../../hooks';
import {
  bookingActions,
  selectPlaceInfo,
  selectPlaceInfoLoading,
  selectPlaceInfoError,
  selectBookingSubmitting,
  selectBookingSuccess,
  selectBookingSubmitError,
} from '../../store/slices/booking-slice/booking-slice';
import {
  questActions,
  selectQuest,
  selectQuestLoading,
  selectQuestError
} from '../../store/slices/quest-slice/quest-slice';

// Типы и константы
import { TPlace, TBookingPayload } from '../../types/booking';
import { AppRoute } from '../../const';

function BookingPage(): JSX.Element {
  const { id } = useParams();
  const navigate = useNavigate();

  // Получаем экшены
  const { fetchBookingInfo, submitBooking } = useActionCreators(bookingActions);
  const { fetchQuest } = useActionCreators(questActions);

  // Для очистки стейта при размонтировании (если нужно использовать)
  const dispatch = useAppDispatch();

  // Достаем данные и статусы из Redux
  const bookingInfo = useAppSelector(selectPlaceInfo); // TPlace[] | null
  const questInfo = useAppSelector(selectQuest);       // TQuestInfo | null

  const isBookingLoading = useAppSelector(selectPlaceInfoLoading);
  const isQuestLoading = useAppSelector(selectQuestLoading);

  const bookingError = useAppSelector(selectPlaceInfoError);
  const questError = useAppSelector(selectQuestError);

  const isSubmitting = useAppSelector(selectBookingSubmitting);
  const isSuccess = useAppSelector(selectBookingSuccess);
  const submitError = useAppSelector(selectBookingSubmitError);

  // Локальный стейт для выбранного места
  const [selectedPlace, setSelectedPlace] = useState<TPlace | null>(null);

  // 1. Загрузка данных
  useEffect(() => {
    if (id) {
      fetchBookingInfo(id);
      fetchQuest(id);
    }

    return () => {
      dispatch(bookingActions.resetBookingState())
    }}, [id, fetchBookingInfo, fetchQuest]);

  // 2. Установка первого места по умолчанию
  useEffect(() => {
    if (bookingInfo?.length && !selectedPlace) {
      setSelectedPlace(bookingInfo[0]);
    }
  }, [bookingInfo, selectedPlace]);

  // 3. Обработка успешного бронирования
  useEffect(() => {
    if (isSuccess) {
      toast.success('Квест успешно забронирован!');
      navigate(AppRoute.UserBookings); // Редирект в "Мои бронирования"
    }
  }, [isSuccess, navigate]);

  // 4. Обработка ошибки при бронировании
  useEffect(() => {
    if (submitError) {
      toast.error(submitError);
    }
  }, [submitError]);

  // Обработчик клика по маркеру
  const handleMarkerClick = (place: TPlace) => {
    setSelectedPlace(place);
  };

  // Обработчик отправки формы
  const handleFormSubmit = (formData: Omit<TBookingPayload, 'placeId'>) => {
    if (!id || !selectedPlace) {
      toast.error('Пожалуйста, выберите место проведения');
      return;
    }

    const payload: TBookingPayload = {
      ...formData,
      placeId: selectedPlace.id,
    };

    // Просто вызываем экшен. Успех и ошибку отловят useEffect выше.
    submitBooking({ questId: id, bookingData: payload });
  };

  // Проверка на загрузку
  if (isBookingLoading || isQuestLoading) {
    return <Spinner />;
  }

  // Проверка на ошибки или отсутствие данных
  if (bookingError || questError || !questInfo || !bookingInfo) {
    return <NotFoundPage />;
  }

  // Основной рендер
  return (
    <div className="wrapper">
      <Helmet>
        <title>Бронирование квеста - Escape Room</title>
      </Helmet>
      <Header />
      <main className="page-content decorated-page">
        <div className="decorated-page__decor" aria-hidden={true}>
          <picture>
            <source
              type="image/webp"
              srcSet={`${questInfo.previewImgWebp}, ${questInfo.coverImgWebp} 2x`}
            />
            <img
              src={questInfo.previewImg}
              srcSet={`${questInfo.previewImg}, ${questInfo.coverImg} 2x`}
              width="1366"
              height="1959"
              alt=""
            />
          </picture>
        </div>

        <div className="container container--size-s">
          <div className="page-content__title-wrapper">
            <h1 className="subtitle subtitle--size-l page-content__subtitle">
              Бронирование квеста
            </h1>
            <p className="title title--size-m title--uppercase page-content__title">
              {questInfo.title}
            </p>
          </div>

          <div className="page-content__item">
            <div className="booking-map">
              <div className="map">
                <div className="map__container">
                  <Map
                    places={bookingInfo}
                    selectedPlace={selectedPlace}
                    onMarkerClick={handleMarkerClick}
                  />
                </div>
              </div>
              <p className="booking-map__address">
                {selectedPlace?.location.address}
              </p>
            </div>
          </div>

          {selectedPlace && (
            <BookingForm
              quest={questInfo}
              selectedPlace={selectedPlace}
              isSubmitting={isSubmitting}
              onSubmit={handleFormSubmit}
            />
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default BookingPage;
