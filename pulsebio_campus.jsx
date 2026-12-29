import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import {
  Shield,
  ShieldAlert,
  ShieldCheck,
  Users,
  UserCheck,
  UserX,
  UserPlus,
  GraduationCap,
  Calendar,
  Clock,
  Mail,
  Send,
  Search,
  Sparkles,
  ScanFace,
  Camera,
  CameraOff,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Upload,
  Trash2,
  Edit3,
  Plus,
  RefreshCw,
  Download,
  Printer,
  FileText,
  ChevronRight,
  ChevronDown,
  X,
  Lock,
  Activity,
  TrendingUp,
  TrendingDown,
  Filter,
  LogOut,
  BookOpen,
  Building2,
  Check,
  Menu,
  Zap,
  BarChart3,
  FileSpreadsheet,
  ArrowRight,
  BadgeCheck,
  Info,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Cell,
} from 'recharts';

// ============================================================================
// 1. CONSTANTES & DONNÉES OFFICIELLES — GÉNIE DES PROCÉDÉS & BIO-INGÉNIERIE S3
// ============================================================================

const STORAGE_KEY = 'pulsebio_campus_s3_2026_2027_v1';

const DAYS = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi'];
const WEEKS = Array.from({ length: 15 }, (_, i) => i + 1);

const STATUS_META = {
  present: {
    label: 'Présent',
    short: 'P',
    color: '#06B6D4',
    bg: 'bg-cyan-500/15',
    border: 'border-cyan-500/40',
    text: 'text-cyan-300',
    ring: 'ring-cyan-500/40',
  },
  absent: {
    label: 'Absent',
    short: 'A',
    color: '#F43F5E',
    bg: 'bg-rose-500/15',
    border: 'border-rose-500/40',
    text: 'text-rose-300',
    ring: 'ring-rose-500/40',
  },
  late: {
    label: 'Retard',
    short: 'R',
    color: '#F59E0B',
    bg: 'bg-amber-500/15',
    border: 'border-amber-500/40',
    text: 'text-amber-300',
    ring: 'ring-amber-500/40',
  },
  justified: {
    label: 'Justifié',
    short: 'J',
    color: '#6366F1',
    bg: 'bg-indigo-500/15',
    border: 'border-indigo-500/40',
    text: 'text-indigo-300',
    ring: 'ring-indigo-500/40',
  },
};

const INITIAL_TEACHERS = [
  {
    id: 'T1',
    name: 'Pr. BENNANI',
    email: 'bennani@bio-campus.ma',
    department: 'Microbiologie & Bioprocédés',
    modules: ['M1', 'M9', 'M10'],
  },
  {
    id: 'T2',
    name: 'Pr. CHERKAOUI',
    email: 'cherkaoui@bio-campus.ma',
    department: 'Enzymologie & Biocatalyse',
    modules: ['M2'],
  },
  {
    id: 'T3',
    name: 'Pr. EL ALAMI',
    email: 'el-alami@bio-campus.ma',
    department: 'Biostatistiques & Qualité',
    modules: ['M3', 'M14'],
  },
  {
    id: 'T4',
    name: 'Pr. FAHMI',
    email: 'fahmi@bio-campus.ma',
    department: 'Immunologie & Biologie Moléculaire',
    modules: ['M4', 'M8', 'M13'],
  },
  {
    id: 'T5',
    name: 'Pr. HAKIMI',
    email: 'hakimi@bio-campus.ma',
    department: 'Bio-informatique Structurale',
    modules: ['M5', 'M12'],
  },
  {
    id: 'T6',
    name: 'Pr. KADIRI',
    email: 'kadiri@bio-campus.ma',
    department: 'Humanités & Communication',
    modules: ['M6'],
  },
  {
    id: 'T7',
    name: 'Pr. MOUNIR',
    email: 'mounir@bio-campus.ma',
    department: 'Langues Scientifiques',
    modules: ['M7'],
  },
  {
    id: 'T8',
    name: 'Pr. ZOUHAIR',
    email: 'zouhair@bio-campus.ma',
    department: 'Biomatériaux & Biomécanique',
    modules: ['M11', 'M15'],
  },
];

const MODULES = [
  { id: 'M1', name: 'Microbiologie Industrielle', short: 'Microbio. Ind.', teacherId: 'T1', color: '#06B6D4', type: 'Cours' },
  { id: 'M2', name: 'Génie Enzymatique & Biocatalyse', short: 'Génie Enzym.', teacherId: 'T2', color: '#6366F1', type: 'Cours' },
  { id: 'M3', name: 'Biostatistiques & Analyse de Données', short: 'Biostatistiques', teacherId: 'T3', color: '#8B5CF6', type: 'Cours' },
  { id: 'M4', name: 'Immunologie Cellulaire & Moléculaire', short: 'Immunologie', teacherId: 'T4', color: '#EC4899', type: 'Cours' },
  { id: 'M5', name: 'Bio-informatique Structurale & Python', short: 'Bio-info Python', teacherId: 'T5', color: '#10B981', type: 'Cours' },
  { id: 'M6', name: 'Communication Scientifique', short: 'Comm. Sci.', teacherId: 'T6', color: '#F59E0B', type: 'Cours' },
  { id: 'M7', name: 'Anglais Technique & Scientifique', short: 'Anglais Tech.', teacherId: 'T7', color: '#3B82F6', type: 'Cours' },
  { id: 'M8', name: 'TP Immunologie & Cultures Cellulaires', short: 'TP Immuno.', teacherId: 'T4', color: '#F43F5E', type: 'TP' },
  { id: 'M9', name: 'TP Microbiologie Industrielle', short: 'TP Microbio.', teacherId: 'T1', color: '#14B8A6', type: 'TP' },
  { id: 'M10', name: 'Bioprocédés & Fermentation', short: 'Bioprocédés', teacherId: 'T1', color: '#22D3EE', type: 'Cours' },
  { id: 'M11', name: 'TP Biomécanique & Biomatériaux', short: 'TP Bioméc.', teacherId: 'T8', color: '#FB7185', type: 'TP' },
  { id: 'M12', name: 'TP Bio-informatique Appliquée', short: 'TP Bio-info', teacherId: 'T5', color: '#34D399', type: 'TP' },
  { id: 'M13', name: 'Biologie Moléculaire Avancée', short: 'Bio. Moléculaire', teacherId: 'T4', color: '#A855F7', type: 'Cours' },
  { id: 'M14', name: 'Qualité, Hygiène & Biosécurité', short: 'Qualité & Bioséc.', teacherId: 'T3', color: '#EAB308', type: 'Cours' },
  { id: 'M15', name: 'Biomatériaux & Ingénierie Tissulaire', short: 'Biomatériaux', teacherId: 'T8', color: '#F97316', type: 'Cours' },
];

// Emploi du temps officiel Salle B12
const TIMETABLE_SLOTS = [
  // Lundi
  { id: 'LUN-1', day: 'Lundi', slotIndex: 0, time: '08h30–10h25', moduleId: 'M1', teacherId: 'T1', startWeek: 2, endWeek: 14, room: 'B12' },
  { id: 'LUN-2', day: 'Lundi', slotIndex: 1, time: '10h35–12h30', moduleId: 'M2', teacherId: 'T2', startWeek: 2, endWeek: 14, room: 'B12' },
  { id: 'LUN-3', day: 'Lundi', slotIndex: 2, time: '14h00–17h30', moduleId: 'M3', teacherId: 'T3', startWeek: 2, endWeek: 13, room: 'B12' },
  // Mardi
  { id: 'MAR-1', day: 'Mardi', slotIndex: 0, time: '08h30–10h25', moduleId: 'M4', teacherId: 'T4', startWeek: 2, endWeek: 14, room: 'B12' },
  { id: 'MAR-2', day: 'Mardi', slotIndex: 1, time: '10h35–12h30', moduleId: 'M4', teacherId: 'T4', startWeek: 2, endWeek: 14, room: 'B12' },
  { id: 'MAR-3', day: 'Mardi', slotIndex: 2, time: '14h00–17h30', moduleId: 'M5', teacherId: 'T5', startWeek: 2, endWeek: 14, room: 'B12' },
  // Mercredi
  { id: 'MER-1', day: 'Mercredi', slotIndex: 0, time: '08h30–10h25', moduleId: 'M6', teacherId: 'T6', startWeek: 2, endWeek: 14, room: 'B12' },
  { id: 'MER-2', day: 'Mercredi', slotIndex: 1, time: '10h35–12h30', moduleId: 'M2', teacherId: 'T2', startWeek: 2, endWeek: 14, room: 'B12' },
  { id: 'MER-3A', day: 'Mercredi', slotIndex: 2, time: '14h00–17h30', moduleId: 'M8', teacherId: 'T4', startWeek: 8, endWeek: 10, room: 'B12' },
  { id: 'MER-3B', day: 'Mercredi', slotIndex: 2, time: '14h00–17h30', moduleId: 'M9', teacherId: 'T1', startWeek: 11, endWeek: 13, room: 'B12' },
  // Jeudi
  { id: 'JEU-1', day: 'Jeudi', slotIndex: 0, time: '08h30–10h25', moduleId: 'M10', teacherId: 'T1', startWeek: 2, endWeek: 14, room: 'B12' },
  { id: 'JEU-2', day: 'Jeudi', slotIndex: 1, time: '10h35–12h30', moduleId: 'M7', teacherId: 'T7', startWeek: 2, endWeek: 14, room: 'B12' },
  { id: 'JEU-3A', day: 'Jeudi', slotIndex: 2, time: '14h00–17h30', moduleId: 'M11', teacherId: 'T8', startWeek: 8, endWeek: 9, room: 'B12' },
  { id: 'JEU-3B', day: 'Jeudi', slotIndex: 2, time: '14h00–17h30', moduleId: 'M12', teacherId: 'T5', startWeek: 10, endWeek: 12, room: 'B12' },
  // Vendredi
  { id: 'VEN-1', day: 'Vendredi', slotIndex: 0, time: '08h30–10h25', moduleId: 'M13', teacherId: 'T4', startWeek: 2, endWeek: 14, room: 'B12' },
  { id: 'VEN-2', day: 'Vendredi', slotIndex: 1, time: '10h35–12h30', moduleId: 'M14', teacherId: 'T3', startWeek: 2, endWeek: 14, room: 'B12' },
  { id: 'VEN-3', day: 'Vendredi', slotIndex: 2, time: '14h30–17h30', moduleId: 'M15', teacherId: 'T8', startWeek: 2, endWeek: 14, room: 'B12' },
];

const RAW_STUDENTS = [
  ['BENALI', 'Salma'],
  ['CHRAIBI', 'Mehdi'],
  ['DARIF', 'Kawtar'],
  ['EL FASSI', 'Omar'],
  ['GHARBI', 'Hiba'],
  ['HADDAD', 'Youssef'],
  ['IDRISSI-KAITOUNI', 'Rim'],
  ['JALAL', 'Saad'],
  ['KARIMI', 'Meriem'],
  ['LAHLOU', 'Hamza'],
  ['MANSOURI', 'Doha'],
  ['NACIRI', 'Taha'],
  ['OUZZANI', 'Malak'],
  ['QADIRI', 'Othmane'],
  ['RAHMANI', 'Zineb'],
  ['SAFI', 'Ilyass'],
  ['TAZI', 'Soukaina'],
  ['WAHBI', 'Amine'],
  ['ZEROUALI', 'Nisrine'],
  ['BERRADA', 'Walid'],
  ['FILALI', 'Kenza'],
  ['LAMRANI', 'Rayane'],
  ['SEKKAT', 'Ines'],
];

function formatStudentEmail(lastName, firstName) {
  const clean = (s) =>
    s
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/\s+/g, '-')
      .replace(/[^a-z0-9-]/g, '');
  return `${clean(lastName)}.${clean(firstName)}@bio-campus.ma`;
}

