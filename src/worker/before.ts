import type { WorkerEnv } from "@bizid/cms/worker";
import { redirectWwwToApex } from "./www-redirect.ts";

/**
 * The `before` hook of createWorker (worker.ts), answered before the CMS looks for a page. www.niedieta.pl is a
 * custom domain of the Worker (Redirect Rules aren't available on this zone), so the host check lives here.
 */
export function before(request: Request, _env: WorkerEnv): Response | null {
  return redirectWwwToApex(request);
}
