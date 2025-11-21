"use client";

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import 'leaflet/dist/leaflet.css';

// Dynamically import MapContainer and other Leaflet components to avoid SSR issues
const MapContainer = dynamic(() => import('react-leaflet').then(mod => mod.MapContainer), { ssr: false });
const TileLayer = dynamic(() => import('react-leaflet').then(mod => mod.TileLayer), { ssr: false });
const Marker = dynamic(() => import('react-leaflet').then(mod => mod.Marker), { ssr: false });
const Popup = dynamic(() => import('react-leaflet').then(mod => mod.Popup), { ssr: false });

// Fix for default Leaflet marker icons in Next.js
import L from 'leaflet';

const hotspots = [
    { id: 1, position: [4.5921, 101.0901] as [number, number], name: "Perak (Tiger Poaching)" },
    { id: 2, position: [6.1254, 102.2381] as [number, number], name: "Kelantan (Logging Encroachment)" },
    { id: 3, position: [3.8126, 103.3256] as [number, number], name: "Pahang (Elephant Conflict)" },
    { id: 4, position: [1.4854, 103.7618] as [number, number], name: "Johor (Smuggling Hub)" },
    { id: 5, position: [5.9788, 116.0753] as [number, number], name: "Sabah (Pangolin Trafficking)" },
];

export function HotspotMap() {
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
        // Fix icon issue
        delete (L.Icon.Default.prototype as any)._getIconUrl;
        L.Icon.Default.mergeOptions({
            iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
            iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
            shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
        });
    }, []);

    if (!isMounted) {
        return <div className="w-full h-[400px] bg-slate-100 rounded-xl animate-pulse flex items-center justify-center text-slate-400">Loading Interactive Map...</div>;
    }

    return (
        <div className="relative w-full h-[400px] rounded-xl overflow-hidden border border-slate-200 shadow-md z-0">
            <MapContainer
                center={[4.2105, 101.9758]}
                zoom={6}
                scrollWheelZoom={true}
                style={{ height: '100%', width: '100%' }}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
                    url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
                />
                {hotspots.map((spot) => (
                    <Marker key={spot.id} position={spot.position}>
                        <Popup>
                            <div className="text-sm font-semibold text-slate-900">{spot.name}</div>
                            <div className="text-xs text-red-600 font-bold mt-1">High Alert</div>
                        </Popup>
                    </Marker>
                ))}
            </MapContainer>

            {/* Overlay Info */}
            <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur px-4 py-2 rounded-lg border border-slate-200 shadow-lg z-[1000]">
                <h4 className="text-xs font-bold text-blue-900 uppercase tracking-wider">Live Surveillance</h4>
                <div className="flex items-center gap-2 mt-1">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                    </span>
                    <span className="text-xs text-slate-600 font-medium">System Online & Tracking</span>
                </div>
            </div>
        </div>
    );
}
