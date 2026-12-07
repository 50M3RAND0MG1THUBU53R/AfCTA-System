export default {
  name: 'researchFinding',
  title: 'Research Finding & Recommendation',
  type: 'document',
  fields: [
    { name: 'title', title: 'Title', type: 'string', validation: (Rule) => Rule.required() },
    {
      name: 'category',
      title: 'Entry Type',
      type: 'string',
      options: {
        list: [
          { title: 'Key Finding', value: 'finding' },
          { title: 'Hypothesis Result', value: 'hypothesis' },
          { title: 'Strategic Recommendation', value: 'recommendation' },
        ],
      },
      validation: (Rule) => Rule.required(),
    },
    { name: 'codeOrTag', title: 'Code / Tag', type: 'string' },
    { name: 'metricSummary', title: 'Statistic / Figure', type: 'string' },
    { name: 'description', title: 'Summary & Interpretation', type: 'text', validation: (Rule) => Rule.required() },
  ],
};