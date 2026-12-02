import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useEffect, useRef, useState } from 'react';
import { NANAY_EXACT_PATH } from '../data/nanayRiverPath';

const NANAY_CENTER = [-3.72, -73.25];
const NANAY_DEFAULT_ZOOM = 12;

// Split exact OSM Río Nanay path into 3 risk-gradient segments
const SPLIT_1 = Math.floor(NANAY_EXACT_PATH.length * 0.44); // Alto Nanay -> Santa Clara
const SPLIT_2 = Math.floor(NANAY_EXACT_PATH.length * 0.88); // Santa Clara -> Padre Cocha / Bocatoma

const RIVER_SEGMENTS = [
  {
    id: 'seg-alto',
    label: 'Tramo Alto: Presión minera y descarga de mercurio en sedimentos',
    color: '#e11d48',
    coords: NANAY_EXACT_PATH.slice(0, SPLIT_1 + 1),
  },
  {
    id: 'seg-medio',
    label: 'Tramo Medio: Metilación y bioacumulación en peces de consumo',
    color: '#d97706',
    coords: NANAY_EXACT_PATH.slice(SPLIT_1, SPLIT_2 + 1),
  },
  {
    id: 'seg-bajo',
    label: 'Tramo Bajo: Vigilancia de agua y tránsito hacia mercados de Iquitos',
    color: '#0e7490',
    coords: NANAY_EXACT_PATH.slice(SPLIT_2),
  },
];

// Helper to find exact point on the river path closest to a target coordinate
function snapToRiver(targetLat, targetLng) {
  let best = NANAY_EXACT_PATH[0];
  let bestDist = Infinity;
  for (const pt of NANAY_EXACT_PATH) {
    const d = (pt[0] - targetLat) ** 2 + (pt[1] - targetLng) ** 2;
    if (d < bestDist) {
      bestDist = d;
      best = pt;
    }
  }
  return best;
}

