export type VehicleId = string;

export interface Vehicle {
  id: VehicleId;
  make: string;
  model: string;
  year: number;
  trim?: string;
  notes?: string;
}
