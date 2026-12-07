import { generatePath, Link } from 'react-router-dom';
import { AppRoute, QUEST_LEVELS_RU, QUEST_TYPES_RU } from '../../const';
import { TQuest } from '../../types';

type QuestCardProps = {
  quest: TQuest;
}

function QuestCard({ quest }: QuestCardProps): JSX.Element {
  const { id, title, type, level, previewImg, previewImgWebp, peopleMinMax } = quest;
  const [peopleMin, peopleMax] = peopleMinMax;

  return (

    <Link
      className="quest-card"
      to={generatePath(AppRoute.Quest, { id })}
    >
      <div className="quest-card">
        <div className="quest-card__img">
          <picture>
            <source
              type="image/webp"
              srcSet={`${previewImgWebp} 1x, ${previewImgWebp.replace('.webp', '@2x.webp')} 2x`}
            />
            <img
              src={previewImg}
              srcSet={`${previewImg.replace('.jpg', '@2x.jpg')} 2x`}
              width="344"
              height="232"
              alt={title}
            />
          </picture>
        </div>
        <div className="quest-card__content">
          <div className="quest-card__info-wrapper">
            <span className="quest-card__link">
              {title}
            </span>
          </div>
          <ul className="tags quest-card__tags">
            <li className="tags__item">
              <svg width="14" height="14" aria-hidden="true">
                <use href="#icon-person" />
              </svg>
              {peopleMin}&ndash;{peopleMax}&nbsp;чел
            </li>
            <li className="tags__item">
              <svg width="14" height="14" aria-hidden="true">
                <use href="#icon-level" />
              </svg>
              {QUEST_TYPES_RU[type]};&nbsp;{QUEST_LEVELS_RU[level]}
            </li>
          </ul>
        </div>
      </div>
    </Link>
  );
}

export default QuestCard;
