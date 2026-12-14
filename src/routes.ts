import { Hono } from "hono";
import { cors } from "hono/cors";
import { sampleNumbers, samples } from "./fixtures.js";
import { track } from "./tracker.js";

/**
 * Demo mode serves sample data only and never contacts cekresi.com. It is on
 * for Vercel deployments unless DEMO_MODE=false, and off locally unless
 * DEMO_MODE=true.
 */
export const isDemo = () =>
  process.env.DEMO_MODE === "true" || (process.env.VERCEL === "1" && process.env.DEMO_MODE !== "false");

const VALID = /^[A-Za-z0-9]{8,30}$/;

export const api = new Hono({ strict: false }).basePath("/api");

api.use("*", cors());

api.get("/", (c) =>
  c.json({
    name: "cek-resi",
    description: "Track Indonesian parcel deliveries across couriers.",
    demo: isDemo(),
    endpoints: ["GET /api/track/:number", "GET /api/samples"],
  }),
);

api.get("/samples", (c) => c.json({ status: "ok", data: sampleNumbers }));

api.get("/track/:number", async (c) => {
  const number = c.req.param("number").trim().toUpperCase();
  if (!VALID.test(number)) {
    return c.json({ status: "error", message: "A tracking number is 8 to 30 letters or digits." }, 400);
  }

  if (isDemo()) {
    const sample = samples[number];
    if (!sample) {
      return c.json(
        { status: "error", demo: true, message: `Demo mode serves sample data only. Try ${sampleNumbers.join(" or ")}.` },
        404,
      );
    }
    return c.json({ status: "ok", demo: true, data: sample });
  }

  try {
    const data = await track(number);
    if (!data) return c.json({ status: "error", message: "No tracking data found for this number." }, 404);
    return c.json({ status: "ok", demo: false, data });
  } catch (error) {
    console.error("track failed:", error);
    return c.json({ status: "error", message: "The tracking source could not be reached." }, 502);
  }
});

api.notFound((c) => c.json({ status: "error", message: "Not found." }, 404));
