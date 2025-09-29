export enum Page {
  LANDING,
  LOGIN,
  SIGNUP,
  STABLES,
  STABLE_DETAILS,
  CLASSES,
  BOOKING,
  CHECKOUT,
  PROFILE,
  CART,
  TRAINER_DETAILS,
  CONFIRMATION,
}

export interface User {
  id: number;
  name: string;
  email: string;
  firstName: string;
  lastName: string;
  birthday: string;
  gender: 'Male' | 'Female' | 'Other';
  phone: string;
}

export interface Stable {
  id: number;
  name:string;
  logo: string;
  rating: number;
  services: Service[];
  classes: Class[];
  trainers: Trainer[];
  horses: Horse[];
}

export interface Service {
  id: number;
  title: string;
  description: string;
  image: string;
}

export interface Class {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
}

export interface CartItem extends Class {
  cartId: string;
  stableId: number;
  stableName: string;
  date?: string;
  time?: string;
  trainer?: Trainer;
  horse?: Horse;
}

export interface Trainer {
  id: number;
  name: string;
  specialty: string;
  bio: string[];
  rating: number;
  reviews: number;
  image: string;
}

export interface Horse {
  id: number;
  name: string;
}

export interface Booking {
  class: Class;
  stable: Stable;
  date: string;
  time: string;
  trainer: Trainer;
  horse: Horse;
}

export interface Session {
  id: number;
  date: string;
  status: 'remaining' | 'used' | 'canceled';
  title?: string; // Can be linked to a Class name
}