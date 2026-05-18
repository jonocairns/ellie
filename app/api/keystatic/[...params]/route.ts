import { makeRouteHandler } from "@keystatic/next/route-handler";

import keystaticConfig from "@/keystatic.config";

type Handler = ReturnType<typeof makeRouteHandler>;

let cached: Handler | undefined;

function handler() {
  if (!cached) {
    cached = makeRouteHandler({ config: keystaticConfig });
  }
  return cached;
}

export const GET = async (...args: Parameters<Handler["GET"]>) =>
  handler().GET(...args);

export const POST = async (...args: Parameters<Handler["POST"]>) =>
  handler().POST(...args);
