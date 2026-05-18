export type AccommodationCategory = 'ROOM' | 'HOUSE' | 'FLAT' | 'APARTMENT' | 'HOTEL' | 'MOTEL';
export type AccommodationCondition = 'GOOD' | 'BAD';

export interface Country {
  id: number;
  name: string;
  continent: string;
}

export interface User {
  id: number;
  username: string;
  role: 'ADMIN' | 'USER';
}

export interface Host {
  id: number;
  name: string;
  surname: string;
  country: Country;
  createdAt: string;
  updatedAt: string;
}

export interface AccommodationShort {
  id: number;
  name: string;
  category: AccommodationCategory;
  condition: AccommodationCondition;
  numRooms: number;
  availableRooms: number;
  isRented: boolean;
}

export interface Accommodation {
  id: number;
  name: string;
  category: AccommodationCategory;
  condition: AccommodationCondition;
  isRented: boolean;
  host: Host;
  numRooms: number;
  availableRooms: number;
  createdAt: string;
  updatedAt: string;
}

export interface Page<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
  first: boolean;
  last: boolean;
  empty: boolean;
}

export interface AccommodationRequest {
  name: string;
  category: AccommodationCategory;
  hostId: number;
  numRooms: number;
  condition: AccommodationCondition;
}

export interface Reservation {
  id: number;
  accommodationId: number;
  accommodationName: string;
  userId: number;
  username: string;
  reservedAt: string;
  releaseAt: string;
}

export interface HostRequest {
  name: string;
  surname: string;
  countryId: number;
}

export interface CountryRequest {
  name: string;
  continent: string;
}
