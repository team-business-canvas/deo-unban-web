import { TransportType } from "@/types";
import { WEEKS_PER_YEAR } from "@/constants";

export const calculateAnnualTrips = (transportType: TransportType, selectedDays: string[]): number => {
  return transportType === "regular" ? selectedDays.length * WEEKS_PER_YEAR : 12;
};

export const getSavingsStatus = (currentAnnualFare: number, optimalAnnualFare: number): 'up' | 'down' => {
  return currentAnnualFare > optimalAnnualFare ? 'down' : 'up';
};
