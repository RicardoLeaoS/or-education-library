"use strict";

const config = require("tailwindcss/defaultConfig");

module.exports = {
  plugins: {
    tailwindcss: { config: "../../packages/config/tailwind.config.ts" },
    autoprefixer: {}
  }
};
