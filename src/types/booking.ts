import { TCoordinates } from './common';
import type { TQuest } from './quest';

export type TBookingDate = 'today' | 'tomorrow';

export interface TSlot {
  time: string;
  isAvailable: boolean;
}

export interface TSlots {
  today: TSlot[];
  tomorrow: TSlot[];
}

export interface TLocation {
  address: string;
  coords: TCoordinates;
}

// ИЗМЕНЕНО: TBookingInfo переименован в TPlace, так как это описание ОДНОГО места.
// Обратите внимание: если в вашем Redux-слайсе стейт называется bookingInfo,
// его тип нужно поменять на TPlace[] (массив мест).
export interface TPlace {
  id: string;
  location: TLocation;
  slots: TSlots | null;
}

export interface TBookingBase {
  date: TBookingDate;
  time: string;
  contactPerson: string;
  phone: string;
  withChildren: boolean;
  peopleCount: number;
}
// то, что отправляем на сервер
export interface TBookingPayload extends TBookingBase {
  placeId: string;
}
// то, что используется в отображении моих бронирований
export interface TUserBooking extends TBookingBase {
  id: string;
  location: TLocation;
  quest: TQuest;
}
