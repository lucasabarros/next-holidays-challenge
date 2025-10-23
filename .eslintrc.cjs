module.exports = {
  root: true,
  extends: ["next/core-web-vitals"],
  plugins: ["import"],
  rules: {
    "no-restricted-imports": ["error", {
      "patterns": [
        {"group": ["@features/*/*", "@features/*/*/*", "@features/*/*/*/*"], "message": "Import only from the feature public API (index.ts): @features/<feature>"}
      ]
    }],
    "import/order": ["warn", {
      "groups": [["builtin", "external"], ["internal"], ["parent", "sibling", "index"]],
      "newlines-between": "always",
      "alphabetize": { "order": "asc", "caseInsensitive": true }
    }]
  },
  overrides: [
    {
      files: ["**/*.test.ts", "**/*.test.tsx", "tests/**/*"],
      rules: { "no-restricted-imports": "off" }
    }
  ]
};
