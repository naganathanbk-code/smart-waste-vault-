
export type WasteType = 'wet' | 'dry';

export interface VaultLocation {
  lat: number;
  lng: number;
}

export interface WasteVault {
  id: string;
  name: string;
  location: VaultLocation;
  currentFillLevel: number;
  wasteType: WasteType;
  lastEmptied: string;
  status: 'empty' | 'moderate' | 'critical';
}

export interface CollectionLog {
  id: string;
  vaultId: string;
  vaultName: string;
  collectedAt: string;
  fillLevelAtCollection: number;
  collectorName: string;
}

export const MOCK_VAULTS: WasteVault[] = [
  {
    id: 'v1',
    name: 'Meenakshi Temple South Gate',
    location: { lat: 9.9195, lng: 78.1194 },
    currentFillLevel: 88,
    wasteType: 'wet',
    lastEmptied: '2024-05-20T08:00:00',
    status: 'critical',
  },
  {
    id: 'v2',
    name: 'Mattuthavani Bus Stand',
    location: { lat: 9.9252, lng: 78.1633 },
    currentFillLevel: 45,
    wasteType: 'dry',
    lastEmptied: '2024-05-21T10:30:00',
    status: 'moderate',
  },
  {
    id: 'v3',
    name: 'Periyar Bus Stand',
    location: { lat: 9.9178, lng: 78.1147 },
    currentFillLevel: 92,
    wasteType: 'wet',
    lastEmptied: '2024-05-20T14:00:00',
    status: 'critical',
  },
  {
    id: 'v4',
    name: 'Goripalayam Junction',
    location: { lat: 9.9324, lng: 78.1278 },
    currentFillLevel: 12,
    wasteType: 'dry',
    lastEmptied: '2024-05-22T07:15:00',
    status: 'empty',
  },
  {
    id: 'v5',
    name: 'Gandhi Memorial Museum',
    location: { lat: 9.9298, lng: 78.1365 },
    currentFillLevel: 32,
    wasteType: 'wet',
    lastEmptied: '2024-05-21T16:45:00',
    status: 'moderate',
  },
  {
    id: 'v6',
    name: 'Eco Park - Rajaji Park',
    location: { lat: 9.9212, lng: 78.1398 },
    currentFillLevel: 58,
    wasteType: 'dry',
    lastEmptied: '2024-05-21T09:00:00',
    status: 'moderate',
  }
];

export const MOCK_LOGS: CollectionLog[] = [
  {
    id: 'l1',
    vaultId: 'v1',
    vaultName: 'Meenakshi Temple South Gate',
    collectedAt: '2024-05-20T08:00:00',
    fillLevelAtCollection: 95,
    collectorName: 'Ravi Kumar',
  },
  {
    id: 'l2',
    vaultId: 'v3',
    vaultName: 'Periyar Bus Stand',
    collectedAt: '2024-05-20T14:00:00',
    fillLevelAtCollection: 90,
    collectorName: 'Anand S.',
  }
];
