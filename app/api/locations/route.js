import { searchCities, CITIES_DATABASE } from '../../../lib/kundli/cities.js';

// In-memory cache for recent queries to ensure superfast repeated lookups
const searchCache = new Map();
const MAX_CACHE_SIZE = 300;

function cleanPlaceName(raw) {
  if (!raw) return '';
  return raw
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Normalizes geocoder result into our standard format
 */
function formatPhotonFeature(f) {
  const p = f.properties || {};
  const coords = f.geometry && f.geometry.coordinates ? f.geometry.coordinates : null;
  if (!coords || coords.length < 2) return null;

  const lon = Number(coords[0]);
  const lat = Number(coords[1]);
  if (isNaN(lat) || isNaN(lon)) return null;

  const name = p.name || '';
  const district = p.district || p.county || '';
  const state = p.state || '';
  const country = p.country || '';

  // Filter redundant parts
  const parts = [];
  if (name) parts.push(name);
  if (district && district.toLowerCase() !== name.toLowerCase()) parts.push(district);
  if (state && state.toLowerCase() !== district.toLowerCase() && state.toLowerCase() !== name.toLowerCase()) parts.push(state);
  if (country) parts.push(country);

  const formattedName = cleanPlaceName(parts.join(', '));
  const isIndia = /india/i.test(country) || /india/i.test(state) || /india/i.test(formattedName);

  return {
    name: formattedName,
    lat: Number(lat.toFixed(4)),
    lon: Number(lon.toFixed(4)),
    tz: isIndia ? 5.5 : 5.5, // Default Indian timezone
    tzName: isIndia ? 'Asia/Kolkata' : 'UTC',
    source: 'live'
  };
}

/**
 * Fallback to OpenStreetMap Nominatim if needed
 */
async function fetchNominatim(query) {
  try {
    const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=json&limit=8&countrycodes=in&addressdetails=1`;
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'NivarrahKundliApp/1.0 (contact@nivarrah.com)'
      },
      signal: AbortSignal.timeout(3000)
    });
    if (!res.ok) return [];
    const data = await res.json();
    if (!Array.isArray(data)) return [];

    return data.map(item => {
      const addr = item.address || {};
      const town = addr.village || addr.town || addr.city || addr.suburb || item.name || '';
      const district = addr.state_district || addr.county || '';
      const state = addr.state || '';
      const country = addr.country || 'India';

      const parts = [];
      if (town) parts.push(town);
      if (district && district.toLowerCase() !== town.toLowerCase()) parts.push(district);
      if (state && state.toLowerCase() !== district.toLowerCase()) parts.push(state);
      if (country) parts.push(country);

      const displayName = parts.length > 1 ? parts.join(', ') : item.display_name.split(',').slice(0, 3).join(',').trim();

      return {
        name: displayName,
        lat: Number(parseFloat(item.lat).toFixed(4)),
        lon: Number(parseFloat(item.lon).toFixed(4)),
        tz: 5.5,
        tzName: 'Asia/Kolkata',
        source: 'live'
      };
    }).filter(x => !isNaN(x.lat) && !isNaN(x.lon));
  } catch (err) {
    return [];
  }
}

/**
 * Query Photon OpenStreetMap geocoding API
 */
async function fetchPhoton(query) {
  try {
    // We prioritize India by querying with India context or open search
    const url = `https://photon.komoot.io/api/?q=${encodeURIComponent(query)}&limit=10`;
    const res = await fetch(url, {
      headers: { 'Accept': 'application/json' },
      signal: AbortSignal.timeout(3500)
    });
    if (!res.ok) return [];
    const data = await res.json();
    if (!data || !Array.isArray(data.features)) return [];

    const parsed = data.features
      .map(formatPhotonFeature)
      .filter(Boolean);

    // Filter to place India matches first if query doesn't specify country
    const indianResults = parsed.filter(p => /india/i.test(p.name));
    const otherResults = parsed.filter(p => !/india/i.test(p.name));
    return [...indianResults, ...otherResults];
  } catch (err) {
    return [];
  }
}

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const query = (searchParams.get('q') || '').trim();

    if (!query || query.length < 2) {
      return Response.json({ locations: [] });
    }

    const cacheKey = query.toLowerCase();
    if (searchCache.has(cacheKey)) {
      return Response.json({ locations: searchCache.get(cacheKey) });
    }

    // 1. Instant local matches from comprehensive database
    const localMatches = searchCities(query, 10).map(c => ({
      ...c,
      source: 'local'
    }));

    // 2. Fetch live geocoded results for small towns, villages, tehsils
    let liveMatches = [];
    try {
      liveMatches = await fetchPhoton(query);
      if (liveMatches.length === 0) {
        liveMatches = await fetchNominatim(query);
      }
    } catch (e) {
      // Ignore network errors and rely on local matches
    }

    // 3. Combine and deduplicate
    const combined = [];
    const seenNames = new Set();
    const isNearby = (a, b) => Math.abs(a.lat - b.lat) < 0.05 && Math.abs(a.lon - b.lon) < 0.05;

    // Prefer local verified matches first
    for (const loc of localMatches) {
      const norm = loc.name.toLowerCase();
      if (!seenNames.has(norm)) {
        seenNames.add(norm);
        combined.push(loc);
      }
    }

    // Append live geocoded small towns / villages
    for (const loc of liveMatches) {
      const norm = loc.name.toLowerCase();
      const duplicate = combined.some(existing => {
        if (existing.name.toLowerCase() === norm) return true;
        if (isNearby(existing, loc) && existing.name.toLowerCase().includes(loc.name.split(',')[0].trim().toLowerCase())) return true;
        return false;
      });

      if (!duplicate) {
        seenNames.add(norm);
        combined.push(loc);
      }
    }

    const results = combined.slice(0, 12);

    // Save to cache
    if (searchCache.size >= MAX_CACHE_SIZE) {
      const firstKey = searchCache.keys().next().value;
      searchCache.delete(firstKey);
    }
    searchCache.set(cacheKey, results);

    return Response.json({ locations: results });
  } catch (error) {
    return Response.json({ locations: [], error: error.message }, { status: 500 });
  }
}
