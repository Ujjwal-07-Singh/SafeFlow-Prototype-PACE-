export type PacePage = 1 | 2 | 3 | 4 | 5 | 6 | 7;
export type Lang = 'en' | 'hi';
export type VenueId = 'metro' | 'concert' | 'temple';
export type ZoneStatus = 'safe' | 'rising' | 'critical';
export type GuardStatus = 'alerted' | 'en_route' | 'resolved';

export interface ZoneInfo {
  id: string;
  name: string;
  note: string;
  status: ZoneStatus;
  label: string;
  occupancyPct: number;
}

export interface VenueData {
  id: VenueId;
  tabLabel: string;
  title: string;
  crowd: string;
  crowdStatus: ZoneStatus;
  flow: string;
  flowStatus: ZoneStatus;
  openExit: string;
  backupExit: string;
  appCount: number;
  zones: [ZoneInfo, ZoneInfo, ZoneInfo];
}

export interface PathwayOption {
  id: string;
  gate: string;
  shortName: string;
  description: string;
  mode: string;
  status: ZoneStatus;
  statusLabel: string;
  walkExtra: string;
  recommended?: boolean;
  disabled?: boolean;
}

export interface IncidentEntry {
  id: string;
  time: string;
  text: string;
  tone: ZoneStatus | 'info';
}

export const GROUP_SIZES = [
  { id: '1 person', label: '1', count: 1 },
  { id: '2 people', label: '2', count: 2 },
  { id: '3–4 people', label: '3–4', count: 4 },
  { id: '5+ group', label: '5+', count: 6 },
] as const;

export const INITIAL_VENUES: Record<VenueId, VenueData> = {
  metro: {
    id: 'metro',
    tabLabel: 'Metro',
    title: 'Central Metro Station',
    crowd: 'Too Tight',
    crowdStatus: 'critical',
    flow: 'Slowing',
    flowStatus: 'rising',
    openExit: 'Exit B',
    backupExit: 'Exit C',
    appCount: 1240,
    zones: [
      { id: 'z1', name: 'Platform 2', note: 'Train just arrived', status: 'rising', label: 'Busy', occupancyPct: 74 },
      { id: 'z2', name: 'North Stairs', note: 'Send guard now', status: 'critical', label: 'Too Tight', occupancyPct: 93 },
      { id: 'z3', name: 'Exit B', note: 'Open & clear', status: 'safe', label: 'Safe', occupancyPct: 32 },
    ],
  },
  concert: {
    id: 'concert',
    tabLabel: 'Concert',
    title: 'Harbor Concert Arena',
    crowd: 'Too Tight',
    crowdStatus: 'critical',
    flow: 'Slowing',
    flowStatus: 'rising',
    openExit: 'West Gate',
    backupExit: 'North Gate',
    appCount: 3820,
    zones: [
      { id: 'z1', name: 'Main Pit', note: 'Crowd heading out', status: 'rising', label: 'Busy', occupancyPct: 78 },
      { id: 'z2', name: 'Main Stage Exit', note: 'Open barriers', status: 'critical', label: 'Too Tight', occupancyPct: 91 },
      { id: 'z3', name: 'West Gate', note: 'Open & clear', status: 'safe', label: 'Safe', occupancyPct: 29 },
    ],
  },
  temple: {
    id: 'temple',
    tabLabel: 'Temple',
    title: 'Eastgate Temple',
    crowd: 'Busy',
    crowdStatus: 'rising',
    flow: 'Slowing',
    flowStatus: 'rising',
    openExit: 'South Gate',
    backupExit: 'East Courtyard',
    appCount: 2150,
    zones: [
      { id: 'z1', name: 'Prayer Hall', note: 'Devotees gathering', status: 'rising', label: 'Busy', occupancyPct: 68 },
      { id: 'z2', name: 'Sanctum Hall', note: 'Pause entry queue', status: 'critical', label: 'Too Tight', occupancyPct: 87 },
      { id: 'z3', name: 'South Gate', note: 'Open & clear', status: 'safe', label: 'Safe', occupancyPct: 36 },
    ],
  },
};

export const PAGE_META: Record<PacePage, { title: string; shortLabel: string; backLabel?: string; backPage?: PacePage }> = {
  1: { title: 'Search & Start', shortLabel: 'Start' },
  2: { title: 'Live Crowd Check', shortLabel: 'Crowd Check', backLabel: 'Search', backPage: 1 },
  3: { title: 'Safe Entry & Exit', shortLabel: 'Pathways', backLabel: 'Status', backPage: 2 },
  4: { title: 'Safe Pathway Pass', shortLabel: 'Pass', backLabel: 'Pathways', backPage: 3 },
  5: { title: 'Staff Crowd Monitor', shortLabel: 'Monitor', backLabel: 'Pass', backPage: 4 },
  6: { title: 'Guard & Blocked Exit', shortLabel: 'Guard', backLabel: 'Monitor', backPage: 5 },
  7: { title: 'Public Sign & SMS', shortLabel: 'Sign & SMS', backLabel: 'Guard', backPage: 6 },
};
