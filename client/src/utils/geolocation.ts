export interface LocationInfo {
  city: string;
  country: string;
  timestamp: Date;
}

export async function getLocationInfo(): Promise<LocationInfo> {
  try {
    // Try to get location from IP geolocation API
    const response = await fetch('https://ipapi.co/json/');
    const data = await response.json();
    
    return {
      city: data.city || 'Unknown',
      country: data.country_name || 'Unknown',
      timestamp: new Date(),
    };
  } catch (error) {
    console.error('Error getting location:', error);
    // Return default values if geolocation fails
    return {
      city: 'Unknown',
      country: 'Unknown',
      timestamp: new Date(),
    };
  }
}

export function formatConnectionNote(locationInfo: LocationInfo): string {
  const { city, country, timestamp } = locationInfo;
  
  // Format date: DD Month YYYY
  const day = timestamp.getDate().toString().padStart(2, '0');
  const month = timestamp.toLocaleDateString('en-US', { month: 'long' });
  const year = timestamp.getFullYear();
  
  // Format time: HH:MM (24-hour format)
  const hours = timestamp.getHours().toString().padStart(2, '0');
  const minutes = timestamp.getMinutes().toString().padStart(2, '0');
  
  return `Connected on ${day} ${month} ${year}, ${hours}:${minutes},\nin ${city} (${country})`;
}