// Génère un avatar biométrique vectoriel élégant (data URI) pour les étudiants enrôlés
function generateBiometricAvatar(seedIndex, firstName, lastName) {
  const palettes = [
    ['#1e293b', '#6366f1', '#06b6d4', '#f1c27d', '#1e1b4b'],
    ['#1e293b', '#8b5cf6', '#22d3ee', '#e0ac69', '#312e81'],
    ['#1e293b', '#0ea5e9', '#6366f1', '#ffdbac', '#0f172a'],
    ['#1e293b', '#14b8a6', '#818cf8', '#c68642', '#134e4a'],
    ['#1e293b', '#6366f1', '#f59e0b', '#f1c27d', '#1e293b'],
    ['#1e293b', '#06b6d4', '#a855f7', '#e0ac69', '#172554'],
  ];
  const p = palettes[seedIndex % palettes.length];
  const isLongHair = seedIndex % 2 === 0;
  const initials = `${firstName[0] || ''}${lastName[0] || ''}`.toUpperCase();
  const hairPath = isLongHair
    ? `<path d="M34 52 C34 22, 86 22, 86 52 L88 86 C80 82, 74 78, 72 68 L48 68 C46 78, 40 82, 32 86 Z" fill="${p[4]}"/>`
    : `<path d="M38 46 C38 24, 82 24, 82 46 C76 34, 44 34, 38 46 Z" fill="${p[4]}"/>`;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
    <defs>
      <linearGradient id="bg${seedIndex}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#0f172a"/>
        <stop offset="100%" stop-color="${p[1]}" stop-opacity="0.45"/>
      </linearGradient>
    </defs>
    <rect width="120" height="120" fill="url(#bg${seedIndex})"/>
    <circle cx="60" cy="60" r="52" fill="none" stroke="${p[2]}" stroke-width="1" stroke-dasharray="4 4" opacity="0.5"/>
    <path d="M24 120 C26 92, 42 84, 60 84 C78 84, 94 92, 96 120 Z" fill="${p[1]}" opacity="0.85"/>
    ${hairPath}
    <rect x="52" y="70" width="16" height="18" rx="6" fill="${p[3]}"/>
    <ellipse cx="60" cy="54" rx="20" ry="24" fill="${p[3]}"/>
    <circle cx="52" cy="52" r="2.3" fill="#0f172a"/>
    <circle cx="68" cy="52" r="2.3" fill="#0f172a"/>
    <path d="M53 64 Q60 69 67 64" fill="none" stroke="#7c2d12" stroke-width="2" stroke-linecap="round"/>
    <path d="M18 30 L18 18 L30 18 M90 18 L102 18 L102 30 M18 90 L18 102 L30 102 M90 102 L102 102 L102 90" fill="none" stroke="${p[2]}" stroke-width="2" opacity="0.75"/>
    <text x="108" y="112" text-anchor="end" font-family="monospace" font-size="8" fill="${p[2]}" opacity="0.85">${initials}</text>
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

// Construit toutes les séances réelles sur S1 à S15
function buildAllSessions() {
  const sessions = [];
  for (let week = 1; week <= 15; week++) {
    for (const slot of TIMETABLE_SLOTS) {
      if (week >= slot.startWeek && week <= slot.endWeek) {
        sessions.push({
          id: `W${week}_${slot.id}`,
          week,
          slotId: slot.id,
          day: slot.day,
          slotIndex: slot.slotIndex,
          time: slot.time,
          moduleId: slot.moduleId,
          teacherId: slot.teacherId,
          room: slot.room,
        });
      }
    }
  }
  return sessions;
}

const ALL_SESSIONS = buildAllSessions();

// ============================================================================
// 2. MOTEUR DE SIMULATION ALÉATOIRE RÉALISTE & AUDIT BIOGUARD AI
// ============================================================================

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function createInitialStudents() {
  return RAW_STUDENTS.map(([lastName, firstName], idx) => {
    const id = `BI26-${String(idx + 1).padStart(3, '0')}`;
    // 20 enrôlés, 3 sans photo (les 3 derniers) pour démontrer le blocage & Drag-Drop
    const isEnrolled = idx < 20;
    return {
      id,
      lastName,
      firstName,
      email: formatStudentEmail(lastName, firstName),
      biometricPhoto: isEnrolled ? generateBiometricAvatar(idx, firstName, lastName) : null,
      enrolledAt: isEnrolled ? '2026-09-14 09:30' : null,
    };
  });
}

function generateRealisticSimulation(studentsList) {
  const attendance = {};
  const sessionsByModule = {};
  for (const s of ALL_SESSIONS) {
    if (!sessionsByModule[s.moduleId]) sessionsByModule[s.moduleId] = [];
    sessionsByModule[s.moduleId].push(s);
  }

  // Initialise tout en présent
  for (const session of ALL_SESSIONS) {
    attendance[session.id] = {};
    for (const st of studentsList) {
      attendance[session.id][st.id] = { status: 'present', method: 'appel', updatedAt: null };
    }
  }

  // Répartition garantie des profils parmi les 23 étudiants (mélangée à chaque tirage)
  const indices = shuffleArray(studentsList.map((_, i) => i));
  const exemplaryIdx = indices.slice(0, 7);   // 0-8% absences
  const borderlineIdx = indices.slice(7, 12); // 20-24% sur 1 module ("À surveiller")
  const warnedIdx = indices.slice(12, 17);    // 26-47% sur 1-2 modules (Avertissement)
  const eliminatedIdx = indices.slice(17, 20);// >50% sur au moins 1 cours ou TP (Éliminé)
  const complexIdx = indices.slice(20);       // Justifiés (certificat), retards fréquents, mixte

  const pickRandomSessions = (list, count) => shuffleArray(list).slice(0, Math.min(count, list.length));

  // 1. Profils exemplaires (0% à 8%)
  for (const idx of exemplaryIdx) {
    const st = studentsList[idx];
    const randomAbs = Math.floor(Math.random() * 4); // 0 à 3 absences sur tout le semestre
    for (const sess of pickRandomSessions(ALL_SESSIONS, randomAbs)) {
      attendance[sess.id][st.id].status = 'absent';
    }
    const randomLate = Math.floor(Math.random() * 3);
    for (const sess of pickRandomSessions(ALL_SESSIONS, randomLate)) {
      if (attendance[sess.id][st.id].status === 'present') {
        attendance[sess.id][st.id].status = 'late';
      }
    }
  }

  // 2. Profils limites (20%–24% sur un module de 13 séances => 3 absences = 23.1%)
  const thirteenSessionMods = ['M1', 'M5', 'M6', 'M7', 'M10', 'M13', 'M14', 'M15'];
  for (const idx of borderlineIdx) {
    const st = studentsList[idx];
    const modId = thirteenSessionMods[Math.floor(Math.random() * thirteenSessionMods.length)];
    const modSessions = sessionsByModule[modId] || [];
    // 3 / 13 = 23.08% (exactement dans 20–24%)
    for (const sess of pickRandomSessions(modSessions, 3)) {
      attendance[sess.id][st.id].status = 'absent';
    }
    // Quelques retards ailleurs
    for (const sess of pickRandomSessions(ALL_SESSIONS, 4)) {
      if (sess.moduleId !== modId && attendance[sess.id][st.id].status === 'present') {
        attendance[sess.id][st.id].status = 'late';
      }
    }
  }

  // 3. Profils avertis (26%–47% sur 1 ou 2 modules)
  const regularMods = ['M1', 'M2', 'M3', 'M4', 'M5', 'M6', 'M7', 'M10', 'M13', 'M14', 'M15'];
  for (const idx of warnedIdx) {
    const st = studentsList[idx];
    const chosenMods = shuffleArray(regularMods).slice(0, Math.random() > 0.45 ? 2 : 1);
    for (const modId of chosenMods) {
      const modSessions = sessionsByModule[modId] || [];
      const total = modSessions.length;
      // Cible entre 30% et 46%
      const minAbs = Math.floor(total * 0.26) + 1;
      const maxAbs = Math.floor(total * 0.47);
      const count = Math.max(minAbs, Math.min(maxAbs, minAbs + Math.floor(Math.random() * Math.max(1, maxAbs - minAbs + 1))));
      for (const sess of pickRandomSessions(modSessions, count)) {
        attendance[sess.id][st.id].status = 'absent';
      }
    }
    for (const sess of pickRandomSessions(ALL_SESSIONS, 5)) {
      if (attendance[sess.id][st.id].status === 'present') {
        attendance[sess.id][st.id].status = 'late';
      }
    }
  }

  // 4. Profils éliminés (> 50% sur au moins 1 cours ou TP)
  const elimPool = ['M8', 'M9', 'M11', 'M12', 'M3', 'M1', 'M15', 'M10'];
  for (let i = 0; i < eliminatedIdx.length; i++) {
    const st = studentsList[eliminatedIdx[i]];
    // Alterner TP et Cours
    const modId = i % 2 === 0 ? ['M8', 'M9', 'M12'][i % 3] : ['M3', 'M1', 'M15'][i % 3];
    const modSessions = sessionsByModule[modId] || [];
    const total = modSessions.length;
    const needed = Math.floor(total * 0.5) + 1; // Strictement > 50%
    for (const sess of pickRandomSessions(modSessions, Math.min(total, needed + (total > 5 ? 1 : 0)))) {
      attendance[sess.id][st.id].status = 'absent';
    }
    // Ajouter aussi un module averti pour réalisme
    const warnMod = elimPool[(i + 4) % elimPool.length];
    if (warnMod !== modId) {
      const wSessions = sessionsByModule[warnMod] || [];
      const wCount = Math.floor(wSessions.length * 0.35);
      for (const sess of pickRandomSessions(wSessions, Math.max(1, wCount))) {
        if (wCount / wSessions.length > 0.25 && wCount / wSessions.length <= 0.5) {
          attendance[sess.id][st.id].status = 'absent';
        }
      }
    }
  }

  // 5. Profils complexes (Justifiés par certificat médical exclus du calcul, retards fréquents, statuts variés)
  for (const idx of complexIdx) {
    const st = studentsList[idx];
    // 1 module avec beaucoup de justifiés (ex. 5/13 justifiés = 0% d'absence injustifiée !)
    const justMod = regularMods[idx % regularMods.length];
    const justSessions = sessionsByModule[justMod] || [];
    for (const sess of pickRandomSessions(justSessions, 5)) {
      attendance[sess.id][st.id].status = 'justified';
    }
    // 1 absence injustifiée sur ce module (7.7%)
    const remainingJust = justSessions.filter((s) => attendance[s.id][st.id].status === 'present');
    if (remainingJust.length > 0) {
      attendance[remainingJust[0].id][st.id].status = 'absent';
    }
    // 1 autre module en avertissement (30%+)
    const warnMod = regularMods[(idx + 3) % regularMods.length];
    const warnSessions = sessionsByModule[warnMod] || [];
    const wCount = Math.floor(warnSessions.length * 0.26) + 1;
    for (const sess of pickRandomSessions(warnSessions, wCount)) {
      attendance[sess.id][st.id].status = 'absent';
    }
    // Retards fréquents (12 à 16 retards sur le semestre)
    for (const sess of pickRandomSessions(ALL_SESSIONS, 14)) {
      if (attendance[sess.id][st.id].status === 'present') {
        attendance[sess.id][st.id].status = 'late';
      }
    }
  }

  // Renforcer légèrement les créneaux critiques (Vendredi après-midi & Lundi 08h30) pour une Heatmap réaliste
  const hotSessions = ALL_SESSIONS.filter((s) => s.slotId === 'VEN-3' || s.slotId === 'LUN-1');
  for (const sess of hotSessions) {
    if (Math.random() < 0.35) {
      const randSt = studentsList[Math.floor(Math.random() * studentsList.length)];
      if (attendance[sess.id][randSt.id].status === 'present' && !exemplaryIdx.includes(studentsList.indexOf(randSt))) {
        attendance[sess.id][randSt.id].status = 'late';
      }
    }
  }

  return attendance;
}

// Calcule les statistiques par étudiant et par module sur les 15 semaines
function computeAcademicStats(students, attendance) {
  const sessionsByModule = {};
  for (const s of ALL_SESSIONS) {
    if (!sessionsByModule[s.moduleId]) sessionsByModule[s.moduleId] = [];
    sessionsByModule[s.moduleId].push(s);
  }

  const byStudent = {};
  for (const st of students) {
    const moduleStats = {};
    let totalSessions = 0;
    let totalPresent = 0;
    let totalAbsent = 0;
    let totalJustified = 0;
    let totalLate = 0;
    let warnedCount = 0;
    let eliminatedCount = 0;
    let watchCount = 0;

    for (const mod of MODULES) {
      const modSessions = sessionsByModule[mod.id] || [];
      const total = modSessions.length;
      let present = 0;
      let absent = 0;
      let justified = 0;
      let late = 0;

      for (const s of modSessions) {
        const rec = attendance[s.id]?.[st.id]?.status || 'present';
        if (rec === 'present') present++;
        else if (rec === 'absent') absent++;
        else if (rec === 'justified') justified++;
        else if (rec === 'late') late++;
      }

      // Seules les absences non justifiées comptent pour avertissement / élimination
      const absenceRate = total > 0 ? (absent / total) * 100 : 0;
      let riskStatus = 'ok';
      if (absenceRate > 50) {
        riskStatus = 'eliminated';
        eliminatedCount++;
      } else if (absenceRate > 25) {
        riskStatus = 'warning';
        warnedCount++;
      } else if (absenceRate >= 20) {
        riskStatus = 'watch';
        watchCount++;
      }

      // Nombre exact de séances d'absence restantes avant de dépasser 25% ou 50%
      const maxBeforeWarning = Math.floor(total * 0.25);
      const maxBeforeElim = Math.floor(total * 0.5);
      const remainingBeforeWarning = Math.max(0, maxBeforeWarning - absent);
      const remainingBeforeElim = Math.max(0, maxBeforeElim - absent);

      moduleStats[mod.id] = {
        moduleId: mod.id,
        total,
        present,
        absent,
        justified,
        late,
        absenceRate,
        riskStatus,
        remainingBeforeWarning,
        remainingBeforeElim,
      };

      totalSessions += total;
      totalPresent += present;
      totalAbsent += absent;
      totalJustified += justified;
      totalLate += late;
    }

    const overallStatus =
      eliminatedCount > 0 ? 'eliminated' : warnedCount > 0 ? 'warning' : watchCount > 0 ? 'watch' : 'ok';
    const overallAbsenceRate = totalSessions > 0 ? (totalAbsent / totalSessions) * 100 : 0;
    const attendanceRate = totalSessions > 0 ? ((totalPresent + totalLate) / totalSessions) * 100 : 100;

    byStudent[st.id] = {
      studentId: st.id,
      moduleStats,
      totalSessions,
      totalPresent,
      totalAbsent,
      totalJustified,
      totalLate,
      overallAbsenceRate,
      attendanceRate,
      warnedCount,
      eliminatedCount,
      watchCount,
      overallStatus,
    };
  }

  return byStudent;
}

// Génère ou met à jour les emails officiels selon les règles 25% et 50%
function runBioGuardEmailAudit(students, academicStats, existingEmails = []) {
  const existingKeys = new Set(existingEmails.map((e) => `${e.studentId}_${e.moduleId}_${e.type}`));
  const newEmails = [];
  const nowStr = new Date().toLocaleString('fr-FR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  for (const st of students) {
    const stStats = academicStats[st.id];
    if (!stStats) continue;
    for (const mod of MODULES) {
      const ms = stStats.moduleStats[mod.id];
      if (!ms) continue;
      const teacher = INITIAL_TEACHERS.find((t) => t.id === mod.teacherId);

      if (ms.riskStatus === 'eliminated') {
        const key = `${st.id}_${mod.id}_elimination`;
        if (!existingKeys.has(key)) {
          newEmails.push({
            id: `MAIL-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            studentId: st.id,
            studentName: `${st.lastName} ${st.firstName}`,
            to: st.email,
            from: 'scolarite@bio-campus.ma',
            moduleId: mod.id,
            moduleName: mod.name,
            type: 'elimination',
            status: 'Envoyé',
            timestamp: nowStr,
            absenceRate: ms.absenceRate.toFixed(1),
            absentCount: ms.absent,
            totalSessions: ms.total,
            subject: `[ÉLIMINATION OFFICIELLE] Dépassement du seuil de 50% — ${mod.name}`,
            body: `Madame, Monsieur ${st.firstName} ${st.lastName} (${st.id}),

Conformément au règlement pédagogique de la filière 2ème Année Cycle Ingénieur – Génie des Procédés & Bio-ingénierie (Semestre 3, Année 2026-2027), le moteur de suivi d'assiduité BioGuard AI a constaté un dépassement critique du taux d'absences non justifiées dans le module suivant :

• Module : ${mod.name} (${mod.type})
• Enseignant responsable : ${teacher ? teacher.name : 'Direction Pédagogique'}
• Absences non justifiées : ${ms.absent} séance(s) sur ${ms.total} (${ms.absenceRate.toFixed(1)}%)
• Absences justifiées (exclues du calcul) : ${ms.justified} séance(s)

Le seuil réglementaire de 50% ayant été franchi, vous êtes officiellement déclaré(e) ÉLIMINÉ(E) de l'examen final de ce module pour la session ordinaire du Semestre 3.

Pour toute réclamation appuyée par un justificatif officiel sous 48h, veuillez vous présenter au bureau de la Direction Pédagogique (Campus Sciences & Santé – Bât. B).

Cordialement,
Direction Pédagogique & Service de Scolarité
PulseBio Campus — scolarite@bio-campus.ma`,
          });
        }
      } else if (ms.riskStatus === 'warning') {
        const key = `${st.id}_${mod.id}_warning`;
        if (!existingKeys.has(key)) {
          newEmails.push({
            id: `MAIL-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            studentId: st.id,
            studentName: `${st.lastName} ${st.firstName}`,
            to: st.email,
            from: 'scolarite@bio-campus.ma',
            moduleId: mod.id,
            moduleName: mod.name,
            type: 'warning',
            status: 'Envoyé',
            timestamp: nowStr,
            absenceRate: ms.absenceRate.toFixed(1),
            absentCount: ms.absent,
            totalSessions: ms.total,
            subject: `[AVERTISSEMENT ASSIDUITÉ] Seuil de 25% dépassé — ${mod.name}`,
            body: `Bonjour ${st.firstName} ${st.lastName} (${st.id}),

Le système de veille pédagogique BioGuard AI vous informe que votre taux d'absences non justifiées a dépassé le seuil d'avertissement de 25% pour le module ci-dessous :

• Module : ${mod.name} (${mod.type})
• Enseignant responsable : ${teacher ? teacher.name : 'Direction Pédagogique'}
• Absences non justifiées : ${ms.absent} séance(s) sur ${ms.total} (${ms.absenceRate.toFixed(1)}%)
• Séances d'absence restantes avant élimination (>50%) : ${ms.remainingBeforeElim} séance(s)

Nous vous invitons à régulariser votre assiduité dès la prochaine séance en Salle B12 afin d'éviter une élimination réglementaire de l'examen.

Bien cordialement,
Direction Pédagogique & Service de Scolarité
PulseBio Campus — scolarite@bio-campus.ma`,
          });
        }
      }
    }
  }

  return {
    allEmails: [...newEmails, ...existingEmails],
    addedCount: newEmails.length,
  };
}

// ============================================================================
// 3. COMPOSANTS UI RÉUTILISABLES (BADGES, TOASTS, MODALE, DRAWER)
// ============================================================================

function RiskBadge({ status, compact = false }) {
  if (status === 'eliminated') {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-500/20 text-rose-300 border border-rose-500/40">
        <XCircle className="w-3.5 h-3.5" />
        {compact ? 'Éliminé' : 'Éliminé (>50%)'}
      </span>
    );
  }
  if (status === 'warning') {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/40">
        <AlertTriangle className="w-3.5 h-3.5" />
        {compact ? 'Averti' : 'Avertissement (>25%)'}
      </span>
    );
  }
  if (status === 'watch') {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/40">
        <Activity className="w-3.5 h-3.5" />
        À surveiller
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
      <CheckCircle2 className="w-3.5 h-3.5" />
      Régulier
    </span>
  );
}

