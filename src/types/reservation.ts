import { TBookingDate } from './booking';
import type { TQuest, TQuestLocation } from './quest';

export interface TReservation {
  id: string;
  date: TBookingDate;
  time: string;
  contactPerson: string;
  phone: string;
  withChildren: boolean;
  peopleCount: number;
  location: TQuestLocation;
  quest: TQuest;
}
