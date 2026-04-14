export type LatLngTuple = [number, number];

export interface RiskRouteMapData {
  id: string;
  name: string;
  cargoType: string;
  eta: string;
  risk: number;
  path: LatLngTuple[];
  marker: LatLngTuple;
}
