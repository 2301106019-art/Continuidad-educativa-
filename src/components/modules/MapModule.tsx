import { useState, useMemo } from 'react';
import { Compass, Layers, MapPin } from 'lucide-react';
import {
  GAZA_BOUNDS,
  GAZA_GOVERNORATES,
  REFERENCE_POINTS,
  MAP_DATA_LAYERS,
  type GovernorateFeature,
  type GeographicReferencePoint,
} from '../../data/territorialData';
import { SectionHeader } from '../shared/SectionHeader';

interface MapModuleProps {
  onOpenInfo: (title: string, content: React.ReactNode) => void;
}

const SVG_WIDTH = 620;
const SVG_HEIGHT = 640;
const PADDING = 46;

function project(lon: number, lat: number): [number, number] {
  const xRatio = (lon - GAZA_BOUNDS.minLon) / (GAZA_BOUNDS.maxLon - GAZA_BOUNDS.minLon);
  const yRatio = (GAZA_BOUNDS.maxLat - lat) / (GAZA_BOUNDS.maxLat - GAZA_BOUNDS.minLat);
  const x = PADDING + xRatio * (SVG_WIDTH - PADDING * 2);
  const y = PADDING + yRatio * (SVG_HEIGHT - PADDING * 2);
  return [x, y];
}

