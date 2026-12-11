import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMapView,
  Pin,
  useAdvancedMarkerRef,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {
  Compass,
  ExternalLink,
  Loader2,
  MapPin,
  Navigation,
  RotateCcw,
  Search,
} from 'lucide-react';
import { VERIFIED_CONTACT, type LanguageMode } from '../data/purohitData';

interface SrirangapatnaMapProps {
  language: LanguageMode;
  hasMapsApiKey: boolean;
}

interface SacredLandmarkPreset {
  id: string;
  labelEn: string;
  labelKn: string;
  query: string;
}

interface ResolvedSacredPlace {
  id: string;
  displayName: string;
  formattedAddress: string;
  location: google.maps.LatLngLiteral;
}

interface RouteSummary {
  distanceMeters: number;
  durationMillis: number;
}

const ATTRIBUTION_IDS = ['gmp_mcp_codeassist_v1_aistudio'];

// Town-level viewport center for Srirangapatna before active Place.searchByText resolves markers
const SRIRANGAPATNA_VIEWPORT_CENTER: google.maps.LatLngLiteral = {
  lat: 12.4216,
  lng: 76.6897,
};

const SACRED_LANDMARKS: SacredLandmarkPreset[] = [
  {
    id: 'ranganathaswamy',
    labelEn: 'Sri Ranganathaswamy Temple',
    labelKn: 'ಶ್ರೀ ರಂಗನಾಥಸ್ವಾಮಿ ದೇವಸ್ಥಾನ',
    query: 'Sri Ranganathaswamy Temple, Srirangapatna, Karnataka',
  },
  {
    id: 'sangama',
    labelEn: 'Triveni Sangama',
    labelKn: 'ತ್ರಿವೇಣಿ ಸಂಗಮ',
    query: 'Triveni Sangama, Srirangapatna, Karnataka',
  },
  {
    id: 'paschima-vahini',
    labelEn: 'Paschima Vahini Ghat',
    labelKn: 'ಪಶ್ಚಿಮ ವಾಹಿನಿ ಘಟ್ಟ',
    query: 'Paschima Vahini, Srirangapatna, Karnataka',
  },
  {
    id: 'nimishamba',
    labelEn: 'Sri Nimishamba Temple',
    labelKn: 'ಶ್ರೀ ನಿಮಿಷಾಂಬ ದೇವಸ್ಥಾನ',
    query: 'Sri Nimishamba Temple, Ganjam, Srirangapatna, Karnataka',
  },
];

const QUICK_ORIGINS = [
  { labelEn: 'Mysuru', labelKn: 'ಮೈಸೂರು', value: 'Mysuru Junction Railway Station, Mysuru, Karnataka' },
  { labelEn: 'Bengaluru', labelKn: 'ಬೆಂಗಳೂರು', value: 'Kempegowda Bus Station, Bengaluru, Karnataka' },
  { labelEn: 'Mandya', labelKn: 'ಮಂಡ್ಯ', value: 'Mandya, Karnataka' },
];

type ComputeRoutesPromise = ReturnType<typeof google.maps.routes.Route.computeRoutes>;

function isQuotaExceededError(err: unknown): boolean {
  if (!err || typeof err !== 'object') {
    const msg = String(err ?? '');
    return (
      msg.includes('RESOURCE_EXHAUSTED') ||
      msg.includes('OVER_QUERY_LIMIT') ||
      msg.includes('OverQuotaMapError') ||
      msg.includes('QuotaExceeded') ||
      msg.includes('429')
    );
  }
  const errObj = err as { status?: number | string; code?: number | string; message?: string };
  const statusVal = String(errObj.status ?? '');
  const codeVal = String(errObj.code ?? '');
  const msgVal = String(errObj.message ?? '');
  return (
    errObj.status === 429 ||
    errObj.code === 429 ||
    statusVal === 'RESOURCE_EXHAUSTED' ||
    statusVal === 'OVER_QUERY_LIMIT' ||
    codeVal === 'RESOURCE_EXHAUSTED' ||
    msgVal.includes('RESOURCE_EXHAUSTED') ||
    msgVal.includes('OVER_QUERY_LIMIT') ||
    msgVal.includes('QuotaExceeded') ||
    msgVal.includes('429')
  );
}

