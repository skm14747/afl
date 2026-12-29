import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// Pages only change on deploy: nothing uses revalidate, revalidateTag or
// revalidatePath. The read-only cache ships with the build, so no R2 or queue.
// Interception answers cached pages without loading the Next.js server. It does
// not work with Partial Prerendering, so keep cacheComponents off.
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});