const MERCURY_ZONES = [
  {
    id: 'allpahuayo',
    name: 'Reserva Nacional Allpahuayo Mishana — Alto Nanay',
    shortName: 'Allpahuayo / Alto Nanay',
    coords: NANAY_EXACT_PATH[18],
    routeStage: 'Etapa 1 • Origen del riesgo',
    risk: 'Alto',
    sample: 'Sedimento y cabecera fluvial',
    mgKg: '1.65',
    radiusMeters: 2200,
    healthImpact:
      'La minería aluvial río arriba libera mercurio metálico que se deposita en los sedimentos del lecho fluvial.',
    recommendation:
      'Resguardar las cabeceras de la reserva y denunciar de inmediato presencia de dragas o turbidez anormal.',
  },
  {
    id: 'santa-clara',
    name: 'Santa Clara / Santo Tomás',
    shortName: 'Santa Clara / Santo Tomás',
    coords: snapToRiver(-3.7658, -73.327),
    routeStage: 'Etapa 2 • Metilación y pesca',
    risk: 'Medio',
    sample: 'Peces locales y sedimentos',
    mgKg: '0.74',
    radiusMeters: 1500,
    healthImpact:
      'En cochas y orillas tranquilas el mercurio se transforma en metilmercurio y pasa a los peces que alimentan a las familias.',
    recommendation:
      'Preferir peces herbívoros pequeños en lugar de grandes depredadores y recordar que hervir el agua NO elimina el mercurio.',
  },
  {
    id: 'bocatoma',
    name: 'Sector Bocatoma / Zona de Pesca',
    shortName: 'Bocatoma / Pampachica',
    coords: snapToRiver(-3.751, -73.285),
    routeStage: 'Vigilancia de agua potable',
    risk: 'Bajo',
    sample: 'Agua captada',
    mgKg: '0.18',
    radiusMeters: 1200,
    healthImpact:
      'Tramo crítico para el abastecimiento de agua de Iquitos; requiere monitoreo continuo para detectar arrastre de contaminantes.',
    recommendation:
      'Reportar manchas de aceite o sedimentos anormales cerca de las tomas de agua.',
  },
  {
    id: 'padre-cocha',
    name: 'Padre Cocha (Ribera Nanay / Momón)',
    shortName: 'Padre Cocha',
    coords: snapToRiver(-3.694, -73.274),
    routeStage: 'Etapa 3 • Bioacumulación ribereña',
    risk: 'Medio',
    sample: 'Tejido de pez de consumo',
    mgKg: '0.68',
    radiusMeters: 1000,
    healthImpact:
      'Comunidad conectada por vía fluvial que depende diariamente de la pesca artesanal y del entorno del río.',
    recommendation:
      'Alternar especies de menor nivel trófico en la dieta semanal, especialmente en gestantes y niños menores de 6 años.',
  },
  {
    id: 'puente-nanay',
    name: 'Puente Nanay',
    shortName: 'Puente Nanay',
    coords: snapToRiver(-3.6982, -73.2518),
    routeStage: 'Corredor de monitoreo',
    risk: 'Bajo',
    sample: 'Agua superficial',
    mgKg: '0.24',
    radiusMeters: 800,
    healthImpact:
      'Punto clave de cruce y observación del caudal, tránsito fluvial y descarga de embarcaciones.',
    recommendation:
      'Vigilar derrames de combustible de motores fuera de borda y vertimientos urbanos.',
  },
  {
    id: 'bellavista',
    name: 'Bellavista-Nanay',
    shortName: 'Bellavista-Nanay',
    coords: snapToRiver(-3.701, -73.2492),
    routeStage: 'Etapa 4 • Llegada a la mesa urbana',
    risk: 'Medio',
    sample: 'Pescado desembarcado',
    mgKg: '0.58',
    radiusMeters: 850,
    healthImpact:
      'Principal embarcadero donde llega el pescado del Nanay hacia mercados de Iquitos.',
    recommendation:
      'Fomentar compra informada: priorizar boquichico o palometa joven y moderar consumo de grandes bagres en gestantes.',
  },
  {
    id: 'desembocadura',
    name: 'Desembocadura del Río Nanay en el Río Amazonas',
    shortName: 'Desembocadura Amazonas',
    coords: NANAY_EXACT_PATH[NANAY_EXACT_PATH.length - 1],
    routeStage: 'Confluencia fluvial',
    risk: 'Bajo',
    sample: 'Agua de confluencia',
    mgKg: '0.18',
    radiusMeters: 1050,
    healthImpact:
      'Las aguas negras del Nanay se encuentran con el canal amazónico, dispersando sedimentos río abajo.',
    recommendation:
      'Mantener vigilancia periódica de peces migratorios que cruzan entre ambos ríos.',
  },
];

const BOAT_DEFS = [
  {
    id: 'boat-1',
    name: 'Lancha de Muestreo Ambiental',
    role: 'Toma muestras de agua y sedimento sobre el cauce',
    emoji: '🛥️',
    progress: 0.18,
    speed: 0.018,
    dir: 1,
  },
  {
    id: 'boat-2',
    name: 'Peque-peque Comunitario',
    role: 'Transporte de familias ribereñas',
    emoji: '🛶',
    progress: 0.54,
    speed: 0.015,
    dir: -1,
  },
  {
    id: 'boat-3',
    name: 'Embarcación Pesquera hacia Bellavista',
    role: 'Traslado de pesca artesanal del día',
    emoji: '⛵',
    progress: 0.84,
    speed: 0.013,
    dir: 1,
  },
];

const ROUTE_STAGES = [
  { n: '1', title: 'Dragas río arriba', sub: 'Liberación de mercurio en sedimento', zoneId: 'allpahuayo' },
  { n: '2', title: 'Metilación invisible', sub: 'Paso al ecosistema y zonas de pesca', zoneId: 'santa-clara' },
  { n: '3', title: 'Bioacumulación', sub: 'Se concentra en peces consumidos', zoneId: 'padre-cocha' },
  { n: '4', title: 'Calidad de vida', sub: 'Impacto en mesa urbana y salud', zoneId: 'bellavista' },
];

