import { createWorker } from "@bizid/cms/worker";
import migrations from "./content-migrations.ts";
import info from "./dist/cms-worker.json";
import * as renderer from "./dist/ssr/entry.js";
import { before } from "./src/worker/before.ts";

export default createWorker(info, {
  migrations, // content migrations: the Worker applies them to D1 once, after a deploy
  renderer, // pages rendered in the Worker on demand: publishing from /admin needs no build
  before, // www.niedieta.pl → niedieta.pl (src/worker/before.ts)
});
