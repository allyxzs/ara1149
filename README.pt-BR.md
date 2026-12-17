# ARA 1149 · Plano de Saúde Bucal

[English](README.md) · **Português** · [Español](README.es.md)

![Demonstração do ARA 1149](assets/demo.gif)

![Logo do ARA 1149](assets/logo.svg)

> Um calendário do sorriso gradual: passos semanais pequenos para
> escovação, fio dental e bebidas açucaradas — local, privado,
> trilíngue (EN/PT/ES).

Família **11xx · Pessoas, Cuidado & Bem-Estar**. TypeScript no Node 22+
(type stripping nativo), zero dependências, servidor só em
`127.0.0.1:11490`. Nada sai da sua máquina: sem nuvem, sem CDN, sem
telemetria, sem conta.

## O que ele faz

A partir de uma rotina simples autorrelatada — escovações por dia,
sessões de fio dental por semana, bebidas açucaradas por dia, meses
desde a última consulta ao dentista e alguns sinais sim/não (gengiva
que sangra, sensibilidade, boca seca, tabaco, aparelho/contenção, dor
ou inchaço) — ele monta:

- uma **pontuação de hábitos** (0–100, só hábitos — nunca um diagnóstico);
- um **plano gradual semana a semana** (4–12 semanas) que sobe as metas
  de onde você está até objetivos firmes (escovar 2×/dia, fio dental
  diário, bebidas açucaradas ≤1/dia) em passos alcançáveis: Fundação →
  Construção → Manutenção;
- **sinais** honestos que apontam para um dentista (consulta atrasada,
  gengiva que sangra, dor/inchaço) em vez de fingir tratar qualquer coisa;
- totais planejados (escovações e sessões de fio dental no plano).

A página web é um **calendário do sorriso** verde-água e dourado: arco
de sorriso, a pontuação em números grandes, calendário de 4 semanas
com pontos verde-água/dourados seguindo o plano e cartões semanais com
tarefas traduzidas. Interface completa em inglês (padrão), português e
espanhol, com seletor visível e preferência salva no navegador.

## Demonstração (determinística, offline, fictícia)

`./bin/ara1149 demo` usa um perfil fictício (Marina: escova 1×/dia, fio
dental 2×/semana, 3 bebidas açucaradas/dia, último dentista há 18
meses, gengiva que sangra) com data de referência 2026-12-17. Saída real:

```text
ARA 1149 · Oral Health Plan — demo (reference 2026-12-17)
Marina (fictional): habit score 39/100 (starting), 8-week gradual plan
Flags: bleeding_gums, dentist_overdue — see a dentist soon

Week 1 [foundation] brush 1×/day · floss 2×/week · sugary drinks ≤ 3/day
...
Week 8 [maintain] brush 2×/day · floss 7×/week · sugary drinks ≤ 1/day
Planned totals: 91 brushings, 36 floss sessions
```

![Print do ARA 1149](assets/print.png)

![Gráfico do ARA 1149](assets/grafico.svg)

O gráfico (`assets/grafico.svg`) é gerado pelo próprio código
(`./bin/ara1149 grafico`) e é determinístico byte a byte.

## Como rodar

```sh
./bin/ara1149 demo                        # demonstração offline
./bin/ara1149 demo --json                 # demonstração em JSON
./bin/ara1149 plan exemplo/perfil.json    # plano a partir do seu JSON
./bin/ara1149 grafico > assets/grafico.svg
./bin/ara1149 serve                       # http://127.0.0.1:11490/
./bin/ara1149 --version
make check                                # testes + diff do gráfico + demo + exemplo
```

JSON de entrada: `{name?, brushingsPerDay, flossPerWeek,
sugaryDrinksPerDay, lastDentistMonthsAgo, bleedingGums?, sensitivity?,
dryMouth?, tobacco?, orthodontics?, painOrSwelling?, weeks?}` — veja
`exemplo/perfil.json`.

## API local

| Rota | O quê |
|---|---|
| `GET /api/health` | `{"ok":true,"agente":"ara1149","porta":11490}` |
| `GET /api/demo` | o plano de demonstração determinístico em JSON |
| `POST /api/plan` | JSON do perfil → plano gradual em JSON (400 se inválido) |

## Testes

`node --test tests/*.test.ts` — rampa/pontuação/validação do núcleo,
sinal de dor apontando para um profissional, gráfico determinístico,
paridade de chaves trilíngues, i18n embutido + seletor + inglês padrão,
os 3 READMEs se linkando e os endpoints HTTP. CI em ubuntu-24.04.

## Privacidade

Local e privado por desenho: escuta só em `127.0.0.1:11490`, zero
dependências, nenhuma requisição externa. Seu perfil fica na sua máquina.

## Limites honestos

Isto organiza **só hábitos**. Não diagnostica nem trata cáries, doença
gengival ou qualquer outra coisa, não prescreve produtos nem
tratamento, e **nunca substitui um dentista**. Dor, inchaço,
sangramento persistente, dente quebrado ou trauma precisam de um
profissional de odontologia sem demora — o plano diz isso quando esses
sinais aparecem. A pontuação descreve a rotina relatada, não a saúde
da sua boca.

## Licença

MIT © 2026 allyxzs — veja [LICENSE](LICENSE).
