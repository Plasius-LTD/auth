import { defineConfig } from "tsup";

export default defineConfig({
  entry: {index: "src/index.ts", "request-binding": "src/lib/request-binding.ts"},
  splitting: false,
  format: ["esm", "cjs"],
  dts: true,
  sourcemap: true,
  clean: true,
  external: ["react"],
});
