let mapsPromise: Promise<typeof google | null> | null = null;

export function loadGoogleMaps(): Promise<typeof google | null> {
  if (mapsPromise) return mapsPromise;

  mapsPromise = new Promise((resolve) => {
    const existing = document.querySelector<HTMLScriptElement>("script[data-google-maps]");
    if ((window as any).google?.maps) {
      resolve((window as any).google);
      return;
    }
    if (existing) {
      existing.addEventListener("load", () => resolve((window as any).google));
      existing.addEventListener("error", () => resolve(null));
      return;
    }

    const apiKey = (import.meta as any).env?.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
    if (!apiKey) {
      resolve(null);
      return;
    }

    const script = document.createElement("script");
    script.setAttribute("data-google-maps", "true");
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(apiKey)}&libraries=visualization`;
    script.async = true;
    script.defer = true;
    script.onload = () => resolve((window as any).google);
    script.onerror = () => resolve(null);
    document.head.appendChild(script);
  });

  return mapsPromise;
}



