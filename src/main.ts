// main.ts — CLI of ARA 1149 Oral Health Plan (Plano de Saúde Bucal).
//
//   bin/ara1149 demo [--json]
//   bin/ara1149 plan exemplo/perfil.json [--json]
//   bin/ara1149 grafico [file.svg]
//   bin/ara1149 serve [--porta 11490]
//   bin/ara1149 --version

import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { montarPlano, ErroBucal } from "./bucal.ts";
import { executarDemo, relatorioDemo } from "./demo.ts";
import { gerarGrafico } from "./grafico.ts";
import { servir, PORTA_PADRAO, VERSAO } from "./servidor.ts";

export { VERSAO };

const AJUDA = `ARA 1149 · Oral Health Plan ${VERSAO}
A gradual smile calendar — local and private.

From a self-reported routine (brushings/day, floss/week, sugary drinks,
months since the last dental visit, a few yes/no flags) it builds a
habit score and a week-by-week ramp-up plan. It organizes habits only:
no diagnosis, no treatment, never a substitute for a dentist.

Usage:
  ./bin/ara1149 demo                        offline demo (fictional profile)
  ./bin/ara1149 demo --json                 the same demo as JSON
  ./bin/ara1149 plan exemplo/perfil.json    gradual plan from a JSON profile
  ./bin/ara1149 plan file.json --json       full plan as JSON
  ./bin/ara1149 grafico                     print assets/grafico.svg
  ./bin/ara1149 grafico out.svg             write the chart to out.svg
  ./bin/ara1149 serve                       smile calendar at http://127.0.0.1:${PORTA_PADRAO}/
  ./bin/ara1149 --version                   version
  ./bin/ara1149 help                        this help

Input JSON: {name?, brushingsPerDay, flossPerWeek, sugaryDrinksPerDay,
lastDentistMonthsAgo, bleedingGums?, sensitivity?, dryMouth?, tobacco?,
orthodontics?, painOrSwelling?, weeks? (4..12, default 8)}.
`;

function opcao(args: string[], nome: string): string | undefined {
  const i = args.indexOf(nome);
  return i >= 0 ? args[i + 1] : undefined;
}

export function main(argv: string[]): number {
  const [cmd, ...rest] = argv;
  try {
    if (cmd === "--version" || cmd === "-v" || cmd === "version") {
      console.log(`ara1149 ${VERSAO}`);
    } else if (cmd === undefined || cmd === "help" || cmd === "--help" || cmd === "-h") {
      console.log(AJUDA);
    } else if (cmd === "demo") {
      const demo = executarDemo();
      console.log(rest.includes("--json") ? JSON.stringify(demo, null, 2) : relatorioDemo(demo).trimEnd());
    } else if (cmd === "plan" || cmd === "plano") {
      const file = rest.find((a) => !a.startsWith("--"));
      if (!file) throw new ErroBucal("usage: ara1149 plan <perfil.json> [--json]");
      let parsed: unknown;
      try { parsed = JSON.parse(readFileSync(file, "utf-8")); }
      catch (e) { throw new ErroBucal(`could not read JSON from ${file}: ${(e as Error).message}`); }
      const plano = montarPlano(parsed);
      console.log(rest.includes("--json") ? JSON.stringify(plano, null, 2) : relatorioDemo(plano, `plan from ${file}`).trimEnd());
    } else if (cmd === "grafico") {
      const svg = gerarGrafico();
      const file = rest.find((a) => !a.startsWith("--"));
      if (file) { writeFileSync(file, svg); console.log(`wrote ${file}`); }
      else process.stdout.write(svg);
    } else if (cmd === "serve") {
      const porta = Number(opcao(rest, "--porta") ?? opcao(rest, "--port") ?? PORTA_PADRAO);
      if (!Number.isInteger(porta) || porta < 1 || porta > 65535)
        throw new ErroBucal("--porta must be an integer 1..65535");
      servir(porta);
    } else {
      console.error(`unknown command: ${cmd}\n\n${AJUDA}`);
      return 2;
    }
    return 0;
  } catch (e) {
    console.error(`error: ${e instanceof Error ? e.message : String(e)}`);
    return 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main(process.argv.slice(2));
}