function interpolateAlongPath(coords, t) {
  const clamped = ((t % 1) + 1) % 1;
  const totalSegs = coords.length - 1;
  const scaled = clamped * totalSegs;
  const idx = Math.min(totalSegs - 1, Math.floor(scaled));
  const frac = scaled - idx;
  const [lat1, lng1] = coords[idx];
  const [lat2, lng2] = coords[idx + 1];
  return [lat1 + (lat2 - lat1) * frac, lng1 + (lng2 - lng1) * frac];
}

// Snap every anonymous incident/report directly onto the real Río Nanay centerline!
function resolveReportCoordsOnRiver(report, index) {
  const loc = (report.location || '').toLowerCase();
  let t = 0.55;
  if (loc.includes('alto') || loc.includes('allpahuayo') || loc.includes('min') || loc.includes('mishana')) {
    t = 0.14;
  } else if (loc.includes('santa clara') || loc.includes('tomas') || loc.includes('tomás')) {
    t = 0.56;
  } else if (loc.includes('bocatoma') || loc.includes('pampachica')) {
    t = 0.74;
  } else if (loc.includes('padre cocha')) {
    t = 0.90;
  } else if (loc.includes('puente')) {
    t = 0.95;
  } else if (loc.includes('bellavista') || loc.includes('puerto')) {
    t = 0.97;
  } else if (loc.includes('desembocadura') || loc.includes('amazonas')) {
    t = 0.99;
  } else {
    t = 0.35 + ((index * 0.17) % 0.55);
  }
  const offsetT = Math.min(0.995, Math.max(0.02, t + ((index % 3) - 1) * 0.012));
  return interpolateAlongPath(NANAY_EXACT_PATH, offsetT);
}

function createMercuryZoneIcon(risk, isSelected) {
  const bg = risk === 'Alto' ? '#e11d48' : risk === 'Medio' ? '#d97706' : '#0f766e';
  const ring = isSelected ? '#0c2d3e' : '#ffffff';
  return L.divIcon({
    className: 'nanay-poi-marker',
    html: `<div class="nanay-pin-bubble ${isSelected ? 'selected' : ''}" style="background:${bg};border-color:${ring};"><span>⚗️</span></div>`,
    iconSize: [34, 34],
    iconAnchor: [17, 17],
    popupAnchor: [0, -16],
  });
}

function createReportAlertIcon() {
  return L.divIcon({
    className: 'nanay-poi-marker',
    html: `<div class="nanay-alert-pin"><span>🚨</span></div>`,
    iconSize: [30, 30],
    iconAnchor: [15, 15],
    popupAnchor: [0, -14],
  });
}

function createBoatIcon(boat) {
  return L.divIcon({
    className: 'nanay-boat-marker',
    html: `<div class="nanay-boat-chip" title="${boat.name}"><span>${boat.emoji}</span></div>`,
    iconSize: [30, 30],
    iconAnchor: [15, 15],
  });
}

