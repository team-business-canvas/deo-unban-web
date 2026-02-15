export type UnbanBindings = {
  UNBAN_API_URL: string;
  UNBAN_CLIENT_ID: string;
  UNBAN_CLIENT_SECRET: string;
};

// Response format from Unban API (inferred from image)
export type UnbanTokenResponse = {
  access_token: string;
  token_type: string;
  expires_in: number;
  scope: string;
};

export type UnbanErrorResponse = {
  timestamp?: string;
  status?: number;
  error?: string;
  path?: string;
  exception?: string;
  message?: string;
};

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

export async function getUnbanAccessToken(env: UnbanBindings): Promise<UnbanTokenResponse> {
  const { UNBAN_API_URL, UNBAN_CLIENT_ID, UNBAN_CLIENT_SECRET } = env;

  if (!UNBAN_API_URL || !UNBAN_CLIENT_ID || !UNBAN_CLIENT_SECRET) {
    throw new Error('Unban API configuration is missing');
  }

  // Base64 encode credentials
  // In Workers/Hono, btoa is available globally (or use Buffer if Node compat is enabled, usually standard Web API btoa works)
  // Image shows: echo -n 'client_id:secret' | base64
  const credentials = `${UNBAN_CLIENT_ID}:${UNBAN_CLIENT_SECRET}`;
  const encodedCredentials = btoa(credentials);

  const tokenUrl = `${UNBAN_API_URL}/oauth/token?grant_type=client_credentials`;

  try {
    const response = await fetch(tokenUrl, {
      method: 'POST',
      headers: {
        'Authorization': `Basic ${encodedCredentials}`,
        // Content-Type might be needed if body exists, but query param is used.
        // Image shows query string used in URL, no body mentioned.
      },
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Unban API Token Error:', response.status, errorText);
      throw new Error(`Failed to get Unban token: ${response.status} ${errorText}`);
    }

    const data = await response.json() as UnbanTokenResponse;
    return data;
  } catch (error) {
    console.error('Error fetching Unban token:', error);
    throw error;
  }
}

export type UnbanFreightRequest = {
  userInfo: {
    userName: string;
    businessName: string;
    phoneNumber: string;
    email: string;
    isMarketingTermsAgreed: boolean;
  };
  freightInfo: {
    startAddr: string;
    startDetailAddr?: string;
    endAddr: string;
    endDetailAddr?: string;
    carType: UnbanCarType;
    carTon: UnbanCarTon;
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

export async function calculateUnbanFare(
  env: UnbanBindings,
  accessToken: string,
  requestData: UnbanFreightRequest
): Promise<UnbanFreightResponse> {
  const { UNBAN_API_URL } = env;
  const url = `${UNBAN_API_URL}/freight/calculation`; // Assuming endpoint

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${accessToken}`,
      },
      body: JSON.stringify(requestData),
    });

    if (!response.ok) {
        const errorText = await response.text();
        console.error("Unban Fare Calculation Error:", response.status, errorText);
        throw new Error(`Failed to calculate fare: ${response.status} ${errorText}`);
    }

    const data = await response.json() as UnbanFreightResponse;
    return data;
  } catch (error) {
    console.error("Error calculating fare:", error);
    throw error;
  }
}
