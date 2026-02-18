export type UnbanBindings = {
  UNBAN_API_URL: string;
  UNBAN_CLIENT_ID: string;
  UNBAN_CLIENT_SECRET: string;
};

export type UnbanTokenResponse = {
  access_token: string;
  token_type: string;
  expires_in: number;
  scope: string;
};

export async function getUnbanAccessToken(env: UnbanBindings): Promise<UnbanTokenResponse> {
  const { UNBAN_API_URL, UNBAN_CLIENT_ID, UNBAN_CLIENT_SECRET } = env;

  if (!UNBAN_API_URL || !UNBAN_CLIENT_ID || !UNBAN_CLIENT_SECRET) {
    throw new Error('Unban API configuration is missing');
  }

  const credentials = `${UNBAN_CLIENT_ID}:${UNBAN_CLIENT_SECRET}`;
  const encodedCredentials = btoa(credentials);

  const tokenUrl = `${UNBAN_API_URL}/oauth/token?grant_type=client_credentials`;

  try {
    const response = await fetch(tokenUrl, {
      method: 'POST',
      headers: {
        'Authorization': `Basic ${encodedCredentials}`,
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


