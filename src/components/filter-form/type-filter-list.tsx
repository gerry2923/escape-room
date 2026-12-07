import { TFilterInfo } from '../../types';
import TypeFilterItem from './type-filter-item';
import { QUEST_TYPES_RU } from '../../const';


type TypeFilterListProps = {
  activeType: string;
  onItemChange: (filterInfo: TFilterInfo) => void;
}


function TypeFilterList({ activeType, onItemChange }: TypeFilterListProps): JSX.Element {
  return (
    <ul className="filter__list">
      {Object.entries(QUEST_TYPES_RU).map(([typeKey, typeName]) => (
        <TypeFilterItem
          key={typeName}
          filterName={typeName}
          filterValue={typeKey}
          isActive={activeType === typeKey}
          onChange={onItemChange}
        />
      ))}
    </ul>
  );
}

export default TypeFilterList;
