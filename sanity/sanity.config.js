import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { visionTool } from '@sanity/vision';
import { schemaTypes } from './schemas/index.js';

const projectId = 'g9haakiw';
const dataset = 'production';

export default defineConfig({
  name: 'apis-studio',
  title: 'APIS — AfCFTA Procurement Intelligence',
  projectId,
  dataset,
  plugins: [
    structureTool(),
    visionTool({
      defaultApiVersion: 'v2025-08-19',
      defaultDataset: dataset,
    }),
  ],
  schema: {
    types: schemaTypes,
  },
});