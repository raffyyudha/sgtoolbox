"use client";

import Link from "next/link";
import { MapPin } from "lucide-react";
import { sgLocations } from "@/lib/locations";

interface NearbyLocationsProps {
    toolId: string;
    catId: string;
    currentAreaId?: string;
}

export function NearbyLocations({ toolId, catId, currentAreaId }: NearbyLocationsProps) {
    // Filter out the current area and pick up to 8 nearby locations
    const locations = sgLocations
        .filter(l => l.id !== currentAreaId)
        .slice(0, 8);

    if (locations.length === 0) return null;

    return (
        <section className="mt-16 pt-12 border-t border-ink/10">
            <h3 className="text-xs font-mono uppercase tracking-widest mb-6 flex items-center gap-2 opacity-60">
                <MapPin size={14} /> Nearby Locations
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {locations.map(loc => (
                    <Link
                        key={loc.id}
                        href={`/tools/${catId}/${toolId}/${loc.id}`}
                        className="block p-4 border border-ink/10 rounded-lg hover:border-accent hover:bg-accent/5 transition-all text-sm"
                    >
                        <span className="font-bold">{loc.name}</span>
                        <span className="block text-[10px] uppercase tracking-widest opacity-50 mt-1">
                            {loc.region}
                        </span>
                    </Link>
                ))}
            </div>
        </section>
    );
}
