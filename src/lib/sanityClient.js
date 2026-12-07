import { createClient } from '@sanity/client';

const projectId = import.meta.env.VITE_SANITY_PROJECT_ID || 'g9haakiw';
const dataset = import.meta.env.VITE_SANITY_DATASET || 'production';
const apiVersion = import.meta.env.VITE_SANITY_API_VERSION || '2025-08-19';

export const sanityClient = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: true,
});

export async function fetchSanityData(query, params = {}, fallback = null) {
  try {
    const data = await sanityClient.fetch(query, params);
    if (data === null || data === undefined) return fallback;
    if (Array.isArray(data) && data.length === 0 && fallback !== null) return fallback;
    return data;
  } catch (error) {
    console.warn('APIS Sanity query fallback triggered:', error.message);
    return fallback;
  }
}