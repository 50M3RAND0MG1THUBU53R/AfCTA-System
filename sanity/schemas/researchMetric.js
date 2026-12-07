export default {
  name: 'researchMetric',
  title: 'Research Metric',
  type: 'document',
  fields: [
    { name: 'key', title: 'Metric Key', type: 'string', validation: (Rule) => Rule.required() },
    { name: 'label', title: 'Display Label', type: 'string', validation: (Rule) => Rule.required() },
    { name: 'valueText', title: 'Formatted Value', type: 'string' },
    { name: 'numericValue', title: 'Numeric Value', type: 'number' },
    { name: 'segment', title: 'Blueprint Segment', type: 'string' },
    { name: 'notes', title: 'Methodological Notes', type: 'text' },
  ],
};