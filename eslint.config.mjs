import coreWebVitals from "eslint-config-next/core-web-vitals";
import typescript from "eslint-config-next/typescript";

/**
 * Flat config. `eslint-config-next` v16 already ships flat config arrays, so the
 * old `FlatCompat` wrapper (which threw "Converting circular structure to JSON")
 * is no longer needed.
 */
const config = [
  {
    ignores: [
      ".next/**",
      "node_modules/**",
      "out/**",
      "research/**",
      "docs/**",
      "next-env.d.ts",
      "tsconfig.tsbuildinfo",
    ],
  },
  ...coreWebVitals,
  ...typescript,
];

export default config;
