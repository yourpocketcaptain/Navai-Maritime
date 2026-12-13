const retiredPaths = /^\/(?:blog|client|admin|login|es|api\/admin|images|data)(?:\/|\.|$)/i;
const retiredAssets = new Set([
  "/app-screenshot.png",
  "/nav_weather_preview.png",
  "/weather_preview.png",
]);

const gonePage = `<!doctype html>
<html lang="es">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Página retirada | NavAI Tech</title>
<main>
<h1>Esta página se ha retirado.</h1>
<p>NavAI Tech se dedica al desarrollo web y de software a medida.</p>
<p><a href="/">Ir a NavAI Tech</a></p>
</main>
</html>`;

export async function onRequest(context) {
  const { hostname, pathname, search } = new URL(context.request.url);

  if (hostname.endsWith(".pages.dev")) {
    return Response.redirect(`https://navaitech.com${pathname}${search}`, 301);
  }

  if (retiredPaths.test(pathname) || retiredAssets.has(pathname)) {
    return new Response(context.request.method === "HEAD" ? null : gonePage, {
      status: 410,
      headers: { "Content-Type": "text/html; charset=utf-8" },
    });
  }

  if (pathname === "/opengraph-image") {
    const response = await context.next();
    if (!response.ok) return response;
    const image = new Response(response.body, response);
    image.headers.set("Content-Type", "image/png");
    return image;
  }

  return context.next();
}
