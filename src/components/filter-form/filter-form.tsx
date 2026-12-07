import { TFilterInfo } from '../../types';
import LevelFilterList from './level-filter-list';
import TypeFilterList from './type-filter-list';

type FilterFormProps = {
  currentLevel: string;
  currentType: string;
  onFilterItemChange: (filterInfo: TFilterInfo) => void;
}

function FilterForm({
  currentLevel,
  currentType,
  onFilterItemChange }: FilterFormProps): JSX.Element {


  return (
    <form className='filter' action='#' method='get'>
      <fieldset className='filter__section'>
        <legend className='visually-hidden'>Тематика</legend>

        <TypeFilterList onItemChange={onFilterItemChange} activeType={currentType}/>

      </fieldset>

      <fieldset className='filter__section'>
        <legend className='visually-hidden'>Сложность</legend>

        <LevelFilterList onItemChange={onFilterItemChange} activeLevel={currentLevel}/>

      </fieldset>
    </form>
  );
}
export default FilterForm;
