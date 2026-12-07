import { TFilterInfo } from '../../types';

type TypeFilterItemProps = {
  filterName: string;
  filterValue: string;
  isActive: boolean;
  onChange: (filterInfo: TFilterInfo) => void;
}

function TypeFilterItem({
  filterName,
  filterValue,
  isActive,
  onChange,
}: TypeFilterItemProps): JSX.Element {

  const handleTypeItemChange = (event: React.ChangeEvent<HTMLInputElement>) => {

    const itemValue = event.target.value;
    onChange({
      filterType: 'type',
      filterValue: itemValue,
    })

  };

  const filterItemName = filterName.charAt(0).toUpperCase() + filterName.slice(1).toLowerCase()

  return (
    <li className="filter__item">
      <input
        type="radio"
        name="type"
        id={`type-${filterValue}`}
        value={filterValue}
        onChange={handleTypeItemChange}
        checked={isActive} />

      <label className="filter__label" htmlFor={`type-${filterValue}`}>
        <svg className="filter__icon" width="26" height="30" aria-hidden="true">
          <use href="#icon-all-quests" />
        </svg>
        <span className="filter__label-text">{filterItemName}</span>
      </label>
    </li>
  );
}

export default TypeFilterItem;
