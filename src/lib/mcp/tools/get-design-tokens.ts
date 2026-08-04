import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { tokens } from "@/theme/tokens";

export default defineTool({
  name: "get_design_tokens",
  title: "Get design tokens",
  description:
    "Return the ALMA design tokens (colors, spacing, radius, typography, shadows, motion). Optionally filter to a single group.",
  inputSchema: {
    group: z
      .enum(["colors", "spacing", "radius", "typography", "shadows", "motion"])
      .optional()
      .describe("Optional token group to return. Omit to return all groups."),
  },
  outputSchema: { tokens: z.record(z.string(), z.unknown()) },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: ({ group }) => {
    const payload = group ? { [group]: tokens[group] } : tokens;
    return {
      content: [{ type: "text", text: JSON.stringify(payload, null, 2) }],
      structuredContent: { tokens: payload },
    };
  },
});
