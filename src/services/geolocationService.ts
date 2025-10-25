const BASE_URL = import.meta.env.VITE_API_URL_GEO
export class GeoLocationService {
  static async reverseGeocode(latitude: number, longitude: number): Promise<string> {
    const response = await fetch(
      `${BASE_URL}?latitude=${latitude}&longitude=${longitude}&localityLanguage=es`,
    )

    const data = await response.json()
    return data.city || data.locality || 'Ubicacion desconocida'
  }
}