function dispatchQuotaExceededEvent() {
  window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
}

interface LandmarkPinProps {
  place: ResolvedSacredPlace;
  isSelected: boolean;
  isInfoOpen: boolean;
  onSelect: () => void;
  onCloseInfo: () => void;
  language: LanguageMode;
}

function LandmarkPin({
  place,
  isSelected,
  isInfoOpen,
  onSelect,
  onCloseInfo,
  language,
}: LandmarkPinProps) {
  const [markerRef, marker] = useAdvancedMarkerRef();

  const googleMapsOpenUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${place.displayName}, ${place.formattedAddress}`,
  )}`;

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={place.location}
        title={place.displayName}
        onClick={onSelect}
        zIndex={isSelected ? 30 : 10}
      >
        <Pin
          background={isSelected ? '#DFB24C' : '#143326'}
          borderColor={isSelected ? '#FFF3D1' : '#DFB24C'}
          glyphColor={isSelected ? '#1A1308' : '#F6D782'}
          scale={isSelected ? 1.2 : 1.0}
        />
      </AdvancedMarker>

      {isInfoOpen && marker && (
        <InfoWindow anchor={marker} maxWidth={270} onCloseClick={onCloseInfo}>
          <div className="p-1 text-[#17211C] space-y-1.5">
            <h4 className="font-semibold text-sm leading-snug text-[#0B1913]">
              {place.displayName}
            </h4>
            {place.formattedAddress && (
              <p className="text-xs text-[#3C4641] leading-relaxed">
                {place.formattedAddress}
              </p>
            )}
            <a
              href={googleMapsOpenUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#8C5E14] hover:underline pt-0.5"
            >
              <span>
                {language === 'kn' ? 'ಗೂಗಲ್ ಮ್ಯಾಪ್‌ನಲ್ಲಿ ತೆರೆಯಿರಿ' : 'Open in Google Maps'}
              </span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

interface RouteOverlayProps {
  origin: string;
  destination: google.maps.LatLngLiteral | null;
  travelMode: google.maps.TravelModeString;
  onStatusChange: (status: {
    loading: boolean;
    error: string | null;
    summary: RouteSummary | null;
  }) => void;
}

function RouteOverlay({
  origin,
  destination,
  travelMode,
  onStatusChange,
}: RouteOverlayProps) {
  const map = useMap();
  const routesLib = useMapsLibrary('routes');

  const polylinesRef = useRef<google.maps.Polyline[]>([]);
  const lastFetchedKeyRef = useRef<string | null>(null);
  const inFlightRef = useRef<{ key: string; promise: ComputeRoutesPromise } | null>(null);
  const onStatusChangeRef = useRef(onStatusChange);

  useEffect(() => {
    onStatusChangeRef.current = onStatusChange;
  });

  const originKey = origin.trim();
  const destLat = destination?.lat ?? null;
  const destLng = destination?.lng ?? null;

  useEffect(() => {
    if (!originKey || destLat === null || destLng === null) {
      polylinesRef.current.forEach((p) => p.setMap(null));
      polylinesRef.current = [];
      lastFetchedKeyRef.current = null;
      inFlightRef.current = null;
      onStatusChangeRef.current({ loading: false, error: null, summary: null });
      return;
    }

    if (!routesLib || !map) {
      return;
    }

    const requestKey = `${originKey}->${destLat},${destLng}:${travelMode}`;
    if (lastFetchedKeyRef.current === requestKey) {
      polylinesRef.current.forEach((p) => {
        if (p.getMap() !== map) p.setMap(map);
      });
      return;
    }

    let cancelled = false;
    let activePromise: ComputeRoutesPromise;

    if (inFlightRef.current?.key === requestKey) {
      activePromise = inFlightRef.current.promise;
    } else {
      polylinesRef.current.forEach((p) => p.setMap(null));
      polylinesRef.current = [];
      lastFetchedKeyRef.current = null;

      const request: google.maps.routes.ComputeRoutesRequest = {
        origin: originKey,
        destination: { lat: destLat, lng: destLng },
        travelMode,
        fields: ['path', 'distanceMeters', 'durationMillis', 'viewport'],
      };

      activePromise = routesLib.Route.computeRoutes(request);
      inFlightRef.current = { key: requestKey, promise: activePromise };
    }

    onStatusChangeRef.current({ loading: true, error: null, summary: null });

    activePromise
      .then((response) => {
        if (cancelled) return;
        if (inFlightRef.current?.key === requestKey) {
          inFlightRef.current = null;
        }
        lastFetchedKeyRef.current = requestKey;

        const primaryRoute = response.routes?.[0];
        if (!primaryRoute) {
          onStatusChangeRef.current({
            loading: false,
            error: 'No driving or transit route could be found for that starting point.',
            summary: null,
          });
          return;
        }

        const newPolylines = primaryRoute.createPolylines();
        newPolylines.forEach((polyline: google.maps.Polyline) => {
          polyline.setOptions({
            strokeColor: '#E8C66B',
            strokeWeight: 6,
            strokeOpacity: 0.92,
          });
          polyline.setMap(map);
        });
        polylinesRef.current = newPolylines;

        if (primaryRoute.viewport) {
          map.fitBounds(primaryRoute.viewport, { top: 48, right: 40, bottom: 48, left: 40 });
        }

        onStatusChangeRef.current({
          loading: false,
          error: null,
          summary: {
            distanceMeters: primaryRoute.distanceMeters ?? 0,
            durationMillis: primaryRoute.durationMillis ?? 0,
          },
        });
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        if (inFlightRef.current?.key === requestKey) {
          inFlightRef.current = null;
        }
        lastFetchedKeyRef.current = requestKey;

        if (isQuotaExceededError(err)) {
          dispatchQuotaExceededEvent();
        }

        onStatusChangeRef.current({
          loading: false,
          error:
            'Could not compute route right now. Please check the starting address or open Google Maps directly.',
          summary: null,
        });
      });

    return () => {
      cancelled = true;
    };
  }, [routesLib, map, originKey, destLat, destLng, travelMode]);

  useEffect(() => {
    return () => {
      polylinesRef.current.forEach((p) => p.setMap(null));
      polylinesRef.current = [];
    };
  }, []);

  return null;
}

interface PlacesLookupControllerProps {
  queryToFetch: string;
  language: LanguageMode;
  onPlacesResolved: (places: ResolvedSacredPlace[]) => void;
  onError: (message: string | null) => void;
  onLoadingChange: (loading: boolean) => void;
}

function PlacesLookupController({
  queryToFetch,
  language,
  onPlacesResolved,
  onError,
  onLoadingChange,
}: PlacesLookupControllerProps) {
  const map = useMap();
  const placesLib = useMapsLibrary('places');

  const cacheRef = useRef<Record<string, ResolvedSacredPlace[]>>({});
  const lastFetchedKeyRef = useRef<string | null>(null);
  const inFlightRef = useRef<{
    key: string;
    promise: ReturnType<typeof google.maps.places.Place.searchByText>;
  } | null>(null);

  const languageRef = useRef(language);
  const onPlacesResolvedRef = useRef(onPlacesResolved);
  const onErrorRef = useRef(onError);
  const onLoadingChangeRef = useRef(onLoadingChange);

  useEffect(() => {
    languageRef.current = language;
    onPlacesResolvedRef.current = onPlacesResolved;
    onErrorRef.current = onError;
    onLoadingChangeRef.current = onLoadingChange;
  });

  const normalizedQuery = queryToFetch.trim();

  useEffect(() => {
    if (!normalizedQuery || !placesLib || !map) return;

    const cached = cacheRef.current[normalizedQuery];
    if (cached) {
      lastFetchedKeyRef.current = normalizedQuery;
      onErrorRef.current(null);
      onLoadingChangeRef.current(false);
      onPlacesResolvedRef.current(cached);
      if (cached[0]?.location) {
        map.panTo(cached[0].location);
        map.setZoom(15);
      }
      return;
    }

    if (lastFetchedKeyRef.current === normalizedQuery) {
      return;
    }

    let cancelled = false;
    let activePromise: ReturnType<typeof google.maps.places.Place.searchByText>;

    if (inFlightRef.current?.key === normalizedQuery) {
      activePromise = inFlightRef.current.promise;
    } else {
      const request = {
        textQuery: normalizedQuery,
        fields: ['id', 'displayName', 'formattedAddress', 'location'],
        locationBias: SRIRANGAPATNA_VIEWPORT_CENTER,
        maxResultCount: 3,
        region: 'in',
        language: languageRef.current === 'kn' ? 'kn' : 'en',
        internalUsageAttributionIds: ATTRIBUTION_IDS,
      };
      activePromise = placesLib.Place.searchByText(request);
      inFlightRef.current = { key: normalizedQuery, promise: activePromise };
    }

    onErrorRef.current(null);
    onLoadingChangeRef.current(true);

    activePromise
      .then((response) => {
        if (cancelled) return;
        if (inFlightRef.current?.key === normalizedQuery) {
          inFlightRef.current = null;
        }
        lastFetchedKeyRef.current = normalizedQuery;
        onLoadingChangeRef.current(false);

        const resolved: ResolvedSacredPlace[] = (response.places ?? [])
          .filter((p) => p.location != null)
          .map((p) => ({
            id: p.id || normalizedQuery,
            displayName: p.displayName || normalizedQuery,
            formattedAddress: p.formattedAddress || 'Srirangapatna, Karnataka',
            location: {
              lat: p.location!.lat(),
              lng: p.location!.lng(),
            },
          }));

        if (resolved.length === 0) {
          onErrorRef.current('No matching place found in Srirangapatna. Try a nearby temple or ghat name.');
          return;
        }

        cacheRef.current[normalizedQuery] = resolved;
        onPlacesResolvedRef.current(resolved);
        map.panTo(resolved[0].location);
        map.setZoom(15);
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        if (inFlightRef.current?.key === normalizedQuery) {
          inFlightRef.current = null;
        }
        lastFetchedKeyRef.current = normalizedQuery;
        onLoadingChangeRef.current(false);

        if (isQuotaExceededError(err)) {
          dispatchQuotaExceededEvent();
        }
        onErrorRef.current('Unable to look up place details at the moment. You can still use the direct Google Maps link below.');
      });

    return () => {
      cancelled = true;
    };
  }, [placesLib, map, normalizedQuery]);

  return null;
}

export default function SrirangapatnaMap({
  language,
  hasMapsApiKey,
}: SrirangapatnaMapProps) {
  const showEn = language === 'both' || language === 'en';
  const showKn = language === 'both' || language === 'kn';

  const [activePresetId, setActivePresetId] = useState<string>(SACRED_LANDMARKS[0].id);
  const [activeQuery, setActiveQuery] = useState<string>(SACRED_LANDMARKS[0].query);
  const [searchInput, setSearchInput] = useState('');

  const [places, setPlaces] = useState<ResolvedSacredPlace[]>([]);
  const [selectedPlaceId, setSelectedPlaceId] = useState<string | null>(null);
  const [infoOpenPlaceId, setInfoOpenPlaceId] = useState<string | null>(null);
  const [placesLoading, setPlacesLoading] = useState(false);
  const [placesError, setPlacesError] = useState<string | null>(null);

  const [originDraft, setOriginDraft] = useState('');
  const [activeOrigin, setActiveOrigin] = useState('');
  const [travelMode, setTravelMode] = useState<google.maps.TravelModeString>('DRIVING');
  const [routeStatus, setRouteStatus] = useState<{
    loading: boolean;
    error: string | null;
    summary: RouteSummary | null;
  }>({ loading: false, error: null, summary: null });

  const selectedPlace = places.find((p) => p.id === selectedPlaceId) ?? places[0] ?? null;

  const handlePlacesResolved = useCallback((resolved: ResolvedSacredPlace[]) => {
    setPlaces(resolved);
    if (resolved[0]) {
      setSelectedPlaceId(resolved[0].id);
      setInfoOpenPlaceId(resolved[0].id);
    }
  }, []);

  const handleSelectPreset = (preset: SacredLandmarkPreset) => {
    setActivePresetId(preset.id);
    setActiveQuery(preset.query);
  };

  const handleCustomPlaceSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchInput.trim();
    if (!trimmed) return;
    setActivePresetId('');
    setActiveQuery(
      trimmed.toLowerCase().includes('srirangapatna')
        ? trimmed
        : `${trimmed}, Srirangapatna, Karnataka`,
    );
  };

  const handleComputeRoute = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = originDraft.trim();
    if (!trimmed) return;
    setActiveOrigin(trimmed);
  };

  const handleQuickOrigin = (value: string) => {
    setOriginDraft(value);
    setActiveOrigin(value);
  };

  const handleClearRoute = () => {
    setOriginDraft('');
    setActiveOrigin('');
    setRouteStatus({ loading: false, error: null, summary: null });
  };

  const directionsExternalUrl = selectedPlace
    ? `https://www.google.com/maps/dir/?api=1&${
        activeOrigin ? `origin=${encodeURIComponent(activeOrigin)}&` : ''
      }destination=${encodeURIComponent(
        `${selectedPlace.displayName}, ${selectedPlace.formattedAddress}`,
      )}`
    : VERIFIED_CONTACT.mapsSearchUrl;

  return (
    <div className="mt-12 rounded-xl bg-black/40 border border-[#DFB24C]/35 p-5 sm:p-8 backdrop-blur-sm space-y-6">
      {/* Header Row */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#DFB24C]/20 pb-5">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E8C66B] inline-flex items-center gap-2">
            <Compass className="w-3.5 h-3.5" aria-hidden="true" />
            <span>
              {language === 'kn'
                ? 'ಶ್ರೀರಂಗಪಟ್ಟಣ ಕ್ಷೇತ್ರ ನಕ್ಷೆ ಮತ್ತು ಮಾರ್ಗದರ್ಶಿ'
                : 'Interactive Srirangapatna Sacred Map · ಕ್ಷೇತ್ರ ನಕ್ಷೆ'}
            </span>
          </p>
          {showEn && (
            <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#FBF7EE]">
              Locate Sacred Ghats, Temples &amp; Directions
            </h3>
          )}
          {showKn && (
            <p className="font-kannada text-sm sm:text-base text-[#DED5C7]">
              ಶ್ರೀ ರಂಗನಾಥಸ್ವಾಮಿ ದೇವಸ್ಥಾನ, ತ್ರಿವೇಣಿ ಸಂಗಮ, ಪಶ್ಚಿಮ ವಾಹಿನಿ ಘಟ್ಟ ಮತ್ತು ಶ್ರೀರಂಗಪಟ್ಟಣ ತಲುಪುವ ಮಾರ್ಗವನ್ನು ನಕ್ಷೆಯಲ್ಲಿ ವೀಕ್ಷಿಸಿ.
            </p>
          )}
        </div>

        <a
          href={directionsExternalUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#1A1308] bg-gradient-to-b from-[#F4D57F] via-[#DFB24C] to-[#BC8823] hover:brightness-105 rounded-full transition-all whitespace-nowrap self-start lg:self-auto"
        >
          <Navigation className="w-4 h-4" aria-hidden="true" />
          <span>
            {language === 'kn' ? 'ಗೂಗಲ್ ಮ್ಯಾಪ್ ದಿಕ್ಕುಗಳು' : 'Open Navigation'}
          </span>
          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>

      {hasMapsApiKey ? (
        <>
          {/* Sacred Landmark Selector & Place Search */}
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Srirangapatna sacred sites">
              {SACRED_LANDMARKS.map((preset) => {
                const active = activePresetId === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handleSelectPreset(preset)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-full border transition-all cursor-pointer ${
                      active
                        ? 'bg-[#DFB24C] text-[#171107] border-[#F6D782] font-semibold'
                        : 'bg-[#08130E]/90 text-[#E7DEC9] border-[#DFB24C]/35 hover:border-[#E8C66B]'
                    }`}
                  >
                    <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{language === 'kn' ? preset.labelKn : preset.labelEn}</span>
                  </button>
                );
              })}
            </div>

            <form
              onSubmit={handleCustomPlaceSearch}
              className="flex items-center gap-2 w-full xl:w-80"
            >
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder={
                  language === 'kn'
                    ? 'ದೇವಸ್ಥಾನ ಅಥವಾ ಸ್ಥಳ ಹುಡುಕಿ...'
                    : 'Search ghat, temple or stay...'
                }
                aria-label="Search place in Srirangapatna"
                className="flex-1 min-w-0 px-3.5 py-2 text-sm text-[#FBF7EE] placeholder:text-[#8A8275] bg-[#08130E] border border-[#DFB24C]/35 rounded-full focus:outline-none focus:border-[#E8C66B]"
              />
              <button
                type="submit"
                disabled={placesLoading}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#F6D782] bg-[#12261C] hover:bg-[#193527] border border-[#DFB24C]/40 rounded-full transition-colors cursor-pointer disabled:opacity-60 shrink-0"
              >
                <Search className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{language === 'kn' ? 'ಹುಡುಕಿ' : 'Find'}</span>
              </button>
            </form>
          </div>

          {/* Interactive Google Map Canvas with Explicit Height */}
          <div className="relative w-full h-[380px] sm:h-[440px] rounded-xl overflow-hidden border border-[#DFB24C]/40 bg-[#0A1812]">
            <GoogleMapView
              mapId="DEMO_MAP_ID"
              defaultCenter={SRIRANGAPATNA_VIEWPORT_CENTER}
              defaultZoom={13}
              gestureHandling="cooperative"
              mapTypeControl={true}
              streetViewControl={true}
              fullscreenControl={true}
              internalUsageAttributionIds={ATTRIBUTION_IDS}
              className="w-full h-full"
            >
              <PlacesLookupController
                queryToFetch={activeQuery}
                language={language}
                onPlacesResolved={handlePlacesResolved}
                onError={setPlacesError}
                onLoadingChange={setPlacesLoading}
              />

              {places.map((place) => (
                <LandmarkPin
                  key={place.id}
                  place={place}
                  isSelected={selectedPlace?.id === place.id}
                  isInfoOpen={infoOpenPlaceId === place.id}
                  onSelect={() => {
                    setSelectedPlaceId(place.id);
                    setInfoOpenPlaceId(place.id);
                  }}
                  onCloseInfo={() => setInfoOpenPlaceId(null)}
                  language={language}
                />
              ))}

              <RouteOverlay
                origin={activeOrigin}
                destination={selectedPlace?.location ?? null}
                travelMode={travelMode}
                onStatusChange={setRouteStatus}
              />
            </GoogleMapView>

            {(placesLoading || routeStatus.loading) && (
              <div className="absolute top-3 left-1/2 -translate-x-1/2 z-10 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#08140F]/95 border border-[#DFB24C]/50 text-xs font-medium text-[#F6D782] shadow-lg">
                <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                <span>
                  {routeStatus.loading
                    ? language === 'kn'
                      ? 'ಮಾರ್ಗ ಲೆಕ್ಕಹಾಕಲಾಗುತ್ತಿದೆ...'
                      : 'Calculating route...'
                    : language === 'kn'
                      ? 'ಸ್ಥಳದ ವಿವರ ಪಡೆಯಲಾಗುತ್ತಿದೆ...'
                      : 'Locating sacred site...'}
                </span>
              </div>
            )}
          </div>

          {placesError && (
            <p role="status" className="text-xs sm:text-sm text-amber-200 bg-amber-950/50 border border-amber-400/30 rounded-lg px-3.5 py-2">
              {placesError}
            </p>
          )}

          {/* Selected Place Summary + Route Planner Bar */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start pt-1">
            {/* Active Selected Location Details */}
            <div className="lg:col-span-5 rounded-lg bg-[#08130E]/90 border border-[#DFB24C]/25 p-4 space-y-1.5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#E8C66B]">
                {language === 'kn' ? 'ಆಯ್ದ ಸ್ಥಳ' : 'Selected Destination'}
              </p>
              <p className="font-display text-lg font-semibold text-[#FBF7EE]">
                {selectedPlace?.displayName ||
                  (language === 'kn' ? 'ಶ್ರೀರಂಗಪಟ್ಟಣ' : 'Srirangapatna Kshetra')}
              </p>
              <p className="text-xs sm:text-sm text-[#CFC6B8] leading-relaxed">
                {selectedPlace?.formattedAddress || VERIFIED_CONTACT.locationShort}
              </p>
            </div>

            {/* In-Map Directions / Route Calculator */}
            <div className="lg:col-span-7 rounded-lg bg-[#08130E]/90 border border-[#DFB24C]/25 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#E8C66B]">
                  {language === 'kn'
                    ? 'ನಿಮ್ಮ ನಗರದಿಂದ ಮಾರ್ಗ ಮತ್ತು ದೂರ'
                    : 'Get Distance & Route to Selected Site'}
                </p>
                <div className="flex flex-wrap items-center gap-1.5">
                  {QUICK_ORIGINS.map((item) => (
                    <button
                      key={item.value}
                      type="button"
                      onClick={() => handleQuickOrigin(item.value)}
                      className="px-2.5 py-1 text-[11px] font-medium rounded-full bg-[#12261C] text-[#E8C66B] border border-[#DFB24C]/30 hover:border-[#E8C66B] cursor-pointer"
                    >
                      {language === 'kn' ? item.labelKn : `From ${item.labelEn}`}
                    </button>
                  ))}
                </div>
              </div>

              <form onSubmit={handleComputeRoute} className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={originDraft}
                  onChange={(e) => setOriginDraft(e.target.value)}
                  placeholder={
                    language === 'kn'
                      ? 'ಪ್ರಾರಂಭ ಸ್ಥಳ ನಮೂದಿಸಿ (ಉದಾ: Mysuru)'
                      : 'Enter starting city or address (e.g., Bengaluru)'
                  }
                  aria-label="Starting city or address for directions"
                  className="flex-1 min-w-0 px-3.5 py-2 text-sm text-[#FBF7EE] placeholder:text-[#8A8275] bg-[#0B1913] border border-[#DFB24C]/30 rounded-md focus:outline-none focus:border-[#E8C66B]"
                />
                <select
                  value={travelMode}
                  onChange={(e) => setTravelMode(e.target.value as google.maps.TravelModeString)}
                  aria-label="Travel mode"
                  className="px-3 py-2 text-xs sm:text-sm text-[#FBF7EE] bg-[#0B1913] border border-[#DFB24C]/30 rounded-md focus:outline-none focus:border-[#E8C66B] [color-scheme:dark]"
                >
                  <option value="DRIVING">{language === 'kn' ? 'ಕಾರು / ಟ್ಯಾಕ್ಸಿ' : 'Driving'}</option>
                  <option value="TRANSIT">{language === 'kn' ? 'ಬಸ್ / ರೈಲು' : 'Transit'}</option>
                  <option value="WALKING">{language === 'kn' ? 'ನಡಿಗೆ' : 'Walking'}</option>
                </select>
                <button
                  type="submit"
                  disabled={!originDraft.trim() || routeStatus.loading}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-[#1A1308] bg-gradient-to-b from-[#F4D57F] to-[#C28F29] hover:brightness-105 disabled:opacity-50 rounded-md transition-all cursor-pointer shrink-0"
                >
                  <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{language === 'kn' ? 'ಮಾರ್ಗ ತೋರಿಸಿ' : 'Show Route'}</span>
                </button>
                {activeOrigin && (
                  <button
                    type="button"
                    onClick={handleClearRoute}
                    title="Clear route"
                    aria-label="Clear route"
                    className="inline-flex items-center justify-center p-2 text-[#E8C66B] bg-[#12261C] hover:bg-[#193527] border border-[#DFB24C]/30 rounded-md cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
              </form>

              {routeStatus.error && (
                <p role="status" className="text-xs text-amber-200">
                  {routeStatus.error}
                </p>
              )}

              {routeStatus.summary && (
                <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs sm:text-sm text-[#F7F2E8] border-t border-[#DFB24C]/15">
                  <div className="flex flex-wrap items-center gap-4">
                    <span>
                      <strong className="text-[#E8C66B]">
                        {language === 'kn' ? 'ದೂರ:' : 'Distance:'}
                      </strong>{' '}
                      {(routeStatus.summary.distanceMeters / 1000).toFixed(1)} km
                    </span>
                    <span>
                      <strong className="text-[#E8C66B]">
                        {language === 'kn' ? 'ಅಂದಾಜು ಸಮಯ:' : 'Est. Time:'}
                      </strong>{' '}
                      {Math.max(1, Math.round(routeStatus.summary.durationMillis / 60000))} mins
                    </span>
                  </div>
                  <a
                    href={directionsExternalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-[#E8C66B] hover:text-white underline underline-offset-4"
                  >
                    {language === 'kn'
                      ? 'ಟರ್ನ್-ಬೈ-ಟರ್ನ್ ನ್ಯಾವಿಗೇಶನ್ ತೆರೆಯಿರಿ'
                      : 'Start Turn-by-Turn in Google Maps'}
                  </a>
                </div>
              )}
            </div>
          </div>

          <p className="text-[11px] text-[#A89F90] flex flex-wrap items-center justify-between gap-2 pt-1">
            <span>
              {language === 'kn'
                ? 'ಗೂಗಲ್ ಮ್ಯಾಪ್ಸ್ ಪ್ಲಾಟ್‌ಫಾರ್ಮ್ ಮೂಲಕ ಶ್ರೀರಂಗಪಟ್ಟಣ ಕ್ಷೇತ್ರ ಮಾರ್ಗದರ್ಶನ.'
                : 'Powered by Google Maps Platform for Srirangapatna Pooja Services.'}
            </span>
            <span>
              <a
                href="https://maps.google.com/help/terms_maps/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-[#E8C66B]"
              >
                Google Maps End User Terms
              </a>{' '}
              ·{' '}
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-[#E8C66B]"
              >
                Privacy Policy
              </a>
            </span>
          </p>
        </>
      ) : (
        <div className="rounded-lg bg-[#08130E]/90 border border-[#DFB24C]/25 p-6 text-center space-y-3">
          <p className="text-sm text-[#CFC6B8]">
            {language === 'kn'
              ? 'ಶ್ರೀರಂಗಪಟ್ಟಣದ ನಿಖರ ಸ್ಥಳವನ್ನು ವೀಕ್ಷಿಸಲು ದಯವಿಟ್ಟು ಕೆಳಗಿನ ಗೂಗಲ್ ಮ್ಯಾಪ್ ಲಿಂಕ್ ತೆರೆಯಿರಿ.'
              : 'Interactive map preview requires a configured Google Maps API key. You can open Srirangapatna directly in Google Maps below.'}
          </p>
          <a
            href={VERIFIED_CONTACT.mapsSearchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#1A1308] bg-gradient-to-b from-[#F4D57F] to-[#C28F29] rounded-full"
          >
            <MapPin className="w-4 h-4" aria-hidden="true" />
            <span>
              {language === 'kn' ? 'ಗೂಗಲ್ ಮ್ಯಾಪ್‌ನಲ್ಲಿ ತೆರೆಯಿರಿ' : 'View Srirangapatna on Google Maps'}
            </span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      )}
    </div>
  );
}
