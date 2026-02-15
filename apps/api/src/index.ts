import { Hono } from "hono";
import { cors } from "hono/cors";
import { getUnbanAccessToken, UnbanBindings } from "./services/unban";


type Bindings = {
  ALLOWED_ORIGINS: string;
  RATE_LIMITER: RateLimit;
  UNBAN_API_URL: string;
  UNBAN_CLIENT_ID: string;
  UNBAN_CLIENT_SECRET: string;
};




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

app.post("/unban/token", async (c) => {
  console.log("Available Env Keys:", Object.keys(c.env));
  try {
    const tokenData = await getUnbanAccessToken({
      UNBAN_API_URL: c.env.UNBAN_API_URL,
      UNBAN_CLIENT_ID: c.env.UNBAN_CLIENT_ID,
      UNBAN_CLIENT_SECRET: c.env.UNBAN_CLIENT_SECRET,
    });
    return c.json(tokenData);
  } catch (error) {
    console.error("Token fetch error:", error);
    return c.json({ error: "Failed to fetch token" }, 500);
  }
});

export default app;
