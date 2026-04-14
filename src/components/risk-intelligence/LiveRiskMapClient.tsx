import { Fragment } from "react";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { Circle, MapContainer, Marker, Polyline, Popup, TileLayer } from "react-leaflet";
import type { RiskRouteMapData } from "@/components/risk-intelligence/types";

const WORLD_CENTER: [number, number] = [24, 7];

function getRiskColor(risk: number) {
  if (risk > 70) return "#ef4444";
  if (risk >= 40) return "#f59e0b";
  return "#22c55e";
}

function createRiskMarkerIcon(risk: number) {
  const color = getRiskColor(risk);

  return L.divIcon({
    className: "",
    html: `<div style="
      width: 16px;
      height: 16px;
      border-radius: 9999px;
      background: ${color};
      border: 2px solid rgba(255, 255, 255, 0.95);
      box-shadow: 0 0 0 6px ${color}33;
    "></div>`,
    iconSize: [16, 16],
    iconAnchor: [8, 8],
  });
}

export function LiveRiskMapClient({ routes }: { routes: RiskRouteMapData[] }) {
  return (
    <MapContainer
      center={WORLD_CENTER}
      zoom={2}
      minZoom={2}
      scrollWheelZoom={true}
      className="h-full w-full"
      attributionControl={false}
    >
      <TileLayer
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        attribution='&copy; OpenStreetMap contributors &copy; CARTO'
      />

      {routes.map((route) => {
        const riskColor = getRiskColor(route.risk);

        return (
          <Fragment key={route.id}>
            <Polyline
              positions={route.path}
              pathOptions={{
                color: riskColor,
                weight: 5,
                opacity: 0.9,
                dashArray: "10 14",
                className: "risk-route-animated",
              }}
            />
            <Circle
              center={route.marker}
              radius={Math.max(35000, route.risk * 1300)}
              pathOptions={{
                color: riskColor,
                fillColor: riskColor,
                fillOpacity: 0.15,
                weight: 1,
              }}
            />
            <Marker position={route.marker} icon={createRiskMarkerIcon(route.risk)}>
              <Popup>
                <div className="space-y-1 text-xs">
                  <p className="font-semibold text-foreground">{route.id}</p>
                  <p>{route.name}</p>
                  <p>Cargo: {route.cargoType}</p>
                  <p>ETA: {route.eta}</p>
                  <p>Disruption Risk: {route.risk}%</p>
                </div>
              </Popup>
            </Marker>
          </Fragment>
        );
      })}
    </MapContainer>
  );
}
