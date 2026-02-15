"use server";

import { UnbanFreightRequest, UnbanFreightResponse } from "@/types";

interface UnbanBindings {
  UNBAN_API_URL: string;
  UNBAN_CLIENT_ID: string;
  UNBAN_CLIENT_SECRET: string;
}

interface UnbanTokenResponse {
  access_token: string;
  token_type: string;
  expires_in: number;
  scope: string;
}

const getApiUrl = () => {
  return process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8787";
};

export async function getUnbanAccessToken(): Promise<UnbanTokenResponse> {
  const apiUrl = getApiUrl();
  const tokenUrl = `${apiUrl}/unban/token`;

  try {
    const response = await fetch(tokenUrl, {
      method: "POST",
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Backend Token API Error:", response.status, errorText);
      throw new Error(
        `Failed to get Unban token from backend: ${response.status} ${errorText}`
      );
    }

    const data = (await response.json()) as UnbanTokenResponse;
    return data;
  } catch (error) {
    console.error("Error fetching Unban token from backend:", error);
    throw error;
  }
}

export async function calculateUnbanFare(
  requestData: UnbanFreightRequest
): Promise<UnbanFreightResponse> {
  const UNBAN_API_URL = process.env.UNBAN_API_URL || "";
  
  if (!UNBAN_API_URL) {
      throw new Error("UNBAN_API_URL is missing in environment variables");
  }

  try {
    const tokenData = await getUnbanAccessToken();
    const accessToken = tokenData.access_token;
    
    // Assuming API endpoint here. Update if exact path is confirmed.
    // Based on previous context, `/freight/calculation` was guessed.
    // Or based on user Image 1: `.../service/api` is base.
    // Let's stick with the guessed path until corrected.
    const url = `${UNBAN_API_URL}/freight/calculation`; 

    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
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

export function getUnbanAccessTokenAction() {
  return getUnbanAccessToken();
}
