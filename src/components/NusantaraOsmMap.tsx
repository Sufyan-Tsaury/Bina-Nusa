'use client';

import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { ExpeditionRegion, RegionSlug } from '@/data/ekspedisiNusantaraData';

interface NusantaraOsmMapProps {
  regions: ExpeditionRegion[];
  selectedSlug: RegionSlug | null;
  onSelectRegion: (slug: RegionSlug) => void;
}

const INDONESIA_CENTER: [number, number] = [-2.2, 117.5];
const INDONESIA_ZOOM = 4;

export default function NusantaraOsmMap({
  regions,
  selectedSlug,
  onSelectRegion,
}: NusantaraOsmMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<Map<RegionSlug, L.Marker>>(new Map());
  const onSelectRef = useRef(onSelectRegion);

  useEffect(() => {
    onSelectRef.current = onSelectRegion;
  }, [onSelectRegion]);

  // Inisialisasi peta Leaflet + Carto Voyager (OpenStreetMap)
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: INDONESIA_CENTER,
      zoom: INDONESIA_ZOOM,
      minZoom: 4,
      maxZoom: 10,
      zoomControl: true,
      scrollWheelZoom: true,
    });

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(map);

    // Garis rute ekspedisi antar 6 wilayah
    const routeCoords: [number, number][] = regions.map((r) => [r.lat, r.lng]);
    L.polyline(routeCoords, {
      color: '#1554B8',
      weight: 3,
      opacity: 0.75,
      dashArray: '8, 8',
    }).addTo(map);

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
      markersRef.current.clear();
    };
  }, [regions]);

  // Render & perbarui tampilan marker saat selectedSlug berubah
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    markersRef.current.forEach((m) => m.remove());
    markersRef.current.clear();

    regions.forEach((region) => {
      const isSelected = region.slug === selectedSlug;

      const bgColor = isSelected ? '#F59E0B' : '#081236';
      const textColor = isSelected ? '#081236' : '#FFFFFF';
      const ringShadow = isSelected
        ? '0 0 0 6px rgba(245, 158, 11, 0.35), 0 8px 18px rgba(8,18,54,0.35)'
        : '0 4px 12px rgba(8,18,54,0.3)';

      const iconHtml = `
        <div style="display:flex;flex-direction:column;align-items:center;transform:translate(-50%,-50%);cursor:pointer;">
          <div style="
            width:34px;height:34px;border-radius:9999px;
            background:${bgColor};color:${textColor};
            border:3px solid #ffffff;
            box-shadow:${ringShadow};
            display:flex;align-items:center;justify-content:center;
            font-weight:900;font-size:13px;
            transition:transform 0.2s ease;
          ">
            ${region.order}
          </div>
          <div style="
            margin-top:4px;padding:2px 8px;border-radius:8px;
            background:${isSelected ? '#081236' : 'rgba(255,255,255,0.95)'};
            color:${isSelected ? '#FFFFFF' : '#0B1741'};
            border:1.5px solid ${isSelected ? '#F59E0B' : '#CBD5E1'};
            font-weight:800;font-size:11px;white-space:nowrap;
            box-shadow:0 2px 6px rgba(15,23,42,0.18);
          ">
            ${region.shortName}
          </div>
        </div>
      `;

      const customIcon = L.divIcon({
        html: iconHtml,
        className: 'bina-nusa-osm-marker',
        iconSize: [0, 0],
        iconAnchor: [0, 0],
      });

      const marker = L.marker([region.lat, region.lng], { icon: customIcon })
        .addTo(map)
        .on('click', () => {
          onSelectRef.current(region.slug);
        });

      markersRef.current.set(region.slug, marker);
    });
  }, [regions, selectedSlug]);

  // Animasi flyTo saat wilayah dipilih atau di-reset
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    if (!selectedSlug) {
      map.flyTo(INDONESIA_CENTER, INDONESIA_ZOOM, { duration: 0.9 });
      return;
    }

    const target = regions.find((r) => r.slug === selectedSlug);
    if (target) {
      map.flyTo([target.lat, target.lng], target.focusZoom, { duration: 1.0 });
    }
  }, [selectedSlug, regions]);

  return (
    <div className="relative w-full h-[380px] sm:h-[460px] rounded-xl overflow-hidden border border-slate-300 bg-[#E6F1FA]">
      <div ref={containerRef} className="w-full h-full z-0" />
    </div>
  );
}
