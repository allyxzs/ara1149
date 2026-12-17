// pagina.ts — trilingual smile-calendar page (EN default, PT, ES).
// Teal-and-gold dark glass; hero is a smile arc over a 4-week calendar.

export const DICIONARIOS = {
  en: {
    title: "Oral Health Plan",
    subtitle: "A gradual smile calendar: small weekly steps for brushing, flossing and sugary drinks.",
    heroScore: "Habit score",
    heroScoreNote: "Habits only — not a diagnosis of your mouth.",
    calendar: "Smile calendar · first 4 weeks",
    calendarNote: "Teal dot = brushing day · gold dot = floss day, following the plan below.",
    profile: "Your current routine",
    name: "Name (optional)",
    brushings: "Brushings per day",
    floss: "Floss sessions per week",
    sugary: "Sugary drinks per day",
    dentistMonths: "Months since last dental visit",
    weeks: "Plan length (weeks)",
    bleeding: "Gums bleed sometimes",
    sensitivity: "Tooth sensitivity",
    dryMouth: "Dry mouth",
    tobacco: "Tobacco use",
    orthodontics: "Braces or retainer",
    pain: "Pain or swelling now",
    buildPlan: "Build my gradual plan",
    loadDemo: "Load fictional demo",
    yourPlan: "Your week-by-week plan",
    week: "Week",
    phase_foundation: "Foundation",
    phase_build: "Build",
    phase_maintain: "Maintain",
    brushTarget: "brush/day",
    flossTarget: "floss/week",
    sugaryCap: "sugary drinks ≤/day",
    totals: "Planned totals",
    plannedBrushings: "brushings",
    plannedFloss: "floss sessions",
    seeDentistSoon: "Please see a dentist soon — a flag in your profile deserves professional eyes.",
    flags: "Flags",
    level_starting: "Starting out",
    level_building: "Building",
    level_steady: "Steady",
    level_strong: "Strong habits",
    task_brush_two_minutes: "Brush gently for about two minutes, morning and before bed",
    task_fluoride_toothpaste: "Use fluoride toothpaste; spit, don't rinse right after",
    task_floss_sessions: "Clean between teeth on the planned days",
    task_swap_sugary_drink: "Swap one sugary drink for water",
    task_book_dentist: "Book a dental check-up — it has been over a year",
    task_seek_care_now: "Pain or swelling: contact a dental professional promptly",
    task_orthodontic_care: "Extra care around braces/retainers, as your orthodontist advised",
    task_sip_water: "Keep water nearby and sip through the day",
    task_tobacco_support: "Consider support to cut down/quit tobacco — ask a health professional",
    task_review_and_celebrate: "Review the calendar, celebrate the streak, set the next goal",
    limits: "Honest limits: this organizes habits only. It does not diagnose or treat cavities, gum disease or anything else, and never replaces a dentist. Pain, swelling, persistent bleeding, a broken tooth or trauma need a dental professional promptly.",
    error: "Could not build the plan: ",
    localNote: "Local and private · 127.0.0.1:11490 · nothing leaves this machine",
  },
  pt: {
    title: "Plano de Saúde Bucal",
    subtitle: "Um calendário do sorriso gradual: passos semanais pequenos para escovação, fio dental e bebidas açucaradas.",
    heroScore: "Pontuação de hábitos",
    heroScoreNote: "Só hábitos — não é um diagnóstico da sua boca.",
    calendar: "Calendário do sorriso · primeiras 4 semanas",
    calendarNote: "Ponto verde-água = dia de escovação · ponto dourado = dia de fio dental, seguindo o plano abaixo.",
    profile: "Sua rotina atual",
    name: "Nome (opcional)",
    brushings: "Escovações por dia",
    floss: "Sessões de fio dental por semana",
    sugary: "Bebidas açucaradas por dia",
    dentistMonths: "Meses desde a última consulta ao dentista",
    weeks: "Duração do plano (semanas)",
    bleeding: "A gengiva sangra às vezes",
    sensitivity: "Sensibilidade nos dentes",
    dryMouth: "Boca seca",
    tobacco: "Uso de tabaco",
    orthodontics: "Aparelho ou contenção",
    pain: "Dor ou inchaço agora",
    buildPlan: "Montar meu plano gradual",
    loadDemo: "Carregar demo fictícia",
    yourPlan: "Seu plano semana a semana",
    week: "Semana",
    phase_foundation: "Fundação",
    phase_build: "Construção",
    phase_maintain: "Manutenção",
    brushTarget: "escovações/dia",
    flossTarget: "fio dental/semana",
    sugaryCap: "bebidas açucaradas ≤/dia",
    totals: "Totais planejados",
    plannedBrushings: "escovações",
    plannedFloss: "sessões de fio dental",
    seeDentistSoon: "Procure um dentista em breve — um sinal do seu perfil merece olhos profissionais.",
    flags: "Sinais",
    level_starting: "Começando",
    level_building: "Construindo",
    level_steady: "Firme",
    level_strong: "Hábitos fortes",
    task_brush_two_minutes: "Escove com suavidade por cerca de dois minutos, de manhã e antes de dormir",
    task_fluoride_toothpaste: "Use pasta com flúor; cuspa, sem enxaguar logo depois",
    task_floss_sessions: "Limpe entre os dentes nos dias planejados",
    task_swap_sugary_drink: "Troque uma bebida açucarada por água",
    task_book_dentist: "Agende uma consulta ao dentista — já passou de um ano",
    task_seek_care_now: "Dor ou inchaço: procure um profissional de odontologia sem demora",
    task_orthodontic_care: "Cuidado extra com aparelho/contenção, como seu ortodontista orientou",
    task_sip_water: "Mantenha água por perto e beba aos poucos ao longo do dia",
    task_tobacco_support: "Considere apoio para reduzir/parar o tabaco — pergunte a um profissional de saúde",
    task_review_and_celebrate: "Revise o calendário, celebre a sequência e defina a próxima meta",
    limits: "Limites honestos: isto só organiza hábitos. Não diagnostica nem trata cáries, doença gengival ou qualquer outra coisa, e nunca substitui um dentista. Dor, inchaço, sangramento persistente, dente quebrado ou trauma precisam de um profissional de odontologia sem demora.",
    error: "Não foi possível montar o plano: ",
    localNote: "Local e privado · 127.0.0.1:11490 · nada sai desta máquina",
  },
  es: {
    title: "Plan de Salud Bucal",
    subtitle: "Un calendario de la sonrisa gradual: pequeños pasos semanales para el cepillado, el hilo dental y las bebidas azucaradas.",
    heroScore: "Puntuación de hábitos",
    heroScoreNote: "Solo hábitos — no es un diagnóstico de tu boca.",
    calendar: "Calendario de la sonrisa · primeras 4 semanas",
    calendarNote: "Punto verde azulado = día de cepillado · punto dorado = día de hilo dental, según el plan de abajo.",
    profile: "Tu rutina actual",
    name: "Nombre (opcional)",
    brushings: "Cepillados por día",
    floss: "Sesiones de hilo dental por semana",
    sugary: "Bebidas azucaradas por día",
    dentistMonths: "Meses desde la última visita al dentista",
    weeks: "Duración del plan (semanas)",
    bleeding: "Las encías sangran a veces",
    sensitivity: "Sensibilidad dental",
    dryMouth: "Boca seca",
    tobacco: "Uso de tabaco",
    orthodontics: "Brackets o retenedor",
    pain: "Dolor o hinchazón ahora",
    buildPlan: "Crear mi plan gradual",
    loadDemo: "Cargar demo ficticia",
    yourPlan: "Tu plan semana a semana",
    week: "Semana",
    phase_foundation: "Base",
    phase_build: "Construcción",
    phase_maintain: "Mantenimiento",
    brushTarget: "cepillados/día",
    flossTarget: "hilo dental/semana",
    sugaryCap: "bebidas azucaradas ≤/día",
    totals: "Totales planificados",
    plannedBrushings: "cepillados",
    plannedFloss: "sesiones de hilo dental",
    seeDentistSoon: "Consulta a un dentista pronto — una señal de tu perfil merece ojos profesionales.",
    flags: "Señales",
    level_starting: "Empezando",
    level_building: "Construyendo",
    level_steady: "Firme",
    level_strong: "Hábitos fuertes",
    task_brush_two_minutes: "Cepíllate con suavidad unos dos minutos, por la mañana y antes de dormir",
    task_fluoride_toothpaste: "Usa pasta con flúor; escupe, sin enjuagar enseguida",
    task_floss_sessions: "Limpia entre los dientes en los días planificados",
    task_swap_sugary_drink: "Cambia una bebida azucarada por agua",
    task_book_dentist: "Reserva una revisión dental — ya pasó más de un año",
    task_seek_care_now: "Dolor o hinchazón: contacta pronto a un profesional dental",
    task_orthodontic_care: "Cuidado extra con brackets/retenedor, como te indicó tu ortodoncista",
    task_sip_water: "Ten agua cerca y bebe a sorbos durante el día",
    task_tobacco_support: "Considera apoyo para reducir/dejar el tabaco — pregunta a un profesional de salud",
    task_review_and_celebrate: "Revisa el calendario, celebra la racha y fija la próxima meta",
    limits: "Límites honestos: esto solo organiza hábitos. No diagnostica ni trata caries, enfermedad de las encías ni nada más, y nunca sustituye a un dentista. El dolor, la hinchazón, el sangrado persistente, un diente roto o un traumatismo necesitan pronto a un profesional dental.",
    error: "No se pudo crear el plan: ",
    localNote: "Local y privado · 127.0.0.1:11490 · nada sale de esta máquina",
  },
} as const;

