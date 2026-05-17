import { makeRouteHandler } from "@keystatic/next/route-handler";

import keystaticConfig from "@/keystatic.config";
import { isKeystaticEnabled } from "@/lib/keystatic-access";

const keystaticRouteHandler = makeRouteHandler({
  config: keystaticConfig,
});

export const GET: typeof keystaticRouteHandler.GET = async (...args) => {
  if (!isKeystaticEnabled()) {
    return new Response(null, { status: 404 });
  }
  return keystaticRouteHandler.GET(...args);
};

export const POST: typeof keystaticRouteHandler.POST = async (...args) => {
  if (!isKeystaticEnabled()) {
    return new Response(null, { status: 404 });
  }
  return keystaticRouteHandler.POST(...args);
};
