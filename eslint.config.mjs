import { dirname } from "path";
import { fileURLToPath } from "url";
import nextVitals from "eslint-config-next/core-web-vitals";
import tseslint from "typescript-eslint";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const eslintConfig = [
  ...nextVitals,
  {
    files: ["src/**/*.{js,jsx}"],

    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        project: "./jsconfig.json",
        tsconfigRootDir: __dirname,
      },
    },

    plugins: {
      "@typescript-eslint": tseslint.plugin,
    },

    rules: {
      "@typescript-eslint/no-deprecated": "error",
    },
  },
];

export default eslintConfig;
