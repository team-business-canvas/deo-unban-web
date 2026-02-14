export type TransportType = "regular" | "irregular";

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
  id: string;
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
