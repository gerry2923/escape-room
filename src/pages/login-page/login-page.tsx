import { Helmet } from 'react-helmet-async';
import Header from '../../components/header';
import Footer from '../../components/footer';
import LoginForm from '../../components/login-form';

function LoginPage(): JSX.Element {
  return (
    <div className="wrapper">
      <Helmet>
        <title>Авторизация - Escape Room</title>
      </Helmet>
      <Header />
      <main className="decorated-page login">
        <div className="decorated-page__decor" aria-hidden>
          <picture>
            <source type="image/webp" srcSet="img/content/maniac/maniac-size-m.webp, img/content/maniac/maniac-size-m@2x.webp 2x" />
            <img
              src="img/content/maniac/maniac-size-m.jpg"
              srcSet="img/content/maniac/maniac-size-m@2x.jpg 2x"
              width="1366"
              height="768"
              alt=""
            />
          </picture>
        </div>

        <div className="container container--size-l">
          <div className="login__form">
            <LoginForm />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default LoginPage;
