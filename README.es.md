# ARA 1149 · Plan de Salud Bucal

[English](README.md) · [Português](README.pt-BR.md) · **Español**

![Demostración de ARA 1149](assets/demo.gif)

![Logo de ARA 1149](assets/logo.svg)

> Un calendario de la sonrisa gradual: pequeños pasos semanales para el
> cepillado, el hilo dental y las bebidas azucaradas — local, privado,
> trilingüe (EN/PT/ES).

Familia **11xx · Personas, Cuidado y Bienestar**. TypeScript en Node 22+
(type stripping nativo), cero dependencias, servidor solo en
`127.0.0.1:11490`. Nada sale de tu máquina: sin nube, sin CDN, sin
telemetría, sin cuenta.

## Qué hace

A partir de una rutina simple autorreportada — cepillados por día,
sesiones de hilo dental por semana, bebidas azucaradas por día, meses
desde la última visita al dentista y algunas señales sí/no (encías que
sangran, sensibilidad, boca seca, tabaco, brackets/retenedor, dolor o
hinchazón) — construye:

- una **puntuación de hábitos** (0–100, solo hábitos — nunca un diagnóstico);
- un **plan gradual semana a semana** (4–12 semanas) que sube las metas
  desde donde estás hasta objetivos firmes (cepillarse 2×/día, hilo
  dental diario, bebidas azucaradas ≤1/día) en pasos alcanzables: Base
  → Construcción → Mantenimiento;
- **señales** honestas que apuntan a un dentista (revisión atrasada,
  encías que sangran, dolor/hinchazón) en vez de fingir tratar algo;
- totales planificados (cepillados y sesiones de hilo dental del plan).

La página web es un **calendario de la sonrisa** verde azulado y
dorado: arco de sonrisa, la puntuación en números grandes, calendario
de 4 semanas con puntos verde azulado/dorados según el plan y tarjetas
semanales con tareas traducidas. Interfaz completa en inglés (por
defecto), portugués y español, con selector visible y preferencia
guardada en el navegador.

## Demostración (determinista, sin conexión, ficticia)

`./bin/ara1149 demo` usa un perfil ficticio (Marina: se cepilla 1×/día,
hilo dental 2×/semana, 3 bebidas azucaradas/día, último dentista hace
18 meses, encías que sangran) con fecha de referencia 2026-12-17.
Salida real:

```text
ARA 1149 · Oral Health Plan — demo (reference 2026-12-17)
Marina (fictional): habit score 39/100 (starting), 8-week gradual plan
Flags: bleeding_gums, dentist_overdue — see a dentist soon

Week 1 [foundation] brush 1×/day · floss 2×/week · sugary drinks ≤ 3/day
...
Week 8 [maintain] brush 2×/day · floss 7×/week · sugary drinks ≤ 1/day
Planned totals: 91 brushings, 36 floss sessions
```

![Captura de ARA 1149](assets/print.png)

![Gráfico de ARA 1149](assets/grafico.svg)

El gráfico (`assets/grafico.svg`) lo genera el propio código
(`./bin/ara1149 grafico`) y es determinista byte a byte.

## Cómo ejecutarlo

```sh
./bin/ara1149 demo                        # demostración sin conexión
./bin/ara1149 demo --json                 # demostración en JSON
./bin/ara1149 plan exemplo/perfil.json    # plan desde tu JSON
./bin/ara1149 grafico > assets/grafico.svg
./bin/ara1149 serve                       # http://127.0.0.1:11490/
./bin/ara1149 --version
make check                                # pruebas + diff del gráfico + demo + ejemplo
```

JSON de entrada: `{name?, brushingsPerDay, flossPerWeek,
sugaryDrinksPerDay, lastDentistMonthsAgo, bleedingGums?, sensitivity?,
dryMouth?, tobacco?, orthodontics?, painOrSwelling?, weeks?}` — ver
`exemplo/perfil.json`.

## API local

| Ruta | Qué |
|---|---|
| `GET /api/health` | `{"ok":true,"agente":"ara1149","porta":11490}` |
| `GET /api/demo` | el plan de demostración determinista en JSON |
| `POST /api/plan` | JSON del perfil → plan gradual en JSON (400 si es inválido) |

## Pruebas

`node --test tests/*.test.ts` — rampa/puntuación/validación del núcleo,
señal de dolor que apunta a un profesional, gráfico determinista,
paridad de claves trilingües, i18n incrustado + selector + inglés por
defecto, los 3 README enlazándose y los endpoints HTTP. CI en ubuntu-24.04.

## Privacidad

Local y privado por diseño: escucha solo en `127.0.0.1:11490`, cero
dependencias, ninguna petición externa. Tu perfil se queda en tu máquina.

## Límites honestos

Esto organiza **solo hábitos**. No diagnostica ni trata caries,
enfermedad de las encías ni nada más, no prescribe productos ni
tratamiento, y **nunca sustituye a un dentista**. El dolor, la
hinchazón, el sangrado persistente, un diente roto o un traumatismo
necesitan pronto a un profesional dental — el plan lo dice cuando esas
señales aparecen. La puntuación describe la rutina reportada, no la
salud de tu boca.

## Licencia

MIT © 2026 allyxzs — ver [LICENSE](LICENSE).
