export interface Coordinates {
  latitude: string; // API returns string values
  longitude: string;
}

export interface Location {
  street: { number: number; name: string };
  city: string;
  state?: string;
  country: string;
  coordinates: Coordinates;
}

export interface Name {
  title?: string;
  first: string;
  last: string;
}

export interface Login {
  uuid?: string;
  username: string;
}

export interface Picture {
  large?: string;
  medium?: string;
  thumbnail?: string;
}

export interface Registered {
  date: string;
  age?: number;
}

export interface Dob {
  date: string;
  age: number;
}

export interface User {
  gender?: string;
  name: Name;
  location: Location;
  email?: string;
  login: Login;
  dob?: Dob;
  registered?: Registered;
  phone?: string;
  cell?: string;
  picture?: Picture;
  [key: string]: any; // keep open for other API fields
}

export interface UserWithDistance extends User {
  distance: number; // in kilometers
}

/*
  Notes:
  - Types are deliberately permissive for some fields because the randomuser API
    contains many optional fields. We keep strong typing for the fields we use
    (location, login, name, picture).
*/
