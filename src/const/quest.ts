export const QuestLevel = {
  Any: 'any',
  Easy: 'easy',
  Medium: 'medium',
  Hard: 'hard',
} as const;

export const QuestType = {
  All: 'all',
  Adventures: 'adventures',
  Horror: 'horror',
  Mystic: 'mystic',
  Detective: 'detective',
  SciFi: 'sci-fi',
} as const;

export const QUEST_LEVELS_RU = {
  [QuestLevel.Any]: 'любой',
  [QuestLevel.Easy]: 'легкий',
  [QuestLevel.Medium]: 'средний',
  [QuestLevel.Hard]: 'сложный',
} as const;

export const QUEST_TYPES_RU = {
  [QuestType.All]: 'все квесты',
  [QuestType.Adventures]: 'приключения',
  [QuestType.Horror]: 'хоррор',
  [QuestType.Mystic]: 'мистика',
  [QuestType.Detective]: 'детектив',
  [QuestType.SciFi]: 'sci-fi',
} as const;
