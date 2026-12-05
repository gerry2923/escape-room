import { TQuest } from '../../types';
import QuestCard from '../quest-card';

type QuestsListProps = {
  quests: TQuest[];
}

function QuestsList({quests}:QuestsListProps):JSX.Element {
  return (
    <div className='cards-grid'>
      {quests.map((quest) => (
        <QuestCard key={quest.id} quest={quest} />
      ))}
    </div>
  );
}

export default QuestsList;
