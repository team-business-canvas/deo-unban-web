import { UnbanFreightRequest, UnbanFreightResponse } from "@/types";

const getApiUrl = () => {
    return process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8787";
};

const getUnbanApiUrl = () => {
    // Ideally this should be in env with NEXT_PUBLIC_ prefix
    return process.env.NEXT_PUBLIC_UNBAN_API_URL || "https://api-service-stage.unban.ai/cjconnect/service/api";
};

// Removed hardcoded UNBAN_IMAGE_UPLOAD_URL

export async function getUnbanAccessToken() {
    const apiUrl = getApiUrl();
    const response = await fetch(`${apiUrl}/unban/token`, { method: "POST" });
    
    if (!response.ok) {
        const text = await response.text();
        throw new Error(`Failed to get token: ${response.status} ${text}`);
    }
    
    return await response.json() as { access_token: string };
}

export async function calculateUnbanFare(requestData: UnbanFreightRequest): Promise<UnbanFreightResponse> {
    // console.log({requestData})
    try {
        const tokenData = await getUnbanAccessToken();
        const accessToken = tokenData.access_token;
        const unbanApiUrl = getUnbanApiUrl();
        
        const response = await fetch(`${unbanApiUrl}/openapi/recatch/price/freight/calculation`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${accessToken}`
            },
            body: JSON.stringify(requestData)
        });

        if (!response.ok) {
            const errorText = await response.text();
            console.error("Unban Fare Error:", response.status, errorText);
            throw new Error(`Unban API Error: ${response.status} ${errorText}`);
        }

        const result = await response.json() as UnbanFreightResponse;

        return result;
    } catch (error) {
        console.error("Calculation failed:", error);
        throw error;
    }
}

export interface UnbanImageUploadResponse {
    responseCode: number;
    message: string;
    result: {
        fileUrl: string;
    };
}

export async function uploadUnbanImage(base64Data: string, fileName: string = "report.png"): Promise<UnbanImageUploadResponse> {
    try {
        const tokenData = await getUnbanAccessToken();
        const accessToken = tokenData.access_token;
        const unbanApiUrl = getUnbanApiUrl();
        
        // Remove data URL prefix if present
        const pureBase64 = base64Data.includes("base64,") 
            ? base64Data.split("base64,")[1] 
            : base64Data;

        const response = await fetch(`${unbanApiUrl}/openapi/recatch/price/freight/calculation/upload-images`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${accessToken}`
            },
            body: JSON.stringify({
                fileName: fileName,
                fileData: pureBase64
            })
        });

        if (!response.ok) {
            const errorText = await response.text();
            console.error("Image Upload Error:", response.status, errorText);
            throw new Error(`Unban Image Upload Error: ${response.status} ${errorText}`);
        }

        const result = await response.json() as UnbanImageUploadResponse;
        // console.log("Image Upload Result:", result);
        return result;

    } catch (error) {
        console.error("Image upload failed:", error);
        throw error;
    }
}
