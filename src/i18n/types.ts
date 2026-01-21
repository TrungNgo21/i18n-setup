// Import the original type declarations
import "i18next";
// Import generated resources interface
import type Resources from "./resources";

// Extend i18next module to include type safety
declare module "i18next" {
  interface CustomTypeOptions {
    // Custom namespace type
    defaultNS: "common";
    // Custom resources type (generated from English translations)
    resources: Resources;
    // Don't return null for missing keys
    returnNull: false;
  }
}
