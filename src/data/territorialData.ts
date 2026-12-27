/**
 * Cartografía contextual de referencia de la Franja de Gaza (WGS84 aproximado para visualización editorial).
 * IMPORTANTE: NO contiene ubicaciones de beneficiarios, escuelas, instalaciones educativas, rutas humanitarias
 * ni zonas declaradas seguras. Exclusivamente referencias geográficas administrativas generales.
 */

export interface GovernorateFeature {
  id: string;
  name: string;
  nameEn: string;
  areaApproxNote: string;
  description: string;
  projectStatus: string;
  /** Coordenadas [lon, lat] simplificadas de referencia geográfica general */
  polygon: [number, number][];
  labelPoint: [number, number];
}

export interface GeographicReferencePoint {
  id: string;
  name: string;
  category: 'ciudad' | 'cruce';
  lon: number;
  lat: number;
  description: string;
}

export const GAZA_BOUNDS = {
  minLon: 34.18,
  maxLon: 34.62,
  minLat: 31.18,
  maxLat: 31.64,
};

/** 5 Gobernaciones administrativas de la Franja de Gaza (límites contextuales de referencia general) */
export const GAZA_GOVERNORATES: GovernorateFeature[] = [
  {
    id: 'gov-north',
    name: 'Gaza Norte',
    nameEn: 'North Gaza',
    areaApproxNote: 'Referencia administrativa general (sin asignación de cupos)',
    description: 'Gobernación septentrional de la Franja de Gaza, limítrofe al norte y este con Israel y al oeste con el mar Mediterráneo.',
    projectStatus: 'Sin asignación territorial confirmada · Requiere diagnóstico local previo y condiciones de seguridad.',
    polygon: [
      [34.488, 31.595],
      [34.568, 31.545],
      [34.535, 31.500],
      [34.462, 31.525],
      [34.488, 31.595],
    ],
    labelPoint: [34.515, 31.545],
  },
  {
    id: 'gov-gaza',
    name: 'Gaza',
    nameEn: 'Gaza Governorate',
    areaApproxNote: 'Referencia administrativa general (sin asignación de cupos)',
    description: 'Gobernación centro-norte que incluye la ciudad de Gaza. Su delimitación sur sigue aproximadamente el corredor de Wadi Gaza.',
    projectStatus: 'Sin asignación territorial confirmada · Requiere diagnóstico local previo y condiciones de seguridad.',
    polygon: [
      [34.462, 31.525],
      [34.535, 31.500],
      [34.492, 31.430],
      [34.415, 31.455],
      [34.462, 31.525],
    ],
    labelPoint: [34.470, 31.478],
  },
  {
    id: 'gov-deir',
    name: 'Deir al-Balah',
    nameEn: 'Deir al-Balah (Middle Area)',
    areaApproxNote: 'Referencia administrativa general (sin asignación de cupos)',
    description: 'Gobernación central de la Franja de Gaza, entre Wadi Gaza al norte y el límite con Jan Yunis al sur.',
    projectStatus: 'Sin asignación territorial confirmada · Requiere diagnóstico local previo y condiciones de seguridad.',
    polygon: [
      [34.415, 31.455],
      [34.492, 31.430],
      [34.442, 31.368],
      [34.354, 31.398],
      [34.415, 31.455],
    ],
    labelPoint: [34.420, 31.412],
  },
  {
    id: 'gov-khan',
    name: 'Jan Yunis',
    nameEn: 'Khan Younis',
    areaApproxNote: 'Referencia administrativa general (sin asignación de cupos)',
    description: 'Gobernación ubicada en la mitad meridional de la Franja, entre Deir al-Balah y Rafah.',
    projectStatus: 'Sin asignación territorial confirmada · Requiere diagnóstico local previo y condiciones de seguridad.',
    polygon: [
      [34.354, 31.398],
      [34.442, 31.368],
      [34.392, 31.280],
      [34.324, 31.300],
      [34.286, 31.345],
      [34.354, 31.398],
    ],
    labelPoint: [34.360, 31.335],
  },
  {
    id: 'gov-rafah',
    name: 'Rafah',
    nameEn: 'Rafah',
    areaApproxNote: 'Referencia administrativa general (sin asignación de cupos)',
    description: 'Gobernación más meridional de la Franja de Gaza, con frontera terrestre hacia Egipto al suroeste.',
    projectStatus: 'Sin asignación territorial confirmada · Requiere diagnóstico local previo y condiciones de seguridad.',
    polygon: [
      [34.286, 31.345],
      [34.324, 31.300],
      [34.392, 31.280],
      [34.368, 31.218],
      [34.252, 31.288],
      [34.218, 31.318],
      [34.286, 31.345],
    ],
    labelPoint: [34.302, 31.282],
  },
];

