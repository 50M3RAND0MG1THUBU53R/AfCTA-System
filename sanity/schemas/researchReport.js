export default {
  name: 'researchReport',
  title: 'Research Report & Site Settings',
  type: 'document',
  fields: [
    { name: 'title', title: 'Report / Study Title', type: 'string', validation: (Rule) => Rule.required() },
    { name: 'subtitle', title: 'Subtitle / Scope', type: 'text' },
    { name: 'sampleSize', title: 'Sample Size (N)', type: 'number' },
    { name: 'statesCovered', title: 'States Covered', type: 'string' },
    {
      name: 'reportFile',
      title: 'Downloadable Report PDF',
      type: 'file',
      options: { accept: '.pdf' },
    },
    { name: 'updatedAt', title: 'Last Updated', type: 'datetime' },
  ],
};