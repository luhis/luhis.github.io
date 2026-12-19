import typescriptEslint from "@typescript-eslint/eslint-plugin";
import typescriptParser from "@typescript-eslint/parser";
import react from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import prettier from "eslint-plugin-prettier";
import functional from "eslint-plugin-functional";
import eslintConfigPrettier from "eslint-config-prettier";
import graphqlPlugin from "@graphql-eslint/eslint-plugin";
import { importX } from "eslint-plugin-import-x";
import gatsby from "eslint-plugin-gatsby";
import globals from "globals";
import { fixupPluginRules } from "@eslint/compat";

const compatibleReactHooks = fixupPluginRules({
  meta: reactHooks.meta,
  rules: reactHooks.rules,
});

export default [
  {
    ignores: ["node_modules/**", "public/**", ".cache/**", "dist/**"],
  },
  {
    ...importX.flatConfigs.recommended,
    files: ["**/*.{js,jsx,ts,tsx}"],
    rules: {
      "import-x/order": "warn",
      "import-x/no-duplicates": "off",
    },
  },
  {
    ...importX.flatConfigs.typescript,
    files: ["**/*.{js,jsx,ts,tsx}"],
  },
  {
    files: ["**/*.{js,jsx,ts,tsx}"],
    processor: graphqlPlugin.processor,
  },
  {
    files: ["**/*.graphql"],
    languageOptions: {
      parser: graphqlPlugin.parser,
    },
    plugins: {
      "@graphql-eslint": graphqlPlugin,
    },
    rules: {
      "@graphql-eslint/naming-convention": [
        "error",
        {
          OperationDefinition: {
            style: "PascalCase",
          },
          FragmentDefinition: {
            style: "PascalCase",
          },
        },
      ],
      "@graphql-eslint/no-anonymous-operations": "error",
      "@graphql-eslint/no-duplicate-fields": "error",
      "@graphql-eslint/unique-input-field-names": "error",
    },
  },
  {
    files: ["**/*.ts", "**/*.tsx", "**/*.js", "**/*.jsx"],
    languageOptions: {
      parser: typescriptParser,
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
        project: "./tsconfig.json",
      },
      globals: {
        ...globals.browser,
      },
    },
    plugins: {
      "@typescript-eslint": typescriptEslint,
      react: fixupPluginRules(react),
      "react-hooks": compatibleReactHooks,
      prettier: prettier,
      functional: functional,
      gatsby: fixupPluginRules(gatsby),
    },
    settings: {
      react: {
        pragma: "h",
        version: "19",
      },
    },
    rules: {
      ...typescriptEslint.configs["eslint-recommended"].rules,
      ...typescriptEslint.configs["recommended"].rules,
      ...typescriptEslint.configs["recommended-requiring-type-checking"].rules,
      ...react.configs["recommended"].rules,
      ...reactHooks.configs["recommended"].rules,
      ...functional.configs["lite"].rules,
      ...eslintConfigPrettier.rules,

      "prettier/prettier": "error",
      "arrow-body-style": "off",
      "prefer-arrow-callback": "off",
      "react/no-unknown-property": ["error", { ignore: ["class"] }],
      "react/prop-types": ["off"],
      "@typescript-eslint/explicit-function-return-type": "off",
      "@typescript-eslint/no-unused-vars": [
        "error",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
      ],
      "@typescript-eslint/explicit-module-boundary-types": "off",
      "@typescript-eslint/consistent-type-imports": "error",
      "no-duplicate-imports": "error",
      "no-shadow": "off",
      "@typescript-eslint/no-shadow": ["error"],
      "@typescript-eslint/switch-exhaustiveness-check": "error",
      "no-implicit-globals": "error",
      "linebreak-style": ["error", "unix"],
      "react/react-in-jsx-scope": "off",
      "functional/no-return-void": "off",
      "gatsby/use-gatsby-link": "off",
      "gatsby/purify-html": "warn",
      "gatsby/no-import-json": "warn",
    },
  },
  {
    files: ["*.js"],
    rules: {
      "@typescript-eslint/explicit-function-return-type": "off",
    },
  },
];
