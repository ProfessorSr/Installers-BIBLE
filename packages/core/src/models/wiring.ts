export interface WiringColor {
  function: string;
  color: string;
  location?: string;
  notes?: string;
}

export interface VehicleWiringProfile {
  vehicleId: string;
  harnessLocation: string;
  notes?: string;
  circuits: WiringColor[];
}
