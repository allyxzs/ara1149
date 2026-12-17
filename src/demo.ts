// demo.ts — deterministic offline demo (fictional profile, fixed date).
import { montarPlano, TASK_TEXT_EN, type Plano } from "./bucal.ts";

export const DEMO_PROFILE = {
  name: "Marina (fictional)",
  brushingsPerDay: 1,
  flossPerWeek: 2,
  sugaryDrinksPerDay: 3,
  lastDentistMonthsAgo: 18,
  bleedingGums: true,
  sensitivity: false,
  dryMouth: false,
  tobacco: false,
  orthodontics: false,
  painOrSwelling: false,
  weeks: 8,
};

export function executarDemo(): Plano {
  return montarPlano(DEMO_PROFILE, "2026-12-17");
}

export function relatorioDemo(plano: Plano, titulo = "demo"): string {
  const lines: string[] = [
    `ARA 1149 · Oral Health Plan — ${titulo} (reference ${plano.referenceDate})`,
    `${plano.name}: habit score ${plano.habitScore}/100 (${plano.level}), ${plano.weeks}-week gradual plan`,
    `Flags: ${plano.flags.length ? plano.flags.join(", ") : "none"}` +
      (plano.seeDentistSoon ? " — see a dentist soon" : ""),
    "",
  ];
  for (const s of plano.plan) {
    lines.push(
      `Week ${s.week} [${s.phase}] brush ${s.brushingsPerDayTarget}×/day · ` +
      `floss ${s.flossPerWeekTarget}×/week · sugary drinks ≤ ${s.sugaryDrinksCap}/day`,
    );
    for (const t of s.tasks) lines.push(`  - ${TASK_TEXT_EN[t] ?? t}`);
  }
  lines.push(
    "",
    `Planned totals: ${plano.totals.plannedBrushings} brushings, ${plano.totals.plannedFlossSessions} floss sessions`,
    plano.disclaimer,
  );
  return lines.join("\n") + "\n";
}
