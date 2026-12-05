import { QuestLevel, QuestType } from '../const';
import type { TPeopleMinMax, TCoordinates } from './common';

export type TQuestLevel = (typeof QuestLevel)[keyof typeof QuestLevel];
export type TQuestType = (typeof QuestType)[keyof typeof QuestType]

export interface TQuest {
  id: string;
  title: string;
  previewImg: string;
  previewImgWebp: string;
  level: TQuestLevel;
  type: TQuestType;
  peopleMinMax: TPeopleMinMax;
}

export interface TQuestInfo extends TQuest {
  description: string;
  coverImg: string;
  coverImgWebp: string;
}

export interface TQuestLocation {
  address: string;
  coords: TCoordinates;
}
