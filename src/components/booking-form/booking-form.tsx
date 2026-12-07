// src/components/booking-form/booking-form.tsx
import { useForm } from 'react-hook-form';
import { useEffect } from 'react';
import { TQuestInfo } from '../../types/quest';
import { TPlace, TBookingPayload, TBookingDate } from '../../types/booking';
import { NAME_MAX_LENGTH, NAME_MIN_LENGTH, PHONE_PATTERN } from '../../const';

// Данные формы теперь включают выбранный слот (комбинированная строка, например "today|09:45")
export type TBookingFormData = {
  slot: string;
  contactPerson: string;
  phone: string;
  peopleCount: number;
  withChildren: boolean;
  agreement: boolean;
};

type BookingFormProps = {
  quest: TQuestInfo;
  selectedPlace: TPlace; // Передаем место, чтобы отрисовать его слоты
  isSubmitting: boolean;
  onSubmit: (formData: Omit<TBookingPayload, 'placeId'>) => void;
};

function BookingForm({ quest, selectedPlace, isSubmitting, onSubmit }: BookingFormProps): JSX.Element {
  const {
    register,
    handleSubmit,
    resetField, // Используем для сброса времени при смене места
    formState: { errors },
  } = useForm<TBookingFormData>({
    defaultValues: {
      contactPerson: '',
      phone: '',
      peopleCount: quest.peopleMinMax[0],
      withChildren: false,
      agreement: false,
      slot: '', // По умолчанию время не выбрано
    },
  });

  // Если пользователь кликнул на другой маркер на карте, сбрасываем выбранное время
  useEffect(() => {
    resetField('slot');
  }, [selectedPlace.id, resetField]);

  const handleFormSubmit = (data: TBookingFormData) => {
    // Отделяем чекбокс согласия и слот от остальных данных
    const { agreement, slot, ...restData } = data;

    // Парсим слот: "today|09:45" -> date: 'today', time: '09:45'
    const [date, time] = slot.split('|') as [TBookingDate, string];

    const payload: Omit<TBookingPayload, 'placeId'> = {
      ...restData,
      date,
      time,
    };

    onSubmit(payload);
  };

  return (
    <form className="booking-form" onSubmit={handleSubmit(handleFormSubmit)}>
      {/* ================= БЛОК ВЫБОРА ДАТЫ И ВРЕМЕНИ ================= */}
      <fieldset className="booking-form__section">
        <legend className="visually-hidden">Выбор даты и времени</legend>

        {(['today', 'tomorrow'] as TBookingDate[]).map((date) => (
          <fieldset className="booking-form__date-section" key={date}>
            <legend className="booking-form__date-title">
              {date === 'today' ? 'Сегодня' : 'Завтра'}
            </legend>
            <div className="booking-form__date-inner-wrapper">
              {selectedPlace.slots[date].map((slot) => {
                // Формируем уникальное значение для радиокнопки: "today|09:45"
                const slotValue = `${date}|${slot.time}`;

                return (
                  <label className="custom-radio booking-form__date" key={slotValue}>
                    <input
                      type="radio"
                      value={slotValue}
                      disabled={!slot.isAvailable || isSubmitting}
                      {...register('slot', {
                        required: 'Выберите время бронирования',
                      })}
                    />
                    <span className="custom-radio__label">{slot.time}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        ))}
        {errors.slot && (
          <span className="booking-form__error" style={{ color: 'red', display: 'block', marginTop: '10px' }}>
            {errors.slot.message}
          </span>
        )}
      </fieldset>

      {/* ================= БЛОК КОНТАКТНОЙ ИНФОРМАЦИИ ================= */}
      <fieldset className="booking-form__section">
        <legend className="visually-hidden">Контактная информация</legend>

        {/* Имя */}
        <div className="custom-input booking-form__input">
          <label className="custom-input__label" htmlFor="contactPerson">
            Ваше имя
          </label>
          <input
            type="text"
            id="contactPerson"
            placeholder="Имя"
            disabled={isSubmitting}
            {...register('contactPerson', {
              required: 'Введите имя',
              minLength: { value: NAME_MIN_LENGTH, message: `Минимум ${NAME_MIN_LENGTH} символ` },
              maxLength: { value: NAME_MAX_LENGTH, message: `Максимум ${NAME_MAX_LENGTH} символов` },
            })}
          />
          {errors.contactPerson && <span className="booking-form__error" style={{ color: 'red' }}>{errors.contactPerson.message}</span>}
        </div>

        {/* Телефон */}
        <div className="custom-input booking-form__input">
          <label className="custom-input__label" htmlFor="phone">
            Контактный телефон
          </label>
          <input
            type="tel"
            id="phone"
            placeholder="Телефон"
            disabled={isSubmitting}
            {...register('phone', {
              required: 'Введите телефон',
              pattern: { value: PHONE_PATTERN, message: 'Формат: +7 (000) 000-00-00' },
            })}
          />
          {errors.phone && <span className="booking-form__error" style={{ color: 'red' }}>{errors.phone.message}</span>}
        </div>

        {/* Количество участников */}
        <div className="custom-input booking-form__input">
          <label className="custom-input__label" htmlFor="peopleCount">
            Количество участников
          </label>
          <input
            type="number"
            id="peopleCount"
            placeholder="Количество участников"
            disabled={isSubmitting}
            {...register('peopleCount', {
              required: 'Укажите количество',
              valueAsNumber: true,
              min: { value: quest.peopleMinMax[0], message: `Мин. ${quest.peopleMinMax[0]} чел.` },
              max: { value: quest.peopleMinMax[1], message: `Макс. ${quest.peopleMinMax[1]} чел.` },
            })}
          />
          {errors.peopleCount && <span className="booking-form__error" style={{ color: 'red' }}>{errors.peopleCount.message}</span>}
        </div>

        {/* Чекбокс "Будут дети" */}
        <label className="custom-checkbox booking-form__checkbox booking-form__checkbox--children">
          <input
            type="checkbox"
            disabled={isSubmitting}
            {...register('withChildren')}
          />
          <span className="custom-checkbox__icon">
            <svg width="20" height="17" aria-hidden={true}>
              <use xlinkHref="#icon-tick"></use>
            </svg>
          </span>
          <span className="custom-checkbox__label">
            Со&nbsp;мной будут дети
          </span>
        </label>
      </fieldset>

      {/* Кнопка отправки (в HTML она стоит ПЕРЕД чекбоксом согласия) */}
      <button className="btn btn--accent btn--cta booking-form__submit" type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Отправка...' : 'Забронировать'}
      </button>

      {/* Чекбокс согласия */}
      <label className="custom-checkbox booking-form__checkbox booking-form__checkbox--agreement">
        <input
          type="checkbox"
          disabled={isSubmitting}
          {...register('agreement', {
            required: 'Необходимо согласие с правилами',
          })}
        />
        <span className="custom-checkbox__icon">
          <svg width="20" height="17" aria-hidden={true}>
            <use xlinkHref="#icon-tick"></use>
          </svg>
        </span>
        <span className="custom-checkbox__label">
          Я&nbsp;согласен с{' '}
          <a className="link link--active-silver link--underlined" href="/#">
            правилами обработки персональных данных
          </a>
          &nbsp;и пользовательским соглашением
        </span>
      </label>
      {errors.agreement && <span className="booking-form__error" style={{ color: 'red' }}>{errors.agreement.message}</span>}
    </form>
  );
}

export default BookingForm;
