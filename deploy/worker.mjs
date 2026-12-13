import { onRequest as middleware } from "../functions/_middleware.js";
import { onRequest as analytics } from "../functions/api/analytics.js";
import { onRequest as weather } from "../functions/api/analyze-weather.js";
import { onRequestGet as geolocate } from "../functions/api/geolocate.js";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/$/, "");
    if (url.hostname.endsWith(".workers.dev") && path.startsWith("/api/")) {
      return new Response(null, { status: 404 });
    }
    const context = {
      request, env,
      next: () => {
        if (path === "/api/geolocate" && request.method === "GET") return geolocate(context);
        if (path === "/api/analytics") return analytics(context);
        if (path === "/api/analyze-weather") return weather(context);
        return env.ASSETS.fetch(request);
      },
    };
    return middleware(context);
  },
};
