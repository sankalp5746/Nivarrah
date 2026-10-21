// lib/kundli/cities.js
// Comprehensive geocoded city database for all Indian States, UTs, and key international locations

export const CITIES_DATABASE = [
  // Delhi NCR
  { name: 'New Delhi, Delhi, India', lat: 28.6139, lon: 77.2090, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Delhi, Delhi, India', lat: 28.6600, lon: 77.2300, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Noida, Uttar Pradesh, India', lat: 28.5355, lon: 77.3910, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Greater Noida, Uttar Pradesh, India', lat: 28.4744, lon: 77.5040, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Ghaziabad, Uttar Pradesh, India', lat: 28.6692, lon: 77.4538, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Gurgaon (Gurugram), Haryana, India', lat: 28.4595, lon: 77.0266, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Faridabad, Haryana, India', lat: 28.4089, lon: 77.3178, tz: 5.5, tzName: 'Asia/Kolkata' },

  // Gujarat
  { name: 'Vapi, Gujarat, India', lat: 20.3708, lon: 72.9099, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Ahmedabad, Gujarat, India', lat: 23.0225, lon: 72.5714, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Surat, Gujarat, India', lat: 21.1702, lon: 72.8311, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Vadodara, Gujarat, India', lat: 22.3072, lon: 73.1812, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Rajkot, Gujarat, India', lat: 22.3039, lon: 70.8022, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Bhavnagar, Gujarat, India', lat: 21.7645, lon: 72.1519, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Jamnagar, Gujarat, India', lat: 22.4707, lon: 70.0577, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Gandhinagar, Gujarat, India', lat: 23.2156, lon: 72.6369, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Junagadh, Gujarat, India', lat: 21.5222, lon: 70.4579, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Anand, Gujarat, India', lat: 22.5645, lon: 72.9289, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Navsari, Gujarat, India', lat: 20.9467, lon: 72.9520, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Valsad, Gujarat, India', lat: 20.5992, lon: 72.9342, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Bharuch, Gujarat, India', lat: 21.7051, lon: 72.9959, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Porbandar, Gujarat, India', lat: 21.6417, lon: 69.6293, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Bhuj, Gujarat, India', lat: 23.2420, lon: 69.6669, tz: 5.5, tzName: 'Asia/Kolkata' },

  // Maharashtra
  { name: 'Mumbai, Maharashtra, India', lat: 19.0760, lon: 72.8777, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Pune, Maharashtra, India', lat: 18.5204, lon: 73.8567, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Nagpur, Maharashtra, India', lat: 21.1458, lon: 79.0882, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Thane, Maharashtra, India', lat: 19.2183, lon: 72.9781, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Nashik, Maharashtra, India', lat: 19.9975, lon: 73.7898, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Navi Mumbai, Maharashtra, India', lat: 19.0330, lon: 73.0297, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Chhatrapati Sambhaji Nagar (Aurangabad), Maharashtra, India', lat: 19.8762, lon: 75.3433, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Solapur, Maharashtra, India', lat: 17.6599, lon: 75.9064, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Kolhapur, Maharashtra, India', lat: 16.7050, lon: 74.2433, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Amravati, Maharashtra, India', lat: 20.9374, lon: 77.7796, tz: 5.5, tzName: 'Asia/Kolkata' },

  // Karnataka
  { name: 'Bangalore (Bengaluru), Karnataka, India', lat: 12.9716, lon: 77.5946, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Mysore (Mysuru), Karnataka, India', lat: 12.2958, lon: 76.6394, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Mangalore (Mangaluru), Karnataka, India', lat: 12.9141, lon: 74.8560, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Hubli-Dharwad, Karnataka, India', lat: 15.3647, lon: 75.1240, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Belgaum (Belagavi), Karnataka, India', lat: 15.8497, lon: 74.4977, tz: 5.5, tzName: 'Asia/Kolkata' },

  // Tamil Nadu
  { name: 'Chennai, Tamil Nadu, India', lat: 13.0827, lon: 80.2707, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Coimbatore, Tamil Nadu, India', lat: 11.0168, lon: 76.9558, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Madurai, Tamil Nadu, India', lat: 9.9252, lon: 78.1198, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Tiruchirappalli (Trichy), Tamil Nadu, India', lat: 10.7905, lon: 78.7047, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Salem, Tamil Nadu, India', lat: 11.6643, lon: 78.1460, tz: 5.5, tzName: 'Asia/Kolkata' },

  // Telangana & Andhra Pradesh
  { name: 'Hyderabad, Telangana, India', lat: 17.3850, lon: 78.4867, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Warangal, Telangana, India', lat: 17.9689, lon: 79.5941, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Visakhapatnam, Andhra Pradesh, India', lat: 17.6868, lon: 83.2185, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Vijayawada, Andhra Pradesh, India', lat: 16.5062, lon: 80.6480, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Tirupati, Andhra Pradesh, India', lat: 13.6288, lon: 79.4192, tz: 5.5, tzName: 'Asia/Kolkata' },

  // West Bengal
  { name: 'Kolkata, West Bengal, India', lat: 22.5726, lon: 88.3639, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Howrah, West Bengal, India', lat: 22.5958, lon: 88.2636, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Siliguri, West Bengal, India', lat: 26.7271, lon: 88.3953, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Durgapur, West Bengal, India', lat: 23.5204, lon: 87.3119, tz: 5.5, tzName: 'Asia/Kolkata' },

  // Uttar Pradesh
  { name: 'Lucknow, Uttar Pradesh, India', lat: 26.8467, lon: 80.9462, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Kanpur, Uttar Pradesh, India', lat: 26.4499, lon: 80.3319, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Varanasi, Uttar Pradesh, India', lat: 25.3176, lon: 82.9739, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Prayagraj (Allahabad), Uttar Pradesh, India', lat: 25.4358, lon: 81.8463, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Agra, Uttar Pradesh, India', lat: 27.1767, lon: 78.0081, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Meerut, Uttar Pradesh, India', lat: 28.9845, lon: 77.7064, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Mathura, Uttar Pradesh, India', lat: 27.4924, lon: 77.6737, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Ayodhya, Uttar Pradesh, India', lat: 26.7922, lon: 82.1998, tz: 5.5, tzName: 'Asia/Kolkata' },

  // Rajasthan
  { name: 'Jaipur, Rajasthan, India', lat: 26.9124, lon: 75.7873, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Jodhpur, Rajasthan, India', lat: 26.2389, lon: 73.0243, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Udaipur, Rajasthan, India', lat: 24.5854, lon: 73.7125, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Kota, Rajasthan, India', lat: 25.2138, lon: 75.8648, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Bikaner, Rajasthan, India', lat: 28.0229, lon: 73.3119, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Ajmer, Rajasthan, India', lat: 26.4499, lon: 74.6399, tz: 5.5, tzName: 'Asia/Kolkata' },

  // Madhya Pradesh
  { name: 'Bhopal, Madhya Pradesh, India', lat: 23.2599, lon: 77.4126, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Indore, Madhya Pradesh, India', lat: 22.7196, lon: 75.8577, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Gwalior, Madhya Pradesh, India', lat: 26.2183, lon: 78.1828, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Jabalpur, Madhya Pradesh, India', lat: 23.1815, lon: 79.9864, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Ujjain, Madhya Pradesh, India', lat: 23.1765, lon: 75.7885, tz: 5.5, tzName: 'Asia/Kolkata' },

  // Punjab, Haryana & Chandigarh
  { name: 'Chandigarh, Chandigarh, India', lat: 30.7333, lon: 76.7794, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Ludhiana, Punjab, India', lat: 30.9010, lon: 75.8573, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Amritsar, Punjab, India', lat: 31.6340, lon: 74.8723, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Jalandhar, Punjab, India', lat: 31.3260, lon: 75.5762, tz: 5.5, tzName: 'Asia/Kolkata' },

  // Bihar & Jharkhand
  { name: 'Patna, Bihar, India', lat: 25.5941, lon: 85.1376, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Gaya, Bihar, India', lat: 24.7914, lon: 85.0002, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Ranchi, Jharkhand, India', lat: 23.3441, lon: 85.3096, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Jamshedpur, Jharkhand, India', lat: 22.8046, lon: 86.2029, tz: 5.5, tzName: 'Asia/Kolkata' },

  // Kerala
  { name: 'Trivandrum (Thiruvananthapuram), Kerala, India', lat: 8.5241, lon: 76.9366, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Kochi (Cochin), Kerala, India', lat: 9.9312, lon: 76.2673, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Kozhikode (Calicut), Kerala, India', lat: 11.2588, lon: 75.7804, tz: 5.5, tzName: 'Asia/Kolkata' },

  // Odisha & Assam
  { name: 'Bhubaneswar, Odisha, India', lat: 20.2961, lon: 85.8245, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Cuttack, Odisha, India', lat: 20.4625, lon: 85.8828, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Puri, Odisha, India', lat: 19.8135, lon: 85.8312, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Guwahati, Assam, India', lat: 26.1445, lon: 91.7362, tz: 5.5, tzName: 'Asia/Kolkata' },

  // Uttarakhand & Himachal
  { name: 'Dehradun, Uttarakhand, India', lat: 30.3165, lon: 78.0322, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Haridwar, Uttarakhand, India', lat: 29.9457, lon: 78.1642, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Rishikesh, Uttarakhand, India', lat: 30.0869, lon: 78.2676, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Shimla, Himachal Pradesh, India', lat: 31.1048, lon: 77.1734, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Dharamshala, Himachal Pradesh, India', lat: 32.2190, lon: 76.3234, tz: 5.5, tzName: 'Asia/Kolkata' },

  // Jammu, Kashmir & Ladakh
  { name: 'Srinagar, Jammu and Kashmir, India', lat: 34.0837, lon: 74.7973, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Jammu, Jammu and Kashmir, India', lat: 32.7266, lon: 74.8570, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Leh, Ladakh, India', lat: 34.1526, lon: 77.5771, tz: 5.5, tzName: 'Asia/Kolkata' },

  // Goa & UTs
  { name: 'Panaji, Goa, India', lat: 15.4909, lon: 73.8278, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Puducherry, Puducherry, India', lat: 11.9416, lon: 79.8083, tz: 5.5, tzName: 'Asia/Kolkata' },
  { name: 'Port Blair, Andaman and Nicobar Islands, India', lat: 11.6234, lon: 92.7265, tz: 5.5, tzName: 'Asia/Kolkata' },

  // International
  { name: 'London, United Kingdom', lat: 51.5074, lon: -0.1278, tz: 0.0, tzName: 'Europe/London' },
  { name: 'New York, NY, United States', lat: 40.7128, lon: -74.0060, tz: -5.0, tzName: 'America/New_York' },
  { name: 'San Francisco, CA, United States', lat: 37.7749, lon: -122.4194, tz: -8.0, tzName: 'America/Los_Angeles' },
  { name: 'Toronto, Canada', lat: 43.6532, lon: -79.3832, tz: -5.0, tzName: 'America/Toronto' },
  { name: 'Dubai, United Arab Emirates', lat: 25.2048, lon: 55.2708, tz: 4.0, tzName: 'Asia/Dubai' },
  { name: 'Singapore, Singapore', lat: 1.3521, lon: 103.8198, tz: 8.0, tzName: 'Asia/Singapore' },
  { name: 'Sydney, Australia', lat: -33.8688, lon: 151.2093, tz: 10.0, tzName: 'Australia/Sydney' },
  { name: 'Kathmandu, Nepal', lat: 27.7172, lon: 85.3240, tz: 5.75, tzName: 'Asia/Kathmandu' }
];

export function searchCities(query, limit = 10) {
  if (!query || query.trim().length < 2) return [];
  const q = query.toLowerCase().trim();
  const matched = CITIES_DATABASE.filter(c => c.name.toLowerCase().includes(q));
  return matched.slice(0, limit);
}

export function findExactCity(cityName) {
  if (!cityName) return null;
  const q = cityName.toLowerCase().trim();
  return CITIES_DATABASE.find(c => c.name.toLowerCase() === q) || null;
}
