import { Helmet } from 'react-helmet-async';
import Header from '../../components/header';
import Footer from '../../components/footer';
import { generatePath, Link, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { questActions, selectQuest, selectQuestError, selectQuestLoading } from '../../store/slices/quest-slice/quest-slice';
import { useEffect } from 'react';
import { useActionCreators } from '../../hooks';
import Spinner from '../../components/spinner';
import { AppRoute, QUEST_LEVELS_RU, QUEST_TYPES_RU } from '../../const';
import NotFoundPage from '../not-found-page';
import { toast } from 'react-toastify';


function QuestPage(): JSX.Element {
  const { id } = useParams();

  const { fetchQuest } = useActionCreators(questActions);
  const questInfo = useSelector(selectQuest);
  const isLoading = useSelector(selectQuestLoading);
  const error = useSelector(selectQuestError);

  useEffect(() => {
    let isMounted = true;

    if (isMounted) {
      if (!id) {
        return;
      }
      fetchQuest(id)
    }

    return () => {
      isMounted = false;
    };

  }, [id, fetchQuest]);


  useEffect(() => {
    if (error) {
      toast.error(error, {
        position: "top-right",
        autoClose: 5000,
      });
    }
  }, [error]);

  if (isLoading) {
    return <Spinner />;
  }

  // Если ошибка есть, или данных нет — показываем страницу 404
  if (error || !questInfo) {
    return <NotFoundPage />;
  }


  return (
    <div className="wrapper">
      <Helmet>
        <title>Квест - Escape Room</title>
      </Helmet>
      <Header />
      <main className="decorated-page quest-page">
        <div className="decorated-page__decor" aria-hidden={true}>
          <picture>
            <source
              type="image/webp"
              srcSet={`${questInfo?.previewImgWebp}, ${questInfo?.coverImgWebp} 2x`}
            />
            <img
              src={questInfo?.previewImg}
              srcSet={`${questInfo?.previewImg}, ${questInfo?.coverImg} 2x`}
              width="1366"
              height="768"
              alt=""
            />
          </picture>
        </div>

        <div className="container container--size-l">
          <div className="quest-page__content">
            <h1 className="title title--size-l title--uppercase quest-page__title">
              {questInfo?.title}
            </h1>
            <p className="subtitle quest-page__subtitle">
              <span className="visually-hidden">Жанр:</span>{QUEST_TYPES_RU[questInfo?.type]}
            </p>
            <ul className="tags tags--size-l quest-page__tags">
              <li className="tags__item">
                <svg width="11" height="14" aria-hidden={true}>
                  <use xlinkHref="#icon-person"></use>
                </svg>
                {questInfo?.peopleMinMax[0]}&ndash;{questInfo?.peopleMinMax[1]}&nbsp;чел
              </li>
              <li className="tags__item">
                <svg width="14" height="14" aria-hidden={true}>
                  <use xlinkHref="#icon-level"></use>
                </svg>
                {QUEST_LEVELS_RU[questInfo?.level]}
              </li>
            </ul>
            <p className="quest-page__description">
              {questInfo?.description}
            </p>
            <Link
              className="btn btn--accent btn--cta quest-page__btn"
              to={generatePath(AppRoute.Booking, { id: String(questInfo?.id) })}
            >
              Забронировать
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default QuestPage;
