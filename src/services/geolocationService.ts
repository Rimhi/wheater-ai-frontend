export class GeoLocationService {
  static async reverseGeocode(latitude: number, longitude: number): Promise<string> {
    const response = await fetch(
      `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=es`,
    )

    const data = await response.json()
    return data.city || data.locality || 'Unknown location'
  }
}
