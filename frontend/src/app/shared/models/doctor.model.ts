import { Specialty } from './specialty.model';

export interface Doctor {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  specialty: Specialty;
}