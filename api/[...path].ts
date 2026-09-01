/**
 * Vercel serverless entry for the Autoneural API.
 *
 * Vercel routes every request under /api/* to this catch-all function, and the
 * Express app already mounts its router at /api — so the paths line up.
 *
 * The app is imported from the self-contained CommonJS bundle produced by
 * `pnpm --filter @workspace/api-server build`, which the root `vercel.json`
 * build command runs before deploying. CJS matters here: Vercel compiles
 * functions to CommonJS, and requiring an ESM bundle throws ERR_REQUIRE_ESM.
 */
// @ts-expect-error - built artifact, generated at build time
import app from '../artifacts/api-server/dist/app.cjs';

export default app;
