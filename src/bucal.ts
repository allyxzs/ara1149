// bucal.ts — core of ARA 1149 Oral Health Plan (Plano de Saúde Bucal).
//
// Builds a gradual, habit-based oral-health routine plan from a simple
// self-reported profile: brushing/flossing frequency, sugary drinks,
// time since the last dental visit and a few yes/no flags. It produces
// a habit score, a week-by-week ramp-up plan and gentle reminders.
//
// HONEST LIMITS: this is a habit organizer, not dentistry. It does not
// diagnose, does not detect cavities or gum disease, does not prescribe
// treatment or products, and never replaces a dentist. Pain, swelling,
// bleeding that persists, a broken tooth or trauma mean: see a dental
// professional promptly — the plan says so whenever those flags appear.

export class ErroBucal extends Error {}

export interface Perfil {
  name?: string;
  brushingsPerDay: number; // 0..6
  flossPerWeek: number; // 0..7
  sugaryDrinksPerDay: number; // 0..12
  lastDentistMonthsAgo: number; // 0..120
  bleedingGums?: boolean;
  sensitivity?: boolean;
  dryMouth?: boolean;
  tobacco?: boolean;
  orthodontics?: boolean;
  painOrSwelling?: boolean;
  weeks?: number; // 4..12, default 8
}

export interface SemanaPlano {
  week: number;
  phase: "foundation" | "build" | "maintain";
  brushingsPerDayTarget: number;
  flossPerWeekTarget: number;
  sugaryDrinksCap: number;
  tasks: string[]; // task codes, translated by the UI / CLI
}

export interface Plano {
  name: string;
  referenceDate: string;
  weeks: number;
  habitScore: number; // 0..100, habits only — not a health diagnosis
  level: "starting" | "building" | "steady" | "strong";
  seeDentistSoon: boolean;
  flags: string[];
  plan: SemanaPlano[];
  totals: { plannedBrushings: number; plannedFlossSessions: number };
  disclaimer: string;
}

export const DISCLAIMER =
  "Habit organizer only: it does not diagnose or treat anything and does not replace a dentist. " +
  "Pain, swelling, persistent bleeding, a broken tooth or trauma need a dental professional promptly.";

function num(v: unknown, campo: string, min: number, max: number): number {
  if (typeof v !== "number" || !Number.isFinite(v) || v < min || v > max)
    throw new ErroBucal(`${campo} must be a number between ${min} and ${max}`);
  return v;
}

function bool(v: unknown, campo: string): boolean {
  if (v === undefined) return false;
  if (typeof v !== "boolean") throw new ErroBucal(`${campo} must be true or false`);
  return v;
}

export function validarPerfil(input: unknown): Required<Perfil> {
  if (typeof input !== "object" || input === null || Array.isArray(input))
    throw new ErroBucal("profile must be a JSON object");
  const p = input as Record<string, unknown>;
  const weeks = p.weeks === undefined ? 8 : num(p.weeks, "weeks", 4, 12);
  if (!Number.isInteger(weeks)) throw new ErroBucal("weeks must be an integer");
  return {
    name: typeof p.name === "string" && p.name.trim() ? p.name.trim().slice(0, 60) : "You",
    brushingsPerDay: num(p.brushingsPerDay, "brushingsPerDay", 0, 6),
    flossPerWeek: num(p.flossPerWeek, "flossPerWeek", 0, 7),
    sugaryDrinksPerDay: num(p.sugaryDrinksPerDay, "sugaryDrinksPerDay", 0, 12),
    lastDentistMonthsAgo: num(p.lastDentistMonthsAgo, "lastDentistMonthsAgo", 0, 120),
    bleedingGums: bool(p.bleedingGums, "bleedingGums"),
    sensitivity: bool(p.sensitivity, "sensitivity"),
    dryMouth: bool(p.dryMouth, "dryMouth"),
    tobacco: bool(p.tobacco, "tobacco"),
    orthodontics: bool(p.orthodontics, "orthodontics"),
    painOrSwelling: bool(p.painOrSwelling, "painOrSwelling"),
    weeks,
  };
}

/** Habit score 0–100 from self-reported routines. Not a diagnosis. */
export function habitScore(p: Required<Perfil>): number {
  let s = 100;
  s -= Math.max(0, 2 - p.brushingsPerDay) * 18; // below twice a day hurts most
  s -= Math.max(0, 7 - p.flossPerWeek) * 3;
  s -= Math.min(18, p.sugaryDrinksPerDay * 4);
  s -= p.lastDentistMonthsAgo > 12 ? Math.min(16, 6 + (p.lastDentistMonthsAgo - 12) / 3) : 0;
  if (p.bleedingGums) s -= 8;
  if (p.sensitivity) s -= 4;
  if (p.dryMouth) s -= 4;
  if (p.tobacco) s -= 10;
  if (p.painOrSwelling) s -= 12;
  return Math.max(0, Math.min(100, Math.round(s)));
}

