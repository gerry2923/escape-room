import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { AppRoute } from '../../const';

function NotFoundPage(): JSX.Element {
  return (
    <>

      <Helmet>
        <title>404</title>
      </Helmet>
      <h1 style={{
        width: 'fit-content',
        height: 'min-content',
        margin: '70px auto 40px',
        fontSize: '56px',
        fontWeight: 'bold',
        textAlign: 'center',
      }}
      >{' 404 -> 4😣4.'}<br />
        <small style={{
          margin: '0 auto',
        }}
        >{'Ууууупыс! Страничка не найдена!'}
        </small>
      </h1>

      <Link to={AppRoute.Main}
        style={{
          width: 'fit-content',
          display: 'block',
          margin: '0 auto',
          fontSize: '32px',
          textDecoration: 'underline',
          color: '#000066',
        }}
      >
        go to main page
      </Link>

    </>
  );
}
export default NotFoundPage;
