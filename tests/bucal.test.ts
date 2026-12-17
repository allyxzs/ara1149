import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { montarPlano, habitScore, validarPerfil, ErroBucal } from "../src/bucal.ts";
import { executarDemo, DEMO_PROFILE } from "../src/demo.ts";
import { gerarGrafico } from "../src/grafico.ts";

test("demo is deterministic with known score and totals", () => {
  const a = executarDemo();
  assert.deepEqual(a, executarDemo());
  assert.equal(a.weeks, 8);
  assert.equal(a.plan.length, 8);
  assert.equal(a.plan[0].phase, "foundation");
  assert.equal(a.plan[7].phase, "maintain");
  assert.ok(a.habitScore > 0 && a.habitScore < 100);
  assert.equal(a.seeDentistSoon, true); // bleeding gums in demo
  assert.ok(a.flags.includes("bleeding_gums"));
  assert.ok(a.flags.includes("dentist_overdue"));
  assert.ok(a.totals.plannedBrushings > 0 && a.totals.plannedFlossSessions > 0);
});

test("plan ramps gradually toward steady goals", () => {
  const p = montarPlano({ brushingsPerDay: 0, flossPerWeek: 0, sugaryDrinksPerDay: 6, lastDentistMonthsAgo: 3, weeks: 8 });
  assert.ok(p.plan[0].brushingsPerDayTarget <= 1, "week 1 achievable");
  assert.equal(p.plan[7].brushingsPerDayTarget, 2);
  assert.equal(p.plan[7].flossPerWeekTarget, 7);
  assert.ok(p.plan[7].sugaryDrinksCap <= 1);
  for (let i = 1; i < p.plan.length; i++)
    assert.ok(p.plan[i].flossPerWeekTarget >= p.plan[i - 1].flossPerWeekTarget);
});

test("strong habits score high, no flags, no dentist alert", () => {
  const p = montarPlano({ brushingsPerDay: 2, flossPerWeek: 7, sugaryDrinksPerDay: 0, lastDentistMonthsAgo: 4, weeks: 4 });
  assert.equal(p.habitScore, 100);
  assert.equal(p.level, "strong");
  assert.equal(p.seeDentistSoon, false);
  assert.deepEqual(p.flags, []);
});

test("pain or swelling points to a professional, never to the plan", () => {
  const p = montarPlano({ brushingsPerDay: 2, flossPerWeek: 7, sugaryDrinksPerDay: 0, lastDentistMonthsAgo: 2, painOrSwelling: true });
  assert.equal(p.seeDentistSoon, true);
  assert.ok(p.plan[0].tasks.includes("seek_care_now"));
  assert.match(p.disclaimer, /does not replace a dentist/);
});

test("validation rejects out-of-range and wrong types", () => {
  assert.throws(() => validarPerfil(null), ErroBucal);
  assert.throws(() => validarPerfil({ brushingsPerDay: 9, flossPerWeek: 1, sugaryDrinksPerDay: 1, lastDentistMonthsAgo: 1 }), ErroBucal);
  assert.throws(() => validarPerfil({ brushingsPerDay: 1, flossPerWeek: 1, sugaryDrinksPerDay: 1, lastDentistMonthsAgo: 1, weeks: 3 }), ErroBucal);
  assert.throws(() => validarPerfil({ brushingsPerDay: 1, flossPerWeek: 1, sugaryDrinksPerDay: 1, lastDentistMonthsAgo: 1, tobacco: "yes" }), ErroBucal);
  assert.throws(() => montarPlano({ flossPerWeek: 1 }), ErroBucal);
});

test("habit score is monotonic in brushing", () => {
  const base = { flossPerWeek: 3, sugaryDrinksPerDay: 2, lastDentistMonthsAgo: 6 };
  const s0 = habitScore(validarPerfil({ ...base, brushingsPerDay: 0 }));
  const s1 = habitScore(validarPerfil({ ...base, brushingsPerDay: 1 }));
  const s2 = habitScore(validarPerfil({ ...base, brushingsPerDay: 2 }));
  assert.ok(s0 < s1 && s1 < s2);
});

test("chart is deterministic SVG mentioning the agent", () => {
  assert.equal(gerarGrafico(), gerarGrafico());
  assert.match(gerarGrafico(), /<svg/);
  assert.match(gerarGrafico(), /ARA 1149/);
});

test("example file matches the demo profile", () => {
  const ex = JSON.parse(readFileSync(new URL("../exemplo/perfil.json", import.meta.url), "utf-8"));
  assert.deepEqual(montarPlano(ex), executarDemo());
  assert.equal(ex.name, DEMO_PROFILE.name);
});
