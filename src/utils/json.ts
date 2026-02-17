/**
 * Safely parse JSON string to array
 * Returns empty array if parsing fails or input is invalid
 */
export function parseJsonArray(value: string | any[] | null | undefined): any[] {
  if (Array.isArray(value)) {
    return value;
  }
  
  if (!value || typeof value !== 'string') {
    return [];
  }
  
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/**
 * Safely stringify array to JSON string
 * Returns empty array JSON string if input is invalid
 */
export function stringifyJsonArray(value: any[] | string | null | undefined): string {
  if (typeof value === 'string') {
    // Already a string, validate it's valid JSON
    try {
      JSON.parse(value);
      return value;
    } catch {
      return '[]';
    }
  }
  
  if (Array.isArray(value)) {
    return JSON.stringify(value);
  }
  
  return '[]';
}
