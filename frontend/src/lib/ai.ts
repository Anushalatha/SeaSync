type IdentifyResult = {
  species: string;
  confidence: number;
  advice: string[];
};

const MOCK_SPECIES: IdentifyResult = {
  species: "Sea Turtle",
  confidence: 0.87,
  advice: [
    "Keep a 5m distance and avoid crowds",
    "Call local marine rescue",
    "Do not remove entangled gear without experts",
  ],
};

export async function identifySpeciesFromImage(_file: File): Promise<IdentifyResult> {
  const apiKey = (import.meta as any).env?.VITE_GEMINI_API_KEY as string | undefined;
  // For the demo, return a mock immediately. If an API key is present, you could
  // integrate with a real endpoint here.
  if (!apiKey) {
    return new Promise((resolve) => setTimeout(() => resolve(MOCK_SPECIES), 600));
  }
  // Placeholder for future real integration; still return mock for deterministic demo
  return new Promise((resolve) => setTimeout(() => resolve(MOCK_SPECIES), 600));
}

export async function getSpeciesInfo(query: string): Promise<string> {
  // Try backend proxy first (server-side key avoids rate limits)
  try {
    const base = (import.meta as any).env?.VITE_API_BASE_URL ?? "http://127.0.0.1:8000";
    const res = await fetch(`${base}/ai/species-info`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query }),
    });
    if (res.ok) {
      const data = await res.json();
      if (data?.text) return data.text as string;
    }
  } catch (_) {
    // ignore and fall through to demo data
  }

  // Demo data based on common species queries
  const queryLower = query.toLowerCase();
  
  if (queryLower.includes('turtle') || queryLower.includes('sea turtle')) {
    return `**Green Sea Turtle (Chelonia mydas)**
- **Scientific name:** Chelonia mydas
- **Habitat & range:** Tropical/subtropical seas worldwide, Indian Ocean, Pacific
- **Conservation status:** Endangered (IUCN Red List)
- **Typical threats:** Entanglement in fishing gear, plastic ingestion, habitat loss, climate change
- **Rescue guidance:** Keep crowd away (5m distance), keep moist with seawater, do not remove entangled gear, call local marine rescue immediately`;
  }
  
  if (queryLower.includes('whale') || queryLower.includes('blue whale')) {
    return `**Blue Whale (Balaenoptera musculus)**
- **Scientific name:** Balaenoptera musculus
- **Habitat & range:** All oceans, migrates between polar feeding and tropical breeding grounds
- **Conservation status:** Endangered (IUCN Red List)
- **Typical threats:** Ship strikes, noise pollution, climate change affecting krill
- **Rescue guidance:** Maintain 100m distance, report to coast guard, do not approach if stranded`;
  }
  
  if (queryLower.includes('dolphin') || queryLower.includes('bottlenose')) {
    return `**Bottlenose Dolphin (Tursiops truncatus)**
- **Scientific name:** Tursiops truncatus
- **Habitat & range:** Temperate and tropical waters worldwide, coastal and offshore
- **Conservation status:** Least Concern (IUCN Red List)
- **Typical threats:** Bycatch, pollution, habitat degradation, noise
- **Rescue guidance:** Keep 50m distance, do not feed, report strandings to authorities`;
  }
  
  if (queryLower.includes('shark') || queryLower.includes('whale shark')) {
    return `**Whale Shark (Rhincodon typus)**
- **Scientific name:** Rhincodon typus
- **Habitat & range:** Tropical and warm temperate seas, filter feeder
- **Conservation status:** Endangered (IUCN Red List)
- **Typical threats:** Overfishing, bycatch, habitat degradation, tourism pressure
- **Rescue guidance:** Maintain 3m distance, do not touch, report injuries to marine authorities`;
  }
  
  if (queryLower.includes('coral') || queryLower.includes('reef')) {
    return `**Coral Reefs (Various species)**
- **Scientific name:** Multiple species (Acropora, Porites, etc.)
- **Habitat & range:** Tropical and subtropical shallow waters, Indo-Pacific, Caribbean
- **Conservation status:** Critically Endangered (many species)
- **Typical threats:** Climate change, ocean acidification, pollution, overfishing
- **Rescue guidance:** Do not touch or break coral, report bleaching events, support conservation efforts`;
  }

  // Default fallback
  return `**Marine Species Information**
- **Query:** ${query}
- **Scientific name:** [Species identification needed]
- **Habitat & range:** Marine ecosystems worldwide
- **Conservation status:** Varies by species
- **Typical threats:** Climate change, pollution, overfishing, habitat loss
- **Rescue guidance:** Maintain safe distance, report to local marine authorities, do not attempt rescue without training`;
}

export async function getDatasetInfo(query: string): Promise<string> {
  // Demo dataset information based on query
  const queryLower = query.toLowerCase();
  
  if (queryLower.includes('temperature') || queryLower.includes('sst')) {
    return `**Sea Surface Temperature Datasets**
- **NOAA OISST:** Daily global SST data (1981-present)
  - API: https://www.ncei.noaa.gov/data/sea-surface-temperature-optimum-interpolation/
- **INCOIS SST:** Indian Ocean temperature data
  - Portal: https://incois.gov.in/
- **PODAAC:** NASA's physical oceanography data
  - Access: https://podaac.jpl.nasa.gov/`;
  }
  
  if (queryLower.includes('fisheries') || queryLower.includes('catch')) {
    return `**Fisheries & Catch Data**
- **FAO FishStat:** Global fisheries statistics
  - Database: http://www.fao.org/fishery/statistics/global-capture-production/en
- **Global Fishing Watch:** Real-time vessel tracking
  - API: https://globalfishingwatch.org/api-documentation/
- **Indian Fisheries:** Ministry of Fisheries data
  - Portal: https://dof.gov.in/`;
  }
  
  if (queryLower.includes('biodiversity') || queryLower.includes('species')) {
    return `**Marine Biodiversity Datasets**
- **OBIS:** Ocean Biodiversity Information System
  - API: https://obis.org/api/
- **GBIF:** Global Biodiversity Information Facility
  - Portal: https://www.gbif.org/
- **WoRMS:** World Register of Marine Species
  - Database: http://www.marinespecies.org/`;
  }
  
  if (queryLower.includes('salinity') || queryLower.includes('oceanography')) {
    return `**Oceanographic Data**
- **Argo Floats:** Global ocean profiling
  - Data: http://www.argo.ucsd.edu/
- **INCOIS:** Indian Ocean monitoring
  - Portal: https://incois.gov.in/
- **NOAA NODC:** National Oceanographic Data Center
  - Access: https://www.nodc.noaa.gov/`;
  }

  // Default dataset information
  return `**Marine Data Sources**
- **NOAA Ocean Data:** https://www.nodc.noaa.gov/
- **INCOIS Data Portal:** https://incois.gov.in/
- **Global Fishing Watch:** https://globalfishingwatch.org/
- **OBIS (Ocean Biodiversity):** https://obis.org/
- **NASA PODAAC:** https://podaac.jpl.nasa.gov/
- **FAO Fisheries:** http://www.fao.org/fishery/statistics/
- **Argo Ocean Data:** http://www.argo.ucsd.edu/`;
}


