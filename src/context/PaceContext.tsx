import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import {
  PacePage,
  Lang,
  VenueId,
  GuardStatus,
  IncidentEntry,
  INITIAL_VENUES,
  VenueData,
  PathwayOption,
  GROUP_SIZES,
} from '../types/pace';

interface PaceContextValue {
  page: PacePage;
  setPage: (p: PacePage) => void;
  lang: Lang;
  setLang: (l: Lang) => void;
  phone: string;
  setPhone: (v: string) => void;
  groupSize: string;
  setGroupSize: (v: string) => void;
  searchedPlace: string;
  setSearchedPlace: (v: string) => void;
  selectedGate: string;
  selectedMode: string;
  choosePathway: (gate: string, mode: string) => void;
  passCode: string;
  gateRerouted: boolean;
  simulateGateBusy: () => void;
  resetGateReroute: () => void;
  registerVisitor: (place: string, phone: string, group: string) => void;
  venueId: VenueId;
  setVenueId: (id: VenueId) => void;
  currentVenue: VenueData;
  pathways: PathwayOption[];
  guardStatus: GuardStatus;
  exitBBlocked: boolean;
  activeExit: 'Exit B' | 'Backup Exit C';
  confirmGuardGoing: () => void;
  triggerExitBBlocked: () => void;
  switchToBackupExitC: () => void;
  markAreaSafe: () => void;
  resetGuardSimulation: () => void;
  registeredCount: number;
  incidentLog: IncidentEntry[];
  visitorToast: string | null;
  clearVisitorToast: () => void;
}

const PaceContext = createContext<PaceContextValue | null>(null);

function nowTimeLabel() {
  const d = new Date();
  return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function safeRead(key: string, fallback: string): string {
  try {
    return window.localStorage.getItem(key) || fallback;
  } catch {
    return fallback;
  }
}

function safeWrite(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // ignore storage quota errors
  }
}

