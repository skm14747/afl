import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// Pages only change on deploy: nothing uses revalidate, revalidateTag or
// revalidatePath. The read-only cache ships with the build, so no R2 or queue.
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
});