export type Lang = keyof typeof DICIONARIOS;

export function paginaHtml(): string {
  const i18n = JSON.stringify(DICIONARIOS);
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 1149 · Oral Health Plan</title>
<style>
  *{box-sizing:border-box} body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;color:#ecfdf5;
    background:radial-gradient(900px 500px at 85% -10%,#0f766e55,transparent),radial-gradient(700px 420px at -10% 20%,#f5c45122,transparent),#06231f;min-height:100vh}
  .wrap{max-width:1180px;margin:0 auto;padding:26px 18px 48px}
  header{display:flex;flex-wrap:wrap;gap:14px;align-items:flex-start;justify-content:space-between}
  .badge{display:inline-block;padding:5px 12px;border:1px solid #2dd4bf66;border-radius:999px;color:#5eead4;font-size:12px;letter-spacing:.14em}
  h1{margin:10px 0 6px;font-size:clamp(30px,5vw,50px);line-height:1.05}
  h1 .gold{color:#f5c451} .sub{color:#a7d8cd;max-width:620px;margin:0;font-size:16px;line-height:1.5}
  .langs{display:flex;gap:6px;background:#ffffff10;border:1px solid #ffffff22;border-radius:999px;padding:5px}
  .langs button{border:0;background:transparent;color:#cfe8e2;padding:8px 16px;border-radius:999px;cursor:pointer;font-weight:700}
  .langs button.on{background:linear-gradient(120deg,#2dd4bf,#f5c451);color:#06231f}
  .grid{display:grid;grid-template-columns:minmax(300px,5fr) minmax(320px,7fr);gap:18px;margin-top:22px}
  @media(max-width:860px){.grid{grid-template-columns:1fr}}
  .card{background:#ffffff0d;border:1px solid #ffffff1f;border-radius:24px;padding:22px;backdrop-filter:blur(10px);box-shadow:0 18px 44px #00000055}
  .smile{display:flex;justify-content:center;gap:5px;margin:6px 0 2px}
  .tooth{width:26px;height:38px;background:linear-gradient(#ffffff,#d7f3ec);border-radius:8px 8px 12px 12px;box-shadow:inset 0 -6px 0 #2dd4bf33}
  .score{font-size:76px;font-weight:800;line-height:1;text-align:center;background:linear-gradient(120deg,#2dd4bf,#f5c451);-webkit-background-clip:text;background-clip:text;color:transparent}
  .center{text-align:center}.muted{color:#a7d8cd;font-size:13px;line-height:1.5}
  .cal{display:grid;grid-template-columns:repeat(7,1fr);gap:7px;margin-top:14px}
  .day{background:#ffffff0a;border:1px solid #ffffff17;border-radius:14px;padding:8px 4px;text-align:center;font-size:13px;color:#cfe8e2;min-height:56px}
  .dots{display:flex;gap:4px;justify-content:center;margin-top:6px;flex-wrap:wrap}
  .dot{width:10px;height:10px;border-radius:50%}.dot.t{background:#2dd4bf}.dot.g{background:#f5c451}
  h2{margin:0 0 14px;font-size:19px}
  label{display:block;font-size:13px;color:#a7d8cd;margin:12px 0 5px}
  input[type=number],input[type=text]{width:100%;padding:11px 13px;border-radius:13px;border:1px solid #ffffff2a;background:#041a17;color:#ecfdf5;font-size:16px}
  .checks{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}
  .checks label{display:flex;gap:7px;align-items:center;margin:0;padding:8px 12px;border:1px solid #ffffff22;border-radius:999px;color:#e6f5f0;cursor:pointer;font-size:13px}
  .row{display:flex;flex-wrap:wrap;gap:10px;margin-top:18px}
  .btn{border:0;border-radius:999px;padding:13px 22px;font-weight:800;cursor:pointer;font-size:15px}
  .btn.main{background:linear-gradient(120deg,#2dd4bf,#f5c451);color:#06231f}
  .btn.ghost{background:#ffffff12;color:#ecfdf5;border:1px solid #ffffff2a}
  .alert{display:none;margin-top:16px;padding:14px 16px;border-radius:16px;background:#f5c45122;border:1px solid #f5c45188;color:#ffe9b0;line-height:1.5}
  .weeks{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:13px}
  .week{background:#ffffff0a;border:1px solid #ffffff1a;border-radius:19px;padding:16px}
  .week h3{margin:0 0 4px;font-size:16px}.phase{color:#f5c451;font-size:12px;letter-spacing:.1em;text-transform:uppercase}
  .targets{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0}
  .pill{padding:5px 10px;border-radius:999px;background:#2dd4bf1f;border:1px solid #2dd4bf44;font-size:12px}
  .pill.g{background:#f5c4511f;border-color:#f5c45155}
  .week ul{margin:8px 0 0;padding-left:17px;color:#cfe8e2;font-size:13px;line-height:1.55}
  .totals{display:flex;flex-wrap:wrap;gap:22px;margin-top:16px}.totals b{font-size:30px;color:#5eead4}
  footer{margin-top:22px;color:#7fb5aa;font-size:13px;line-height:1.6}
</style>
</head>
<body>
<div class="wrap">
  <header>
    <div>
      <span class="badge">ARA 1149 · 11XX</span>
      <h1><span data-i18n="title"></span> <span class="gold">✦</span></h1>
      <p class="sub" data-i18n="subtitle"></p>
    </div>
    <nav class="langs" aria-label="Language">
      <button data-lang="en">EN</button><button data-lang="pt">PT</button><button data-lang="es">ES</button>
    </nav>
  </header>

  <div class="grid">
    <section class="card">
      <div class="smile" id="smile" aria-hidden="true"></div>
      <div class="score" id="score">–</div>
      <p class="center muted"><span data-i18n="heroScore"></span> · <span id="level"></span><br><span data-i18n="heroScoreNote"></span></p>
      <h2 data-i18n="calendar"></h2>
      <div class="cal" id="cal"></div>
      <p class="muted" data-i18n="calendarNote"></p>
      <div class="alert" id="alert"></div>
    </section>

    <section class="card">
      <h2 data-i18n="profile"></h2>
      <label data-i18n="name"></label><input type="text" id="f-name">
      <label data-i18n="brushings"></label><input type="number" id="f-brush" min="0" max="6" step="0.5" value="1">
      <label data-i18n="floss"></label><input type="number" id="f-floss" min="0" max="7" step="1" value="2">
      <label data-i18n="sugary"></label><input type="number" id="f-sugary" min="0" max="12" step="0.5" value="3">
      <label data-i18n="dentistMonths"></label><input type="number" id="f-dentist" min="0" max="120" step="1" value="18">
      <label data-i18n="weeks"></label><input type="number" id="f-weeks" min="4" max="12" step="1" value="8">
      <div class="checks">
        <label><input type="checkbox" id="f-bleeding"><span data-i18n="bleeding"></span></label>
        <label><input type="checkbox" id="f-sensitivity"><span data-i18n="sensitivity"></span></label>
        <label><input type="checkbox" id="f-dry"><span data-i18n="dryMouth"></span></label>
        <label><input type="checkbox" id="f-tobacco"><span data-i18n="tobacco"></span></label>
        <label><input type="checkbox" id="f-ortho"><span data-i18n="orthodontics"></span></label>
        <label><input type="checkbox" id="f-pain"><span data-i18n="pain"></span></label>
      </div>
      <div class="row">
        <button class="btn main" id="build" data-i18n="buildPlan"></button>
        <button class="btn ghost" id="demo" data-i18n="loadDemo"></button>
      </div>
      <p class="muted" id="msg"></p>
    </section>
  </div>

  <section class="card" style="margin-top:18px">
    <h2 data-i18n="yourPlan"></h2>
    <div class="weeks" id="weeks"></div>
    <div class="totals" id="totals"></div>
  </section>

  <footer><p data-i18n="limits"></p><p data-i18n="localNote"></p></footer>
</div>
<script id="i18n-data" type="application/json">${i18n}</script>
<script>
var I18N = JSON.parse(document.getElementById("i18n-data").textContent);
var lang = localStorage.getItem("ara1149-lang") || "en";
if (!I18N[lang]) lang = "en";
var current = null;
function t(k){ return I18N[lang][k] || k; }
function esc(s){ return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;"); }
function applyLang(){
  document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
  document.title = "ARA 1149 · " + t("title");
  document.querySelectorAll("[data-i18n]").forEach(function(el){ el.textContent = t(el.getAttribute("data-i18n")); });
  document.querySelectorAll("[data-lang]").forEach(function(b){ b.classList.toggle("on", b.getAttribute("data-lang") === lang); });
  if (current) render(current);
}
document.querySelectorAll("[data-lang]").forEach(function(b){
  b.addEventListener("click", function(){
    lang = b.getAttribute("data-lang");
    localStorage.setItem("ara1149-lang", lang);
    applyLang();
  });
});
(function smile(){
  var html = "";
  for (var i = 0; i < 14; i++) {
    var d = Math.abs(i - 6.5) / 6.5;
    html += '<div class="tooth" style="transform:translateY(' + Math.round(d * d * 26) + 'px) rotate(' + ((i - 6.5) * 4).toFixed(1) + 'deg)"></div>';
  }
  document.getElementById("smile").innerHTML = html;
})();
function render(plano){
  current = plano;
  document.getElementById("score").textContent = plano.habitScore;
  document.getElementById("level").textContent = t("level_" + plano.level);
  var alert = document.getElementById("alert");
  alert.style.display = plano.seeDentistSoon ? "block" : "none";
  alert.textContent = t("seeDentistSoon");
  var cal = "";
  for (var day = 0; day < 28; day++) {
    var w = plano.plan[Math.min(plano.plan.length - 1, Math.floor(day / 7))];
    var dots = '<span class="dot t"></span>';
    if (w.brushingsPerDayTarget >= 2) dots += '<span class="dot t"></span>';
    if ((day % 7) < w.flossPerWeekTarget) dots += '<span class="dot g"></span>';
    cal += '<div class="day">' + (day + 1) + '<div class="dots">' + dots + "</div></div>";
  }
  document.getElementById("cal").innerHTML = cal;
  document.getElementById("weeks").innerHTML = plano.plan.map(function(s){
    return '<article class="week"><div class="phase">' + esc(t("phase_" + s.phase)) + "</div><h3>" +
      esc(t("week")) + " " + s.week + '</h3><div class="targets">' +
      '<span class="pill">' + s.brushingsPerDayTarget + "× " + esc(t("brushTarget")) + "</span>" +
      '<span class="pill g">' + s.flossPerWeekTarget + "× " + esc(t("flossTarget")) + "</span>" +
      '<span class="pill">' + s.sugaryDrinksCap + " " + esc(t("sugaryCap")) + "</span></div><ul>" +
      s.tasks.map(function(code){ return "<li>" + esc(t("task_" + code)) + "</li>"; }).join("") +
      "</ul></article>";
  }).join("");
  document.getElementById("totals").innerHTML =
    "<div><b>" + plano.totals.plannedBrushings + "</b> " + esc(t("plannedBrushings")) + "</div>" +
    "<div><b>" + plano.totals.plannedFlossSessions + "</b> " + esc(t("plannedFloss")) + "</div>" +
    '<div class="muted">' + esc(t("flags")) + ": " + esc(plano.flags.join(", ") || "—") + "</div>";
}
function profile(){
  return {
    name: document.getElementById("f-name").value,
    brushingsPerDay: Number(document.getElementById("f-brush").value),
    flossPerWeek: Number(document.getElementById("f-floss").value),
    sugaryDrinksPerDay: Number(document.getElementById("f-sugary").value),
    lastDentistMonthsAgo: Number(document.getElementById("f-dentist").value),
    weeks: Number(document.getElementById("f-weeks").value),
    bleedingGums: document.getElementById("f-bleeding").checked,
    sensitivity: document.getElementById("f-sensitivity").checked,
    dryMouth: document.getElementById("f-dry").checked,
    tobacco: document.getElementById("f-tobacco").checked,
    orthodontics: document.getElementById("f-ortho").checked,
    painOrSwelling: document.getElementById("f-pain").checked
  };
}
document.getElementById("build").addEventListener("click", function(){
  fetch("/api/plan", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(profile()) })
    .then(function(r){ return r.json(); })
    .then(function(data){
      if (data.error) { document.getElementById("msg").textContent = t("error") + data.error; return; }
      document.getElementById("msg").textContent = "";
      render(data);
    })
    .catch(function(e){ document.getElementById("msg").textContent = t("error") + e.message; });
});
document.getElementById("demo").addEventListener("click", function(){
  fetch("/api/demo").then(function(r){ return r.json(); }).then(render);
});
applyLang();
fetch("/api/demo").then(function(r){ return r.json(); }).then(render);
</script>
</body>
</html>
`;
}
