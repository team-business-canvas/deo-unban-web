import { Hono } from "hono";
import { cors } from "hono/cors";


type Bindings = {
  NAVER_CLIENT_ID: string;
  NAVER_CLIENT_SECRET: string;
  ALLOWED_ORIGINS: string;
  RATE_LIMITER: RateLimit;
};


interface NaverGeocodeAddress {
  roadAddress: string;
  jibunAddress: string;
  englishAddress: string;
  x: string;
  y: string;
  distance: number;
  addressElements: Array<{
    types: string[];
    longName: string;
    shortName: string;
    code: string;
  }>;
}

interface NaverGeocodeResponse {
  status: string;
  meta: {
    totalCount: number;
    page: number;
    count: number;
  };
  addresses: NaverGeocodeAddress[];
  errorMessage?: string;
}

const app = new Hono<{ Bindings: Bindings }>();

app.use("/*", async (c, next) => {
  const allowedOrigins = c.env.ALLOWED_ORIGINS
    ? c.env.ALLOWED_ORIGINS.split(",").map((origin) => origin.trim())
    : "*";

  return cors({
    origin: allowedOrigins,
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowHeaders: ["Content-Type", "Authorization"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
    credentials: true,
  })(c, next);
});

// IP-based rate limiting
// Cloudflare Rate Limiting
app.use(async (c, next) => {
  const ip = c.req.header("cf-connecting-ip") || "unknown";
  
  if (!c.env.RATE_LIMITER) {
      console.warn("RATE_LIMITER binding is not configured");
      await next();
      return;
  }

  const { success } = await c.env.RATE_LIMITER.limit({ key: ip });
  if (!success) {
    return c.json({ message: "Too Many Requests" }, 429);
  }
  await next();
});

app.get("/", (c) => {
  return c.json({ message: "Unban API" });
});

app.get("/search/address", async (c) => {
  const query = c.req.query("query");
  if (!query) {
    return c.json({ error: "Query parameter is required" }, 400);
  }

  const clientId = c.env.NAVER_CLIENT_ID;
  const clientSecret = c.env.NAVER_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    return c.json({ error: "Naver API credentials not configured" }, 500);
  }

  try {
    const response = await fetch(
      `https://maps.apigw.ntruss.com/map-geocode/v2/geocode?query=${encodeURIComponent(query)}&count=100`,
      {
        headers: {
          "X-NCP-APIGW-API-KEY-ID": clientId,
          "X-NCP-APIGW-API-KEY": clientSecret,
          "Accept": "application/json",
        },
      }
    );

    if (!response.ok) {
        const errorText = await response.text();
        console.error(`Naver API Error: ${response.status}`, errorText);
        return c.json({ error: `Naver API responded with status ${response.status}`, details: errorText }, response.status as any);
    }
    
    const data = await response.json() as unknown as NaverGeocodeResponse;
    return c.json(data);
  } catch (error) {
    console.error("Failed to fetch from Naver API:", error);
    return c.json({ error: "Failed to fetch from Naver API" }, 500);
  }
});

app.post("/calculate-fare", async (c) => {
  // Mock logic: generate an optimal fare around 500,000 ~ 6,000,000
  // In a real app, this would use the input parameters (vehicle, weight, routes, etc.)
  const optimalMonthlyFare = 511000; 
  return c.json({ 
    optimalMonthlyFare,
    annualTotal: optimalMonthlyFare * 12,
    message: "Analysis completed"
  });
});

export default app;
