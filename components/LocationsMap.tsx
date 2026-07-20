'use client';

import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// 1. Added an "isHQ" flag to highlight the Bengaluru Headquarters
const locations = [
    { name: "New Delhi", coords: [28.6139, 77.2090], isHQ: false },
    { name: "Ahmedabad", coords: [23.0225, 72.5714], isHQ: false },
    { name: "Mumbai", coords: [19.0760, 72.8777], isHQ: false },
    { name: "Bengaluru", coords: [12.9716, 77.5946], isHQ: true }, // HQ
    { name: "Mangaluru", coords: [12.8732, 74.8436], isHQ: false },
    { name: "Bhubaneswar", coords: [20.2961, 85.8245], isHQ: false },
    { name: "Chennai", coords: [9.9252, 78.1198], isHQ: false }
];

export default function LocationsMap() {
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {

        const timer = setTimeout(() => {
            setIsMounted(true);
        }, 0);

        return () => clearTimeout(timer);
    }, []);
    if (!isMounted) {
        return (
            <div className="h-[500px] w-full rounded-xl overflow-hidden border border-zinc-200 bg-zinc-50 flex items-center justify-center">
        <span className="font-light tracking-widest uppercase text-sm text-zinc-400 animate-pulse">
          Loading Cartography...
        </span>
            </div>
        );
    }

    // 2. Dynamic Icon Generator based on HQ status
    const createCustomIcon = (isHQ: boolean) => {
        // HQ gets a Star icon, standard branches get the Map icon
        const iconSvg = isHQ
            ? `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>`
            : `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"></polygon><line x1="9" y1="3" x2="9" y2="21"></line><line x1="15" y1="3" x2="15" y2="21"></line></svg>`;

        // HQ gets a slightly bolder halo effect
        const haloStyle = isHQ
            ? `background-color: rgba(227, 33, 40, 0.2); border: 2px solid rgba(227, 33, 40, 0.6);`
            : `background-color: rgba(227, 33, 40, 0.15); border: 1px solid rgba(227, 33, 40, 0.4);`;

        return L.divIcon({
            className: 'custom-map-marker',
            html: `
        <div style="position: relative; display: flex; align-items: center; justify-content: center; width: 32px; height: 32px;">
          <!-- The Translucent Red Halo -->
          <div style="position: absolute; top: -8px; left: -8px; width: 48px; height: 48px; border-radius: 50%; ${haloStyle}"></div>
          
          <!-- The Solid Red Circle -->
          <div style="position: relative; z-index: 10; width: 32px; height: 32px; background-color: #E32128; border-radius: 50%; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 6px rgba(0,0,0,0.3);">
            ${iconSvg}
          </div>
        </div>
      `,
            iconSize: [32, 32],
            iconAnchor: [16, 16],
            popupAnchor: [0, -16]
        });
    };

    return (
        <div className="h-[500px] w-full rounded-xl overflow-hidden shadow-2xl relative z-0">
            {/* Changed background to white/light grey */}
            <MapContainer
                center={[20.5937, 78.9629]}
                zoom={5}
                scrollWheelZoom={false}
                style={{ height: '100%', width: '100%', background: '#f4f4f5' }}
            >
                {/* Swapped to Light Mode Map Tiles (Carto Positron) */}
                <TileLayer
                    url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
                    attribution='&copy; <a href="https://carto.com/">CARTO</a>'
                />

                {locations.map((loc, idx) => (
                    <Marker key={idx} position={loc.coords as [number, number]} icon={createCustomIcon(loc.isHQ)}>
                        <Popup className="custom-popup">
                            <div className="font-sans text-zinc-900 px-1 py-0.5 text-center">
                                <div className="font-bold">{loc.name} {loc.isHQ ? "Headquarters" : ""}</div>

                            </div>
                        </Popup>
                    </Marker>
                ))}
            </MapContainer>
        </div>
    );
}