export function NanaySatelliteMap({
  mercuryPoints = [],
  reports = [],
  onNavigate,
  onReportZone,
  onShowToast,
}) {
  const mapContainerRef = useRef(null);
  const mapRef = useRef(null);
  const baseLayersRef = useRef({});
  const overlayGroupsRef = useRef({});
  const markersRef = useRef({});
  const userMarkerRef = useRef(null);

  const [baseLayer, setBaseLayer] = useState('satellite');
  const [showMercuryOverlay, setShowMercuryOverlay] = useState(true);
  const [showReportsOverlay, setShowReportsOverlay] = useState(true);
  const [showBoatsOverlay, setShowBoatsOverlay] = useState(true);
  const [cursorCoords, setCursorCoords] = useState({
    lat: NANAY_CENTER[0],
    lng: NANAY_CENTER[1],
  });
  const [zoomLevel, setZoomLevel] = useState(NANAY_DEFAULT_ZOOM);
  const [selectedZoneId, setSelectedZoneId] = useState('santa-clara');
  const [locating, setLocating] = useState(false);

  const zones = MERCURY_ZONES.map((z) => {
    const match =
      z.id === 'allpahuayo'
        ? mercuryPoints.find((p) => p.name.toLowerCase().includes('minera'))
        : z.id === 'santa-clara'
          ? mercuryPoints.find((p) => p.name.toLowerCase().includes('pesca'))
          : z.id === 'bocatoma'
            ? mercuryPoints.find((p) => p.name.toLowerCase().includes('bocatoma'))
            : null;
    if (!match) return z;
    return {
      ...z,
      risk: match.level || z.risk,
      mgKg: match.value || z.mgKg,
      sample: match.sample ? `${match.sample} (${match.date})` : z.sample,
    };
  });

  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container || mapRef.current) return;

    const map = L.map(container, {
      center: NANAY_CENTER,
      zoom: NANAY_DEFAULT_ZOOM,
      zoomControl: false,
    });
    L.control.zoom({ position: 'bottomright' }).addTo(map);
    mapRef.current = map;

    const esriSatellite = L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
      { attribution: 'Tiles &copy; Esri', maxZoom: 19 }
    );
    const esriRoads = L.tileLayer(
      'https://services.arcgisonline.com/ArcGIS/rest/services/Reference/World_Transportation/MapServer/tile/{z}/{y}/{x}',
      { maxZoom: 19, opacity: 0.72 }
    );
    const esriLabels = L.tileLayer(
      'https://services.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}',
      { maxZoom: 19 }
    );
    const satelliteHybrid = L.layerGroup([esriSatellite, esriRoads, esriLabels]);

    const osmStandard = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap',
      maxZoom: 19,
    });

    const topoMap = L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenTopoMap',
      maxZoom: 17,
    });

    baseLayersRef.current = {
      satellite: satelliteHybrid,
      osm: osmStandard,
      topo: topoMap,
    };
    satelliteHybrid.addTo(map);

    const mercuryGroup = L.layerGroup().addTo(map);
    const reportsGroup = L.layerGroup().addTo(map);
    const boatsGroup = L.layerGroup().addTo(map);

    overlayGroupsRef.current = {
      mercury: mercuryGroup,
      reports: reportsGroup,
      boats: boatsGroup,
    };

    // Exact OSM Río Nanay course split into risk gradient segments
    RIVER_SEGMENTS.forEach((seg) => {
      L.polyline(seg.coords, {
        color: '#ffffff',
        weight: 8,
        opacity: 0.32,
        lineCap: 'round',
        lineJoin: 'round',
      }).addTo(mercuryGroup);

      L.polyline(seg.coords, {
        color: seg.color,
        weight: 4.5,
        opacity: 0.95,
        dashArray: '10 7',
        lineCap: 'round',
        lineJoin: 'round',
      })
        .bindPopup(`<strong>Ruta del Mercurio — Cauce exacto del Río Nanay</strong><br/>${seg.label}`)
        .addTo(mercuryGroup);
    });

    const boatStates = BOAT_DEFS.map((b) => ({
      ...b,
      marker: L.marker(interpolateAlongPath(NANAY_EXACT_PATH, b.progress), {
        icon: createBoatIcon(b),
        zIndexOffset: 240,
      })
        .bindTooltip(`<strong>${b.name}</strong><br/>${b.role}`, {
          direction: 'top',
          offset: [0, -12],
        })
        .addTo(boatsGroup),
    }));

    let lastTime = performance.now();
    let rafId = 0;

    const animateBoats = (now) => {
      const dt = Math.min(0.1, (now - lastTime) / 1000);
      lastTime = now;
      boatStates.forEach((b) => {
        b.progress += b.speed * b.dir * dt;
        if (b.progress > 1) b.progress -= 1;
        if (b.progress < 0) b.progress += 1;
        b.marker.setLatLng(interpolateAlongPath(NANAY_EXACT_PATH, b.progress));
      });
      rafId = requestAnimationFrame(animateBoats);
    };
    rafId = requestAnimationFrame(animateBoats);

    map.on('mousemove', (e) => {
      setCursorCoords({ lat: e.latlng.lat, lng: e.latlng.lng });
    });
    map.on('zoomend', () => {
      setZoomLevel(map.getZoom());
    });

    return () => {
      cancelAnimationFrame(rafId);
      map.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    const layers = baseLayersRef.current;
    if (!map || !layers.satellite) return;
    Object.values(layers).forEach((lyr) => {
      if (map.hasLayer(lyr)) map.removeLayer(lyr);
    });
    layers[baseLayer]?.addTo(map);
  }, [baseLayer]);

  useEffect(() => {
    const map = mapRef.current;
    const { mercury, reports: reportsGrp, boats } = overlayGroupsRef.current;
    if (!map || !mercury) return;

    if (showMercuryOverlay && !map.hasLayer(mercury)) mercury.addTo(map);
    if (!showMercuryOverlay && map.hasLayer(mercury)) map.removeLayer(mercury);

    if (showReportsOverlay && !map.hasLayer(reportsGrp)) reportsGrp.addTo(map);
    if (!showReportsOverlay && map.hasLayer(reportsGrp)) map.removeLayer(reportsGrp);

    if (showBoatsOverlay && !map.hasLayer(boats)) boats.addTo(map);
    if (!showBoatsOverlay && map.hasLayer(boats)) map.removeLayer(boats);
  }, [showMercuryOverlay, showReportsOverlay, showBoatsOverlay]);

  useEffect(() => {
    const { mercury, reports: reportsGrp } = overlayGroupsRef.current;
    if (!mercury || !reportsGrp) return;

    Object.values(markersRef.current).forEach((item) => {
      mercury.removeLayer(item.marker);
      mercury.removeLayer(item.circle);
    });
    markersRef.current = {};

    zones.forEach((z) => {
      const color = z.risk === 'Alto' ? '#e11d48' : z.risk === 'Medio' ? '#d97706' : '#0f766e';
      const circle = L.circle(z.coords, {
        radius: z.radiusMeters,
        color,
        weight: 1.5,
        fillColor: color,
        fillOpacity: z.id === selectedZoneId ? 0.2 : 0.08,
      }).addTo(mercury);

      const marker = L.marker(z.coords, {
        icon: createMercuryZoneIcon(z.risk, z.id === selectedZoneId),
      }).addTo(mercury);

      marker.bindPopup(
        `
        <div class="nanay-popup-box">
          <span class="nanay-popup-tag">${z.routeStage} • Riesgo ${z.risk}</span>
          <h4>${z.name}</h4>
          <p><strong>Lectura:</strong> ${z.mgKg} mg/kg (${z.sample})</p>
          <div class="nanay-popup-life">
            <strong>Calidad de vida:</strong> ${z.healthImpact}
          </div>
          <div class="nanay-popup-coords">GPS: ${z.coords[0].toFixed(4)}, ${z.coords[1].toFixed(4)}</div>
        </div>
        `,
        { maxWidth: 290 }
      );

      marker.on('click', () => setSelectedZoneId(z.id));
      markersRef.current[z.id] = { marker, circle };
    });

    // Plot anonymous incidents snapped directly onto the exact Río Nanay channel
    reportsGrp.clearLayers();
    reports.forEach((rep, idx) => {
      const coords = resolveReportCoordsOnRiver(rep, idx);
      L.marker(coords, { icon: createReportAlertIcon() })
        .bindPopup(
          `
          <div class="nanay-popup-box">
            <span class="nanay-popup-tag" style="background:#ffe4e6;color:#9f1239;">Incidencia en el río • ${rep.status}</span>
            <h4>${rep.type}</h4>
            <p><strong>Lugar reportado:</strong> ${rep.location}</p>
            <p>${rep.description}</p>
            <div class="nanay-popup-coords">Código anónimo: ${rep.code} • ${rep.createdAt}</div>
          </div>
          `,
          { maxWidth: 270 }
        )
        .addTo(reportsGrp);
    });
  }, [zones, reports, selectedZoneId]);

  const handleReturnToNanay = () => {
    mapRef.current?.flyTo(NANAY_CENTER, NANAY_DEFAULT_ZOOM, { duration: 1.1 });
  };

  const handleLocateUser = () => {
    if (!navigator.geolocation) {
      onShowToast?.('Tu navegador no soporta geolocalización.', 'error');
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocating(false);
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        const map = mapRef.current;
        if (!map) return;

        if (userMarkerRef.current) {
          userMarkerRef.current.setLatLng([lat, lng]);
        } else {
          userMarkerRef.current = L.marker([lat, lng], {
            icon: L.divIcon({
              className: 'nanay-user-marker',
              html: '<div class="nanay-user-pulse"><span>📍</span></div>',
              iconSize: [32, 32],
              iconAnchor: [16, 16],
            }),
          })
            .bindPopup('<strong>Tu ubicación actual</strong>')
            .addTo(map);
        }

        map.flyTo([lat, lng], 14, { duration: 1.2 });
        userMarkerRef.current.openPopup();
        setCursorCoords({ lat, lng });
        onShowToast?.('Mapa centrado en tu ubicación actual.', 'success');
      },
      () => {
        setLocating(false);
        onShowToast?.('No se pudo obtener tu ubicación.', 'error');
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };

  const handleFocusZone = (zoneId) => {
    setSelectedZoneId(zoneId);
    const z = zones.find((x) => x.id === zoneId);
    if (!z || !mapRef.current) return;
    mapRef.current.flyTo(z.coords, 13, { duration: 0.9 });
    setTimeout(() => {
      markersRef.current[zoneId]?.marker?.openPopup();
    }, 350);
  };

  const activeZone = zones.find((z) => z.id === selectedZoneId) || zones[1];

  return (
    <div className="sat-map-shell">
      <div className="sat-map-header">
        <div>
          <span className="section-kicker">Observatorio Territorial • Cauce Real (OSM)</span>
          <h2 className="section-heading">Mapa Satelital de Riesgo por Mercurio — Río Nanay</h2>
          <p className="section-lead">
            Sigue exactamente el cauce del río Nanay desde el Alto Nanay hasta su desembocadura,
            mostrando los niveles de mercurio y las incidencias reportadas sobre el río.
          </p>
        </div>

        <div className="sat-layer-switcher" role="group" aria-label="Capas base del mapa">
          <button
            type="button"
            className={`sat-layer-btn ${baseLayer === 'satellite' ? 'active' : ''}`}
            onClick={() => setBaseLayer('satellite')}
          >
            🛰️ Satélite
          </button>
          <button
            type="button"
            className={`sat-layer-btn ${baseLayer === 'osm' ? 'active' : ''}`}
            onClick={() => setBaseLayer('osm')}
          >
            🗺️ Estándar
          </button>
          <button
            type="button"
            className={`sat-layer-btn ${baseLayer === 'topo' ? 'active' : ''}`}
            onClick={() => setBaseLayer('topo')}
          >
            ⛰️ Topográfico
          </button>
        </div>
      </div>

      <div className="sat-filter-strip">
        <button
          type="button"
          className={`sat-filter-chip ${showMercuryOverlay ? 'active' : ''}`}
          onClick={() => setShowMercuryOverlay((v) => !v)}
        >
          <span>⚗️ Cauce y zonas de mercurio</span>
        </button>
        <button
          type="button"
          className={`sat-filter-chip ${showReportsOverlay ? 'active alert' : ''}`}
          onClick={() => setShowReportsOverlay((v) => !v)}
        >
          <span>🚨 Incidencias en el río ({reports.length})</span>
        </button>
        <button
          type="button"
          className={`sat-filter-chip ${showBoatsOverlay ? 'active' : ''}`}
          onClick={() => setShowBoatsOverlay((v) => !v)}
        >
          <span>🛥️ Embarcaciones y muestreo</span>
        </button>

        <div className="risk-legend-inline" style={{ marginLeft: 'auto' }}>
          <span className="legend-dot-pill low">● Bajo (&lt;0,5)</span>
          <span className="legend-dot-pill med">● Medio (0,5–1)</span>
          <span className="legend-dot-pill high">● Alto (&gt;1 mg/kg)</span>
        </div>
      </div>

      <div className="sat-map-workspace">
        <div className="sat-map-stage">
          <div className="sat-telemetry-bar">
            <div className="sat-gps-readout">
              <span className="gps-badge">GPS EN VIVO</span>
              <span>
                Lat: <strong>{cursorCoords.lat.toFixed(4)}</strong>
              </span>
              <span>
                Lng: <strong>{cursorCoords.lng.toFixed(4)}</strong>
              </span>
              <span className="gps-zoom">Zoom: {zoomLevel}</span>
            </div>

            <div className="sat-action-btns">
              <button
                type="button"
                className="sat-ctrl-btn"
                onClick={handleLocateUser}
                disabled={locating}
              >
                {locating ? '⏳ Buscando...' : '📍 Mi ubicación'}
              </button>
              <button type="button" className="sat-ctrl-btn primary" onClick={handleReturnToNanay}>
                🌊 Volver al Río Nanay
              </button>
            </div>
          </div>

          <div
            ref={mapContainerRef}
            className="sat-leaflet-canvas"
            aria-label="Mapa satelital exacto del Río Nanay y zonas de mercurio"
          />

          <div className="sat-poi-chips">
            {zones.map((z) => (
              <button
                key={z.id}
                type="button"
                className={`sat-poi-chip ${selectedZoneId === z.id ? 'active' : ''}`}
                onClick={() => handleFocusZone(z.id)}
              >
                <span className={`chip-risk-dot risk-${z.risk}`} />
                <span>{z.shortName}</span>
              </button>
            ))}
          </div>
        </div>

        <aside className="sat-inspector-card">
          <div>
            <div className="inspector-top" style={{ marginBottom: '10px' }}>
              <span className="inspector-step">{activeZone.routeStage}</span>
              <span className={`badge badge-${activeZone.risk}`}>Riesgo {activeZone.risk}</span>
            </div>

            <h3>{activeZone.name}</h3>

            <div className="inspector-metrics" style={{ marginTop: '12px', marginBottom: '12px' }}>
              <div>
                <span>Concentración</span>
                <strong>{activeZone.mgKg} mg/kg</strong>
              </div>
              <div>
                <span>Muestra clave</span>
                <strong>{activeZone.sample}</strong>
              </div>
            </div>

            <div className="inspector-block" style={{ marginBottom: '12px' }}>
              <h4>¿Cómo afecta tu calidad de vida?</h4>
              <p>{activeZone.healthImpact}</p>
            </div>

            <div className="inspector-life-callout">
              <strong>Recomendación preventiva</strong>
              <p>{activeZone.recommendation}</p>
            </div>
          </div>

          <div className="sat-inspector-footer">
            <div className="inspector-actions">
              <button
                type="button"
                className="btn btn-danger btn-sm"
                onClick={() => onReportZone?.(activeZone.shortName)}
              >
                🚨 Denunciar en esta zona
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => onNavigate?.('niveles')}
              >
                Ver mediciones
              </button>
            </div>
          </div>
        </aside>
      </div>

      <div className="mercury-route-strip">
        {ROUTE_STAGES.map((st) => (
          <button
            key={st.n}
            type="button"
            className={`route-stage-btn ${selectedZoneId === st.zoneId ? 'active' : ''}`}
            onClick={() => handleFocusZone(st.zoneId)}
          >
            <span className="route-stage-num">{st.n}</span>
            <div>
              <strong>{st.title}</strong>
              <span>{st.sub}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
