"use client";

import { useEffect } from "react";
import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { LockerSummary } from "@/types";

const icon = (active: boolean) =>
  L.divIcon({
    className: "",
    html: `<span style="display:block;width:14px;height:14px;border-radius:999px;background:${active ? "#1ee6a8" : "#4d9fff"};box-shadow:0 0 0 6px rgba(30,230,168,0.18)"></span>`,
    iconSize: [14, 14],
  });

function Recentre({ lockers, selectedId }: { lockers: LockerSummary[]; selectedId?: string }) {
  const map = useMap();
  useEffect(() => {
    const selected = lockers.find((l) => l.id === selectedId) ?? lockers[0];
    if (selected) map.flyTo([selected.lat, selected.lng], 13, { duration: 0.6 });
  }, [lockers, map, selectedId]);
  return null;
}

export function LockerLeaflet({
  lockers,
  selectedId,
  onSelect,
}: {
  lockers: LockerSummary[];
  selectedId?: string;
  onSelect: (id: string) => void;
  origin?: { lat: number; lng: number } | null;
}) {
  const center = lockers[0] ?? { lat: 51.5074, lng: -0.1278 };
  return (
    <MapContainer center={[center.lat, center.lng]} zoom={12} className="h-[520px] w-full" scrollWheelZoom>
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/">CARTO</a>'
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
      />
      <Recentre lockers={lockers} selectedId={selectedId} />
      {lockers.map((locker) => (
        <Marker
          key={locker.id}
          position={[locker.lat, locker.lng]}
          icon={icon(locker.id === selectedId)}
          eventHandlers={{ click: () => onSelect(locker.id) }}
        >
          <Popup>
            <strong>{locker.name}</strong>
            <br />
            {locker.available} available
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
