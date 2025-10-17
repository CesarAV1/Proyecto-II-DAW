export interface Schedule {
  id: number;
  dayOfWeek: number; // 1 para Lunes, 2 para Martes, etc.
  startTime: string; //  '09:00:00'
  endTime: string;   //  '12:00:00'
}