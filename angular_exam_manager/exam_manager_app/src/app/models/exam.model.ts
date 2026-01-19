/**
 * Interface représentant un examen
 */
export interface Exam {
  id: string;
  module: string;
  date: Date;
  startTime: string;
  endTime: string;
  roomId: string;
  invigilatorIds: string[];
  studentCount: number;
  description?: string;
}
