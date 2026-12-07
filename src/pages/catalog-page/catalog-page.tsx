import { Helmet } from 'react-helmet-async';
import Footer from '../../components/footer';
import Header from '../../components/header';
import FilterForm from '../../components/filter-form';
import QuestsList from '../../components/quests-list';
import { questsActions, selectQuests } from '../../store/slices/quests-slice';
import { useActionCreators, useAppSelector } from '../../hooks';
import { useEffect, useMemo, useState } from 'react';
import { TFilterInfo } from '../../types';
import { QuestLevel, QuestType } from '../../const';


function CatalogPage(): JSX.Element {
  const [activeType, setActiveType] = useState<string>(QuestType.All);
  const [activeLevel, setActiveLevel] = useState<string>(QuestLevel.Any);
  const { fetchQuests } = useActionCreators(questsActions);
  const quests = useAppSelector(selectQuests);


  useEffect(()=> {
    fetchQuests();
  }, [fetchQuests]
  );

 const filteredQuests = useMemo(() => {

    return quests.filter((quest) => {
      const isTypeMatch = activeType === QuestType.All || quest.type === activeType;
      const isLevelMatch = activeLevel === QuestLevel.Any || quest.level === activeLevel;
      return isTypeMatch && isLevelMatch;
    });
  }, [quests, activeType, activeLevel]);

const handleFilterItemChange = (filterInfo: TFilterInfo) => {

  if (filterInfo.filterType === 'type'){
    setActiveType(filterInfo.filterValue)
  }

  if(filterInfo.filterType === 'level') {
    setActiveLevel(filterInfo.filterValue)
  }
};

//TODO добавить обработку если не было карточек, ошибка и пр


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
            <FilterForm
              currentType={activeType}
              currentLevel={activeLevel}
              onFilterItemChange={handleFilterItemChange}/>
          </div>

          <h2 className="title visually-hidden">Выберите квест</h2>
          <QuestsList quests={filteredQuests}/>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default CatalogPage;
