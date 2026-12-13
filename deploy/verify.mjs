import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import worker from "./worker.mjs";

const origin = process.argv[2];
if (!origin) {
  const mock = { ASSETS: { fetch: async () => new Response("mock") } };
  const get = path => worker.fetch(new Request("https://navaitech.com" + path), mock);
  assert.equal((await get("/blog/es/retired/")).status, 410);
  assert.equal((await get("/api/analyze-weather")).status, 405);
  assert.equal((await get("/opengraph-image")).headers.get("content-type"), "image/png");
  assert.equal((await get("/api/geolocate")).status, 200);
  assert.match(readFileSync("out/.assetsignore", "utf8"), /\/api\/\*\*/);
} else {
  const check = async (path, status, pattern) => {
    const res = await fetch(new URL(path, origin));
    assert.equal(res.status, status, path);
    if (pattern) assert.match(await res.text(), pattern, path);
    console.log(path, status);
    return res;
  };
  await check("/", 200, /Desarrollo web y software a medida/);
  for (const slug of ["desarrollo-web", "software-a-medida", "automatizacion-de-procesos"]) {
    await check("/" + slug + "/", 200, new RegExp("https://navaitech.com/" + slug + "/"));
  }
  await check("/sitemap.xml", 200, /software-a-medida/);
  await check("/robots.txt", 200, /sitemap.xml/);
  await check("/portfolio/arnau-retrato.webp", 200);
  await check("/blog/es/boat-life-minimalism-lessons/", 410);
  await check("/blog/es/digital-nomad-boat-office/", 410);
  await check("/images/retired.png", 410);
  await check("/nav_weather_preview.png", 410);
  await check("/api/geolocate", 200, /"country"/);
  await check("/api/analyze-weather", 405);
  await check("/missing-navai-page/", 404);
  assert.match((await check("/opengraph-image", 200)).headers.get("content-type"), /image\/png/);
}
