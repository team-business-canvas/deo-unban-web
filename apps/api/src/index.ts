import { Hono } from "hono";
import { cors } from "hono/cors";

const app = new Hono();

app.use("/*", cors());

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

export default app;
