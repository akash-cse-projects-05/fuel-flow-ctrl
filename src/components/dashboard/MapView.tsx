import { APIProvider, Map, AdvancedMarker, useMap } from "@vis.gl/react-google-maps";
import { Search, ChevronDown, MapPin, Package } from "lucide-react";
import { useEffect } from "react";

const GOOGLE_MAPS_KEY = "AIzaSyC69owrwi4LUj_y4-da5XP8dPbmhkiatT0";

const MAP_CENTER = { lat: 40.8, lng: -73.93 }; // South Bronx area

const vehicles = [
  { id: 1, lat: 40.82, lng: -73.92, label: "#AB045861", type: "Electronics 25kg" },
  { id: 2, lat: 40.81, lng: -73.95 },
  { id: 3, lat: 40.79, lng: -73.97 },
  { id: 4, lat: 40.84, lng: -73.90 },
  { id: 5, lat: 40.78, lng: -73.94 },
  { id: 6, lat: 40.83, lng: -73.88 },
  { id: 7, lat: 40.80, lng: -73.98 },
  { id: 8, lat: 40.77, lng: -73.91 },
  { id: 9, lat: 40.85, lng: -73.87 },
  { id: 10, lat: 40.76, lng: -73.96 },
  { id: 11, lat: 40.86, lng: -73.89 },
];

const warehouses = [
  { id: "w1", lat: 40.815, lng: -73.935, name: "Warehouse A" },
  { id: "w2", lat: 40.795, lng: -73.955, name: "Warehouse B" },
];

const routePath = [
  { lat: 40.82, lng: -73.92 },
  { lat: 40.815, lng: -73.935 },
  { lat: 40.81, lng: -73.95 },
  { lat: 40.795, lng: -73.955 },
  { lat: 40.78, lng: -73.94 },
];

function RoutePolyline() {
  const map = useMap();

  useEffect(() => {
    if (!map) return;

    const g = globalThis as unknown as { google: { maps: typeof google.maps } };
    if (!g.google?.maps) return;

    const polyline = new g.google.maps.Polyline({
      path: routePath,
      geodesic: true,
      strokeColor: "#c9a84c",
      strokeOpacity: 0.8,
      strokeWeight: 3,
    });

    polyline.setMap(map as unknown as google.maps.Map);
    return () => polyline.setMap(null);
  }, [map]);

  return null;
}

function VehicleMarker({ vehicle }: { vehicle: typeof vehicles[0] }) {
  return (
    <AdvancedMarker position={{ lat: vehicle.lat, lng: vehicle.lng }}>
      <div className="relative group cursor-pointer">
        <div className="w-8 h-8 rounded-full bg-card border-2 border-border flex items-center justify-center shadow-lg">
          <MapPin className="w-4 h-4 text-foreground" />
        </div>
        {vehicle.label ? (
          <div className="absolute top-9 left-1/2 -translate-x-1/2 bg-card border border-border rounded-lg px-3 py-1.5 shadow-xl whitespace-nowrap z-20">
            <p className="text-xs font-mono font-semibold text-foreground">{vehicle.label}</p>
            <p className="text-[10px] text-muted-foreground">{vehicle.type}</p>
          </div>
        ) : (
          <div className="absolute top-9 left-1/2 -translate-x-1/2 bg-card border border-border rounded-lg px-2 py-1 shadow-xl whitespace-nowrap z-20 hidden group-hover:block">
            <p className="text-[10px] text-muted-foreground">Vehicle #{vehicle.id}</p>
          </div>
        )}
      </div>
    </AdvancedMarker>
  );
}

function WarehouseMarker({ wh }: { wh: typeof warehouses[0] }) {
  return (
    <AdvancedMarker position={{ lat: wh.lat, lng: wh.lng }}>
      <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center shadow-lg border border-primary/50">
        <Package className="w-4 h-4 text-primary-foreground" />
      </div>
    </AdvancedMarker>
  );
}

const darkMapStyle = [
  { elementType: "geometry", stylers: [{ color: "#212121" }] },
  { elementType: "labels.icon", stylers: [{ visibility: "off" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#757575" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#212121" }] },
  { featureType: "administrative", elementType: "geometry", stylers: [{ color: "#757575" }] },
  { featureType: "administrative.country", elementType: "labels.text.fill", stylers: [{ color: "#9e9e9e" }] },
  { featureType: "administrative.locality", elementType: "labels.text.fill", stylers: [{ color: "#bdbdbd" }] },
  { featureType: "poi", elementType: "labels.text.fill", stylers: [{ color: "#757575" }] },
  { featureType: "poi.park", elementType: "geometry", stylers: [{ color: "#181818" }] },
  { featureType: "poi.park", elementType: "labels.text.fill", stylers: [{ color: "#616161" }] },
  { featureType: "road", elementType: "geometry.fill", stylers: [{ color: "#2c2c2c" }] },
  { featureType: "road", elementType: "labels.text.fill", stylers: [{ color: "#8a8a8a" }] },
  { featureType: "road.arterial", elementType: "geometry", stylers: [{ color: "#373737" }] },
  { featureType: "road.highway", elementType: "geometry", stylers: [{ color: "#3c3c3c" }] },
  { featureType: "road.highway.controlled_access", elementType: "geometry", stylers: [{ color: "#4e4e4e" }] },
  { featureType: "road.local", elementType: "labels.text.fill", stylers: [{ color: "#616161" }] },
  { featureType: "transit", elementType: "labels.text.fill", stylers: [{ color: "#757575" }] },
  { featureType: "water", elementType: "geometry", stylers: [{ color: "#000000" }] },
  { featureType: "water", elementType: "labels.text.fill", stylers: [{ color: "#3d3d3d" }] },
];

export function MapView() {
  return (
    <div className="rounded-lg overflow-hidden h-full min-h-[400px] relative border border-border">
      <APIProvider apiKey={GOOGLE_MAPS_KEY}>
        <Map
          defaultCenter={MAP_CENTER}
          defaultZoom={12}
          mapId="fueloptichain-map"
          gestureHandling="greedy"
          disableDefaultUI={true}
          styles={darkMapStyle}
          className="w-full h-full min-h-[400px]"
        >
          {vehicles.map((v) => (
            <VehicleMarker key={v.id} vehicle={v} />
          ))}
          {warehouses.map((wh) => (
            <WarehouseMarker key={wh.id} wh={wh} />
          ))}
          <RoutePolyline />
        </Map>
      </APIProvider>

      {/* Search bar overlay */}
      <div className="absolute top-4 left-4 right-4 flex items-center gap-3 z-10">
        <div className="flex items-center gap-2 bg-card/95 backdrop-blur border border-border rounded-lg px-3 py-2 flex-1 max-w-xs shadow-lg">
          <Search className="w-4 h-4 text-muted-foreground" />
          <span className="text-sm text-muted-foreground">South Bronx, New York</span>
        </div>
        <div className="flex items-center gap-2 bg-card/95 backdrop-blur border border-border rounded-lg px-3 py-2 shadow-lg">
          <span className="text-xs text-muted-foreground">Sort by</span>
          <span className="text-xs font-semibold text-foreground">In Transit</span>
          <ChevronDown className="w-3 h-3 text-muted-foreground" />
        </div>
      </div>
    </div>
  );
}
