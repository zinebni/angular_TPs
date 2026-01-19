/**
 * Interface représentant une salle
 */
export interface Room {
  id: string;
  name: string;
  capacity: number;
  building: string;
  floor: number;
  hasProjector: boolean;
}
