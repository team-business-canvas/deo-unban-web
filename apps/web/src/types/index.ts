export type TransportType = "regular" | "irregular";

export type VehicleId = "cargo" | "wingbody" | "top" | "wingbody-cargo" | "trailer" | "damas" | "labo";

export interface Agreements {
  all: boolean;
  privacy: boolean;
  marketing: boolean;
}

export interface AnalysisResult {
  optimalMonthlyFare: number;
  annualTotal: number;
}

export interface Vehicle {
  id: VehicleId;
  name: string;
  icon: string;
}

export interface ContactInfo {
  name: string;
  company: string;
  department: string;
  phone: string;
  email: string;
}
