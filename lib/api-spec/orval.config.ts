import { defineConfig, InputTransformerFn } from "orval";
import fs from "fs";
import path from "path";

const root = path.resolve(__dirname, "..", "..");
const apiClientReactSrc = path.resolve(root, "lib", "api-client-react", "src");
const apiZodSrc = path.resolve(root, "lib", "api-zod", "src");

// Our exports make assumptions about the title of the API being "Api" (i.e. generated output is `api.ts`).
const titleTransformer: InputTransformerFn = (config) => {
  config.info ??= {};
  config.info.title = "Api";

  return config;
};

// Orval emits Zod 4 helpers (`zod.email()`, `zod.int()`), but imports from the
// bare "zod" specifier, which resolves to the v3 API on zod@3.x. Repoint the
// generated imports at the v4 subpath, which is also what the rest of the
// workspace (drizzle-zod schemas, API server) uses.
const useZodV4Import = (files: string[]) => {
  for (const file of files) {
    if (!file.endsWith(".ts")) continue;

    const source = fs.readFileSync(file, "utf8");
    const patched = source.replace(
      /(from\s+["'])zod(["'])/g,
      '$1zod/v4$2',
    );

    if (patched !== source) fs.writeFileSync(file, patched);
  }
};

export default defineConfig({
  "api-client-react": {
    input: {
      target: "./openapi.yaml",
      override: {
        transformer: titleTransformer,
      },
    },
    output: {
      workspace: apiClientReactSrc,
      target: "generated",
      client: "react-query",
      mode: "split",
      baseUrl: "/api",
      clean: true,
      prettier: true,
      override: {
        fetch: {
          includeHttpResponseReturnType: false,
        },
        mutator: {
          path: path.resolve(apiClientReactSrc, "custom-fetch.ts"),
          name: "customFetch",
        },
      },
    },
  },
  zod: {
    hooks: {
      afterAllFilesWrite: useZodV4Import,
    },
    input: {
      target: "./openapi.yaml",
      override: {
        transformer: titleTransformer,
      },
    },
    output: {
      workspace: apiZodSrc,
      client: "zod",
      target: "generated",
      schemas: { path: "generated/types", type: "typescript" },
      mode: "split",
      clean: true,
      prettier: true,
      override: {
        zod: {
          coerce: {
            query: ['boolean', 'number', 'string'],
            param: ['boolean', 'number', 'string'],
            body: ['bigint', 'date'],
            response: ['bigint', 'date'],
          },
        },
        useDates: true,
        useBigInt: true,
      },
    },
  },
});
