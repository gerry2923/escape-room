import { useForm } from 'react-hook-form';
import { EMAIL_PATTERN, PASSWORD_PATTERN } from '../../const';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { login, selectLoginError } from '../../store/slices/user-slice';
import { TLoginData } from '../../types';


function LoginForm(): JSX.Element {
  const dispatch = useAppDispatch();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TLoginData>();

  const loginError = useAppSelector(selectLoginError);

  const handleFormSubmit = ({ email, password }: TLoginData) => {
    dispatch(login({ email, password }));
  };

  return (
    <form
      className='login-form'
      onSubmit={
        handleSubmit(handleFormSubmit)
      }
      noValidate
    >
      <div className='login-form__inner-wrapper'>
        <h1 className='title title--size-s login-form__title'>Вход</h1>
        <div className='login-form__inputs'>
          <div className='custom-input login-form__input'>
            <label className='custom-input__label' htmlFor='email'>E&nbsp;&ndash;&nbsp;mail</label>
            <input
              type='email'
              id='email'
              placeholder='Адрес электронной почты'
              aria-invalid={errors.email ? 'true' : 'false'}
              {...register('email', {
                required: 'Укажите адрес электронной почты',
                pattern: {
                  value: EMAIL_PATTERN,
                  message: 'Введите корректный адрес электронной почты',
                },
              })}
            />
            {errors.email && (
              <span className='custom-input__error' role='alert'>{errors.email.message}</span>
            )}
          </div>
          <div className='custom-input login-form__input'>
            <label className='custom-input__label' htmlFor='password'>Пароль</label>
            <input
              type='password'
              id='password'
              placeholder='Пароль'
              aria-invalid={errors.password ? 'true' : 'false'}
              {...register('password', {
                required: 'Укажите пароль',
                pattern: {
                  value: PASSWORD_PATTERN,
                  message: 'Пароль должен содержать от 3 до 15 символов, минимум одну букву и одну цифру',
                },
              })}
            />
            {errors.password && (
              <span className='custom-input__error' role='alert'>{errors.password.message}</span>
            )}
          </div>
        </div>
        {loginError && (
          <p className='login-form__error' role='alert'>{loginError}</p>
        )}
        <button className='btn btn--accent btn--general login-form__submit' type='submit'>
          Войти
        </button>
      </div>
      <label className='custom-checkbox login-form__checkbox'>
        <input type='checkbox' name='user-agreement' />
        <span className='custom-checkbox__icon'>
          <svg width='20' height='17' aria-hidden>
            <use xlinkHref='#icon-tick'></use>
          </svg>
        </span>
        <span className='custom-checkbox__label'>
          Я&nbsp;согласен с
          <a className='link link--active-silver link--underlined' href='#'>правилами обработки персональных данных</a>
          &nbsp;и пользовательским соглашением
        </span>
      </label>
    </form>
  );
}

export default LoginForm;
