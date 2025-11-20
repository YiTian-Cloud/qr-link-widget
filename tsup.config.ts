import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/index.ts"],
  format: [ "esm"],   // CommonJS + ESModule
  dts: true,                // generate .d.ts
  sourcemap: true,
  clean: true,
  external: ["react", "react-dom"], // host app provides these
});
