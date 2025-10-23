/**
 * Data Loader Utility
 * 
 * This utility loads practitioner data from various sources.
 * By default, it loads from the local JSON file, but can be extended
 * to fetch from an API, database, or other external sources.
 */

import { PractitionerData } from '@/types/practitioner';
import practitionerDataJson from '@/data/practitioner.json';

/**
 * Get practitioner data from local JSON file
 * This is the default implementation
 */
export async function getPractitionerData(): Promise<PractitionerData> {
  // In a real application, you might want to add validation here
  return practitionerDataJson as PractitionerData;
}

/**
 * Get practitioner data from an external API
 * Uncomment and configure this function to fetch from an API
 */
// export async function getPractitionerDataFromAPI(apiUrl: string): Promise<PractitionerData> {
//   try {
//     const response = await fetch(apiUrl, {
//       next: { revalidate: 3600 } // Cache for 1 hour
//     });
//     
//     if (!response.ok) {
//       throw new Error(`Failed to fetch practitioner data: ${response.statusText}`);
//     }
//     
//     const data = await response.json();
//     return data as PractitionerData;
//   } catch (error) {
//     console.error('Error fetching practitioner data:', error);
//     // Fallback to local data
//     return practitionerDataJson as PractitionerData;
//   }
// }

/**
 * Get practitioner data from environment variables or external source
 * This can be used to switch between local and remote data sources
 */
export async function getPractitionerDataDynamic(): Promise<PractitionerData> {
  const dataSource = process.env.DATA_SOURCE || 'local';
  const apiUrl = process.env.PRACTITIONER_API_URL;

  if (dataSource === 'api' && apiUrl) {
    // Uncomment when implementing API fetching
    // return getPractitionerDataFromAPI(apiUrl);
  }

  // Default to local JSON
  return getPractitionerData();
}

/**
 * Validate practitioner data structure
 * Ensures all required fields are present
 */
export function validatePractitionerData(data: Partial<PractitionerData>): boolean {
  const requiredFields: (keyof PractitionerData)[] = [
    'name',
    'title',
    'bio',
    'services',
    'contact'
  ];

  return requiredFields.every(field => {
    const value = data[field];
    if (Array.isArray(value)) {
      return value.length > 0;
    }
    return value !== undefined && value !== null && value !== '';
  });
}