export function PaceProvider({ children }: { children: ReactNode }) {
  const [page, setPageState] = useState<PacePage>(1);
  const [lang, setLangState] = useState<Lang>(() => (safeRead('pace_lang', 'en') === 'hi' ? 'hi' : 'en'));
  const [phone, setPhoneState] = useState<string>(() => safeRead('pace_user_phone', ''));
  const [groupSize, setGroupSizeState] = useState<string>(() => safeRead('pace_group_size', '1 person'));
  const [searchedPlace, setSearchedPlaceState] = useState<string>(() => safeRead('pace_search_place', 'City Square'));
  const [selectedGate, setSelectedGate] = useState<string>('East Side Entry (Gate B)');
  const [selectedMode, setSelectedMode] = useState<string>('Urgent Route');
  const [passCode, setPassCode] = useState<string>('#PACE-418');
  const [gateRerouted, setGateRerouted] = useState<boolean>(false);
  const [venueId, setVenueId] = useState<VenueId>('metro');
  const [guardStatus, setGuardStatus] = useState<GuardStatus>('alerted');
  const [exitBBlocked, setExitBBlocked] = useState<boolean>(false);
  const [activeExit, setActiveExit] = useState<'Exit B' | 'Backup Exit C'>('Exit B');
  const [registeredCount, setRegisteredCount] = useState<number>(0);
  const [visitorToast, setVisitorToast] = useState<string | null>(null);
  const [incidentLog, setIncidentLog] = useState<IncidentEntry[]>([
    {
      id: 'init-1',
      time: nowTimeLabel(),
      text: 'North Stairs crossed 90% crowd threshold. Guard 04 alerted.',
      tone: 'critical',
    },
    {
      id: 'init-2',
      time: nowTimeLabel(),
      text: 'Auto-split routing active via East Side Entry (Gate B).',
      tone: 'safe',
    },
  ]);

  const appendLog = useCallback((text: string, tone: IncidentEntry['tone']) => {
    setIncidentLog((prev) => [
      { id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, time: nowTimeLabel(), text, tone },
      ...prev.slice(0, 7),
    ]);
  }, []);

  const setPage = useCallback((p: PacePage) => {
    setPageState(p);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    safeWrite('pace_lang', l);
  }, []);

  const setPhone = useCallback((v: string) => {
    setPhoneState(v);
    safeWrite('pace_user_phone', v);
  }, []);

  const setGroupSize = useCallback((v: string) => {
    setGroupSizeState(v);
    safeWrite('pace_group_size', v);
  }, []);

  const setSearchedPlace = useCallback((v: string) => {
    setSearchedPlaceState(v);
    safeWrite('pace_search_place', v);
  }, []);

  const registerVisitor = useCallback((placeInput: string, phoneInput: string, groupInput: string) => {
    const cleanPlace = placeInput.trim() || 'City Square';
    const cleanPhone = phoneInput.trim();
    const grp = GROUP_SIZES.find((g) => g.id === groupInput);
    const added = grp ? grp.count : 1;
    setSearchedPlaceState(cleanPlace);
    setPhoneState(cleanPhone);
    setGroupSizeState(groupInput);
    safeWrite('pace_search_place', cleanPlace);
    if (cleanPhone) safeWrite('pace_user_phone', cleanPhone);
    safeWrite('pace_group_size', groupInput);
    setRegisteredCount((c) => c + added);
    setPassCode(`#PACE-${418 + added + registeredCount}`);
    setGateRerouted(false);
    appendLog(`Registered ${groupInput} heading to ${cleanPlace}.`, 'info');
    setPage(2);
  }, [appendLog, registeredCount, setPage]);

  const choosePathway = useCallback((gate: string, mode: string) => {
    setSelectedGate(gate);
    setSelectedMode(mode);
    setGateRerouted(false);
    appendLog(`Assigned pass ${passCode} to ${gate} (${mode}).`, 'safe');
    setPage(4);
  }, [appendLog, passCode, setPage]);

  const simulateGateBusy = useCallback(() => {
    setGateRerouted(true);
    setSelectedGate('North Walkway (Gate C)');
    setSelectedMode('Calm Backup');
    appendLog('Gate B reported crowded. Pass rerouted to North Walkway (Gate C).', 'rising');
  }, [appendLog]);

  const resetGateReroute = useCallback(() => {
    setGateRerouted(false);
    setSelectedGate('East Side Entry (Gate B)');
    setSelectedMode('Urgent Route');
  }, []);

  const confirmGuardGoing = useCallback(() => {
    setGuardStatus('en_route');
    setVisitorToast('Control room knows Guard 04 is on the way.');
    appendLog('Guard 04 confirmed en route to North Stairs.', 'rising');
  }, [appendLog]);

  const triggerExitBBlocked = useCallback(() => {
    setExitBBlocked(true);
    setVisitorToast('Exit B reported blocked! Ready to switch everyone to Backup Exit C.');
    appendLog('Blocked exit alert triggered at Exit B.', 'critical');
  }, [appendLog]);

  const switchToBackupExitC = useCallback(() => {
    setActiveExit('Backup Exit C');
    setExitBBlocked(false);
    setSelectedGate('North Walkway (Gate C)');
    setSelectedMode('Calm Backup');
    setGateRerouted(true);
    setVisitorToast('All signs and guards switched to Backup Exit C.');
    appendLog('All overhead signs, SMS alerts, and passes switched to Backup Exit C.', 'safe');
  }, [appendLog]);

  const markAreaSafe = useCallback(() => {
    setGuardStatus('resolved');
    setExitBBlocked(false);
    setVisitorToast('Area marked safe. Crowd is moving normally.');
    appendLog('Guard 04 marked North Stairs safe. Normal flow restored.', 'safe');
  }, [appendLog]);

  const resetGuardSimulation = useCallback(() => {
    setGuardStatus('alerted');
    setExitBBlocked(false);
    setActiveExit('Exit B');
    setVisitorToast(null);
    appendLog('Simulation reset to active crowd alert at North Stairs.', 'info');
  }, [appendLog]);

  const clearVisitorToast = useCallback(() => setVisitorToast(null), []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // Derive live venue data synced with guard & blocked exit state
  const baseVenue = INITIAL_VENUES[venueId];
  const currentVenue: VenueData = {
    ...baseVenue,
    appCount: baseVenue.appCount + registeredCount,
    openExit: venueId === 'metro' ? (activeExit === 'Backup Exit C' ? 'Exit C' : 'Exit B') : baseVenue.openExit,
    crowd: venueId === 'metro' && guardStatus === 'resolved' ? 'Safe' : baseVenue.crowd,
    crowdStatus: venueId === 'metro' && guardStatus === 'resolved' ? 'safe' : baseVenue.crowdStatus,
    flow: venueId === 'metro' && guardStatus === 'resolved' ? 'Steady' : baseVenue.flow,
    flowStatus: venueId === 'metro' && guardStatus === 'resolved' ? 'safe' : baseVenue.flowStatus,
    zones: baseVenue.zones.map((z, idx) => {
      if (venueId !== 'metro') return z;
      if (idx === 1 && guardStatus === 'resolved') {
        return { ...z, note: 'Moving normally', status: 'safe', label: 'Safe', occupancyPct: 38 };
      }
      if (idx === 1 && guardStatus === 'en_route') {
        return { ...z, note: 'Guard 04 on the way', status: 'rising', label: 'Clearing', occupancyPct: 79 };
      }
      if (idx === 2 && exitBBlocked) {
        return { ...z, name: 'Exit B', note: 'Blocked · Reroute active', status: 'critical', label: 'Blocked', occupancyPct: 98 };
      }
      if (idx === 2 && activeExit === 'Backup Exit C') {
        return { ...z, name: 'Backup Exit C', note: 'Open & clear (active)', status: 'safe', label: 'Safe', occupancyPct: 34 };
      }
      return z;
    }) as [typeof baseVenue.zones[0], typeof baseVenue.zones[1], typeof baseVenue.zones[2]],
  };

  // Derive live pathways synced with reroute / blocked exit state
  const gateBClosed = exitBBlocked || activeExit === 'Backup Exit C';
  const pathways: PathwayOption[] = [
    {
      id: 'main',
      gate: 'Main Gate & Center Road',
      shortName: 'Main Gate',
      description: 'Too crowded · Closed to prevent rush',
      mode: 'Closed',
      status: 'critical',
      statusLabel: 'Avoid · Full',
      walkExtra: 'Closed',
      disabled: true,
    },
    {
      id: 'east-b',
      gate: 'East Side Entry (Gate B)',
      shortName: 'Gate B',
      description: gateBClosed
        ? 'Blocked or redirected · Use North Walkway (Gate C)'
        : 'Clear path · +4 min walk · Best if urgent',
      mode: 'Urgent Route',
      status: gateBClosed ? 'critical' : 'safe',
      statusLabel: gateBClosed ? 'Avoid · Blocked' : 'Safe · Open',
      walkExtra: '+4 min',
      recommended: !gateBClosed,
      disabled: gateBClosed,
    },
    {
      id: 'north-c',
      gate: 'North Walkway (Gate C)',
      shortName: 'Gate C',
      description: gateBClosed
        ? 'Primary backup exit · +6 min walk · Clear & open'
        : 'Light crowd · +6 min walk · Safe exit & entry',
      mode: gateBClosed ? 'Backup Route' : 'Calm Route',
      status: 'safe',
      statusLabel: 'Open · Calm',
      walkExtra: '+6 min',
      recommended: gateBClosed,
    },
    {
      id: 'south-d',
      gate: 'South Side Exit D',
      shortName: 'Exit D',
      description: 'Steady flow · Getting busy',
      mode: 'Alternate Route',
      status: 'rising',
      statusLabel: 'Busy · Open',
      walkExtra: '+5 min',
    },
  ];

  return (
    <PaceContext.Provider
      value={{
        page,
        setPage,
        lang,
        setLang,
        phone,
        setPhone,
        groupSize,
        setGroupSize,
        searchedPlace,
        setSearchedPlace,
        selectedGate,
        selectedMode,
        choosePathway,
        passCode,
        gateRerouted,
        simulateGateBusy,
        resetGateReroute,
        registerVisitor,
        venueId,
        setVenueId,
        currentVenue,
        pathways,
        guardStatus,
        exitBBlocked,
        activeExit,
        confirmGuardGoing,
        triggerExitBBlocked,
        switchToBackupExitC,
        markAreaSafe,
        resetGuardSimulation,
        registeredCount,
        incidentLog,
        visitorToast,
        clearVisitorToast,
      }}
    >
      {children}
    </PaceContext.Provider>
  );
}

export function usePace() {
  const ctx = useContext(PaceContext);
  if (!ctx) throw new Error('usePace must be used within PaceProvider');
  return ctx;
}
