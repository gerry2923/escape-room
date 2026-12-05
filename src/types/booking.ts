import type { TQuest, TQuestLocation } from './quest';

export type TBookingDate = 'today' | 'tomorrow';

export interface TTimeSlot {
  time: string;
  isAvailable: boolean;
}

export interface TQuestSlots {
  today: TTimeSlot[];
  tomorrow: TTimeSlot[];
}

export interface TQuestBookingInfo {
  id: string;
  location: TQuestLocation;
  slots: TQuestSlots;
}

export interface TBookingBase {
  date: TBookingDate;
  time: string;
  contactPerson: string;
  phone: string;
  withChildren: boolean;
  peopleCount: number;
}

export interface TBookingPayload extends TBookingBase {
  placeId: string;
}

export interface TUserBooking extends TBookingBase {
  id: string;
  location: TQuestLocation;
  quest: TQuest;
}
