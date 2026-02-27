/**
 * Mikrokom API yanıt tipleri.
 * Firma otomatik doldurma (VKN/TCKN ile arama) için kullanılır.
 */

export interface MikrokomAddress {
  cityName: string
  citySubdivisionName: string
  streetName: string
  postalAddressRoom: string
  postalZone: string
}

export interface MikrokomSuggestion {
  recordId: number
  vknTckn: string
  title: string
  city: string
  taxOffice: string
  address?: MikrokomAddress
}

export interface MikrokomSearchResponse {
  customers: MikrokomSuggestion[]
}