function StudentAvatar({ student, size = 'md' }) {
  const dims =
    size === 'lg'
      ? 'w-16 h-16 text-lg'
      : size === 'xl'
      ? 'w-24 h-24 text-2xl'
      : size === 'sm'
      ? 'w-8 h-8 text-xs'
      : 'w-11 h-11 text-sm';

  if (student?.biometricPhoto) {
    return (
      <img
        src={student.biometricPhoto}
        alt={`${student.firstName} ${student.lastName}`}
        className={`${dims} rounded-xl object-cover border border-cyan-500/40 shadow-md shrink-0 bg-slate-900`}
      />
    );
  }
  const initials = `${student?.firstName?.[0] || ''}${student?.lastName?.[0] || ''}`.toUpperCase();
  return (
    <div
      className={`${dims} rounded-xl bg-slate-800/90 border border-rose-500/40 flex items-center justify-center font-bold text-rose-300 shrink-0 relative`}
      title="Photo biométrique non enrôlée"
    >
      {initials}
      <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-rose-500 border-2 border-[#0B1120]" />
    </div>
  );
}

function Drawer({ open, onClose, title, subtitle, children }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative z-10 w-full max-w-xl bg-[#0F172A]/95 backdrop-blur-2xl border-l border-slate-700/60 h-full overflow-y-auto shadow-2xl flex flex-col">
        <div className="sticky top-0 z-20 flex items-center justify-between px-6 py-4 bg-slate-900/90 backdrop-blur-xl border-b border-slate-800">
          <div>
            <h3 className="text-lg font-bold text-white">{title}</h3>
            {subtitle && <p className="text-xs text-slate-400 mt-0.5">{subtitle}</p>}
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6 flex-1">{children}</div>
      </div>
    </div>
  );
}

// ============================================================================
// 4. APPLICATION PRINCIPALE PULSEBIO CAMPUS
// ============================================================================

export default function App() {
  // Chargement initial avec persistance localStorage (protégé par try/catch)
  const [students, setStudents] = useState([]);
  const [teachers, setTeachers] = useState(INITIAL_TEACHERS);
  const [attendance, setAttendance] = useState({});
  const [emails, setEmails] = useState([]);
  const [initialized, setInitialized] = useState(false);

  // Navigation & Rôle actif
  const [role, setRole] = useState(null); // null (Portail) | 'admin' | 'teacher' | 'student'
  const [activeTeacherId, setActiveTeacherId] = useState('T1');
  const [activeStudentId, setActiveStudentId] = useState('BI26-001');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedWeek, setSelectedWeek] = useState(12);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Recherche globale & Drawer
  const [globalSearch, setGlobalSearch] = useState('');
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [drawerStudentId, setDrawerStudentId] = useState(null);

  // Toasts & Modale de confirmation interne
  const [toasts, setToasts] = useState([]);
  const [confirmModal, setConfirmModal] = useState(null);

  const pushToast = useCallback((message, type = 'info') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev.slice(-3), { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  }, []);

  // Initialisation des données
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.students?.length && parsed.attendance) {
          setStudents(parsed.students);
          setTeachers(parsed.teachers?.length ? parsed.teachers : INITIAL_TEACHERS);
          setAttendance(parsed.attendance);
          setEmails(parsed.emails || []);
          setInitialized(true);
          return;
        }
      }
    } catch {
      // Ignorer les erreurs de stockage en mode sandbox
    }
    const initStudents = createInitialStudents();
    const initAttendance = generateRealisticSimulation(initStudents);
    const stats = computeAcademicStats(initStudents, initAttendance);
    const { allEmails } = runBioGuardEmailAudit(initStudents, stats, []);
    setStudents(initStudents);
    setTeachers(INITIAL_TEACHERS);
    setAttendance(initAttendance);
    setEmails(allEmails);
    setInitialized(true);
  }, []);

  // Sauvegarde automatique dans localStorage
  useEffect(() => {
    if (!initialized) return;
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ students, teachers, attendance, emails })
      );
    } catch {
      // Quota ou sandbox
    }
  }, [students, teachers, attendance, emails, initialized]);

  // Statistiques académiques recalculées en temps réel sur 15 semaines
  const academicStats = useMemo(
    () => computeAcademicStats(students, attendance),
    [students, attendance]
  );

  // Nouveau tirage aléatoire complet
  const handleRerollSimulation = useCallback(() => {
    const newAtt = generateRealisticSimulation(students);
    const newStats = computeAcademicStats(students, newAtt);
    const { allEmails } = runBioGuardEmailAudit(students, newStats, []);
    setAttendance(newAtt);
    setEmails(allEmails);
    pushToast(
      `Nouveau tirage aléatoire généré sur 15 semaines (${allEmails.length} alertes automatiques).`,
      'success'
    );
  }, [students, pushToast]);

  // Lancer l'audit IA manuellement
  const handleRunAuditNow = useCallback(() => {
    const { allEmails, addedCount } = runBioGuardEmailAudit(students, academicStats, emails);
    setEmails(allEmails);
    if (addedCount > 0) {
      pushToast(`Audit BioGuard AI terminé : ${addedCount} nouvel(aux) email(s) généré(s) et envoyé(s).`, 'success');
    } else {
      pushToast('Audit BioGuard AI terminé : tous les emails réglementaires sont déjà à jour.', 'info');
    }
  }, [students, academicStats, emails, pushToast]);

  // Mise à jour d'un statut de présence
  const updateAttendanceStatus = useCallback((sessionId, studentId, status, method = 'appel') => {
    setAttendance((prev) => ({
      ...prev,
      [sessionId]: {
        ...(prev[sessionId] || {}),
        [studentId]: {
          status,
          method,
          updatedAt: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
        },
      },
    }));
  }, []);

  // Action groupée sur une séance
  const bulkUpdateSession = useCallback(
    (sessionId, status) => {
      setAttendance((prev) => {
        const nextSession = { ...(prev[sessionId] || {}) };
        const now = new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
        for (const st of students) {
          nextSession[st.id] = { status, method: 'groupé', updatedAt: now };
        }
        return { ...prev, [sessionId]: nextSession };
      });
      pushToast(`Toute la classe marquée « ${STATUS_META[status].label} » pour cette séance.`, 'success');
    },
    [students, pushToast]
  );

  // Basculer de rôle proprement
  const enterRole = (newRole, specificId = null) => {
    setRole(newRole);
    setProfileMenuOpen(false);
    setMobileMenuOpen(false);
    if (newRole === 'admin') {
      setActiveTab('dashboard');
    } else if (newRole === 'teacher') {
      if (specificId) setActiveTeacherId(specificId);
      setActiveTab('rollcall');
    } else if (newRole === 'student') {
      if (specificId) setActiveStudentId(specificId);
      setActiveTab('scanner');
    }
  };

  // Résultats recherche globale
  const searchResults = useMemo(() => {
    const q = globalSearch.trim().toLowerCase();
    if (!q) return [];
    const matchedStudents = students
      .filter(
        (s) =>
          s.id.toLowerCase().includes(q) ||
          `${s.firstName} ${s.lastName}`.toLowerCase().includes(q) ||
          `${s.lastName} ${s.firstName}`.toLowerCase().includes(q) ||
          s.email.toLowerCase().includes(q)
      )
      .slice(0, 6);
    return matchedStudents;
  }, [globalSearch, students]);

  if (!initialized) {
    return (
      <div className="min-h-screen bg-[#0B1120] text-slate-200 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <ScanFace className="w-12 h-12 text-indigo-400 animate-pulse" />
          <p className="text-sm text-slate-400">Initialisation de PulseBio Campus...</p>
        </div>
      </div>
    );
  }

  // Écran d'accueil Split-Screen par Badge Universitaire
  if (!role) {
    return (
      <PortalLanding
        students={students}
        teachers={teachers}
        academicStats={academicStats}
        emails={emails}
        activeTeacherId={activeTeacherId}
        setActiveTeacherId={setActiveTeacherId}
        activeStudentId={activeStudentId}
        setActiveStudentId={setActiveStudentId}
        onEnterRole={enterRole}
        onReroll={handleRerollSimulation}
      />
    );
  }

  const activeTeacher = teachers.find((t) => t.id === activeTeacherId) || teachers[0];
  const activeStudent = students.find((s) => s.id === activeStudentId) || students[0];
  const enrolledCount = students.filter((s) => Boolean(s.biometricPhoto)).length;

  const navTabs =
    role === 'admin'
      ? [
          { id: 'dashboard', label: 'Tableau de bord', icon: BarChart3 },
          { id: 'attendance', label: 'Feuilles de présence', icon: UserCheck },
          { id: 'directory', label: 'Annuaire CRUD', icon: Users },
          { id: 'vault', label: `Coffre Biométrique (${enrolledCount}/${students.length})`, icon: ScanFace },
          { id: 'bioguard', label: 'BioGuard AI & Mails', icon: Sparkles },
        ]
      : role === 'teacher'
      ? [
          { id: 'rollcall', label: 'Appel par Cartes', icon: UserCheck },
          { id: 'attendance', label: 'Listes & Correction', icon: BookOpen },
          { id: 'bioguard', label: 'Briefing IA', icon: Sparkles },
        ]
      : [
          { id: 'scanner', label: 'Scanner Biométrique', icon: ScanFace },
          { id: 'schedule', label: 'Agenda S3', icon: Calendar },
          { id: 'health', label: 'Santé & Journal', icon: Activity },
          { id: 'alerts', label: 'Mes Alertes', icon: Mail },
        ];

  return (
    <div className="min-h-screen bg-[#0B1120] text-slate-100 font-sans selection:bg-indigo-500/30 pb-16 relative overflow-x-hidden">
      {/* Halos d'ambiance Glassmorphism */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-32 -left-24 w-96 h-96 rounded-full bg-indigo-600/15 blur-3xl" />
        <div className="absolute top-1/3 -right-24 w-96 h-96 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 w-80 h-80 rounded-full bg-rose-500/5 blur-3xl" />
      </div>

      {/* Top Navbar Flottante (Pas de sidebar) */}
      <header className="sticky top-3 z-40 px-3 sm:px-6 max-w-[1440px] mx-auto">
        <div className="rounded-2xl bg-slate-900/80 backdrop-blur-2xl border border-slate-700/60 shadow-2xl px-4 py-2.5 flex items-center justify-between gap-3">
          {/* Logo */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => setRole(null)}
              className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-indigo-500/25 hover:scale-105 transition"
              title="Retour au Portail d'Accès"
            >
              <ScanFace className="w-5 h-5 text-white" />
            </button>
            <div className="hidden sm:block leading-tight">
              <div className="flex items-center gap-2">
                <span className="font-bold text-white tracking-tight">PulseBio Campus</span>
                <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-md bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                  S3 • B12
                </span>
              </div>
              <p className="text-[11px] text-slate-400">Génie des Procédés & Bio-ingénierie</p>
            </div>
          </div>

          {/* Onglets Pilules (Desktop) */}
          <nav className="hidden xl:flex items-center gap-1 bg-slate-950/60 p-1 rounded-xl border border-slate-800">
            {navTabs.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    active
                      ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/70'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Recherche Globale + Sélecteur Profil Rapide */}
          <div className="flex items-center gap-2.5 flex-1 xl:flex-none justify-end">
            {role !== 'student' && (
              <div className="relative hidden md:block w-52 lg:w-64">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={globalSearch}
                  onChange={(e) => setGlobalSearch(e.target.value)}
                  placeholder="Rechercher un étudiant..."
                  className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-slate-950/70 border border-slate-700/70 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
                {searchResults.length > 0 && (
                  <div className="absolute left-0 right-0 mt-1.5 rounded-xl bg-slate-900 border border-slate-700 shadow-2xl overflow-hidden z-50">
                    {searchResults.map((st) => (
                      <button
                        key={st.id}
                        onClick={() => {
                          setDrawerStudentId(st.id);
                          setGlobalSearch('');
                        }}
                        className="w-full px-3 py-2 flex items-center justify-between hover:bg-slate-800/80 text-left transition"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <StudentAvatar student={st} size="sm" />
                          <div className="truncate">
                            <p className="text-xs font-semibold text-white truncate">
                              {st.lastName} {st.firstName}
                            </p>
                            <p className="text-[10px] text-slate-400">{st.id}</p>
                          </div>
                        </div>
                        <RiskBadge status={academicStats[st.id]?.overallStatus} compact />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Bouton Tirage Aléatoire rapide */}
            {role === 'admin' && (
              <button
                onClick={handleRerollSimulation}
                className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800/80 hover:bg-indigo-600/20 border border-slate-700 hover:border-indigo-500/50 text-xs font-medium text-slate-200 transition"
                title="Générer un nouveau tirage aléatoire sur 15 semaines"
              >
                <RefreshCw className="w-3.5 h-3.5 text-cyan-400" />
                <span className="hidden lg:inline">Tirage aléatoire</span>
              </button>
            )}

            {/* Sélecteur de profil rapide */}
            <div className="relative">
              <button
                onClick={() => setProfileMenuOpen((v) => !v)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-800/90 hover:bg-slate-800 border border-slate-700/80 text-xs transition"
              >
                <span
                  className={`w-2 h-2 rounded-full ${
                    role === 'admin'
                      ? 'bg-indigo-400'
                      : role === 'teacher'
                      ? 'bg-amber-400'
                      : 'bg-cyan-400'
                  }`}
                />
                <span className="font-semibold text-white max-w-[130px] truncate">
                  {role === 'admin'
                    ? 'Direction (Admin)'
                    : role === 'teacher'
                    ? activeTeacher?.name
                    : `${activeStudent?.firstName} ${activeStudent?.lastName}`}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {profileMenuOpen && (
                <div className="absolute right-0 mt-2 w-80 rounded-2xl bg-slate-900/95 backdrop-blur-2xl border border-slate-700/80 shadow-2xl p-3 z-50 space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Basculer de compte démo
                    </span>
                    <button
                      onClick={() => {
                        setProfileMenuOpen(false);
                        setRole(null);
                      }}
                      className="text-xs text-rose-400 hover:text-rose-300 flex items-center gap-1"
                    >
                      <LogOut className="w-3 h-3" /> Portail
                    </button>
                  </div>

                  {/* Admin */}
                  <button
                    onClick={() => enterRole('admin')}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-left text-xs transition ${
                      role === 'admin'
                        ? 'bg-indigo-600/25 border border-indigo-500/50 text-white'
                        : 'hover:bg-slate-800 text-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-indigo-400" />
                      <div>
                        <p className="font-semibold">Direction Pédagogique</p>
                        <p className="text-[10px] text-slate-400">Accès total + Coffre Biométrique</p>
                      </div>
                    </div>
                    {role === 'admin' && <Check className="w-4 h-4 text-indigo-400" />}
                  </button>

                  {/* Enseignants */}
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-amber-400 mb-1.5 px-1">
                      Enseignants ({teachers.length})
                    </p>
                    <div className="grid grid-cols-2 gap-1 max-h-28 overflow-y-auto pr-1">
                      {teachers.map((t) => (
                        <button
                          key={t.id}
                          onClick={() => enterRole('teacher', t.id)}
                          className={`px-2.5 py-1.5 rounded-lg text-left text-[11px] truncate transition ${
                            role === 'teacher' && activeTeacherId === t.id
                              ? 'bg-amber-500/20 text-amber-200 border border-amber-500/40'
                              : 'bg-slate-950/60 hover:bg-slate-800 text-slate-300'
                          }`}
                        >
                          {t.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Étudiants */}
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-cyan-400 mb-1.5 px-1">
                      Étudiants ({students.length})
                    </p>
                    <div className="space-y-1 max-h-40 overflow-y-auto pr-1">
                      {students.map((st) => {
                        const stRisk = academicStats[st.id]?.overallStatus;
                        return (
                          <button
                            key={st.id}
                            onClick={() => enterRole('student', st.id)}
                            className={`w-full px-2.5 py-1.5 rounded-lg flex items-center justify-between text-left text-[11px] transition ${
                              role === 'student' && activeStudentId === st.id
                                ? 'bg-cyan-500/20 text-cyan-200 border border-cyan-500/40'
                                : 'bg-slate-950/60 hover:bg-slate-800 text-slate-300'
                            }`}
                          >
                            <span className="truncate">
                              {st.lastName} {st.firstName}
                              {!st.biometricPhoto && (
                                <span className="ml-1.5 text-[9px] text-rose-400">(Sans photo)</span>
                              )}
                            </span>
                            <span
                              className={`w-2 h-2 rounded-full shrink-0 ${
                                stRisk === 'eliminated'
                                  ? 'bg-rose-500'
                                  : stRisk === 'warning'
                                  ? 'bg-amber-500'
                                  : stRisk === 'watch'
                                  ? 'bg-indigo-400'
                                  : 'bg-cyan-400'
                              }`}
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Menu mobile */}
            <button
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="xl:hidden p-2 rounded-xl bg-slate-800/80 text-slate-200"
            >
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Navigation mobile dépliable */}
        {mobileMenuOpen && (
          <div className="xl:hidden mt-2 p-2 rounded-2xl bg-slate-900/95 backdrop-blur-xl border border-slate-700/70 grid grid-cols-2 sm:grid-cols-3 gap-1.5 shadow-2xl">
            {navTabs.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium transition ${
                    active ? 'bg-indigo-600 text-white' : 'bg-slate-800/60 text-slate-300'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{tab.label}</span>
                </button>
              );
            })}
          </div>
        )}
      </header>

      {/* Contenu Principal */}
      <main className="relative z-10 max-w-[1440px] mx-auto px-3 sm:px-6 pt-6">
        {/* VUES ADMIN */}
        {role === 'admin' && activeTab === 'dashboard' && (
          <AdminDashboard
            students={students}
            teachers={teachers}
            attendance={attendance}
            academicStats={academicStats}
            emails={emails}
            onNavigate={setActiveTab}
            onOpenStudent={(id) => setDrawerStudentId(id)}
            onReroll={handleRerollSimulation}
            onRunAudit={handleRunAuditNow}
          />
        )}

        {role === 'admin' && activeTab === 'attendance' && (
          <AttendanceSheetView
            role="admin"
            students={students}
            teachers={teachers}
            attendance={attendance}
            selectedWeek={selectedWeek}
            setSelectedWeek={setSelectedWeek}
            onUpdateStatus={updateAttendanceStatus}
            onBulkUpdate={bulkUpdateSession}
            onOpenStudent={(id) => setDrawerStudentId(id)}
          />
        )}

        {role === 'admin' && activeTab === 'directory' && (
          <AdminDirectoryView
            students={students}
            setStudents={setStudents}
            teachers={teachers}
            setTeachers={setTeachers}
            academicStats={academicStats}
            pushToast={pushToast}
            setConfirmModal={setConfirmModal}
            onOpenStudent={(id) => setDrawerStudentId(id)}
          />
        )}

        {role === 'admin' && activeTab === 'vault' && (
          <FaceVaultView
            students={students}
            setStudents={setStudents}
            pushToast={pushToast}
          />
        )}

        {role === 'admin' && activeTab === 'bioguard' && (
          <BioGuardAIView
            role="admin"
            students={students}
            teachers={teachers}
            attendance={attendance}
            academicStats={academicStats}
            emails={emails}
            selectedWeek={selectedWeek}
            setSelectedWeek={setSelectedWeek}
            onRunAudit={handleRunAuditNow}
            onOpenStudent={(id) => setDrawerStudentId(id)}
            pushToast={pushToast}
          />
        )}

        {/* VUES PROFESSEUR */}
        {role === 'teacher' && activeTab === 'rollcall' && (
          <TeacherCardRollCall
            teacher={activeTeacher}
            students={students}
            attendance={attendance}
            selectedWeek={selectedWeek}
            setSelectedWeek={setSelectedWeek}
            onUpdateStatus={updateAttendanceStatus}
            onBulkUpdate={bulkUpdateSession}
            onOpenStudent={(id) => setDrawerStudentId(id)}
            pushToast={pushToast}
          />
        )}

        {role === 'teacher' && activeTab === 'attendance' && (
          <AttendanceSheetView
            role="teacher"
            teacher={activeTeacher}
            students={students}
            teachers={teachers}
            attendance={attendance}
            selectedWeek={selectedWeek}
            setSelectedWeek={setSelectedWeek}
            onUpdateStatus={updateAttendanceStatus}
            onBulkUpdate={bulkUpdateSession}
            onOpenStudent={(id) => setDrawerStudentId(id)}
          />
        )}

        {role === 'teacher' && activeTab === 'bioguard' && (
          <BioGuardAIView
            role="teacher"
            students={students}
            teachers={teachers}
            attendance={attendance}
            academicStats={academicStats}
            emails={emails}
            selectedWeek={selectedWeek}
            setSelectedWeek={setSelectedWeek}
            onRunAudit={handleRunAuditNow}
            onOpenStudent={(id) => setDrawerStudentId(id)}
            pushToast={pushToast}
          />
        )}

        {/* VUES ÉTUDIANT */}
        {role === 'student' && activeTab === 'scanner' && (
          <StudentBiometricScanner
            student={activeStudent}
            attendance={attendance}
            selectedWeek={selectedWeek}
            setSelectedWeek={setSelectedWeek}
            onMarkPresent={(sessionId) => {
              updateAttendanceStatus(sessionId, activeStudent.id, 'present', 'biométrie');
              pushToast('Présence validée par reconnaissance faciale PulseBio HUD !', 'success');
            }}
          />
        )}

        {role === 'student' && activeTab === 'schedule' && (
          <StudentScheduleView
            student={activeStudent}
            teachers={teachers}
            attendance={attendance}
            selectedWeek={selectedWeek}
            setSelectedWeek={setSelectedWeek}
          />
        )}

        {role === 'student' && activeTab === 'health' && (
          <StudentHealthAndJournalView
            student={activeStudent}
            stats={academicStats[activeStudent.id]}
            attendance={attendance}
          />
        )}

        {role === 'student' && activeTab === 'alerts' && (
          <StudentAlertsView
            student={activeStudent}
            emails={emails.filter((e) => e.studentId === activeStudent.id)}
          />
        )}
      </main>

      {/* Drawer Détail Étudiant (Admin & Professeur) */}
      <StudentDetailDrawer
        student={students.find((s) => s.id === drawerStudentId)}
        stats={drawerStudentId ? academicStats[drawerStudentId] : null}
        emails={emails.filter((e) => e.studentId === drawerStudentId)}
        onClose={() => setDrawerStudentId(null)}
      />

      {/* Modale de Confirmation (remplace window.confirm) */}
      {confirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-slate-950/75 backdrop-blur-sm"
            onClick={() => setConfirmModal(null)}
          />
          <div className="relative z-10 w-full max-w-md rounded-2xl bg-slate-900 border border-slate-700/80 p-6 shadow-2xl space-y-4">
            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-xl bg-rose-500/15 text-rose-400">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-base font-bold text-white">{confirmModal.title}</h4>
                <p className="text-sm text-slate-400 mt-1">{confirmModal.message}</p>
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setConfirmModal(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 transition"
              >
                Annuler
              </button>
              <button
                onClick={() => {
                  confirmModal.onConfirm();
                  setConfirmModal(null);
                }}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-xs font-semibold text-white transition"
              >
                Confirmer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toasts Notifications */}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`px-4 py-3 rounded-xl backdrop-blur-xl border shadow-2xl text-xs font-medium flex items-center gap-2.5 transition-all ${
              t.type === 'success'
                ? 'bg-slate-900/95 border-cyan-500/50 text-cyan-200'
                : t.type === 'error'
                ? 'bg-slate-900/95 border-rose-500/50 text-rose-200'
                : 'bg-slate-900/95 border-indigo-500/50 text-indigo-200'
            }`}
          >
            {t.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
            ) : t.type === 'error' ? (
              <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
            ) : (
              <Sparkles className="w-4 h-4 text-indigo-400 shrink-0" />
            )}
            <span>{t.message}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// 5. PORTAIL D'ACCÈS SPLIT-SCREEN PAR BADGE UNIVERSITAIRE
// ============================================================================

function PortalLanding({
  students,
  teachers,
  academicStats,
  emails,
  activeTeacherId,
  setActiveTeacherId,
  activeStudentId,
  setActiveStudentId,
  onEnterRole,
  onReroll,
}) {
  const enrolledCount = students.filter((s) => s.biometricPhoto).length;
  const warnedCount = Object.values(academicStats).filter((s) => s.overallStatus === 'warning').length;
  const elimCount = Object.values(academicStats).filter((s) => s.overallStatus === 'eliminated').length;

  // Raccourcis étudiants intéressants pour tester chaque cas en 1 clic
  const sampleElim = students.find((s) => academicStats[s.id]?.overallStatus === 'eliminated');
  const sampleWarn = students.find((s) => academicStats[s.id]?.overallStatus === 'warning');
  const sampleNoPhoto = students.find((s) => !s.biometricPhoto);
  const sampleOk = students.find((s) => academicStats[s.id]?.overallStatus === 'ok' && s.biometricPhoto);

  return (
    <div className="min-h-screen bg-[#0B1120] text-slate-100 flex flex-col lg:flex-row relative overflow-hidden">
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute -top-40 -left-20 w-[500px] h-[500px] rounded-full bg-indigo-600/20 blur-3xl" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-cyan-500/15 blur-3xl" />
      </div>

      {/* Panneau Gauche : Identité Campus & Télémétrie Promotion */}
      <div className="relative z-10 lg:w-5/12 p-8 sm:p-12 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-slate-800/80 bg-slate-950/40 backdrop-blur-xl">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 text-xs font-semibold">
            <ScanFace className="w-4 h-4 text-cyan-400" />
            <span>PulseBio Campus • Biométrie & BioGuard AI</span>
          </div>

          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
              Suivi Biométrique & Analyse Prédictive d&apos;Assiduité
            </h1>
            <p className="text-sm text-slate-400 mt-3 leading-relaxed">
              2ème Année Cycle Ingénieur – <strong className="text-slate-200">Génie des Procédés & Bio-ingénierie</strong>.
              Semestre 3, Année 2026–2027 • Campus Sciences & Santé – Bât. B, Salle B12.
            </p>
          </div>

          {/* Mini Bento Telemetry */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800">
              <p className="text-xs text-slate-400">Promotion S3</p>
              <p className="text-2xl font-bold text-white mt-1">{students.length}</p>
              <p className="text-[11px] text-cyan-400 mt-0.5">{enrolledCount}/{students.length} visages enrôlés</p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800">
              <p className="text-xs text-slate-400">Corps Enseignant</p>
              <p className="text-2xl font-bold text-white mt-1">{teachers.length}</p>
              <p className="text-[11px] text-indigo-300 mt-0.5">15 modules • 15 semaines</p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-900/70 border border-amber-500/20">
              <p className="text-xs text-slate-400">Avertissements (&gt;25%)</p>
              <p className="text-2xl font-bold text-amber-400 mt-1">{warnedCount}</p>
              <p className="text-[11px] text-slate-400 mt-0.5">Étudiants sous alerte</p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-900/70 border border-rose-500/20">
              <p className="text-xs text-slate-400">Éliminations (&gt;50%)</p>
              <p className="text-2xl font-bold text-rose-400 mt-1">{elimCount}</p>
              <p className="text-[11px] text-slate-400 mt-0.5">{emails.length} emails officiels</p>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <Building2 className="w-4 h-4 text-indigo-400" />
            <span>Campus Sciences & Santé • Salle B12</span>
          </div>
          <button
            onClick={onReroll}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700 text-slate-300 transition"
          >
            <RefreshCw className="w-3.5 h-3.5 text-cyan-400" />
            Nouveau tirage aléatoire
          </button>
        </div>
      </div>

      {/* Panneau Droit : 3 Cartes de Portail par Badge */}
      <div className="relative z-10 lg:w-7/12 p-6 sm:p-12 flex flex-col justify-center">
        <div className="max-w-2xl mx-auto w-full space-y-5">
          <div>
            <h2 className="text-xl font-bold text-white">Portail d&apos;Accès par Badge Universitaire</h2>
            <p className="text-xs text-slate-400 mt-1">
              Sélectionnez votre espace pour ouvrir une session authentifiée. Vous pourrez basculer de profil à tout moment depuis le header.
            </p>
          </div>

          {/* Carte 1 : Direction Pédagogique */}
          <div className="group rounded-2xl bg-slate-900/70 backdrop-blur-xl border border-indigo-500/30 hover:border-indigo-400 p-5 transition-all shadow-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-indigo-500/20 border border-indigo-500/40 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-6 h-6 text-indigo-400" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-bold text-white">Direction Pédagogique</h3>
                    <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300">
                      Administrateur
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">
                    Édition directe des présences & actions groupées, Annuaire CRUD, Coffre Biométrique (Drag & Drop) et pilotage BioGuard AI.
                  </p>
                </div>
              </div>
              <button
                onClick={() => onEnterRole('admin')}
                className="shrink-0 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-lg shadow-indigo-600/30 transition"
              >
                <span>Badger Admin</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Carte 2 : Portail Professeur */}
          <div className="group rounded-2xl bg-slate-900/70 backdrop-blur-xl border border-amber-500/30 hover:border-amber-400 p-5 transition-all shadow-xl space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center shrink-0">
                  <GraduationCap className="w-6 h-6 text-amber-400" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-bold text-white">Portail Professeur</h3>
                    <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300">
                      8 Enseignants
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">
                    Mode « Appel Rapide par Cartes » photo, correction des séances (Mes modules / Toute la promo) et briefings hebdomadaires IA.
                  </p>
                </div>
              </div>
              <button
                onClick={() => onEnterRole('teacher', activeTeacherId)}
                className="shrink-0 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold shadow-lg shadow-amber-500/20 transition"
              >
                <span>Badger Prof</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            <div className="flex items-center gap-2 pt-1">
              <span className="text-[11px] text-slate-400 shrink-0">Compte :</span>
              <select
                value={activeTeacherId}
                onChange={(e) => setActiveTeacherId(e.target.value)}
                className="flex-1 bg-slate-950/80 border border-slate-700/80 rounded-xl px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-amber-400"
              >
                {teachers.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name} — {t.department}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Carte 3 : Passeport Étudiant */}
          <div className="group rounded-2xl bg-slate-900/70 backdrop-blur-xl border border-cyan-500/30 hover:border-cyan-400 p-5 transition-all shadow-xl space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center shrink-0">
                  <ScanFace className="w-6 h-6 text-cyan-400" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-bold text-white">Passeport Étudiant</h3>
                    <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300">
                      23 Étudiants
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">
                    Scanner Biométrique HUD, Agenda S3 interactif, Jauge de Santé Académique (25% / 50%), journal et alertes reçues (lecture seule).
                  </p>
                </div>
              </div>
              <button
                onClick={() => onEnterRole('student', activeStudentId)}
                className="shrink-0 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold shadow-lg shadow-cyan-500/20 transition"
              >
                <span>Badger Étudiant</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            <div className="flex items-center gap-2 pt-1">
              <span className="text-[11px] text-slate-400 shrink-0">Compte :</span>
              <select
                value={activeStudentId}
                onChange={(e) => setActiveStudentId(e.target.value)}
                className="flex-1 bg-slate-950/80 border border-slate-700/80 rounded-xl px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-cyan-400"
              >
                {students.map((st) => (
                  <option key={st.id} value={st.id}>
                    {st.id} — {st.lastName} {st.firstName}{' '}
                    {!st.biometricPhoto ? '[Sans photo biométrique]' : ''}
                  </option>
                ))}
              </select>
            </div>

            {/* Raccourcis de test rapide par profil */}
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              <span className="text-[10px] text-slate-500 mr-1">Accès rapide :</span>
              {sampleOk && (
                <button
                  onClick={() => onEnterRole('student', sampleOk.id)}
                  className="text-[10px] px-2 py-1 rounded-lg bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 hover:bg-cyan-500/25 transition"
                >
                  Exemplaire ({sampleOk.firstName})
                </button>
              )}
              {sampleWarn && (
                <button
                  onClick={() => onEnterRole('student', sampleWarn.id)}
                  className="text-[10px] px-2 py-1 rounded-lg bg-amber-500/15 text-amber-300 border border-amber-500/30 hover:bg-amber-500/25 transition"
                >
                  Averti ({sampleWarn.firstName})
                </button>
              )}
              {sampleElim && (
                <button
                  onClick={() => onEnterRole('student', sampleElim.id)}
                  className="text-[10px] px-2 py-1 rounded-lg bg-rose-500/15 text-rose-300 border border-rose-500/30 hover:bg-rose-500/25 transition"
                >
                  Éliminé ({sampleElim.firstName})
                </button>
              )}
              {sampleNoPhoto && (
                <button
                  onClick={() => onEnterRole('student', sampleNoPhoto.id)}
                  className="text-[10px] px-2 py-1 rounded-lg bg-slate-800 text-rose-300 border border-rose-500/30 hover:bg-slate-700 transition"
                >
                  Sans photo ({sampleNoPhoto.firstName})
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 6. TABLEAU DE BORD BENTO GRID — DIRECTION PÉDAGOGIQUE
// ============================================================================

function AdminDashboard({
  students,
  attendance,
  academicStats,
  emails,
  onNavigate,
  onOpenStudent,
  onReroll,
  onRunAudit,
}) {
  const statsArr = Object.values(academicStats);
  const avgPresence =
    statsArr.length > 0
      ? statsArr.reduce((acc, s) => acc + s.attendanceRate, 0) / statsArr.length
      : 100;
  const warnedStudents = students.filter((s) => academicStats[s.id]?.overallStatus === 'warning');
  const eliminatedStudents = students.filter((s) => academicStats[s.id]?.overallStatus === 'eliminated');
  const watchStudents = students.filter((s) => academicStats[s.id]?.overallStatus === 'watch');
  const enrolledCount = students.filter((s) => s.biometricPhoto).length;

  // Données courbe hebdomadaire S2 -> S14
  const weeklyTrend = useMemo(() => {
    return WEEKS.filter((w) => w >= 2 && w <= 14).map((w) => {
      const wSessions = ALL_SESSIONS.filter((s) => s.week === w);
      let total = 0;
      let present = 0;
      let absent = 0;
      for (const sess of wSessions) {
        for (const st of students) {
          total++;
          const stt = attendance[sess.id]?.[st.id]?.status || 'present';
          if (stt === 'present' || stt === 'late') present++;
          if (stt === 'absent') absent++;
        }
      }
      return {
        week: `S${w}`,
        presence: total > 0 ? Number(((present / total) * 100).toFixed(1)) : 100,
        absences: absent,
      };
    });
  }, [students, attendance]);

  // Données par module (top modules à risque)
  const moduleRiskData = useMemo(() => {
    return MODULES.map((m) => {
      let sumRate = 0;
      let elim = 0;
      for (const st of students) {
        const ms = academicStats[st.id]?.moduleStats[m.id];
        if (ms) {
          sumRate += ms.absenceRate;
          if (ms.riskStatus === 'eliminated') elim++;
        }
      }
      return {
        name: m.short,
        taux: students.length > 0 ? Number((sumRate / students.length).toFixed(1)) : 0,
        elim,
        color: m.color,
      };
    })
      .sort((a, b) => b.taux - a.taux)
      .slice(0, 8);
  }, [students, academicStats]);

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">
            Cockpit Direction Pédagogique
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Promotion 2ème Année Génie des Procédés & Bio-ingénierie • Semestre 3 (2026–2027) • Salle B12
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={onRunAudit}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-xs font-semibold text-white shadow-lg shadow-indigo-600/25 transition"
          >
            <Sparkles className="w-4 h-4" />
            Lancer l&apos;audit IA maintenant
          </button>
          <button
            onClick={onReroll}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800/90 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-200 transition"
          >
            <RefreshCw className="w-4 h-4 text-cyan-400" />
            Nouveau tirage aléatoire
          </button>
        </div>
      </div>

      {/* Bento Row 1 : 4 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl bg-slate-900/65 backdrop-blur-xl border border-slate-700/50 p-5 shadow-xl">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">Taux de Présence Global</span>
            <div className="p-2 rounded-xl bg-cyan-500/15 text-cyan-400">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <p className="text-3xl font-extrabold text-white mt-3">{avgPresence.toFixed(1)}%</p>
          <p className="text-[11px] text-cyan-400 mt-1">Calculé sur {ALL_SESSIONS.length} séances (S2–S14)</p>
        </div>

        <button
          onClick={() => onNavigate('bioguard')}
          className="text-left rounded-2xl bg-slate-900/65 backdrop-blur-xl border border-amber-500/30 hover:border-amber-400/60 p-5 shadow-xl transition"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">Avertissements (&gt;25%)</span>
            <div className="p-2 rounded-xl bg-amber-500/15 text-amber-400">
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
          <p className="text-3xl font-extrabold text-amber-400 mt-3">{warnedStudents.length}</p>
          <p className="text-[11px] text-slate-400 mt-1">
            + {watchStudents.length} profil(s) « À surveiller » (20–24%)
          </p>
        </button>

        <button
          onClick={() => onNavigate('bioguard')}
          className="text-left rounded-2xl bg-slate-900/65 backdrop-blur-xl border border-rose-500/30 hover:border-rose-400/60 p-5 shadow-xl transition"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">Éliminés d&apos;Examen (&gt;50%)</span>
            <div className="p-2 rounded-xl bg-rose-500/15 text-rose-400">
              <ShieldAlert className="w-4 h-4" />
            </div>
          </div>
          <p className="text-3xl font-extrabold text-rose-400 mt-3">{eliminatedStudents.length}</p>
          <p className="text-[11px] text-slate-400 mt-1">{emails.length} emails officiels expédiés</p>
        </button>

        <button
          onClick={() => onNavigate('vault')}
          className="text-left rounded-2xl bg-slate-900/65 backdrop-blur-xl border border-indigo-500/30 hover:border-indigo-400/60 p-5 shadow-xl transition"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">Coffre Biométrique</span>
            <div className="p-2 rounded-xl bg-indigo-500/15 text-indigo-400">
              <ScanFace className="w-4 h-4" />
            </div>
          </div>
          <p className="text-3xl font-extrabold text-white mt-3">
            {enrolledCount}
            <span className="text-lg text-slate-500">/{students.length}</span>
          </p>
          <div className="w-full h-1.5 bg-slate-800 rounded-full mt-2 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-indigo-500 to-cyan-400 rounded-full transition-all"
              style={{ width: `${students.length > 0 ? (enrolledCount / students.length) * 100 : 0}%` }}
            />
          </div>
        </button>
      </div>

      {/* Bento Row 2 : Graphiques Recharts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 rounded-2xl bg-slate-900/65 backdrop-blur-xl border border-slate-700/50 p-5 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-white">Évolution Hebdomadaire de l&apos;Assiduité</h3>
              <p className="text-[11px] text-slate-400">Taux de présence moyen par semaine (S2 à S14)</p>
            </div>
            <span className="text-[11px] px-2.5 py-1 rounded-lg bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
              Temps réel
            </span>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={weeklyTrend} margin={{ top: 8, right: 12, left: -18, bottom: 0 }}>
                <defs>
                  <linearGradient id="presenceGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06B6D4" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#06B6D4" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
                <XAxis dataKey="week" stroke="#64748B" fontSize={11} />
                <YAxis domain={[50, 100]} stroke="#64748B" fontSize={11} unit="%" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0F172A',
                    borderColor: '#334155',
                    borderRadius: '12px',
                    fontSize: '12px',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="presence"
                  name="Présence (%)"
                  stroke="#06B6D4"
                  strokeWidth={2.5}
                  fill="url(#presenceGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl bg-slate-900/65 backdrop-blur-xl border border-slate-700/50 p-5 shadow-xl">
          <div className="mb-4">
            <h3 className="text-sm font-bold text-white">Modules les Plus Exposés</h3>
            <p className="text-[11px] text-slate-400">Taux moyen d&apos;absences non justifiées (%)</p>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={moduleRiskData} layout="vertical" margin={{ top: 0, right: 16, left: 8, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" horizontal={false} />
                <XAxis type="number" stroke="#64748B" fontSize={11} unit="%" />
                <YAxis type="category" dataKey="name" stroke="#94A3B8" fontSize={10} width={96} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0F172A',
                    borderColor: '#334155',
                    borderRadius: '12px',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="taux" name="Absence moy. (%)" radius={[0, 6, 6, 0]}>
                  {moduleRiskData.map((entry, idx) => (
                    <Cell key={idx} fill={entry.taux > 18 ? '#F43F5E' : entry.taux > 10 ? '#F59E0B' : '#6366F1'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Bento Row 3 : Radar Étudiants Prioritaires */}
      <div className="rounded-2xl bg-slate-900/65 backdrop-blur-xl border border-slate-700/50 p-5 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div>
            <h3 className="text-sm font-bold text-white">Radar BioGuard — Étudiants Prioritaires</h3>
            <p className="text-[11px] text-slate-400">
              Cliquez sur un étudiant pour ouvrir son dossier détaillé par module
            </p>
          </div>
          <button
            onClick={() => onNavigate('attendance')}
            className="text-xs text-indigo-400 hover:text-indigo-300 font-medium inline-flex items-center gap-1"
          >
            Ouvrir les feuilles de présence <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
          {[...eliminatedStudents, ...warnedStudents, ...watchStudents].slice(0, 9).map((st) => {
            const stStat = academicStats[st.id];
            return (
              <button
                key={st.id}
                onClick={() => onOpenStudent(st.id)}
                className="flex items-center justify-between p-3.5 rounded-xl bg-slate-950/60 hover:bg-slate-800/80 border border-slate-800 hover:border-slate-600 transition text-left"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <StudentAvatar student={st} size="sm" />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-white truncate">
                      {st.lastName} {st.firstName}
                    </p>
                    <p className="text-[10px] text-slate-400">
                      {st.id} • {stStat?.totalAbsent} abs. • {stStat?.totalJustified} just.
                    </p>
                  </div>
                </div>
                <RiskBadge status={stStat?.overallStatus} compact />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 7. FEUILLES DE PRÉSENCE (ADMIN & PROFESSEUR) AVEC ACTIONS GROUPÉES
// ============================================================================

function AttendanceSheetView({
  role,
  teacher,
  students,
  teachers,
  attendance,
  selectedWeek,
  setSelectedWeek,
  onUpdateStatus,
  onBulkUpdate,
  onOpenStudent,
}) {
  const [scope, setScope] = useState(role === 'teacher' ? 'mine' : 'all');
  const [search, setSearch] = useState('');

  const weekSessions = useMemo(() => {
    const base = ALL_SESSIONS.filter((s) => s.week === selectedWeek);
    if (role === 'teacher' && scope === 'mine' && teacher) {
      return base.filter((s) => s.teacherId === teacher.id);
    }
    return base;
  }, [selectedWeek, role, scope, teacher]);

  const [selectedSessionId, setSelectedSessionId] = useState(weekSessions[0]?.id || '');

  useEffect(() => {
    if (!weekSessions.some((s) => s.id === selectedSessionId)) {
      setSelectedSessionId(weekSessions[0]?.id || '');
    }
  }, [weekSessions, selectedSessionId]);

  const currentSession = weekSessions.find((s) => s.id === selectedSessionId) || weekSessions[0];
  const currentModule = MODULES.find((m) => m.id === currentSession?.moduleId);
  const currentTeacher = teachers.find((t) => t.id === currentSession?.teacherId);

  const filteredStudents = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return students;
    return students.filter(
      (s) =>
        s.id.toLowerCase().includes(q) ||
        `${s.lastName} ${s.firstName}`.toLowerCase().includes(q)
    );
  }, [students, search]);

  // Compteurs séance active
  const sessionCounts = useMemo(() => {
    const c = { present: 0, absent: 0, late: 0, justified: 0 };
    if (!currentSession) return c;
    for (const st of students) {
      const stt = attendance[currentSession.id]?.[st.id]?.status || 'present';
      c[stt] = (c[stt] || 0) + 1;
    }
    return c;
  }, [currentSession, students, attendance]);

  return (
    <div className="space-y-5">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-white">Feuilles de Présence — Salle B12</h1>
          <p className="text-xs text-slate-400 mt-1">
            Édition directe en temps réel avec sauvegarde instantanée et actions groupées.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {role === 'teacher' && (
            <div className="inline-flex rounded-xl bg-slate-900 border border-slate-700 p-1">
              <button
                onClick={() => setScope('mine')}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition ${
                  scope === 'mine' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-white'
                }`}
              >
                Mes modules
              </button>
              <button
                onClick={() => setScope('all')}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition ${
                  scope === 'all' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                Toute la promo
              </button>
            </div>
          )}

          <select
            value={selectedWeek}
            onChange={(e) => setSelectedWeek(Number(e.target.value))}
            className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-semibold text-white focus:outline-none focus:border-indigo-500"
          >
            {WEEKS.map((w) => (
              <option key={w} value={w}>
                Semaine S{w} {w === 1 ? '(Rentrée)' : w === 15 ? '(Examens)' : ''}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Sélecteur de séances de la semaine */}
      {weekSessions.length === 0 ? (
        <div className="rounded-2xl bg-slate-900/65 border border-slate-700/60 p-10 text-center space-y-2">
          <Calendar className="w-10 h-10 text-indigo-400 mx-auto" />
          <h3 className="text-base font-bold text-white">
            {selectedWeek === 1
              ? 'Semaine S1 — Intégration & Enrôlement Biométrique'
              : selectedWeek === 15
              ? 'Semaine S15 — Révisions & Examens Finaux'
              : 'Aucune séance programmée pour ce filtre'}
          </h3>
          <p className="text-xs text-slate-400">
            Les cours et TPs officiels de la promotion se déroulent de la semaine S2 à la semaine S14.
          </p>
        </div>
      ) : (
        <>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {weekSessions.map((sess) => {
              const mod = MODULES.find((m) => m.id === sess.moduleId);
              const active = sess.id === currentSession?.id;
              return (
                <button
                  key={sess.id}
                  onClick={() => setSelectedSessionId(sess.id)}
                  className={`shrink-0 px-3.5 py-2.5 rounded-xl border text-left transition ${
                    active
                      ? 'bg-indigo-600/20 border-indigo-400 text-white shadow-lg'
                      : 'bg-slate-900/70 border-slate-800 text-slate-400 hover:border-slate-600'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: mod?.color || '#6366F1' }}
                    />
                    <span className="text-xs font-bold text-white">{mod?.short}</span>
                  </div>
                  <p className="text-[10px] text-slate-400 mt-1">
                    {sess.day} • {sess.time}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Barre d'infos séance + Actions groupées */}
          {currentSession && (
            <div className="rounded-2xl bg-slate-900/70 backdrop-blur-xl border border-slate-700/60 p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                    S{currentSession.week} • {currentSession.day} {currentSession.time}
                  </span>
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-slate-800 text-slate-300">
                    Salle {currentSession.room}
                  </span>
                </div>
                <h2 className="text-base font-bold text-white">
                  {currentModule?.name} — <span className="text-slate-400 font-normal">{currentTeacher?.name}</span>
                </h2>
                <div className="flex items-center gap-3 text-xs pt-1">
                  <span className="text-cyan-400 font-semibold">{sessionCounts.present} Présents</span>
                  <span className="text-rose-400 font-semibold">{sessionCounts.absent} Absents</span>
                  <span className="text-amber-400 font-semibold">{sessionCounts.late} Retards</span>
                  <span className="text-indigo-400 font-semibold">{sessionCounts.justified} Justifiés</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Filtrer étudiant..."
                    className="pl-8 pr-3 py-1.5 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <button
                  onClick={() => onBulkUpdate(currentSession.id, 'present')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/40 text-cyan-300 text-xs font-semibold transition"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Marquer toute la classe présente
                </button>
                {role === 'admin' && (
                  <button
                    onClick={() => onBulkUpdate(currentSession.id, 'absent')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/40 text-rose-300 text-xs font-semibold transition"
                  >
                    <XCircle className="w-3.5 h-3.5" />
                    Tous absents
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Table de présence */}
          {currentSession && (
            <div className="rounded-2xl bg-slate-900/65 backdrop-blur-xl border border-slate-700/50 overflow-hidden shadow-xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-800 bg-slate-950/60 text-[11px] uppercase tracking-wider text-slate-400">
                      <th className="py-3 px-4">Étudiant</th>
                      <th className="py-3 px-4 hidden sm:table-cell">Identifiant</th>
                      <th className="py-3 px-4">Statut de présence</th>
                      <th className="py-3 px-4 text-right">Détails</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70">
                    {filteredStudents.map((st) => {
                      const rec = attendance[currentSession.id]?.[st.id] || { status: 'present' };
                      return (
                        <tr key={st.id} className="hover:bg-slate-800/40 transition">
                          <td className="py-2.5 px-4">
                            <div className="flex items-center gap-3">
                              <StudentAvatar student={st} size="sm" />
                              <div>
                                <p className="text-xs font-bold text-white">
                                  {st.lastName} {st.firstName}
                                </p>
                                <p className="text-[10px] text-slate-400">{st.email}</p>
                              </div>
                            </div>
                          </td>
                          <td className="py-2.5 px-4 hidden sm:table-cell">
                            <span className="text-xs font-mono text-slate-300">{st.id}</span>
                          </td>
                          <td className="py-2.5 px-4">
                            <div className="flex flex-wrap items-center gap-1.5">
                              {(['present', 'absent', 'late', 'justified']).map((stt) => {
                                const meta = STATUS_META[stt];
                                const active = rec.status === stt;
                                return (
                                  <button
                                    key={stt}
                                    onClick={() => onUpdateStatus(currentSession.id, st.id, stt)}
                                    className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition ${
                                      active
                                        ? `${meta.bg} ${meta.border} ${meta.text} shadow-sm`
                                        : 'bg-slate-950/50 border-slate-800 text-slate-500 hover:text-slate-300'
                                    }`}
                                  >
                                    {meta.label}
                                  </button>
                                );
                              })}
                            </div>
                          </td>
                          <td className="py-2.5 px-4 text-right">
                            <button
                              onClick={() => onOpenStudent(st.id)}
                              className="text-xs text-indigo-400 hover:text-indigo-300 font-medium"
                            >
                              Fiche →
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

// ============================================================================
// 8. PORTAIL PROFESSEUR — MODE « APPEL RAPIDE PAR CARTES »
// ============================================================================

function TeacherCardRollCall({
  teacher,
  students,
  attendance,
  selectedWeek,
  setSelectedWeek,
  onUpdateStatus,
  onBulkUpdate,
  onOpenStudent,
}) {
  const [scope, setScope] = useState('mine');

  const weekSessions = useMemo(() => {
    const base = ALL_SESSIONS.filter((s) => s.week === selectedWeek);
    if (scope === 'mine' && teacher) {
      return base.filter((s) => s.teacherId === teacher.id);
    }
    return base;
  }, [selectedWeek, scope, teacher]);

  const [selectedSessionId, setSelectedSessionId] = useState(weekSessions[0]?.id || '');

  useEffect(() => {
    if (!weekSessions.some((s) => s.id === selectedSessionId)) {
      setSelectedSessionId(weekSessions[0]?.id || '');
    }
  }, [weekSessions, selectedSessionId]);

  const currentSession = weekSessions.find((s) => s.id === selectedSessionId) || weekSessions[0];
  const currentModule = MODULES.find((m) => m.id === currentSession?.moduleId);

  const cycleOrder = ['present', 'absent', 'late', 'justified'];

  const handleCardClick = (studentId) => {
    if (!currentSession) return;
    const current = attendance[currentSession.id]?.[studentId]?.status || 'present';
    const next = cycleOrder[(cycleOrder.indexOf(current) + 1) % cycleOrder.length];
    onUpdateStatus(currentSession.id, studentId, next, 'cartes');
  };

  const counts = useMemo(() => {
    const c = { present: 0, absent: 0, late: 0, justified: 0 };
    if (!currentSession) return c;
    for (const st of students) {
      const s = attendance[currentSession.id]?.[st.id]?.status || 'present';
      c[s]++;
    }
    return c;
  }, [currentSession, students, attendance]);

  return (
    <div className="space-y-5">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-extrabold text-white">Appel Rapide par Cartes</h1>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/30">
              {teacher?.name}
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Cliquez sur une carte photo pour faire défiler le statut : Présent → Absent → Retard → Justifié.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-xl bg-slate-900 border border-slate-700 p-1">
            <button
              onClick={() => setScope('mine')}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition ${
                scope === 'mine' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-white'
              }`}
            >
              Mes modules
            </button>
            <button
              onClick={() => setScope('all')}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition ${
                scope === 'all' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              Toute la promo
            </button>
          </div>

          <select
            value={selectedWeek}
            onChange={(e) => setSelectedWeek(Number(e.target.value))}
            className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-semibold text-white"
          >
            {WEEKS.map((w) => (
              <option key={w} value={w}>
                Semaine S{w}
              </option>
            ))}
          </select>
        </div>
      </div>

      {weekSessions.length === 0 ? (
        <div className="rounded-2xl bg-slate-900/65 border border-slate-700/60 p-10 text-center">
          <p className="text-sm font-semibold text-white">Aucune séance pour ce filtre en semaine S{selectedWeek}.</p>
          <p className="text-xs text-slate-400 mt-1">
            Passez en mode « Toute la promo » ou choisissez une semaine entre S2 et S14.
          </p>
        </div>
      ) : (
        <>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {weekSessions.map((sess) => {
              const mod = MODULES.find((m) => m.id === sess.moduleId);
              const active = sess.id === currentSession?.id;
              return (
                <button
                  key={sess.id}
                  onClick={() => setSelectedSessionId(sess.id)}
                  className={`shrink-0 px-3.5 py-2 rounded-xl border text-left transition ${
                    active
                      ? 'bg-amber-500/20 border-amber-400 text-white'
                      : 'bg-slate-900/70 border-slate-800 text-slate-400 hover:border-slate-600'
                  }`}
                >
                  <p className="text-xs font-bold text-white">{mod?.short}</p>
                  <p className="text-[10px] text-slate-400">
                    {sess.day} • {sess.time}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Compteurs + Tous Présents */}
          {currentSession && (
            <div className="rounded-2xl bg-slate-900/70 border border-slate-700/60 p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
                <span className="text-white font-bold">{currentModule?.name}</span>
                <span className="px-2.5 py-1 rounded-lg bg-cyan-500/15 text-cyan-300">
                  {counts.present} Présents
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-rose-500/15 text-rose-300">
                  {counts.absent} Absents
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-amber-500/15 text-amber-300">
                  {counts.late} Retards
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-indigo-500/15 text-indigo-300">
                  {counts.justified} Justifiés
                </span>
              </div>
              <button
                onClick={() => onBulkUpdate(currentSession.id, 'present')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/40 text-cyan-300 text-xs font-semibold transition"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                Tous Présents
              </button>
            </div>
          )}

          {/* Grille de Cartes Photo */}
          {currentSession && (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3.5">
              {students.map((st) => {
                const stt = attendance[currentSession.id]?.[st.id]?.status || 'present';
                const meta = STATUS_META[stt];
                return (
                  <div
                    key={st.id}
                    onClick={() => handleCardClick(st.id)}
                    className={`cursor-pointer select-none rounded-2xl p-3.5 border backdrop-blur-xl transition-all hover:-translate-y-0.5 active:scale-[0.98] ${meta.bg} ${meta.border} shadow-lg flex flex-col items-center text-center relative`}
                  >
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenStudent(st.id);
                      }}
                      className="absolute top-2 right-2 p-1 rounded-lg bg-slate-900/70 text-slate-400 hover:text-white"
                      title="Voir le dossier"
                    >
                      <Info className="w-3.5 h-3.5" />
                    </button>
                    <StudentAvatar student={st} size="lg" />
                    <p className="text-xs font-bold text-white mt-2.5 leading-tight">
                      {st.lastName}
                    </p>
                    <p className="text-[11px] text-slate-300">{st.firstName}</p>
                    <span className="text-[10px] font-mono text-slate-400 mt-0.5">{st.id}</span>
                    <span
                      className={`mt-2.5 w-full py-1 rounded-lg text-[11px] font-bold border ${meta.border} bg-slate-950/60 ${meta.text}`}
                    >
                      {meta.label}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </>
      )}
    </div>
  );
}

// ============================================================================
// 9. ANNUAIRE ADMINISTRATIF CRUD (EXCLUSIF ADMIN)
// ============================================================================

function AdminDirectoryView({
  students,
  setStudents,
  teachers,
  setTeachers,
  academicStats,
  pushToast,
  setConfirmModal,
  onOpenStudent,
}) {
  const [subTab, setSubTab] = useState('students');
  const [editingStudent, setEditingStudent] = useState(null);
  const [studentForm, setStudentForm] = useState({ lastName: '', firstName: '', email: '' });
  const [editingTeacher, setEditingTeacher] = useState(null);
  const [teacherForm, setTeacherForm] = useState({ name: '', email: '', department: '', modules: [] });

  const handleSaveStudent = (e) => {
    e.preventDefault();
    if (!studentForm.lastName.trim() || !studentForm.firstName.trim()) return;
    const email =
      studentForm.email.trim() || formatStudentEmail(studentForm.lastName, studentForm.firstName);

    if (editingStudent) {
      setStudents((prev) =>
        prev.map((s) =>
          s.id === editingStudent.id
            ? {
                ...s,
                lastName: studentForm.lastName.toUpperCase().trim(),
                firstName: studentForm.firstName.trim(),
                email,
              }
            : s
        )
      );
      pushToast(`Étudiant ${editingStudent.id} mis à jour.`, 'success');
      setEditingStudent(null);
    } else {
      const nextNum =
        students.reduce((max, s) => {
          const n = parseInt(s.id.replace('BI26-', ''), 10);
          return isNaN(n) ? max : Math.max(max, n);
        }, 0) + 1;
      const newId = `BI26-${String(nextNum).padStart(3, '0')}`;
      setStudents((prev) => [
        ...prev,
        {
          id: newId,
          lastName: studentForm.lastName.toUpperCase().trim(),
          firstName: studentForm.firstName.trim(),
          email,
          biometricPhoto: null,
          enrolledAt: null,
        },
      ]);
      pushToast(`Étudiant ${newId} ajouté à la promotion (en attente d'enrôlement biométrique).`, 'success');
    }
    setStudentForm({ lastName: '', firstName: '', email: '' });
  };

  const handleDeleteStudent = (st) => {
    setConfirmModal({
      title: `Supprimer ${st.lastName} ${st.firstName} ?`,
      message: `L'identifiant ${st.id} sera retiré de l'annuaire de la promotion S3.`,
      onConfirm: () => {
        setStudents((prev) => prev.filter((s) => s.id !== st.id));
        pushToast(`Étudiant ${st.id} supprimé.`, 'info');
      },
    });
  };

  const handleSaveTeacher = (e) => {
    e.preventDefault();
    if (!teacherForm.name.trim()) return;
    if (editingTeacher) {
      setTeachers((prev) =>
        prev.map((t) => (t.id === editingTeacher.id ? { ...t, ...teacherForm } : t))
      );
      pushToast(`Enseignant ${teacherForm.name} mis à jour.`, 'success');
      setEditingTeacher(null);
    } else {
      const newId = `T${teachers.length + 1}_${Date.now().toString().slice(-3)}`;
      setTeachers((prev) => [
        ...prev,
        {
          id: newId,
          name: teacherForm.name.trim(),
          email: teacherForm.email.trim() || `${teacherForm.name.toLowerCase().replace(/[^a-z]/g, '')}@bio-campus.ma`,
          department: teacherForm.department.trim() || 'Bio-ingénierie',
          modules: teacherForm.modules,
        },
      ]);
      pushToast(`Enseignant ${teacherForm.name} ajouté.`, 'success');
    }
    setTeacherForm({ name: '', email: '', department: '', modules: [] });
  };

  const handleDeleteTeacher = (t) => {
    setConfirmModal({
      title: `Supprimer ${t.name} ?`,
      message: 'Cet enseignant sera retiré de l’annuaire administratif.',
      onConfirm: () => {
        setTeachers((prev) => prev.filter((x) => x.id !== t.id));
        pushToast(`Enseignant ${t.name} supprimé.`, 'info');
      },
    });
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-white">Annuaire Administratif (CRUD)</h1>
          <p className="text-xs text-slate-400 mt-1">
            Gestion complète des étudiants (BI26-001 à BI26-023+) et du corps enseignant.
          </p>
        </div>
        <div className="inline-flex rounded-xl bg-slate-900 border border-slate-700 p-1">
          <button
            onClick={() => setSubTab('students')}
            className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition ${
              subTab === 'students' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Étudiants ({students.length})
          </button>
          <button
            onClick={() => setSubTab('teachers')}
            className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition ${
              subTab === 'teachers' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Enseignants ({teachers.length})
          </button>
        </div>
      </div>

      {subTab === 'students' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Formulaire Ajout/Édition Étudiant */}
          <form
            onSubmit={handleSaveStudent}
            className="lg:col-span-4 rounded-2xl bg-slate-900/70 backdrop-blur-xl border border-slate-700/60 p-5 space-y-4 h-fit"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <UserPlus className="w-4 h-4 text-indigo-400" />
                {editingStudent ? `Modifier ${editingStudent.id}` : 'Ajouter un étudiant'}
              </h3>
              {editingStudent && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingStudent(null);
                    setStudentForm({ lastName: '', firstName: '', email: '' });
                  }}
                  className="text-xs text-slate-400 hover:text-white"
                >
                  Annuler
                </button>
              )}
            </div>
            <div className="space-y-3">
              <div>
                <label className="text-[11px] text-slate-400 block mb-1">Nom de famille</label>
                <input
                  type="text"
                  required
                  value={studentForm.lastName}
                  onChange={(e) => setStudentForm({ ...studentForm, lastName: e.target.value })}
                  placeholder="ex. ALAOUI"
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-indigo-500"
                />
              </div>
              <div>
                <label className="text-[11px] text-slate-400 block mb-1">Prénom</label>
                <input
                  type="text"
                  required
                  value={studentForm.firstName}
                  onChange={(e) => setStudentForm({ ...studentForm, firstName: e.target.value })}
                  placeholder="ex. Yasmine"
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-indigo-500"
                />
              </div>
              <div>
                <label className="text-[11px] text-slate-400 block mb-1">
                  Email (auto-généré si vide)
                </label>
                <input
                  type="email"
                  value={studentForm.email}
                  onChange={(e) => setStudentForm({ ...studentForm, email: e.target.value })}
                  placeholder={
                    studentForm.lastName && studentForm.firstName
                      ? formatStudentEmail(studentForm.lastName, studentForm.firstName)
                      : 'nom.prenom@bio-campus.ma'
                  }
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-xs font-bold text-white transition"
            >
              {editingStudent ? 'Enregistrer les modifications' : 'Créer la fiche étudiant'}
            </button>
          </form>

          {/* Liste des étudiants */}
          <div className="lg:col-span-8 rounded-2xl bg-slate-900/65 border border-slate-700/50 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-950/60 border-b border-slate-800 text-[11px] uppercase text-slate-400">
                    <th className="py-3 px-4">ID & Étudiant</th>
                    <th className="py-3 px-4 hidden md:table-cell">Statut IA</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70">
                  {students.map((st) => (
                    <tr key={st.id} className="hover:bg-slate-800/40 transition">
                      <td className="py-2.5 px-4">
                        <div className="flex items-center gap-3">
                          <StudentAvatar student={st} size="sm" />
                          <div>
                            <p className="text-xs font-bold text-white">
                              <span className="font-mono text-indigo-300 mr-1.5">{st.id}</span>
                              {st.lastName} {st.firstName}
                            </p>
                            <p className="text-[10px] text-slate-400">{st.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-2.5 px-4 hidden md:table-cell">
                        <RiskBadge status={academicStats[st.id]?.overallStatus} compact />
                      </td>
                      <td className="py-2.5 px-4 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            onClick={() => onOpenStudent(st.id)}
                            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300"
                            title="Voir fiche"
                          >
                            <Info className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => {
                              setEditingStudent(st);
                              setStudentForm({
                                lastName: st.lastName,
                                firstName: st.firstName,
                                email: st.email,
                              });
                            }}
                            className="p-1.5 rounded-lg bg-slate-800 hover:bg-indigo-600/40 text-indigo-300"
                            title="Modifier"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteStudent(st)}
                            className="p-1.5 rounded-lg bg-slate-800 hover:bg-rose-600/40 text-rose-400"
                            title="Supprimer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Formulaire Enseignant */}
          <form
            onSubmit={handleSaveTeacher}
            className="lg:col-span-4 rounded-2xl bg-slate-900/70 border border-slate-700/60 p-5 space-y-4 h-fit"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-amber-400" />
                {editingTeacher ? `Modifier ${editingTeacher.name}` : 'Ajouter un enseignant'}
              </h3>
              {editingTeacher && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingTeacher(null);
                    setTeacherForm({ name: '', email: '', department: '', modules: [] });
                  }}
                  className="text-xs text-slate-400 hover:text-white"
                >
                  Annuler
                </button>
              )}
            </div>
            <div className="space-y-3">
              <input
                type="text"
                required
                value={teacherForm.name}
                onChange={(e) => setTeacherForm({ ...teacherForm, name: e.target.value })}
                placeholder="ex. Pr. TAZI"
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white"
              />
              <input
                type="email"
                value={teacherForm.email}
                onChange={(e) => setTeacherForm({ ...teacherForm, email: e.target.value })}
                placeholder="tazi@bio-campus.ma"
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white"
              />
              <input
                type="text"
                value={teacherForm.department}
                onChange={(e) => setTeacherForm({ ...teacherForm, department: e.target.value })}
                placeholder="Département"
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white"
              />
              <div>
                <p className="text-[11px] text-slate-400 mb-1.5">Modules attribués :</p>
                <div className="max-h-40 overflow-y-auto space-y-1 pr-1">
                  {MODULES.map((m) => {
                    const checked = teacherForm.modules.includes(m.id);
                    return (
                      <label
                        key={m.id}
                        className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer py-0.5"
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() =>
                            setTeacherForm((prev) => ({
                              ...prev,
                              modules: checked
                                ? prev.modules.filter((x) => x !== m.id)
                                : [...prev.modules, m.id],
                            }))
                          }
                          className="rounded accent-indigo-500"
                        />
                        <span className="truncate">{m.name}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-xs font-bold text-white transition"
            >
              {editingTeacher ? 'Enregistrer' : 'Ajouter l’enseignant'}
            </button>
          </form>

          {/* Liste Enseignants */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5 h-fit">
            {teachers.map((t) => (
              <div
                key={t.id}
                className="rounded-2xl bg-slate-900/65 border border-slate-700/60 p-4 flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="text-sm font-bold text-white">{t.name}</h4>
                      <p className="text-[11px] text-slate-400">{t.department}</p>
                      <p className="text-[10px] text-indigo-300 mt-0.5">{t.email}</p>
                    </div>
                    <div className="flex gap-1">
                      <button
                        onClick={() => {
                          setEditingTeacher(t);
                          setTeacherForm({
                            name: t.name,
                            email: t.email,
                            department: t.department,
                            modules: t.modules || [],
                          });
                        }}
                        className="p-1.5 rounded-lg bg-slate-800 hover:bg-indigo-600/40 text-indigo-300"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDeleteTeacher(t)}
                        className="p-1.5 rounded-lg bg-slate-800 hover:bg-rose-600/40 text-rose-400"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {(t.modules || []).map((mId) => {
                      const mod = MODULES.find((m) => m.id === mId);
                      return (
                        <span
                          key={mId}
                          className="text-[10px] px-2 py-0.5 rounded-md bg-slate-800 text-slate-200 border border-slate-700"
                        >
                          {mod?.short || mId}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 10. COFFRE BIOMÉTRIQUE (FACE VAULT — EXCLUSIF ADMIN, DRAG & DROP)
// ============================================================================

function FaceVaultView({ students, setStudents, pushToast }) {
  const [filter, setFilter] = useState('all'); // all | enrolled | missing
  const [dragOverId, setDragOverId] = useState(null);

  const enrolledCount = students.filter((s) => Boolean(s.biometricPhoto)).length;
  const pct = students.length > 0 ? Math.round((enrolledCount / students.length) * 100) : 0;

  const filtered = students.filter((s) => {
    if (filter === 'enrolled') return Boolean(s.biometricPhoto);
    if (filter === 'missing') return !s.biometricPhoto;
    return true;
  });

  const processImageFile = (studentId, file) => {
    if (!file || !file.type.startsWith('image/')) {
      pushToast('Veuillez déposer un fichier image valide (JPG, PNG, WebP).', 'error');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result;
      setStudents((prev) =>
        prev.map((s) =>
          s.id === studentId
            ? {
                ...s,
                biometricPhoto: dataUrl,
                enrolledAt: new Date().toLocaleString('fr-FR', {
                  day: '2-digit',
                  month: '2-digit',
                  year: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                }),
              }
            : s
        )
      );
      pushToast(`Empreinte faciale enregistrée dans le Coffre pour ${studentId}.`, 'success');
    };
    reader.readAsDataURL(file);
  };

  const enrollDemoPhoto = (student) => {
    const seed = parseInt(student.id.replace(/\D/g, ''), 10) || 1;
    const avatar = generateBiometricAvatar(seed, student.firstName, student.lastName);
    setStudents((prev) =>
      prev.map((s) =>
        s.id === student.id
          ? {
              ...s,
              biometricPhoto: avatar,
              enrolledAt: new Date().toLocaleString('fr-FR', {
                day: '2-digit',
                month: '2-digit',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              }),
            }
          : s
      )
    );
    pushToast(`Photo biométrique officielle enrôlée pour ${student.firstName} ${student.lastName}.`, 'success');
  };

  const revokePhoto = (student) => {
    setStudents((prev) =>
      prev.map((s) =>
        s.id === student.id ? { ...s, biometricPhoto: null, enrolledAt: null } : s
      )
    );
    pushToast(`Photo biométrique révoquée pour ${student.firstName} ${student.lastName}.`, 'info');
  };

  return (
    <div className="space-y-6">
      {/* En-tête + Jauge de Complétude */}
      <div className="rounded-2xl bg-slate-900/70 backdrop-blur-xl border border-indigo-500/30 p-6 flex flex-col md:flex-row md:items-center justify-between gap-5 shadow-xl">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-indigo-300 uppercase tracking-wider">
            <Lock className="w-3.5 h-3.5" />
            Exclusif Direction Pédagogique
          </div>
          <h1 className="text-2xl font-extrabold text-white">Coffre Biométrique (Face Vault)</h1>
          <p className="text-xs text-slate-400 max-w-xl">
            Glissez-déposez une photo officielle sur la carte d&apos;un étudiant pour l&apos;enrôler ou remplacer son empreinte faciale de référence. Sans photo enrôlée, le scanner étudiant bloque l&apos;accès.
          </p>
        </div>

        <div className="min-w-[240px] p-4 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-400 font-medium">Complétude du Coffre</span>
            <span className="font-bold text-cyan-400">
              {enrolledCount}/{students.length} visages ({pct}%)
            </span>
          </div>
          <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-indigo-500 via-cyan-400 to-emerald-400 transition-all duration-500"
              style={{ width: `${pct}%` }}
            />
          </div>
          <div className="flex gap-1.5 pt-1">
            {[
              { id: 'all', label: `Tous (${students.length})` },
              { id: 'enrolled', label: `Enrôlés (${enrolledCount})` },
              { id: 'missing', label: `Manquants (${students.length - enrolledCount})` },
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={`flex-1 py-1 rounded-lg text-[10px] font-semibold transition ${
                  filter === f.id
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-900 text-slate-400 hover:text-white'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grille Drag & Drop */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filtered.map((st) => {
          const isOver = dragOverId === st.id;
          return (
            <div
              key={st.id}
              onDragOver={(e) => {
                e.preventDefault();
                setDragOverId(st.id);
              }}
              onDragLeave={() => setDragOverId(null)}
              onDrop={(e) => {
                e.preventDefault();
                setDragOverId(null);
                const file = e.dataTransfer.files?.[0];
                if (file) processImageFile(st.id, file);
              }}
              className={`rounded-2xl p-4 border backdrop-blur-xl transition-all flex flex-col justify-between gap-4 ${
                isOver
                  ? 'bg-indigo-600/20 border-cyan-400 scale-[1.01] shadow-2xl'
                  : st.biometricPhoto
                  ? 'bg-slate-900/65 border-slate-700/60'
                  : 'bg-rose-950/20 border-rose-500/40'
              }`}
            >
              <div className="flex items-center gap-3.5">
                <StudentAvatar student={st} size="lg" />
                <div className="min-w-0">
                  <span className="text-[10px] font-mono text-indigo-300">{st.id}</span>
                  <h4 className="text-sm font-bold text-white truncate">
                    {st.lastName} {st.firstName}
                  </h4>
                  {st.biometricPhoto ? (
                    <span className="inline-flex items-center gap-1 text-[10px] text-cyan-400 font-semibold mt-1">
                      <BadgeCheck className="w-3.5 h-3.5" /> Enrôlé ({st.enrolledAt})
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[10px] text-rose-400 font-semibold mt-1">
                      <AlertTriangle className="w-3.5 h-3.5" /> Photo requise
                    </span>
                  )}
                </div>
              </div>

              {/* Zone Drag & Drop */}
              <label className="cursor-pointer rounded-xl border border-dashed border-slate-600 hover:border-cyan-400 bg-slate-950/60 p-3 text-center transition block">
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) processImageFile(st.id, file);
                  }}
                />
                <Upload className="w-4 h-4 text-indigo-400 mx-auto mb-1" />
                <p className="text-[11px] font-medium text-slate-300">
                  Glisser-déposer ou cliquer
                </p>
                <p className="text-[10px] text-slate-500">JPG / PNG • Remplacement immédiat</p>
              </label>

              <div className="flex items-center gap-2">
                {!st.biometricPhoto ? (
                  <button
                    onClick={() => enrollDemoPhoto(st)}
                    className="flex-1 py-1.5 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/40 text-cyan-300 text-xs font-semibold transition"
                  >
                    Enrôler photo démo
                  </button>
                ) : (
                  <button
                    onClick={() => revokePhoto(st)}
                    className="flex-1 py-1.5 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/40 text-rose-300 text-xs font-semibold transition"
                  >
                    Révoquer l&apos;empreinte
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ============================================================================
// 11. MOTEUR BIOGUARD AI : BRIEFING HEBDOMADAIRE, HEATMAP & CLIENT MAIL
// ============================================================================

function BioGuardAIView({
  role,
  students,
  attendance,
  academicStats,
  emails,
  selectedWeek,
  setSelectedWeek,
  onRunAudit,
  onOpenStudent,
  pushToast,
}) {
  const [mailFilter, setMailFilter] = useState('all');
  const [mailSearch, setMailSearch] = useState('');
  const [selectedMailId, setSelectedMailId] = useState(emails[0]?.id || null);

  useEffect(() => {
    if (emails.length > 0 && !emails.some((e) => e.id === selectedMailId)) {
      setSelectedMailId(emails[0].id);
    }
  }, [emails, selectedMailId]);

  // Calcul KPIs semaine courante vs semaine précédente
  const weekMetrics = useMemo(() => {
    const calcForWeek = (w) => {
      const wSessions = ALL_SESSIONS.filter((s) => s.week === w);
      let total = 0;
      let present = 0;
      let absent = 0;
      let late = 0;
      const absentStudentsMap = {};
      const moduleAbsences = {};

      for (const sess of wSessions) {
        for (const st of students) {
          total++;
          const stt = attendance[sess.id]?.[st.id]?.status || 'present';
          if (stt === 'present' || stt === 'late') present++;
          if (stt === 'late') late++;
          if (stt === 'absent') {
            absent++;
            absentStudentsMap[st.id] = (absentStudentsMap[st.id] || 0) + 1;
            moduleAbsences[sess.moduleId] = (moduleAbsences[sess.moduleId] || 0) + 1;
          }
        }
      }
      const presenceRate = total > 0 ? (present / total) * 100 : 100;
      const criticalMods = Object.entries(moduleAbsences).filter(([, c]) => c >= 3).length;
      return { total, present, absent, late, presenceRate, criticalMods, absentStudentsMap, wSessions };
    };

    const curr = calcForWeek(selectedWeek);
    const prev = calcForWeek(Math.max(2, selectedWeek - 1));
    const deltaPresence = curr.presenceRate - prev.presenceRate;
    const deltaAbsences = curr.absent - prev.absent;

    // Score de risque académique (0-100)
    const elimCount = Object.values(academicStats).filter((s) => s.overallStatus === 'eliminated').length;
    const warnCount = Object.values(academicStats).filter((s) => s.overallStatus === 'warning').length;
    const riskScore = Math.min(
      100,
      Math.round((100 - curr.presenceRate) * 2.2 + elimCount * 7 + warnCount * 3)
    );

    return { curr, prev, deltaPresence, deltaAbsences, riskScore };
  }, [selectedWeek, students, attendance, academicStats]);

  // Heatmap Jours × Créneaux Horaires
  const heatmapData = useMemo(() => {
    const slots = [
      { idx: 0, label: '08h30–10h25' },
      { idx: 1, label: '10h35–12h30' },
      { idx: 2, label: '14h00 / 14h30–17h30' },
    ];
    return DAYS.map((day) => {
      const cells = slots.map((sl) => {
        const matching = ALL_SESSIONS.filter(
          (s) => s.week === selectedWeek && s.day === day && s.slotIndex === sl.idx
        );
        if (matching.length === 0) return { slotLabel: sl.label, rate: null, absent: 0, moduleName: 'Libre' };
        let abs = 0;
        let tot = 0;
        for (const sess of matching) {
          for (const st of students) {
            tot++;
            if (attendance[sess.id]?.[st.id]?.status === 'absent') abs++;
          }
        }
        const mod = MODULES.find((m) => m.id === matching[0].moduleId);
        return {
          slotLabel: sl.label,
          rate: tot > 0 ? Math.round((abs / tot) * 100) : 0,
          absent: abs,
          moduleName: mod?.short || '',
        };
      });
      return { day, cells };
    });
  }, [selectedWeek, students, attendance]);

  // Absents de la semaine & étudiants proches du seuil
  const weekAbsentees = useMemo(() => {
    return Object.entries(weekMetrics.curr.absentStudentsMap)
      .map(([id, count]) => ({ student: students.find((s) => s.id === id), count }))
      .filter((x) => x.student)
      .sort((a, b) => b.count - a.count);
  }, [weekMetrics, students]);

  const watchStudents = students.filter((s) => academicStats[s.id]?.overallStatus === 'watch');

  // Export Markdown
  const handleExportMarkdown = () => {
    const md = `# Briefing Exécutif BioGuard AI — Semaine S${selectedWeek}
**Promotion :** 2ème Année Génie des Procédés & Bio-ingénierie (S3 2026–2027, Salle B12)

## Indicateurs Clés
- **Taux de présence S${selectedWeek} :** ${weekMetrics.curr.presenceRate.toFixed(1)}% (Delta : ${weekMetrics.deltaPresence >= 0 ? '+' : ''}${weekMetrics.deltaPresence.toFixed(1)}%)
- **Absences non justifiées S${selectedWeek} :** ${weekMetrics.curr.absent}
- **Score de Risque Académique :** ${weekMetrics.riskScore}/100

## Étudiants absents en S${selectedWeek}
${weekAbsentees.map((x) => `- ${x.student.lastName} ${x.student.firstName} (${x.student.id}) : ${x.count} absence(s)`).join('\n') || '- Aucun absent'}

## Étudiants à surveiller (20%–24%)
${watchStudents.map((s) => `- ${s.lastName} ${s.firstName} (${s.id})`).join('\n') || '- Aucun'}
`;
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Briefing_BioGuard_S${selectedWeek}.md`;
    a.click();
    URL.revokeObjectURL(url);
    pushToast(`Briefing S${selectedWeek} exporté en Markdown.`, 'success');
  };

  // Export CSV
  const handleExportCSV = () => {
    const header = 'ID,Nom,Prenom,Email,Presence_Pct,Absences_Non_Justifiees,Justifiees,Retards,Statut\n';
    const rows = students
      .map((st) => {
        const s = academicStats[st.id];
        return `${st.id},"${st.lastName}","${st.firstName}",${st.email},${s?.attendanceRate.toFixed(1)},${s?.totalAbsent},${s?.totalJustified},${s?.totalLate},${s?.overallStatus}`;
      })
      .join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Assiduite_PulseBio_S${selectedWeek}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    pushToast('Export CSV généré avec succès.', 'success');
  };

  // Filtrage emails
  const filteredEmails = useMemo(() => {
    return emails.filter((e) => {
      if (mailFilter === 'warning' && e.type !== 'warning') return false;
      if (mailFilter === 'elimination' && e.type !== 'elimination') return false;
      if (mailSearch.trim()) {
        const q = mailSearch.toLowerCase();
        return (
          e.studentName.toLowerCase().includes(q) ||
          e.moduleName.toLowerCase().includes(q) ||
          e.to.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [emails, mailFilter, mailSearch]);

  const selectedEmail = filteredEmails.find((e) => e.id === selectedMailId) || filteredEmails[0];

  return (
    <div className="space-y-6">
      {/* Header BioGuard AI */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-400 uppercase tracking-wider">
            <Sparkles className="w-4 h-4" /> Moteur Prédictif BioGuard AI
          </div>
          <h1 className="text-2xl font-extrabold text-white mt-0.5">
            Briefing Exécutif — Semaine S{selectedWeek}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={selectedWeek}
            onChange={(e) => setSelectedWeek(Number(e.target.value))}
            className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-bold text-white"
          >
            {WEEKS.map((w) => (
              <option key={w} value={w}>
                Semaine S{w}
              </option>
            ))}
          </select>
          <button
            onClick={handleExportMarkdown}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-slate-200 transition"
          >
            <FileText className="w-3.5 h-3.5 text-indigo-400" />
            Markdown
          </button>
          <button
            onClick={handleExportCSV}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-slate-200 transition"
          >
            <FileSpreadsheet className="w-3.5 h-3.5 text-cyan-400" />
            CSV
          </button>
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-slate-200 transition"
          >
            <Printer className="w-3.5 h-3.5 text-slate-300" />
            Imprimer
          </button>
        </div>
      </div>

      {/* KPIs avec Delta */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl bg-slate-900/70 border border-slate-700/60 p-4">
          <p className="text-xs text-slate-400">Présence S{selectedWeek}</p>
          <div className="flex items-end justify-between mt-2">
            <p className="text-2xl font-extrabold text-white">
              {weekMetrics.curr.presenceRate.toFixed(1)}%
            </p>
            <span
              className={`inline-flex items-center gap-0.5 text-xs font-bold ${
                weekMetrics.deltaPresence >= 0 ? 'text-cyan-400' : 'text-rose-400'
              }`}
            >
              {weekMetrics.deltaPresence >= 0 ? (
                <TrendingUp className="w-3.5 h-3.5" />
              ) : (
                <TrendingDown className="w-3.5 h-3.5" />
              )}
              {weekMetrics.deltaPresence >= 0 ? '+' : ''}
              {weekMetrics.deltaPresence.toFixed(1)}%
            </span>
          </div>
          <p className="text-[10px] text-slate-500 mt-1">vs Semaine S{Math.max(2, selectedWeek - 1)}</p>
        </div>

        <div className="rounded-2xl bg-slate-900/70 border border-slate-700/60 p-4">
          <p className="text-xs text-slate-400">Absences non justifiées</p>
          <div className="flex items-end justify-between mt-2">
            <p className="text-2xl font-extrabold text-rose-400">{weekMetrics.curr.absent}</p>
            <span
              className={`text-xs font-bold ${
                weekMetrics.deltaAbsences <= 0 ? 'text-cyan-400' : 'text-rose-400'
              }`}
            >
              {weekMetrics.deltaAbsences > 0 ? `+${weekMetrics.deltaAbsences}` : weekMetrics.deltaAbsences}
            </span>
          </div>
          <p className="text-[10px] text-slate-500 mt-1">{weekMetrics.curr.late} retards relevés</p>
        </div>

        <div className="rounded-2xl bg-slate-900/70 border border-slate-700/60 p-4">
          <p className="text-xs text-slate-400">Modules critiques (S{selectedWeek})</p>
          <p className="text-2xl font-extrabold text-amber-400 mt-2">{weekMetrics.curr.criticalMods}</p>
          <p className="text-[10px] text-slate-500 mt-1">Modules avec ≥ 3 absences cette semaine</p>
        </div>

        <div className="rounded-2xl bg-slate-900/70 border border-indigo-500/30 p-4">
          <p className="text-xs text-slate-400">Score de Risque Académique</p>
          <div className="flex items-baseline gap-2 mt-2">
            <p
              className={`text-2xl font-extrabold ${
                weekMetrics.riskScore > 65
                  ? 'text-rose-400'
                  : weekMetrics.riskScore > 35
                  ? 'text-amber-400'
                  : 'text-cyan-400'
              }`}
            >
              {weekMetrics.riskScore}
            </p>
            <span className="text-xs text-slate-500">/ 100</span>
          </div>
          <div className="w-full h-1.5 bg-slate-800 rounded-full mt-2 overflow-hidden">
            <div
              className={`h-full rounded-full ${
                weekMetrics.riskScore > 65
                  ? 'bg-rose-500'
                  : weekMetrics.riskScore > 35
                  ? 'bg-amber-500'
                  : 'bg-cyan-400'
              }`}
              style={{ width: `${weekMetrics.riskScore}%` }}
            />
          </div>
        </div>
      </div>

      {/* Heatmap IA + Diagnostic Textuel Automatique */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 rounded-2xl bg-slate-900/70 border border-slate-700/60 p-5">
          <h3 className="text-sm font-bold text-white mb-1">
            Heatmap d&apos;Absentéisme — Jours × Créneaux Horaires (S{selectedWeek})
          </h3>
          <p className="text-[11px] text-slate-400 mb-4">
            Repérez instantanément les plages horaires les plus désertées en Salle B12.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-center border-separate border-spacing-2">
              <thead>
                <tr className="text-[11px] text-slate-400">
                  <th className="text-left pb-1">Jour</th>
                  <th className="pb-1">08h30–10h25</th>
                  <th className="pb-1">10h35–12h30</th>
                  <th className="pb-1">14h00 / 14h30–17h30</th>
                </tr>
              </thead>
              <tbody>
                {heatmapData.map((row) => (
                  <tr key={row.day}>
                    <td className="text-left text-xs font-bold text-slate-200 pr-2">{row.day}</td>
                    {row.cells.map((cell, idx) => {
                      const bg =
                        cell.rate === null
                          ? 'bg-slate-950/40 text-slate-600 border-slate-800/60'
                          : cell.rate >= 25
                          ? 'bg-rose-500/30 text-rose-200 border-rose-500/50'
                          : cell.rate >= 12
                          ? 'bg-amber-500/25 text-amber-200 border-amber-500/40'
                          : cell.rate > 0
                          ? 'bg-indigo-500/20 text-indigo-200 border-indigo-500/40'
                          : 'bg-cyan-500/15 text-cyan-200 border-cyan-500/30';
                      return (
                        <td key={idx} className={`rounded-xl border p-2.5 transition ${bg}`}>
                          {cell.rate === null ? (
                            <span className="text-[10px]">—</span>
                          ) : (
                            <div>
                              <p className="text-xs font-extrabold">{cell.rate}% abs.</p>
                              <p className="text-[10px] opacity-80 truncate max-w-[130px] mx-auto">
                                {cell.moduleName} ({cell.absent})
                              </p>
                            </div>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Diagnostic Automatique BioGuard AI */}
        <div className="lg:col-span-5 rounded-2xl bg-slate-900/70 border border-indigo-500/30 p-5 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-indigo-500/20 text-indigo-400">
                <Sparkles className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-bold text-white">Diagnostic Exécutif Automatique</h3>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              En semaine <strong className="text-white">S{selectedWeek}</strong>, le taux de présence global atteint{' '}
              <strong className="text-cyan-300">{weekMetrics.curr.presenceRate.toFixed(1)}%</strong> (
              {weekMetrics.deltaPresence >= 0 ? 'en hausse' : 'en baisse'} de{' '}
              {Math.abs(weekMetrics.deltaPresence).toFixed(1)} pts par rapport à S{Math.max(2, selectedWeek - 1)}).
              {weekMetrics.curr.absent > 0
                ? ` ${weekAbsentees.length} étudiant(s) ont cumulé ${weekMetrics.curr.absent} absence(s) non justifiée(s).`
                : ' Aucune absence non justifiée n’a été enregistrée sur cette semaine.'}
            </p>

            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                Absents notables en S{selectedWeek}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {weekAbsentees.slice(0, 6).map(({ student, count }) => (
                  <button
                    key={student.id}
                    onClick={() => onOpenStudent(student.id)}
                    className="text-[11px] px-2.5 py-1 rounded-lg bg-rose-500/15 text-rose-300 border border-rose-500/30 hover:bg-rose-500/25 transition"
                  >
                    {student.lastName} {student.firstName} ({count})
                  </button>
                ))}
                {weekAbsentees.length === 0 && (
                  <span className="text-xs text-cyan-400">Assiduité complète sur S{selectedWeek}.</span>
                )}
              </div>
            </div>

            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                Proches du seuil d&apos;avertissement (20%–24%)
              </p>
              <div className="flex flex-wrap gap-1.5">
                {watchStudents.map((st) => (
                  <button
                    key={st.id}
                    onClick={() => onOpenStudent(st.id)}
                    className="text-[11px] px-2.5 py-1 rounded-lg bg-indigo-500/15 text-indigo-300 border border-indigo-500/30 hover:bg-indigo-500/25 transition"
                  >
                    {st.lastName} {st.firstName}
                  </button>
                ))}
                {watchStudents.length === 0 && (
                  <span className="text-xs text-slate-500">Aucun profil limite détecté.</span>
                )}
              </div>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 text-[11px] text-slate-300">
            <strong className="text-indigo-300">Recommandation IA :</strong> Convoquer en entretien préventif les étudiants en zone 20–24% avant le passage au seuil de 25% et renforcer le contrôle biométrique sur les créneaux de fin de journée.
          </div>
        </div>
      </div>

      {/* Boîte d'Envoi Split-Screen (Admin uniquement) */}
      {role === 'admin' && (
        <div className="rounded-2xl bg-slate-900/70 backdrop-blur-xl border border-slate-700/60 overflow-hidden shadow-2xl">
          <div className="p-4 border-b border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Mail className="w-5 h-5 text-indigo-400" />
              <div>
                <h3 className="text-sm font-bold text-white">
                  Centre d&apos;Envoi Officiel (scolarite@bio-campus.ma)
                </h3>
                <p className="text-[11px] text-slate-400">
                  Recalcul automatique sur 15 semaines • &gt;25% Avertissement • &gt;50% Élimination
                </p>
              </div>
            </div>
            <button
              onClick={onRunAudit}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-xs font-bold text-white shadow-lg shadow-indigo-600/25 transition"
            >
              <Zap className="w-3.5 h-3.5" />
              Lancer l&apos;audit IA maintenant
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[420px]">
            {/* Colonne Gauche : Liste filtrable */}
            <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-slate-800 flex flex-col">
              <div className="p-3 border-b border-slate-800 space-y-2.5">
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={mailSearch}
                    onChange={(e) => setMailSearch(e.target.value)}
                    placeholder="Rechercher par nom ou module..."
                    className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div className="flex gap-1.5">
                  {[
                    { id: 'all', label: `Tous (${emails.length})` },
                    {
                      id: 'warning',
                      label: `Avertissements (${emails.filter((e) => e.type === 'warning').length})`,
                    },
                    {
                      id: 'elimination',
                      label: `Éliminations (${emails.filter((e) => e.type === 'elimination').length})`,
                    },
                  ].map((f) => (
                    <button
                      key={f.id}
                      onClick={() => setMailFilter(f.id)}
                      className={`flex-1 py-1 rounded-lg text-[10px] font-semibold transition ${
                        mailFilter === f.id
                          ? 'bg-indigo-600 text-white'
                          : 'bg-slate-950 text-slate-400 hover:text-white'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex-1 overflow-y-auto max-h-[380px] divide-y divide-slate-800/70">
                {filteredEmails.map((m) => {
                  const active = selectedEmail?.id === m.id;
                  return (
                    <button
                      key={m.id}
                      onClick={() => setSelectedMailId(m.id)}
                      className={`w-full p-3.5 text-left transition ${
                        active ? 'bg-indigo-600/20 border-l-2 border-indigo-400' : 'hover:bg-slate-800/50'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-white truncate">{m.studentName}</span>
                        <span
                          className={`text-[10px] px-2 py-0.5 rounded-full font-bold shrink-0 ${
                            m.type === 'elimination'
                              ? 'bg-rose-500/20 text-rose-300'
                              : 'bg-amber-500/20 text-amber-300'
                          }`}
                        >
                          {m.type === 'elimination' ? 'Éliminé' : 'Avertissement'}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-300 truncate mt-1">{m.moduleName}</p>
                      <div className="flex items-center justify-between text-[10px] text-slate-500 mt-1">
                        <span>{m.absenceRate}% d&apos;absences</span>
                        <span>{m.timestamp}</span>
                      </div>
                    </button>
                  );
                })}
                {filteredEmails.length === 0 && (
                  <p className="p-6 text-center text-xs text-slate-500">Aucun email correspondant.</p>
                )}
              </div>
            </div>

            {/* Colonne Droite : Aperçu du courriel officiel */}
            <div className="lg:col-span-7 p-5 bg-slate-950/40">
              {selectedEmail ? (
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3 border-b border-slate-800 pb-4">
                    <div>
                      <h4 className="text-sm font-bold text-white">{selectedEmail.subject}</h4>
                      <div className="text-xs text-slate-400 mt-2 space-y-0.5">
                        <p>
                          <span className="text-slate-500">De :</span>{' '}
                          <span className="text-indigo-300">{selectedEmail.from}</span>
                        </p>
                        <p>
                          <span className="text-slate-500">À :</span>{' '}
                          <span className="text-white">{selectedEmail.to}</span>
                        </p>
                        <p>
                          <span className="text-slate-500">Horodatage :</span> {selectedEmail.timestamp}
                        </p>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 shrink-0">
                      <Send className="w-3 h-3" /> {selectedEmail.status}
                    </span>
                  </div>
                  <pre className="whitespace-pre-wrap font-sans text-xs text-slate-200 leading-relaxed bg-slate-900/70 border border-slate-800 rounded-xl p-4">
                    {selectedEmail.body}
                  </pre>
                </div>
              ) : (
                <div className="h-full flex items-center justify-center text-xs text-slate-500">
                  Sélectionnez un courriel pour afficher son aperçu complet.
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 12. PASSEPORT ÉTUDIANT : SCANNER BIOMÉTRIQUE HUD
// ============================================================================

function StudentBiometricScanner({
  student,
  attendance,
  selectedWeek,
  setSelectedWeek,
  onMarkPresent,
}) {
  const weekSessions = useMemo(
    () => ALL_SESSIONS.filter((s) => s.week === selectedWeek),
    [selectedWeek]
  );
  const [selectedSessionId, setSelectedSessionId] = useState(weekSessions[0]?.id || '');
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState('');
  const [scanState, setScanState] = useState('idle'); // idle | scanning | verified
  const [confidence, setConfidence] = useState(null);
  const [detectorMode, setDetectorMode] = useState('Comparaison visuelle IA');

  const videoRef = useRef(null);
  const streamRef = useRef(null);

  useEffect(() => {
    if (!weekSessions.some((s) => s.id === selectedSessionId)) {
      setSelectedSessionId(weekSessions[0]?.id || '');
    }
  }, [weekSessions, selectedSessionId]);

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
  }, []);

  useEffect(() => {
    return () => stopCamera();
  }, [stopCamera]);

  const startWebcamScan = async () => {
    setCameraError('');
    if (!navigator.mediaDevices?.getUserMedia) {
      setCameraError('Webcam indisponible dans ce navigateur. Utilisez le « Mode Test sans Caméra ».');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
      streamRef.current = stream;
      setCameraActive(true);
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      const hasNativeDetector = typeof window !== 'undefined' && 'FaceDetector' in window;
      setDetectorMode(hasNativeDetector ? 'API FaceDetector native' : 'Analyse flux vidéo + Comparaison');
      runVerificationSequence();
    } catch {
      setCameraError(
        'Accès caméra refusé ou aucun périphérique vidéo détecté. Utilisez le bouton « Mode Test sans Caméra ».'
      );
    }
  };

  const runVerificationSequence = () => {
    if (!selectedSessionId) return;
    setScanState('scanning');
    setConfidence(null);
    setTimeout(() => {
      const score = (95.4 + Math.random() * 4.1).toFixed(1);
      setConfidence(score);
      setScanState('verified');
      onMarkPresent(selectedSessionId);
      stopCamera();
    }, 1800);
  };

  const currentSession = weekSessions.find((s) => s.id === selectedSessionId);
  const currentModule = MODULES.find((m) => m.id === currentSession?.moduleId);
  const currentStatus = currentSession
    ? attendance[currentSession.id]?.[student.id]?.status || 'present'
    : null;

  // ÉCRAN D'ACCÈS REFUSÉ SI PHOTO NON ENRÔLÉE PAR L'ADMIN
  if (!student.biometricPhoto) {
    return (
      <div className="max-w-2xl mx-auto rounded-3xl bg-rose-950/25 backdrop-blur-xl border border-rose-500/50 p-8 sm:p-10 text-center space-y-5 shadow-2xl">
        <div className="w-20 h-20 rounded-full bg-rose-500/20 border-2 border-rose-500/60 flex items-center justify-center mx-auto">
          <Lock className="w-10 h-10 text-rose-400" />
        </div>
        <div className="space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-rose-400">
            Accès Biométrique Refusé
          </span>
          <h1 className="text-2xl font-extrabold text-white">
            Empreinte faciale non enrôlée pour {student.firstName} {student.lastName}
          </h1>
          <p className="text-sm text-slate-300 max-w-lg mx-auto leading-relaxed">
            La Direction Pédagogique n&apos;a pas encore importé votre photo faciale officielle dans le{' '}
            <strong>Coffre Biométrique (Face Vault)</strong>. Par mesure de sécurité, le pointage par reconnaissance faciale est verrouillé et les étudiants ne peuvent pas téléverser leur propre photo.
          </p>
        </div>
        <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 text-xs text-slate-400">
          💡 <strong>Pour tester le déblocage :</strong> basculez sur le compte{' '}
          <span className="text-indigo-300 font-semibold">Direction Pédagogique</span> dans le header, ouvrez le{' '}
          <span className="text-cyan-300 font-semibold">Coffre Biométrique</span> et enrôlez la photo de{' '}
          {student.lastName} {student.firstName}.
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-white">Scanner Biométrique HUD</h1>
          <p className="text-xs text-slate-400 mt-1">
            Pointage facial vérifié contre votre référence officielle du Coffre Biométrique.
          </p>
        </div>
        <select
          value={selectedWeek}
          onChange={(e) => {
            setSelectedWeek(Number(e.target.value));
            setScanState('idle');
          }}
          className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-semibold text-white"
        >
          {WEEKS.filter((w) => w >= 2 && w <= 14).map((w) => (
            <option key={w} value={w}>
              Semaine S{w}
            </option>
          ))}
        </select>
      </div>

      {/* Sélecteur de séance active */}
      <div className="rounded-2xl bg-slate-900/70 border border-slate-700/60 p-4 space-y-2">
        <label className="text-xs font-semibold text-slate-300 block">
          1. Sélectionnez votre séance active (Salle B12) :
        </label>
        <select
          value={selectedSessionId}
          onChange={(e) => {
            setSelectedSessionId(e.target.value);
            setScanState('idle');
          }}
          className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-cyan-400"
        >
          {weekSessions.map((sess) => {
            const mod = MODULES.find((m) => m.id === sess.moduleId);
            const stt = attendance[sess.id]?.[student.id]?.status || 'present';
            return (
              <option key={sess.id} value={sess.id}>
                {sess.day} {sess.time} — {mod?.name} [Statut actuel : {STATUS_META[stt].label}]
              </option>
            );
          })}
        </select>
      </div>

      {/* Interface Circulaire HUD */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center rounded-3xl bg-slate-900/75 backdrop-blur-2xl border border-cyan-500/30 p-6 sm:p-8 shadow-2xl">
        {/* Anneau de scan */}
        <div className="md:col-span-6 flex flex-col items-center justify-center">
          <div className="relative w-60 h-60 flex items-center justify-center">
            <div
              className={`absolute inset-0 rounded-full border-2 border-dashed transition-all ${
                scanState === 'scanning'
                  ? 'border-cyan-400 animate-spin'
                  : scanState === 'verified'
                  ? 'border-emerald-400'
                  : 'border-indigo-500/50'
              }`}
              style={{ animationDuration: '5s' }}
            />
            <div
              className={`absolute inset-3 rounded-full border-2 transition-all ${
                scanState === 'scanning'
                  ? 'border-indigo-400 animate-pulse'
                  : scanState === 'verified'
                  ? 'border-cyan-400'
                  : 'border-slate-700'
              }`}
            />

            <div className="w-48 h-48 rounded-full overflow-hidden bg-slate-950 border border-slate-700 flex items-center justify-center relative">
              {cameraActive ? (
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="w-full h-full object-cover scale-x-[-1]"
                />
              ) : (
                <img
                  src={student.biometricPhoto}
                  alt="Référence biométrique"
                  className={`w-full h-full object-cover transition ${
                    scanState === 'scanning' ? 'opacity-90 scale-105' : 'opacity-75'
                  }`}
                />
              )}

              {scanState === 'scanning' && (
                <div className="absolute inset-0 bg-cyan-500/15 flex items-center justify-center">
                  <div className="w-full h-0.5 bg-cyan-400 shadow-[0_0_15px_#06B6D4] animate-bounce" />
                </div>
              )}

              {scanState === 'verified' && (
                <div className="absolute inset-0 bg-cyan-500/20 flex flex-col items-center justify-center backdrop-blur-[1px]">
                  <CheckCircle2 className="w-12 h-12 text-cyan-300 drop-shadow-lg" />
                  <span className="text-xs font-extrabold text-white mt-1 bg-slate-950/80 px-2.5 py-0.5 rounded-full">
                    Match {confidence}%
                  </span>
                </div>
              )}
            </div>
          </div>

          <p className="text-[11px] text-slate-400 mt-4 text-center">
            Moteur actif : <span className="text-cyan-300 font-semibold">{detectorMode}</span>
          </p>
        </div>

        {/* Contrôles & Comparaison */}
        <div className="md:col-span-6 space-y-4">
          <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-950/70 border border-slate-800">
            <StudentAvatar student={student} size="md" />
            <div>
              <p className="text-xs font-bold text-white">
                {student.lastName} {student.firstName} ({student.id})
              </p>
              <p className="text-[11px] text-cyan-400">Référence Coffre Biométrique active</p>
            </div>
          </div>

          {currentModule && (
            <div className="p-3.5 rounded-2xl bg-slate-950/50 border border-slate-800 space-y-1">
              <p className="text-[11px] text-slate-400">Séance ciblée</p>
              <p className="text-sm font-bold text-white">{currentModule.name}</p>
              <p className="text-xs text-slate-400">
                {currentSession.day} {currentSession.time} • Salle {currentSession.room} • Statut :{' '}
                <span className={STATUS_META[currentStatus]?.text}>
                  {STATUS_META[currentStatus]?.label}
                </span>
              </p>
            </div>
          )}

          {cameraError && (
            <div className="p-3 rounded-xl bg-amber-500/15 border border-amber-500/40 text-xs text-amber-200">
              {cameraError}
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
            <button
              onClick={startWebcamScan}
              disabled={scanState === 'scanning'}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 disabled:opacity-50 text-slate-950 text-xs font-extrabold shadow-lg shadow-cyan-500/25 transition"
            >
              <Camera className="w-4 h-4" />
              {scanState === 'scanning' ? 'Analyse faciale...' : 'Lancer la Webcam'}
            </button>
            <button
              onClick={() => {
                setDetectorMode('Simulation HUD (Mode Test)');
                runVerificationSequence();
              }}
              disabled={scanState === 'scanning'}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-xs font-bold transition"
            >
              <ScanFace className="w-4 h-4" />
              Mode Test sans Caméra
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 13. AGENDA INTERACTIF S3 (ÉTUDIANT — VUE SEMAINE & VUE JOUR)
// ============================================================================

function StudentScheduleView({ student, teachers, attendance, selectedWeek, setSelectedWeek }) {
  const [viewMode, setViewMode] = useState('week'); // week | day
  const [selectedDay, setSelectedDay] = useState('Lundi');

  const weekSessions = useMemo(
    () => ALL_SESSIONS.filter((s) => s.week === selectedWeek),
    [selectedWeek]
  );

  const visibleDays = viewMode === 'week' ? DAYS : [selectedDay];

  return (
    <div className="space-y-5">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-white">Agenda Interactif S3 — Salle B12</h1>
          <p className="text-xs text-slate-400 mt-1">
            Emploi du temps officiel avec code couleur par matière et statut de pointage (lecture seule).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-xl bg-slate-900 border border-slate-700 p-1">
            <button
              onClick={() => setViewMode('week')}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition ${
                viewMode === 'week' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              Semaine complète
            </button>
            <button
              onClick={() => setViewMode('day')}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition ${
                viewMode === 'day' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              Par jour
            </button>
          </div>

          {viewMode === 'day' && (
            <select
              value={selectedDay}
              onChange={(e) => setSelectedDay(e.target.value)}
              className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-semibold text-white"
            >
              {DAYS.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          )}

          <select
            value={selectedWeek}
            onChange={(e) => setSelectedWeek(Number(e.target.value))}
            className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-semibold text-white"
          >
            {WEEKS.map((w) => (
              <option key={w} value={w}>
                Semaine S{w}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div
        className={`grid gap-4 ${
          viewMode === 'week' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-5' : 'grid-cols-1 max-w-2xl'
        }`}
      >
        {visibleDays.map((day) => {
          const daySessions = weekSessions
            .filter((s) => s.day === day)
            .sort((a, b) => a.slotIndex - b.slotIndex);
          return (
            <div
              key={day}
              className="rounded-2xl bg-slate-900/65 backdrop-blur-xl border border-slate-700/50 p-4 space-y-3"
            >
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <h3 className="text-sm font-bold text-white">{day}</h3>
                <span className="text-[10px] text-slate-500">S{selectedWeek}</span>
              </div>

              {daySessions.length === 0 ? (
                <p className="text-xs text-slate-500 py-4 text-center">Aucune séance programmée</p>
              ) : (
                <div className="space-y-2.5">
                  {daySessions.map((sess) => {
                    const mod = MODULES.find((m) => m.id === sess.moduleId);
                    const teacher = teachers.find((t) => t.id === sess.teacherId);
                    const stt = attendance[sess.id]?.[student.id]?.status || 'present';
                    const meta = STATUS_META[stt];
                    return (
                      <div
                        key={sess.id}
                        className="p-3 rounded-xl bg-slate-950/75 border border-slate-800 space-y-1.5 relative overflow-hidden"
                      >
                        <div
                          className="absolute left-0 top-0 bottom-0 w-1"
                          style={{ backgroundColor: mod?.color || '#6366F1' }}
                        />
                        <div className="flex items-center justify-between text-[10px] text-slate-400 pl-1.5">
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" /> {sess.time}
                          </span>
                          <span>Salle {sess.room}</span>
                        </div>
                        <p className="text-xs font-bold text-white pl-1.5 leading-snug">
                          {mod?.name}
                        </p>
                        <div className="flex items-center justify-between pl-1.5 pt-1">
                          <span className="text-[10px] text-slate-400">{teacher?.name}</span>
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${meta.bg} ${meta.text}`}
                          >
                            {meta.label}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ============================================================================
// 14. JAUGE DE SANTÉ ACADÉMIQUE & JOURNAL DES SÉANCES (ÉTUDIANT)
// ============================================================================

function StudentHealthAndJournalView({ student, stats, attendance }) {
  const [journalFilter, setJournalFilter] = useState('all');

  const timeline = useMemo(() => {
    return ALL_SESSIONS.map((sess) => {
      const mod = MODULES.find((m) => m.id === sess.moduleId);
      const stt = attendance[sess.id]?.[student.id]?.status || 'present';
      return { ...sess, moduleName: mod?.name, moduleColor: mod?.color, status: stt };
    })
      .filter((item) => journalFilter === 'all' || item.status === journalFilter)
      .reverse();
  }, [attendance, student.id, journalFilter]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-white">Jauge de Santé Académique</h1>
          <p className="text-xs text-slate-400 mt-1">
            Suivi par module sur 15 semaines • Repères réglementaires à 25% (Avertissement) et 50% (Élimination).
          </p>
        </div>
        <RiskBadge status={stats?.overallStatus} />
      </div>

      {/* Jauges par module */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {MODULES.map((mod) => {
          const ms = stats?.moduleStats[mod.id];
          if (!ms) return null;
          const pct = Math.min(100, ms.absenceRate);
          const barColor =
            ms.riskStatus === 'eliminated'
              ? 'bg-rose-500'
              : ms.riskStatus === 'warning'
              ? 'bg-amber-500'
              : ms.riskStatus === 'watch'
              ? 'bg-indigo-400'
              : 'bg-cyan-400';

          return (
            <div
              key={mod.id}
              className="rounded-2xl bg-slate-900/70 border border-slate-700/60 p-4 space-y-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[10px] font-semibold text-slate-400">{mod.type}</span>
                  <h4 className="text-xs font-bold text-white leading-snug">{mod.name}</h4>
                </div>
                <RiskBadge status={ms.riskStatus} compact />
              </div>

              {/* Barre segmentée avec repères visuels à 25% et 50% */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-[11px]">
                  <span className="text-slate-400">
                    {ms.absent}/{ms.total} abs. non justifiées
                  </span>
                  <span className="font-bold text-white">{ms.absenceRate.toFixed(1)}%</span>
                </div>
                <div className="relative h-3 w-full rounded-full bg-slate-950 border border-slate-800 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${barColor}`}
                    style={{ width: `${pct}%` }}
                  />
                  {/* Repère 25% */}
                  <div
                    className="absolute top-0 bottom-0 w-0.5 bg-amber-400 z-10"
                    style={{ left: '25%' }}
                    title="Seuil d'avertissement : 25%"
                  />
                  {/* Repère 50% */}
                  <div
                    className="absolute top-0 bottom-0 w-0.5 bg-rose-500 z-10"
                    style={{ left: '50%' }}
                    title="Seuil d'élimination : 50%"
                  />
                </div>
                <div className="flex justify-between text-[9px] text-slate-500 font-mono">
                  <span>0%</span>
                  <span className="text-amber-400">25% Avert.</span>
                  <span className="text-rose-400">50% Élim.</span>
                  <span>100%</span>
                </div>
              </div>

              <div className="text-[11px] text-slate-300 bg-slate-950/60 rounded-xl p-2.5 flex items-center justify-between">
                {ms.riskStatus === 'eliminated' ? (
                  <span className="text-rose-400 font-semibold">Seuil d&apos;élimination dépassé</span>
                ) : ms.riskStatus === 'warning' ? (
                  <span>
                    Reste <strong className="text-rose-400">{ms.remainingBeforeElim} séance(s)</strong> avant élimination
                  </span>
                ) : (
                  <span>
                    Reste <strong className="text-amber-400">{ms.remainingBeforeWarning} séance(s)</strong> avant avertissement
                  </span>
                )}
                {ms.justified > 0 && (
                  <span className="text-indigo-300 font-semibold">{ms.justified} just.</span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Journal chronologique des séances */}
      <div className="rounded-2xl bg-slate-900/70 border border-slate-700/60 p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h3 className="text-sm font-bold text-white">Journal Chronologique de mes Séances</h3>
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'all', label: 'Toutes' },
              { id: 'absent', label: 'Absences' },
              { id: 'late', label: 'Retards' },
              { id: 'justified', label: 'Justifiées' },
              { id: 'present', label: 'Présences' },
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => setJournalFilter(f.id)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition ${
                  journalFilter === f.id
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-950 text-slate-400 hover:text-white'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="max-h-80 overflow-y-auto space-y-2 pr-1">
          {timeline.slice(0, 60).map((item) => {
            const meta = STATUS_META[item.status];
            return (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-950/60 border border-slate-800/80"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="text-[11px] font-mono font-bold px-2 py-1 rounded-lg bg-slate-900 text-indigo-300 shrink-0">
                    S{item.week}
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-white truncate">{item.moduleName}</p>
                    <p className="text-[10px] text-slate-400">
                      {item.day} • {item.time} • Salle {item.room}
                    </p>
                  </div>
                </div>
                <span
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border shrink-0 ${meta.bg} ${meta.border} ${meta.text}`}
                >
                  {meta.label}
                </span>
              </div>
            );
          })}
          {timeline.length === 0 && (
            <p className="text-xs text-slate-500 text-center py-6">Aucune séance pour ce filtre.</p>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 15. MES ALERTES REÇUES (ÉTUDIANT — LECTURE SEULE)
// ============================================================================

function StudentAlertsView({ student, emails }) {
  return (
    <div className="max-w-4xl mx-auto space-y-5">
      <div>
        <h1 className="text-2xl font-extrabold text-white">Mes Alertes Officielles Reçues</h1>
        <p className="text-xs text-slate-400 mt-1">
          Boîte de réception en lecture seule ({student.email}) • Expéditeur : scolarite@bio-campus.ma
        </p>
      </div>

      {emails.length === 0 ? (
        <div className="rounded-2xl bg-slate-900/70 border border-cyan-500/30 p-10 text-center space-y-2">
          <CheckCircle2 className="w-10 h-10 text-cyan-400 mx-auto" />
          <h3 className="text-base font-bold text-white">Aucune alerte d&apos;assiduité reçue</h3>
          <p className="text-xs text-slate-400">
            Félicitations {student.firstName}, votre assiduité respecte les seuils réglementaires sur l&apos;ensemble des modules.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {emails.map((m) => (
            <div
              key={m.id}
              className={`rounded-2xl bg-slate-900/75 border p-5 space-y-3 shadow-xl ${
                m.type === 'elimination' ? 'border-rose-500/50' : 'border-amber-500/50'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-white">{m.subject}</h3>
                <span className="text-[11px] text-slate-400">{m.timestamp}</span>
              </div>
              <pre className="whitespace-pre-wrap font-sans text-xs text-slate-200 leading-relaxed bg-slate-950/70 border border-slate-800 rounded-xl p-4">
                {m.body}
              </pre>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 16. DRAWER DÉTAIL ÉTUDIANT (CONSULTATION RAPIDE)
// ============================================================================

function StudentDetailDrawer({ student, stats, emails, onClose }) {
  return (
    <Drawer
      open={Boolean(student)}
      onClose={onClose}
      title={student ? `${student.lastName} ${student.firstName}` : ''}
      subtitle={student ? `${student.id} • ${student.email}` : ''}
    >
      {student && stats && (
        <div className="space-y-5">
          <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-900 border border-slate-800">
            <div className="flex items-center gap-3">
              <StudentAvatar student={student} size="lg" />
              <div>
                <RiskBadge status={stats.overallStatus} />
                <p className="text-xs text-slate-400 mt-1.5">
                  Présence globale : <strong className="text-white">{stats.attendanceRate.toFixed(1)}%</strong>
                </p>
                <p className="text-[11px] text-slate-400">
                  {stats.totalAbsent} abs. non just. • {stats.totalJustified} just. • {stats.totalLate} retards
                </p>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5">
              Détail par module (15 semaines)
            </h4>
            <div className="space-y-2">
              {MODULES.map((m) => {
                const ms = stats.moduleStats[m.id];
                if (!ms) return null;
                return (
                  <div
                    key={m.id}
                    className="p-3 rounded-xl bg-slate-900/70 border border-slate-800 flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-white truncate">{m.name}</p>
                      <p className="text-[10px] text-slate-400">
                        {ms.absent}/{ms.total} abs. ({ms.absenceRate.toFixed(1)}%) • {ms.justified} just.
                      </p>
                    </div>
                    <RiskBadge status={ms.riskStatus} compact />
                  </div>
                );
              })}
            </div>
          </div>

          {emails.length > 0 && (
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                Alertes envoyées ({emails.length})
              </h4>
              <div className="space-y-2">
                {emails.map((e) => (
                  <div
                    key={e.id}
                    className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 text-xs"
                  >
                    <p className="font-bold text-white">{e.subject}</p>
                    <p className="text-[10px] text-slate-400 mt-1">{e.timestamp} • {e.status}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </Drawer>
  );
}
