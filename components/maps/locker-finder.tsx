"use client";

import { useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { Accessibility, Leaf, MapPin, Refrigerator, Search, Zap } from "lucide-react";
import { Badge } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatDistance } from "@/lib/utils";
import type { CompartmentSize, LockerSummary } from "@/types";

const LockerLeaflet = dynamic(() => import("@/components/maps/locker-leaflet").then((m) => m.LockerLeaflet), {
  ssr: false,
  loading: () => <div className="h-full min-h-[420px] animate-pulse rounded-[1.4rem] bg-navy-900" />,
});

const sizes: CompartmentSize[] = ["XS", "S", "M", "L", "XL"];

export function LockerFinder({ initial }: { initial: LockerSummary[] }) {
  const [query, setQuery] = useState("");
  const [size, setSize] = useState<CompartmentSize | "">("");
  const [origin, setOrigin] = useState<{ lat: number; lng: number } | null>(null);
  const [selected, setSelected] = useState<string>(initial[0]?.id ?? "");
  const [lockers, setLockers] = useState(initial);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (size) params.set("size", size);
    if (origin) {
      params.set("lat", String(origin.lat));
      params.set("lng", String(origin.lng));
    }
    const t = setTimeout(async () => {
      setLoading(true);
      const res = await fetch(`/api/lockers?${params.toString()}`);
      const json = await res.json();
      if (json.ok) setLockers(json.data);
      setLoading(false);
    }, 250);
    return () => clearTimeout(t);
  }, [query, size, origin]);

  const active = useMemo(() => lockers.find((l) => l.id === selected) ?? lockers[0], [lockers, selected]);

  return (
    <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="overflow-hidden rounded-[1.6rem] border border-navy-800 bg-navy-950">
        <LockerLeaflet lockers={lockers} selectedId={active?.id} onSelect={setSelected} origin={origin} />
      </div>
      <div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-3 h-5 w-5 text-muted" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search postcode or place"
              className="pl-10"
              aria-label="Search lockers"
            />
          </div>
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              navigator.geolocation?.getCurrentPosition((pos) => {
                setOrigin({ lat: pos.coords.latitude, lng: pos.coords.longitude });
              });
            }}
          >
            <MapPin className="h-4 w-4" /> Near me
          </Button>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {sizes.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSize((cur) => (cur === s ? "" : s))}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold ${size === s ? "bg-navy-950 text-white" : "bg-white text-muted"}`}
            >
              {s}
            </button>
          ))}
        </div>
        <div className="mt-4 space-y-3">
          {loading ? <p className="text-sm text-muted">Updating availability…</p> : null}
          {lockers.map((locker) => (
            <article
              key={locker.id}
              className={`rounded-[1.3rem] border p-4 ${active?.id === locker.id ? "border-navy-900 bg-white" : "border-line bg-white/70"}`}
            >
              <button type="button" className="w-full text-left" onClick={() => setSelected(locker.id)}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-medium text-navy-950">{locker.name}</h3>
                    <p className="mt-1 text-sm text-muted">
                      {locker.location} · {formatDistance(locker.distanceMiles)}
                    </p>
                  </div>
                  <Badge tone={locker.status === "ONLINE" ? "good" : locker.status === "WARNING" ? "warn" : "bad"}>
                    {locker.status === "ONLINE" ? "Available now" : locker.status}
                  </Badge>
                </div>
                <div className="mt-3 flex flex-wrap gap-3 text-xs text-muted">
                  <span>{locker.hours}</span>
                  {locker.accessible ? <span className="inline-flex items-center gap-1"><Accessibility className="h-3.5 w-3.5" /> Accessible</span> : null}
                  {locker.evCharging ? <span className="inline-flex items-center gap-1"><Zap className="h-3.5 w-3.5" /> EV</span> : null}
                  {locker.refrigerated ? <span className="inline-flex items-center gap-1"><Refrigerator className="h-3.5 w-3.5" /> Chilled</span> : null}
                  <span className="inline-flex items-center gap-1"><Leaf className="h-3.5 w-3.5" /> {locker.placement}</span>
                </div>
                <dl className="mt-3 grid grid-cols-5 gap-2 text-center">
                  {sizes.map((s) => (
                    <div key={s} className="rounded-xl bg-paper py-2">
                      <dt className="text-[10px] uppercase tracking-widest text-muted">{s}</dt>
                      <dd className="text-sm font-semibold">{locker.availability[s]}</dd>
                    </div>
                  ))}
                </dl>
              </button>
              <div className="mt-3 flex gap-2">
                <Button asChild size="sm">
                  <Link href={`/send?origin=${locker.id}`}>Reserve locker</Link>
                </Button>
                <Button asChild size="sm" variant="outline">
                  <Link href={`/lockers/${locker.slug}`}>Details</Link>
                </Button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
