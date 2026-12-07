export const APIS_CMS_QUERIES = {
  metrics: `*[_type == "researchMetric"] | order(key asc) { _id, key, label, valueText, numericValue, segment, notes }`,
  findings: `*[_type == "researchFinding"] | order(_createdAt desc) { _id, title, category, codeOrTag, metricSummary, description }`,
  reports: `*[_type == "researchReport"] | order(updatedAt desc) { _id, title, subtitle, sampleSize, statesCovered, "fileUrl": reportFile.asset->url, updatedAt }`,
};