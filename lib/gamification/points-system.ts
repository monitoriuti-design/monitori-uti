export const POINT_RULES = {
  READ_PREVIOUS_EVOLUTION: 10,
  ANALYZE_FLUID_BALANCE: 10,
  REVIEW_EXAMS: 10,
  CHECK_PRESCRIPTION: 10,
  UPLOAD_DOCUMENT: 10,
  COMPLETE_DAILY_GOAL: 20,
  COMPLETE_ALL_GOALS: 50,
  COMPLETE_VM_BUNDLE: 30,
  COMPLETE_SEPSIS_BUNDLE: 30,
  STREAK_3_DAYS: 100,
  STREAK_7_DAYS: 250,
  STREAK_30_DAYS: 1000,
  FIRST_SHIFT_OF_MONTH: 50,
  HELPED_COLLEAGUE: 25,
  FIVE_STAR_FEEDBACK: 100,
};

export const LEVELS = [
  { name: "NOVATO", minPoints: 0, maxPoints: 100, icon: "egg" },
  { name: "APRENDIZ", minPoints: 100, maxPoints: 500, icon: "hatching" },
  { name: "COMPETENTE", minPoints: 500, maxPoints: 1500, icon: "chick" },
  { name: "EXPERT", minPoints: 1500, maxPoints: 5000, icon: "eagle" },
  { name: "MASTER", minPoints: 5000, maxPoints: 15000, icon: "trophy" },
  { name: "LENDARIO", minPoints: 15000, maxPoints: Infinity, icon: "crown" },
];

export const LEVEL_COLORS: Record<string, string> = {
  NOVATO: "#94A3B8",
  APRENDIZ: "#3B82F6",
  COMPETENTE: "#10B981",
  EXPERT: "#F59E0B",
  MASTER: "#8B5CF6",
  LENDARIO: "#F59E0B",
};

export function calculateLevel(totalPoints: number): string {
  for (const level of LEVELS) {
    if (totalPoints >= level.minPoints && totalPoints < level.maxPoints) {
      return level.name;
    }
  }
  return "NOVATO";
}

export function getPointsToNextLevel(totalPoints: number): number {
  const currentLevel = LEVELS.find(
    (l) => totalPoints >= l.minPoints && totalPoints < l.maxPoints
  );
  if (!currentLevel) return 0;
  return currentLevel.maxPoints - totalPoints;
}

export function getLevelProgress(totalPoints: number): number {
  const currentLevel = LEVELS.find(
    (l) => totalPoints >= l.minPoints && totalPoints < l.maxPoints
  );
  if (!currentLevel) return 100;
  const range = currentLevel.maxPoints - currentLevel.minPoints;
  const progress = totalPoints - currentLevel.minPoints;
  return Math.round((progress / range) * 100);
}

export const GOAL_CATEGORIES = {
  DOCUMENTATION: {
    label: "Documentação",
    color: "#3B82F6",
    goals: [
      { id: "read_evolution", title: "Evolução anterior lida", points: 10 },
      { id: "analyze_bh", title: "Balanço hídrico analisado", points: 10 },
      { id: "review_exams", title: "Exames revisados", points: 10 },
      { id: "check_prescription", title: "Prescrição conferida", points: 10 },
    ],
  },
  CLINICAL: {
    label: "Metas Clínicas",
    color: "#10B981",
    goals: [
      { id: "daily_awakening", title: "Despertar diário realizado", points: 20 },
      { id: "tre_performed", title: "TRE realizado", points: 20 },
      { id: "dva_weaning", title: "Desmame de DVA", points: 20 },
      { id: "lactate_control", title: "Lactato controle", points: 20 },
      { id: "sedation_target", title: "RASS alvo atingido", points: 20 },
    ],
  },
  BUNDLES: {
    label: "Bundles",
    color: "#8B5CF6",
    goals: [
      { id: "vm_bundle", title: "Bundle VM completo", points: 30 },
      { id: "sepsis_bundle", title: "Bundle Sepse completo", points: 30 },
      { id: "catheter_bundle", title: "Bundle Cateter", points: 30 },
    ],
  },
};

export const BADGES = [
  {
    id: "first_shift",
    name: "Primeiro Plantão",
    description: "Completou seu primeiro plantão",
    icon: "star",
    category: "BEGINNER",
    rarity: "COMMON",
    requirement: { type: "TOTAL_SHIFTS", value: 1 },
  },
  {
    id: "first_week",
    name: "Primeira Semana",
    description: "Ativo por uma semana",
    icon: "calendar",
    category: "BEGINNER",
    rarity: "COMMON",
    requirement: { type: "DAYS_ACTIVE", value: 7 },
  },
  {
    id: "ten_shifts",
    name: "Veterano",
    description: "10 plantões completados",
    icon: "medal",
    category: "BEGINNER",
    rarity: "COMMON",
    requirement: { type: "TOTAL_SHIFTS", value: 10 },
  },
  {
    id: "streak_3",
    name: "Em Ritmo",
    description: "Streak de 3 dias",
    icon: "fire",
    category: "INTERMEDIATE",
    rarity: "RARE",
    requirement: { type: "STREAK", value: 3 },
  },
  {
    id: "fifty_shifts",
    name: "Dedicado",
    description: "50 plantões completados",
    icon: "trophy",
    category: "INTERMEDIATE",
    rarity: "RARE",
    requirement: { type: "TOTAL_SHIFTS", value: 50 },
  },
  {
    id: "top_10_weekly",
    name: "Top 10",
    description: "Top 10 ranking semanal",
    icon: "ranking",
    category: "INTERMEDIATE",
    rarity: "RARE",
    requirement: { type: "RANKING_TOP", value: 10 },
  },
  {
    id: "streak_7",
    name: "Em Chamas",
    description: "Streak de 7 dias",
    icon: "flame",
    category: "ADVANCED",
    rarity: "EPIC",
    requirement: { type: "STREAK", value: 7 },
  },
  {
    id: "hundred_shifts",
    name: "Centurião",
    description: "100 plantões completados",
    icon: "shield",
    category: "ADVANCED",
    rarity: "EPIC",
    requirement: { type: "TOTAL_SHIFTS", value: 100 },
  },
  {
    id: "first_place_weekly",
    name: "Campeão Semanal",
    description: "#1 ranking semanal",
    icon: "crown",
    category: "ADVANCED",
    rarity: "EPIC",
    requirement: { type: "RANKING_TOP", value: 1 },
  },
  {
    id: "streak_30",
    name: "Imparável",
    description: "Streak de 30 dias",
    icon: "lightning",
    category: "MASTER",
    rarity: "LEGENDARY",
    requirement: { type: "STREAK", value: 30 },
  },
  {
    id: "five_hundred_shifts",
    name: "Intensivista Jedi",
    description: "500 plantões completados",
    icon: "saber",
    category: "MASTER",
    rarity: "LEGENDARY",
    requirement: { type: "TOTAL_SHIFTS", value: 500 },
  },
  {
    id: "mvp_uti",
    name: "MVP da UTI",
    description: "#1 ranking mensal 3x",
    icon: "diamond",
    category: "MASTER",
    rarity: "LEGENDARY",
    requirement: { type: "MONTHLY_WINS", value: 3 },
  },
];

export const RARITY_COLORS: Record<string, string> = {
  COMMON: "#94A3B8",
  RARE: "#3B82F6",
  EPIC: "#8B5CF6",
  LEGENDARY: "#F59E0B",
};