export function levelFor(score: number): Plano["level"] {
  return score >= 85 ? "strong" : score >= 65 ? "steady" : score >= 40 ? "building" : "starting";
}

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

/**
 * Gradual ramp: targets move from today's habits toward steady goals
 * (brush 2×/day, floss daily, sugary drinks ≤1/day) in small steps, so
 * week 1 is always achievable. Flag-based tasks are added honestly:
 * they point to a professional instead of pretending to treat anything.
 */
export function montarPlano(input: unknown, referenceDate = "2026-12-17"): Plano {
  const p = validarPerfil(input);
  const score = habitScore(p);
  const flags: string[] = [];
  if (p.painOrSwelling) flags.push("pain_or_swelling");
  if (p.bleedingGums) flags.push("bleeding_gums");
  if (p.sensitivity) flags.push("sensitivity");
  if (p.dryMouth) flags.push("dry_mouth");
  if (p.tobacco) flags.push("tobacco");
  if (p.orthodontics) flags.push("orthodontics");
  if (p.lastDentistMonthsAgo > 12) flags.push("dentist_overdue");
  const seeDentistSoon = p.painOrSwelling || p.bleedingGums || p.lastDentistMonthsAgo > 24;

  const plan: SemanaPlano[] = [];
  for (let w = 1; w <= p.weeks; w++) {
    const t = p.weeks === 1 ? 1 : (w - 1) / (p.weeks - 1); // 0 → 1 across the plan
    const phase = w <= 2 ? "foundation" : w >= p.weeks - 1 ? "maintain" : "build";
    const brush = clamp(Math.round((p.brushingsPerDay + (2 - p.brushingsPerDay) * Math.min(1, t * 1.6)) * 2) / 2, 0.5, 2);
    const floss = clamp(Math.round(p.flossPerWeek + (7 - p.flossPerWeek) * t), 0, 7);
    const cap = clamp(Math.round((p.sugaryDrinksPerDay + (1 - p.sugaryDrinksPerDay) * t) * 2) / 2, 0.5, 12);
    const tasks: string[] = ["brush_two_minutes", "fluoride_toothpaste"];
    if (floss > 0) tasks.push("floss_sessions");
    if (cap < p.sugaryDrinksPerDay) tasks.push("swap_sugary_drink");
    if (w === 1 && p.lastDentistMonthsAgo > 12) tasks.push("book_dentist");
    if (w === 1 && p.painOrSwelling) tasks.push("seek_care_now");
    if (p.orthodontics) tasks.push("orthodontic_care");
    if (p.dryMouth) tasks.push("sip_water");
    if (p.tobacco && w >= 3) tasks.push("tobacco_support");
    if (phase === "maintain") tasks.push("review_and_celebrate");
    plan.push({
      week: w, phase,
      brushingsPerDayTarget: brush,
      flossPerWeekTarget: floss,
      sugaryDrinksCap: cap,
      tasks: [...new Set(tasks)],
    });
  }
  const totals = {
    plannedBrushings: Math.round(plan.reduce((a, s) => a + s.brushingsPerDayTarget * 7, 0)),
    plannedFlossSessions: plan.reduce((a, s) => a + s.flossPerWeekTarget, 0),
  };
  return {
    name: p.name, referenceDate, weeks: p.weeks, habitScore: score,
    level: levelFor(score), seeDentistSoon, flags, plan, totals,
    disclaimer: DISCLAIMER,
  };
}

export const TASK_TEXT_EN: Record<string, string> = {
  brush_two_minutes: "Brush gently for about two minutes, morning and before bed",
  fluoride_toothpaste: "Use fluoride toothpaste; spit, don't rinse right after",
  floss_sessions: "Clean between teeth (floss or interdental brushes) on planned days",
  swap_sugary_drink: "Swap one sugary drink for water",
  book_dentist: "Book a dental check-up — it has been over a year",
  seek_care_now: "Pain or swelling: contact a dental professional promptly, don't just follow this plan",
  orthodontic_care: "Extra care around braces/retainers, as your orthodontist advised",
  sip_water: "Keep water nearby and sip through the day for dry mouth",
  tobacco_support: "Consider support to cut down/quit tobacco — ask a health professional",
  review_and_celebrate: "Review the calendar, celebrate the streak, set the next goal",
};