export const REFERENCE_POINTS: GeographicReferencePoint[] = [
  {
    id: 'ref-gaza-city',
    name: 'Ciudad de Gaza',
    category: 'ciudad',
    lon: 34.4668,
    lat: 31.5017,
    description: 'Referencia urbana contextual. No indica ubicación de oficinas, escuelas ni beneficiarios.',
  },
  {
    id: 'ref-deir',
    name: 'Deir al-Balah',
    category: 'ciudad',
    lon: 34.3515,
    lat: 31.4183,
    description: 'Referencia urbana contextual. No indica ubicación de oficinas, escuelas ni beneficiarios.',
  },
  {
    id: 'ref-khan',
    name: 'Jan Yunis',
    category: 'ciudad',
    lon: 34.3063,
    lat: 31.3462,
    description: 'Referencia urbana contextual. No indica ubicación de oficinas, escuelas ni beneficiarios.',
  },
  {
    id: 'ref-rafah',
    name: 'Rafah',
    category: 'ciudad',
    lon: 34.2455,
    lat: 31.2969,
    description: 'Referencia urbana contextual. No indica ubicación de oficinas, escuelas ni beneficiarios.',
  },
  {
    id: 'ref-erez',
    name: 'Cruce Erez (Beit Hanoun)',
    category: 'cruce',
    lon: 34.5446,
    lat: 31.5582,
    description: 'Referencia fronteriza contextual norte (no representa estado operativo ni ruta recomendada).',
  },
  {
    id: 'ref-kerem',
    name: 'Cruce Kerem Shalom',
    category: 'cruce',
    lon: 34.2704,
    lat: 31.2205,
    description: 'Referencia fronteriza contextual sureste (no representa estado operativo ni ruta recomendada).',
  },
  {
    id: 'ref-rafah-crossing',
    name: 'Cruce de Rafah',
    category: 'cruce',
    lon: 34.2586,
    lat: 31.2485,
    description: 'Referencia fronteriza contextual con Egipto (no representa estado operativo ni ruta recomendada).',
  },
];

export const MAP_DATA_LAYERS = [
  {
    id: 'governorates',
    label: 'Gobernaciones (límites contextuales)',
    available: true,
    note: 'División administrativa general de 5 gobernaciones.',
  },
  {
    id: 'cities',
    label: 'Referencias urbanas generales',
    available: true,
    note: 'Únicamente cabeceras de referencia geográfica.',
  },
  {
    id: 'crossings',
    label: 'Referencias fronterizas (cruces)',
    available: true,
    note: 'Ubicación geográfica general; no indica apertura ni tránsito.',
  },
  {
    id: 'graticule',
    label: 'Cuadrícula geográfica (lat/lon)',
    available: true,
    note: 'Coordenadas aproximadas WGS84.',
  },
  {
    id: 'projectAreas',
    label: 'Áreas de intervención del proyecto',
    available: false,
    note: 'Pendiente de levantamiento: el ABP 2 prohíbe fijar localidades sin diagnóstico previo y seguridad verificada.',
  },
];
