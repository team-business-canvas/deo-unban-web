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
  unitPrice: number;
  minPrice: number;
  maxPrice: number;
  distanceKm: string;
  durationMinutes: number;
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
// 1.2.1 carType 차종코드
export enum UnbanCarType {
  DARMAS = 'DARMAS', // 다마스
  LABOR = 'LABOR',   // 라보
  CARGO = 'CARGO',   // 카고
  WING_BODY = 'WING_BODY', // 윙바디
  TOP = 'TOP',       // 탑차
  WING_BODY_CARGO = 'WING_BODY_CARGO', // 윙바디/카고
  TRAILER = 'TRAILER', // 트레일러
}

// 1.2.2 carTon 톤급코드
export enum UnbanCarTon {
  TON0_3 = 'TON0_3', // 다마스
  TON0_5 = 'TON0_5', // 라보
  TON1_0 = 'TON1_0', // 1톤
  TON1_4 = 'TON1_4', // 1.4톤
  TON2_5 = 'TON2_5', // 2.5톤
  TON3_5 = 'TON3_5', // 3.5톤
  TON5_0 = 'TON5_0', // 5톤
  TON5_0_PLUS = 'TON5_0_PLUS', // 5톤축
  TON11_0 = 'TON11_0', // 11톤
  TON18_0 = 'TON18_0', // 18톤
  TON25_0 = 'TON25_0', // 25톤
}

export type UnbanFreightRequest = {
  trackingId: string;
  freightCalculation: {
    carType: UnbanCarType;
    carTon: UnbanCarTon;
    fromAddress: string;
    toAddress: string;
  };
  description: {
    orderType: string; // "정기" | "비정기"
    orderMonth: string; // "1" ~ "12"
    weekday?: string; // "월,화,수"
    averageFreightType: string; // "월간" | "연간"
    averageFreight: number;
  };
  userInfo: {
    userName: string;
    businessName: string;
    phoneNumber: string;
    email: string;
    isMarketingTermsAgreed: boolean;
  };
};

export type UnbanFreightResponse = {
  responseCode: number;
  message: string;
  result: {
    trackingId: string;
    freightCalculation: {
      distanceKm: string;
      spendTimeSecond: string;
      recommendPrice: number;
      minPrice: number;
      maxPrice: number;
    };
  } | null;
};
