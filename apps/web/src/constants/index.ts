import { Vehicle, VehicleId } from "@/types";

export const DAYS = ["월", "화", "수", "목", "금", "토", "일"];

export const VEHICLES: Vehicle[] = [
  { id: "cargo", name: "카고", icon: "/icon/cargo.svg" },
  { id: "wingbody", name: "윙바디", icon: "/icon/wingbody.svg" },
  { id: "top", name: "탑차", icon: "/icon/top.svg" },
  { id: "wingbody-cargo", name: "윙바디/카고", icon: "/icon/wingbody-cargo.svg" },
  { id: "trailer", name: "트레일러", icon: "/icon/trailer.svg" },
  { id: "damas", name: "다마스", icon: "/icon/damas.svg" },
  { id: "labo", name: "라보", icon: "/icon/labo.svg" },
];

export const VEHICLE_WEIGHT_RULES: Record<VehicleId, string[]> = {
  cargo: ["1톤", "1.4톤", "2.5톤", "3.5톤", "5톤", "5톤축", "11톤", "18톤", "25톤"],
  wingbody: ["1톤", "1.4톤", "2.5톤", "3.5톤", "5톤", "5톤축", "11톤", "18톤", "25톤"],
  top: ["1톤", "1.4톤", "2.5톤", "3.5톤", "5톤", "5톤축", "11톤", "18톤", "25톤"],
  "wingbody-cargo": ["1톤", "1.4톤", "2.5톤", "3.5톤", "5톤", "5톤축", "11톤", "18톤", "25톤"],
  trailer: ["25톤"],
  damas: ["0.3톤"],
  labo: ["0.5톤"],
};

export const WEIGHTS = ["0.3톤", "0.5톤", "1톤", "1.4톤", "2.5톤", "3.5톤", "5톤", "5톤축", "11톤", "18톤", "25톤"];

export const BUDGETS = [
  "월간 1천만원 미만",
  "월간 5천만원 미만",
  "월간 1억원 미만",
  "월간 5억원 미만",
  "월간 5억원 이상",
  "직접 입력",
];

export const MIN_CUSTOM_BUDGET = 1;
export const MAX_CUSTOM_BUDGET = 1_000_000_000_000; // 1조

// Layout
export const CONTAINER_WIDTH_DEFAULT = "670px";
export const CONTAINER_WIDTH_RESULTS = "800px";

// Timing
export const ANALYSIS_BRIDGE_DURATION_MS = 1000;

// Business defaults
export const DEFAULT_ANNUAL_TRANSPORT_COUNT = 260;
export const WEEKS_PER_YEAR = 52;

// Mock data (TODO: replace with real API)
export const MOCK_OPTIMAL_MONTHLY_FARE = 511_000;
export const MOCK_ANNUAL_TOTAL = 6_132_000;
