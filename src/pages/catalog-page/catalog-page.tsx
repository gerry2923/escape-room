import { Helmet } from 'react-helmet-async';
import Footer from '../../components/footer';
import Header from '../../components/header';
import FilterForm from '../../components/filter-form';
import QuestsList from '../../components/quests-list';
import { questsActions, selectQuests } from '../../store/slices/quests-slice';
import { useActionCreators, useAppSelector } from '../../hooks';
import { useEffect } from 'react';

function CatalogPage(): JSX.Element {
  const { fetchQuests } = useActionCreators(questsActions);
  const quests = useAppSelector(selectQuests);


  useEffect(()=> {
    fetchQuests();
  }, []
  );
//TODO добавить обработку если не было карточек, ошибка и пр
  console.log(quests);
  return (
    <div className="wrapper">
      <Helmet>
        <title>Escape Room</title>
      </Helmet>
      <Header />
      <main className="page-content">
        <div className="container">
          <div className="page-content__title-wrapper">
            <h1 className="subtitle page-content__subtitle">
              квесты в Санкт-Петербурге
            </h1>
            <h2 className="title title--size-m page-content__title">
              Выберите тематику
            </h2>
          </div>

          <div className="page-content__item">
            <FilterForm />
          </div>

          <h2 className="title visually-hidden">Выберите квест</h2>
          <QuestsList quests={quests}/>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default CatalogPage;
