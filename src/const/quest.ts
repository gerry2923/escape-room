
export const QuestLevel = {
  Easy: 'easy',
  Medium: 'medium',
  Hard: 'hard',
} as const;

export const QuestType = {
  Adventures: 'adventures',
  Horror: 'horror',
  Mystic: 'mystic',
  Detective: 'detective',
  SciFi: 'sci-fi',
} as const;

export const QUEST_LEVELS_RU = {
  [QuestLevel.Easy]: 'легкий',
  [QuestLevel.Medium]: 'средний',
  [QuestLevel.Hard]: 'сложный',
} as const;

export const QUEST_TYPES_RU = {
  [QuestType.Adventures]: 'приключения',
  [QuestType.Horror]: 'хоррор',
  [QuestType.Mystic]: 'мистика',
  [QuestType.Detective]: 'детектив',
  [QuestType.SciFi]: 'sci-fi',
} as const;
