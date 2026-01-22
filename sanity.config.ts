import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { dataset, projectId } from "./lib/sanity/env";
import { schemaTypes } from "./lib/sanity/schemas";

export default defineConfig({
  name: "retina-care",
  title: "Retina Care",
  projectId: projectId,
  dataset: dataset,
  document: {
    drafts: {
      enabled: true,
    },
  },
  basePath: "/studio",
  plugins: [structureTool(), visionTool()],
  schema: {
    types: schemaTypes,
  },
});
