/**
 * SSOT: API endpoint sabitleri.
 */

export const API_ENDPOINTS = {
  MIKROKOM: {
    SEARCH: (searchKey: string) =>
      `/api/mikrokom/search?searchKey=${encodeURIComponent(searchKey)}`,
  },
} as const
