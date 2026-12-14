/** Fail closed: setting NODE_ENV=production alone never permits indexing. */
export const SITE_ORIGIN = "https://ruba-law.com";
export type IndexingEnvironment = Record<string,string|undefined>;
export function launchIndexingEnabled(env: IndexingEnvironment = process.env): boolean {
  return env.NODE_ENV === "production" && env.VERCEL_ENV === "production" && env.RUBA_LAUNCH_APPROVAL === "approved" && env.RUBA_CONTENT_APPROVED === "true";
}
export function legalIndexingEnabled(env: IndexingEnvironment = process.env): boolean {
  return launchIndexingEnabled(env) && env.RUBA_LEGAL_APPROVED === "true";
}
export function pageIndexable(id: string, env: IndexingEnvironment = process.env): boolean {
  return launchIndexingEnabled(env) && (id === "privacy" || id === "terms" ? legalIndexingEnabled(env) : true);
}
export function internalPreviewsEnabled(env: IndexingEnvironment = process.env): boolean {
  return env.VERCEL_ENV !== "production" && env.RUBA_INTERNAL_PREVIEWS === "true";
}
