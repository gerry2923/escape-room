import { TFilterInfo } from '../../types/';

type LevelFilterItemProps = {
  isActive: boolean;
  filterName: string;
  filterValue: string;
  onChange: (filterInfo: TFilterInfo) => void;
}

function LevelFilterItem({ isActive, filterName, filterValue, onChange }: LevelFilterItemProps): JSX.Element {

  const handleTypeItemChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const itemValue = event.target.value;
    console.log(itemValue);
    onChange({
      filterType: 'level',
      filterValue: itemValue,
    })

  };
  const filterItemName = filterName.charAt(0).toUpperCase() + filterName.slice(1).toLowerCase()
  return (
    <li className="filter__item">
      <input
        type="radio"
        name="level"
        id={`level-${filterValue}`}
        value={filterValue}
        onChange={handleTypeItemChange}
        checked={isActive} />
      <label className="filter__label" htmlFor={`level-${filterValue}`}>
        <span className="filter__label-text">{filterItemName}</span>
      </label>
    </li>
  );
}

export default LevelFilterItem;
