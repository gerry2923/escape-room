import { QUEST_LEVELS_RU } from '../../const';
import { TFilterInfo } from '../../types';
import LevelFilterItem from './level-filter-item';

type LevelFilterListProps = {
  activeLevel: string;
  onItemChange: (filterInfo: TFilterInfo) => void;
}

function LevelFilterList({ activeLevel, onItemChange }: LevelFilterListProps): JSX.Element {

  return (
    <ul className="filter__list">
      {Object.entries(QUEST_LEVELS_RU).map(([typeKey, typeName]) =>
        <LevelFilterItem
          key={typeName}
          filterName={typeName}
          filterValue={typeKey}
          isActive={activeLevel === typeKey}
          onChange={onItemChange}
        />)}
    </ul>
  );

}

export default LevelFilterList;
