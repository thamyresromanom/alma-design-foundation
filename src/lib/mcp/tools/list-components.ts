import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { almaComponents } from "../components";

export default defineTool({
  name: "list_components",
  title: "List design system components",
  description:
    "List the ALMA design system components with their import paths and usage notes.",
  inputSchema: {},
  outputSchema: { components: z.array(z.object({ name: z.string(), import: z.string(), description: z.string() })) },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => ({
    content: [{ type: "text", text: JSON.stringify(almaComponents, null, 2) }],
    structuredContent: { components: almaComponents },
  }),
});