export function MapModule({ onOpenInfo }: MapModuleProps) {
  const [layers, setLayers] = useState<Record<string, boolean>>({
    governorates: true,
    cities: true,
    crossings: true,
    graticule: true,
    projectAreas: false,
  });

  const [selectedGov, setSelectedGov] = useState<GovernorateFeature | null>(GAZA_GOVERNORATES[1]);
  const [selectedPoint, setSelectedPoint] = useState<GeographicReferencePoint | null>(null);

  const toggleLayer = (id: string, available: boolean) => {
    if (!available) return;
    setLayers((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const graticuleLines = useMemo(() => {
    const lons = [34.2, 34.3, 34.4, 34.5, 34.6];
    const lats = [31.2, 31.3, 31.4, 31.5, 31.6];
    return { lons, lats };
  }, []);

  // 10 km aprox a 31.4°N => 1° lon ≈ 94.9 km -> 10 km ≈ 0.1054° lon
  const scaleStart = project(34.22, 31.20);
  const scaleEnd = project(34.22 + 0.1054, 31.20);
  const scalePx10Km = Math.max(40, scaleEnd[0] - scaleStart[0]);

  const toPath = (polygon: [number, number][]) =>
    polygon
      .map(([lon, lat], i) => {
        const [x, y] = project(lon, lat);
        return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ') + ' Z';

  return (
    <div className="space-y-8">
      <SectionHeader
        chapter="Módulo 05 · Referencia geográfica contextual"
        title="Mapa contextual y análisis territorial"
        description="Cartografía editorial de referencia general de la Franja de Gaza con sus 5 gobernaciones administrativas, referencias urbanas y cruces fronterizos. No contiene coordenadas de beneficiarios, instalaciones educativas ni rutas operativas."
        dataClasses={['A', 'B']}
        source="Límites administrativos de referencia general (WGS84 simplificado)"
        period="Mapa contextual sin asignación operativa"
        onOpenInfo={() =>
          onOpenInfo(
            'Restricciones cartográficas y protección de datos',
            <div className="space-y-3">
              <p>
                De acuerdo con los principios de protección infantil y no exposición de la población (ABP 2, p.4, p.36,
                p.45), este mapa <strong>no</strong> muestra ubicaciones de beneficiarios, escuelas, centros de
                aprendizaje, almacenes, rutas humanitarias ni zonas declaradas seguras.
              </p>
              <p>
                Los contornos de gobernaciones se presentan únicamente como referencia geográfica general (esquema
                vectorial simplificado WGS84) para contextualizar la ubicación del proyecto. No deben utilizarse para
                navegación ni toma de decisiones de desplazamiento en zona de conflicto.
              </p>
            </div>,
          )
        }
      />

      {/* Aviso explícito contextual */}
      <div className="bg-sand-100 border border-sand-200 rounded-md px-5 py-3.5 text-xs text-ink-700 leading-relaxed">
        <strong className="text-navy-900">Mapa contextual de referencia:</strong> los documentos fuente del proyecto no
        incluyen coordenadas de operación ni distribución territorial de beneficiarios. La capa “Áreas de intervención
        del proyecto” permanece desactivada hasta contar con diagnóstico local y verificación de seguridad.
      </div>

      <section className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Lienzo cartográfico */}
        <div className="xl:col-span-8 bg-surface border border-line rounded-md overflow-hidden">
          <div className="px-5 py-3.5 border-b border-line flex items-center justify-between gap-2 bg-sand-50">
            <div>
              <h2 className="text-sm font-semibold text-navy-900">Franja de Gaza — Referencia administrativa general</h2>
              <p className="text-[11px] text-ink-500">Haga clic en una gobernación o referencia para consultar ficha contextual</p>
            </div>
            <span className="font-mono text-[11px] text-ink-500 whitespace-nowrap">WGS84 aprox.</span>
          </div>

          <div className="relative bg-[#d9e5ee] p-2 sm:p-4 flex justify-center">
            <svg
              viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
              className="w-full max-w-[580px] h-auto select-none"
              role="img"
              aria-label="Mapa contextual simplificado de la Franja de Gaza con sus cinco gobernaciones"
            >
              {/* Fondo de tierra contextual (Egipto / Israel / entorno) */}
              <path
                d="M 210 0 L 620 0 L 620 640 L 0 640 L 0 430 L 85 370 L 210 240 L 340 120 L 420 0 Z"
                fill="#ede8df"
              />

              {/* Mar Mediterráneo etiqueta */}
              <text
                x="118"
                y="195"
                fill="#35607c"
                fontSize="16"
                fontFamily="Source Serif 4, serif"
                fontStyle="italic"
                textAnchor="middle"
                letterSpacing="0.06em"
                opacity="0.85"
              >
                Mar
              </text>
              <text
                x="118"
                y="216"
                fill="#35607c"
                fontSize="16"
                fontFamily="Source Serif 4, serif"
                fontStyle="italic"
                textAnchor="middle"
                letterSpacing="0.06em"
                opacity="0.85"
              >
                Mediterráneo
              </text>

              {/* Referencias vecinas */}
              <text
                x="490"
                y="340"
                fill="#80796c"
                fontSize="13"
                fontFamily="Public Sans, sans-serif"
                letterSpacing="0.14em"
                textAnchor="middle"
              >
                ISRAEL
              </text>
              <text
                x="150"
                y="565"
                fill="#80796c"
                fontSize="13"
                fontFamily="Public Sans, sans-serif"
                letterSpacing="0.14em"
                textAnchor="middle"
              >
                EGIPTO
              </text>

              {/* Cuadrícula geográfica */}
              {layers.graticule && (
                <g stroke="#7894a8" strokeOpacity="0.28" strokeDasharray="3 4" strokeWidth="1">
                  {graticuleLines.lons.map((lon) => {
                    const [x] = project(lon, 31.4);
                    return (
                      <g key={lon}>
                        <line x1={x} y1={PADDING - 10} x2={x} y2={SVG_HEIGHT - PADDING + 10} />
                        <text
                          x={x}
                          y={24}
                          fill="#4a6375"
                          fontSize="10"
                          fontFamily="IBM Plex Mono, monospace"
                          textAnchor="middle"
                        >
                          {lon.toFixed(1)}°E
                        </text>
                      </g>
                    );
                  })}
                  {graticuleLines.lats.map((lat) => {
                    const [, y] = project(34.4, lat);
                    return (
                      <g key={lat}>
                        <line x1={PADDING - 10} y1={y} x2={SVG_WIDTH - PADDING + 10} y2={y} />
                        <text
                          x={10}
                          y={y + 3}
                          fill="#4a6375"
                          fontSize="10"
                          fontFamily="IBM Plex Mono, monospace"
                        >
                          {lat.toFixed(1)}°N
                        </text>
                      </g>
                    );
                  })}
                </g>
              )}

              {/* Gobernaciones de Gaza */}
              {layers.governorates &&
                GAZA_GOVERNORATES.map((gov) => {
                  const isSelected = selectedGov?.id === gov.id && !selectedPoint;
                  const [lx, ly] = project(gov.labelPoint[0], gov.labelPoint[1]);
                  return (
                    <g
                      key={gov.id}
                      onClick={() => {
                        setSelectedPoint(null);
                        setSelectedGov(gov);
                      }}
                      className="cursor-pointer"
                    >
                      <path
                        d={toPath(gov.polygon)}
                        fill={isSelected ? '#1b5e75' : '#f7f5f0'}
                        fillOpacity={isSelected ? 0.9 : 0.95}
                        stroke={isSelected ? '#0e2a47' : '#2d4c66'}
                        strokeWidth={isSelected ? 2 : 1.25}
                        className="transition-colors"
                      />
                      <text
                        x={lx}
                        y={ly}
                        fill={isSelected ? '#ffffff' : '#0e2a47'}
                        fontSize="10.5"
                        fontWeight="600"
                        fontFamily="Public Sans, sans-serif"
                        textAnchor="middle"
                        pointerEvents="none"
                      >
                        {gov.name}
                      </text>
                    </g>
                  );
                })}

              {/* Puntos de referencia urbana y cruces */}
              {REFERENCE_POINTS.map((pt) => {
                if (pt.category === 'ciudad' && !layers.cities) return null;
                if (pt.category === 'cruce' && !layers.crossings) return null;
                const [x, y] = project(pt.lon, pt.lat);
                const isSelected = selectedPoint?.id === pt.id;
                const labelOffsetX = pt.category === 'ciudad' ? -10 : 10;
                const anchor = pt.category === 'ciudad' ? 'end' : 'start';

                return (
                  <g
                    key={pt.id}
                    onClick={() => setSelectedPoint(pt)}
                    className="cursor-pointer"
                  >
                    {pt.category === 'ciudad' ? (
                      <circle
                        cx={x}
                        cy={y}
                        r={isSelected ? 6 : 4}
                        fill={isSelected ? '#0e2a47' : '#ffffff'}
                        stroke="#0e2a47"
                        strokeWidth="2"
                      />
                    ) : (
                      <rect
                        x={x - (isSelected ? 5 : 4)}
                        y={y - (isSelected ? 5 : 4)}
                        width={isSelected ? 10 : 8}
                        height={isSelected ? 10 : 8}
                        fill={isSelected ? '#9a5216' : '#f9f0e6'}
                        stroke="#9a5216"
                        strokeWidth="1.75"
                      />
                    )}
                    <text
                      x={x + labelOffsetX}
                      y={y + 4}
                      fill={pt.category === 'ciudad' ? '#0e2a47' : '#7a3f10'}
                      fontSize="9.5"
                      fontWeight={isSelected ? '700' : '500'}
                      fontFamily="Public Sans, sans-serif"
                      textAnchor={anchor}
                      paintOrder="stroke"
                      stroke="#ede8df"
                      strokeWidth="2.5"
                    >
                      {pt.name}
                    </text>
                  </g>
                );
              })}

              {/* Rosa de los vientos (Norte) */}
              <g transform="translate(556, 74)">
                <circle cx="0" cy="0" r="20" fill="#ffffff" fillOpacity="0.88" stroke="#0e2a47" strokeWidth="1" />
                <polygon points="0,-13 -5,5 0,2 5,5" fill="#0e2a47" />
                <text x="0" y="-15" textAnchor="middle" fontSize="9" fontWeight="700" fill="#0e2a47" dy="-8">
                  N
                </text>
              </g>

              {/* Barra de escala 10 km */}
              <g transform="translate(36, 592)">
                <rect x="-8" y="-18" width={scalePx10Km + 42} height="34" rx="3" fill="#ffffff" fillOpacity="0.9" stroke="#dce2e8" />
                <line x1="0" y1="4" x2={scalePx10Km} y2="4" stroke="#0e2a47" strokeWidth="2.5" />
                <line x1="0" y1="-1" x2="0" y2="8" stroke="#0e2a47" strokeWidth="1.5" />
                <line x1={scalePx10Km / 2} y1="0" x2={scalePx10Km / 2} y2="6" stroke="#0e2a47" strokeWidth="1.2" />
                <line x1={scalePx10Km} y1="-1" x2={scalePx10Km} y2="8" stroke="#0e2a47" strokeWidth="1.5" />
                <text x="0" y="-5" fontSize="9" fontFamily="IBM Plex Mono, monospace" fill="#0e2a47">0</text>
                <text x={scalePx10Km / 2} y="-5" fontSize="9" fontFamily="IBM Plex Mono, monospace" fill="#0e2a47" textAnchor="middle">5</text>
                <text x={scalePx10Km} y="-5" fontSize="9" fontFamily="IBM Plex Mono, monospace" fill="#0e2a47" textAnchor="middle">10 km</text>
              </g>
            </svg>
          </div>

          <div className="px-5 py-3 border-t border-line bg-sand-50 flex flex-wrap items-center justify-between gap-2 text-[11px] text-ink-500">
            <span>Fuente cartográfica: Esquema simplificado de referencia administrativa (WGS84). Escala aproximada.</span>
            <span className="inline-flex items-center gap-1">
              <Compass className="w-3.5 h-3.5" aria-hidden="true" />
              Orientación: Norte arriba
            </span>
          </div>
        </div>

        {/* Panel lateral: capas, leyenda y detalle seleccionado */}
        <div className="xl:col-span-4 space-y-5">
          {/* Control de capas */}
          <div className="bg-surface border border-line rounded-md p-5">
            <div className="flex items-center gap-2 mb-3">
              <Layers className="w-4 h-4 text-petrol-700" aria-hidden="true" />
              <h3 className="text-sm font-semibold text-navy-900">Capas cartográficas</h3>
            </div>
            <div className="space-y-2.5">
              {MAP_DATA_LAYERS.map((layer) => (
                <label
                  key={layer.id}
                  className={`flex items-start gap-2.5 text-xs ${
                    layer.available ? 'cursor-pointer text-ink-900' : 'cursor-not-allowed text-ink-400'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={Boolean(layers[layer.id])}
                    disabled={!layer.available}
                    onChange={() => toggleLayer(layer.id, layer.available)}
                    className="mt-0.5 accent-navy-900"
                  />
                  <span>
                    <span className="font-medium block">{layer.label}</span>
                    <span className="text-[11px] text-ink-500 block mt-0.5">{layer.note}</span>
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Ficha emergente de elemento seleccionado */}
          <div className="bg-surface border border-line rounded-md p-5">
            <div className="flex items-center gap-2 mb-2">
              <MapPin className="w-4 h-4 text-petrol-700" aria-hidden="true" />
              <h3 className="text-sm font-semibold text-navy-900">Elemento seleccionado</h3>
            </div>
            {selectedPoint ? (
              <div className="space-y-2 text-[13px]">
                <p className="font-serif text-lg font-semibold text-navy-900">{selectedPoint.name}</p>
                <p className="text-xs text-petrol-700 font-medium">
                  {selectedPoint.category === 'ciudad' ? 'Referencia urbana contextual' : 'Referencia fronteriza contextual'}
                </p>
                <p className="text-ink-700 leading-relaxed">{selectedPoint.description}</p>
                <p className="font-mono text-[11px] text-ink-500 pt-2 border-t border-line tabular-nums">
                  Coord. ref.: {selectedPoint.lat.toFixed(4)}°N, {selectedPoint.lon.toFixed(4)}°E
                </p>
              </div>
            ) : selectedGov ? (
              <div className="space-y-2 text-[13px]">
                <p className="font-serif text-lg font-semibold text-navy-900">{selectedGov.name}</p>
                <p className="text-xs text-ink-500">{selectedGov.nameEn} · {selectedGov.areaApproxNote}</p>
                <p className="text-ink-700 leading-relaxed">{selectedGov.description}</p>
                <div className="bg-sand-50 border border-sand-200 rounded p-3 text-xs text-ink-700 mt-2">
                  <strong className="text-navy-900">Estado en Continuidad Educativa:</strong>{' '}
                  {selectedGov.projectStatus}
                </div>
              </div>
            ) : (
              <p className="text-xs text-ink-500">
                Seleccione una gobernación o referencia en el mapa para consultar su información contextual.
              </p>
            )}
          </div>

          {/* Leyenda */}
          <div className="bg-surface border border-line rounded-md p-5">
            <h3 className="text-sm font-semibold text-navy-900 mb-3">Leyenda</h3>
            <ul className="space-y-2 text-xs text-ink-700">
              <li className="flex items-center gap-2.5">
                <span className="w-4 h-3 bg-[#f7f5f0] border border-[#2d4c66] inline-block shrink-0" aria-hidden="true" />
                <span>Gobernación administrativa (referencia)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="w-4 h-3 bg-petrol-600 border border-navy-900 inline-block shrink-0" aria-hidden="true" />
                <span>Gobernación seleccionada</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-white border-2 border-navy-900 inline-block shrink-0 ml-0.5" aria-hidden="true" />
                <span>Referencia urbana general</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 bg-[#f9f0e6] border border-[#9a5216] inline-block shrink-0 ml-0.5" aria-hidden="true" />
                <span>Referencia fronteriza (cruce)</span>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
