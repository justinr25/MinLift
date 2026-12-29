const expo = require("eslint-config-expo/flat");

module.exports = [
  ...expo,
  { rules: { "react-hooks/exhaustive-deps": "error" } },
  { ignores: [".expo/**", "dist/**", "web-build/**", "docs/**", "coverage/**"] },
];
