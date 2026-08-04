import { defineMcp } from "@lovable.dev/mcp-js";
import getDesignTokensTool from "./tools/get-design-tokens";
import listComponentsTool from "./tools/list-components";

export default defineMcp({
  name: "alma-design-foundation",
  title: "ALMA Design Foundation",
  version: "0.1.0",
  instructions:
    "Tools for the ALMA — Seu Ritual Diário design foundation. Use `get_design_tokens` for the official color, spacing, radius, typography, shadow and motion values, and `list_components` for the available design system components and their import paths.",
  tools: [getDesignTokensTool, listComponentsTool],
});
