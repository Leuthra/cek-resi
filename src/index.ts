// Vercel entry point: the API lives under /api, the docs page at "/".
import { Hono } from "hono";
import { page } from "./page.js";
import { api } from "./routes.js";

const app = new Hono({ strict: false });
app.get("/", (c) => c.html(page));
app.route("/", api);

export default app;
