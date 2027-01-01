const teams = [
  "Buffalo Bills",
  "Miami Dolphins",
  "New England Patriots",
  "New York Jets",
  "Baltimore Ravens",
  "Cincinnati Bengals",
  "Cleveland Browns",
  "Pittsburgh Steelers",
  "Houston Texans",
  "Indianapolis Colts",
  "Jacksonville Jaguars",
  "Tennessee Titans",
  "Denver Broncos",
  "Kansas City Chiefs",
  "Las Vegas Raiders",
  "Los Angeles Chargers",
  "Dallas Cowboys",
  "New York Giants",
  "Philadelphia Eagles",
  "Washington Commanders",
  "Chicago Bears",
  "Detroit Lions",
  "Green Bay Packers",
  "Minnesota Vikings",
  "Atlanta Falcons",
  "Carolina Panthers",
  "New Orleans Saints",
  "Tampa Bay Buccaneers",
  "Arizona Cardinals",
  "Los Angeles Rams",
  "San Francisco 49ers",
  "Seattle Seahawks",
];
const codes =
  "BUF MIA NE NYJ BAL CIN CLE PIT HOU IND JAX TEN DEN KC LV LAC DAL NYG PHI WAS CHI DET GB MIN ATL CAR NO TB ARI LAR SF SEA".split(
    " ",
  );
const colors =
  "174bb4 007f87 183352 146548 442485 d44d09 72381c 977925 152a43 134b98 006779 386fa9 e04c14 c71732 474747 0079bd 284472 1a4299 086064 7a2136 233554 0574a5 24553d 56358e a92439 0576a5 947d53 cb2639 9d1c35 1648b1 ae202c 214464".split(
    " ",
  );
// Positionsprofil mit zwei Saisonwerten als Richtgröße für einen starken Starter
const positions = {
  QB: ["Quarterback", "Wurfpräzision", "Pass-Yards", 4400, "Pass-TD", 36],
  RB: ["Running Back", "Ballkontrolle", "Lauf-Yards", 1350, "Lauf-TD", 14],
  WR: ["Wide Receiver", "Fangsicherheit", "Receiving Yards", 1400, "TD", 12],
  TE: ["Tight End", "Fangsicherheit", "Receiving Yards", 930, "TD", 9],
  OL: ["Offensive Line", "Blocktechnik", "Blocks", 620, "Pancakes", 46],
  CB: ["Cornerback", "Deckung", "Tackles", 68, "Interceptions", 6],
  LB: ["Linebacker", "Tackling", "Tackles", 142, "Sacks", 6],
  S: ["Safety", "Spielverständnis", "Tackles", 101, "Interceptions", 5],
  DE: ["Defensive End", "Pass Rush", "Tackles", 58, "Sacks", 15],
  DT: ["Defensive Tackle", "Run Stop", "Tackles", 73, "Sacks", 9],
};
const colleges = [
  "Alabama",
  "Ohio State",
  "Michigan",
  "Georgia",
  "Texas",
  "Oregon",
  "LSU",
  "Clemson",
  "Notre Dame",
  "Florida State",
  "Penn State",
  "USC",
];
const $ = (q) => document.querySelector(q),
  modal = $("dialog");
const random = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = (list) => list[random(0, list.length - 1)];
const clamp = (v, min, max) => Math.max(min, Math.min(v, max));
const safe = (t) =>
  String(t)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
const button = (id, text, primary = false) =>
  `<button data-action="${id}" class="${primary ? "primary" : "secondary"}">${text}</button>`;
const team = (i) =>
  `<div class="team"><span class="badge" style="background:#${colors[i]}">${codes[i]}</span>${teams[i]}</div>`;
const stats = (items) =>
  '<div class="stats">' +
  items
    .map(([v, k]) => `<div class="muted"><strong>${v}</strong>${k}</div>`)
    .join("") +
  "</div>";
let state = { history: [] },
  saved = true;
try {
  state = JSON.parse(localStorage.getItem("gridiron-v1")) || state;
} catch {
  saved = false;
}
let player = state.player;
function save() {
  state.player = player;
  try {
    localStorage.setItem("gridiron-v1", JSON.stringify(state));
  } catch {
    saved = false;
  }
}
function display(html) {
  modal.close();
  $("main").innerHTML = html;
  if (!saved)
    $("main").insertAdjacentHTML(
      "afterbegin",
      "<p>Speichern gesperrt. Dein Fortschritt gilt nur für diese Sitzung.</p>",
    );
  window.scrollTo(0, 0);
}
function popup(title, body) {
  $("dialog section").innerHTML =
    `<small>Gridiron</small><h2>${title}</h2>${body}`;
  modal.showModal();
  modal.scrollTop = 0;
}
function home() {
  display(`<div class="hero"><small>Football-Karrieresimulator</small><h1>Road to<em>Legend</em></h1><p>Vom College bis in die NFL.<br>Schreibe deine Geschichte, Saison für Saison.</p>
 ${player ? button("play", "Karriere fortsetzen", true) : button("create", "Karriere starten", true)}
 ${player ? `<div class="actions">${button("create", "Neue Karriere")} ${safe(player.name)} · ${player.pos}</div>` : ""}</div>`);
}
function create() {
  popup(
    "Dein Spieler",
    `<form><div class="grid">
 <label>Vorname<input required name="first" maxlength="18" pattern=".*\\S.*" value="Jordan"></label>
 <label>Nachname<input required name="last" maxlength="18" pattern=".*\\S.*" value="Miller"></label>
 <label>Position<select name="pos">${Object.entries(positions)
   .map(([k, v]) => `<option value="${k}">${v[0]}</option>`)
   .join("")}</select></label>
 <label>College<select name="school">${colleges.map((c) => "<option>" + c + "</option>").join("")}</select></label>
 <label>Trikotnummer<input type="number" name="number" min="0" max="99" required value="7"></label>
 <label>Nationalität<input name="country" required maxlength="24" value="Deutschland"></label>
 <label>Größe (cm)<input type="number" name="height" min="155" max="225" required value="190"></label>
 <label>Gewicht (kg)<input type="number" name="weight" min="65" max="200" required value="98"></label></div>
 <p>Du startest mit 18 Jahren. ${player ? "Beim Start wird der aktuelle Spielstand ersetzt." : ""}</p><button class="primary">Zum College</button></form>`,
  );
  $("form").onsubmit = (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    player = {
      ...data,
      name: data.first.trim() + " " + data.last.trim(),
      skills: [random(55, 66), random(55, 66), random(55, 66)],
      potential: random(87, 99),
      log: [],
      phase: "college",
      college: 0,
      money: 0,
      years: 0,
    };
    render();
  };
}
const overall = () => Math.round(player.skills.reduce((a, b) => a + b) / 3);
const age = () => 18 + player.log.length;
const proYears = () => player.log.filter((s) => s.pro);
function simulate() {
  const p = player,
    pro = p.phase === "pro",
    focus = Number($("#focus").value);
  const injury = random(1, 100) < (focus === 2 ? 6 : 17) ? random(1, 6) : 0;
  const games = pro ? 17 : 12,
    played = games - injury;
  p.skills = p.skills.map((v, i) =>
    clamp(
      v +
        random(0, pro ? 2 : 5) +
        (focus === i ? 3 : 0) -
        Math.max(0, age() - 29),
      40,
      p.potential,
    ),
  );
  const ovr = overall(),
    starter = ovr >= (pro ? p.competition : 61);
  const form = ovr + random(-10, 10) + (focus === 1 ? 3 : 0);
  const factor =
    (played / 17) *
    (starter ? 1 : 0.42) *
    Math.pow(form / (pro ? 93 : 78), 2) *
    (focus === 0 ? 1.06 : 1);
  const profile = positions[p.pos];
  const values = [3, 5].map((i) =>
    Math.round((profile[i] * factor * random(78, 120)) / 100),
  );
  const wins = clamp(
    Math.round(
      games / 2 +
        (form - (pro ? 79 : 66)) / 6 +
        random(-5, 5) +
        (pro ? p.strength : 0) -
        injury / 3,
    ),
    0,
    games,
  );
  let result = "Saisonende",
    awards = [];
  if (pro) {
    p.years--;
    p.money += p.salary;
    if (wins >= 10) {
      const rounds = [
        "Wild Card",
        "Divisional Round",
        "Conference Final",
        "Super Bowl",
        "Super Bowl gewonnen",
      ];
      let level = wins >= 14 ? 1 : 0;
      while (level < 4 && random(1, 100) <= 45 + (wins - 10) * 4) level++;
      result = rounds[level];
      if (level === 4) {
        awards.push("Super Bowl");
        if (factor > 1 && random(1, 3) === 1) awards.push("Super Bowl MVP");
      }
    }
    if (factor > 0.84) awards.push("Pro Bowl");
    if (factor > 1.05) awards.push("All-Pro");
    if (factor > 0.82 && !proYears().length) awards.push("Rookie of the Year");
    if (factor > 1.14)
      awards.push(
        ["QB", "RB", "OL", "WR", "TE"].includes(p.pos)
          ? "Offensive Player of the Year"
          : "Defensive Player of the Year",
      );
    if (factor > 1.2 && wins >= 12) awards.push("MVP");
  } else {
    p.college++;
    if (wins >= 10)
      result = random(1, 4) === 1 ? "College-Meister" : "College Playoff";
    if (factor > 0.86) awards.push("All-American");
  }
  p.log.push({
    pro,
    team: pro ? teams[p.team] : p.school,
    record: wins + "–" + (games - wins),
    values,
    injury,
    starter,
    ovr,
    result,
    awards,
    played,
  });
  if (pro && age() >= 40) return retire();
  if (pro && !p.years) market();
  render();
}
function draft() {
  const p = player;
  p.sprint = (
    5.65 -
    p.skills[1] / 70 +
    random(-12, 12) / 100 +
    Math.max(0, p.weight - 100) / 180
  ).toFixed(2);
  const rank = clamp(
    Math.round(
      12 +
        (81 - overall()) * 12 +
        (p.sprint - 4.6) * 40 +
        random(-45, 45) -
        p.log.flatMap((s) => s.awards).length * 12,
    ),
    1,
    300,
  );
  p.draft =
    rank > 256
      ? "Undrafted Free Agent"
      : "Runde " + Math.ceil(rank / 32) + " · Pick " + rank;
  p.phase = "draft";
  p.team = random(0, 31);
  p.salary = rank > 256 ? 1 : Math.max(1, Math.round(11 / (1 + rank / 14)));
  p.years = rank > 256 ? 1 : 4;
  p.competition = random(69, 83);
  p.strength = random(-2, 2);
  render();
}
function market() {
  const p = player,
    ids = new Set([p.team]);
  while (ids.size < 3) ids.add(random(0, 31));
  p.offers = [...ids].map((team) => ({
    team,
    years: random(1, Math.min(4, 40 - age())),
    salary: Math.max(
      1,
      Math.round(
        (((overall() - 65) * random(5, 15)) / 10) * (p.pos === "QB" ? 1.5 : 1),
      ),
    ),
    competition: random(69, 88),
    strength: random(-2, 2),
  }));
  p.phase = "market";
}
function score() {
  const seasons = proYears(),
    awards = seasons.flatMap((s) => s.awards);
  return (
    seasons.length * 2 +
    awards.reduce(
      (n, a) => n + ({ MVP: 25, "Super Bowl": 18, "Pro Bowl": 6 }[a] || 10),
      0,
    )
  );
}
function retire() {
  player.phase = "end";
  state.history.push({
    name: player.name,
    pos: player.pos,
    score: score(),
    years: proYears().length,
  });
  state.history.sort((a, b) => b.score - a.score);
  render();
}
function season(s, i) {
  const profile = positions[player.pos];
  return `<h3>${2026 + i} · ${s.team}</h3>${stats([
    [s.record, "Siege – Niederlagen"],
    [s.values[0], profile[2]],
    [s.values[1], profile[4]],
    [s.ovr, "OVR"],
  ])}
 <p>${s.starter ? "Stammspieler" : "Reserve"} · ${s.played} Spiele · ${s.result}${s.injury ? " · Verletzung: " + s.injury + " Spiele verpasst" : ""}</p><b>${s.awards.join(" · ")}</b>`;
}
function next() {
  const p = player;
  if (p.phase === "end")
    return `<small>Karriere beendet</small><h2>${score() >= 100 ? "Hall of Fame" : "Deine Bilanz"}</h2>${stats(
      [
        [score(), "Legendenpunkte"],
        [proYears().length, "NFL-Jahre"],
        [p.money, "Mio. $ verdient"],
      ],
    )}${button("create", "Neue Karriere", true)}`;
  if (p.phase === "market")
    return `<small>Free Agency</small><h3>Wähle deinen Vertrag</h3>${p.offers.map((o, i) => `<div class="panel">${team(o.team)}<p>${o.salary} Mio. $ pro Jahr · ${o.years} J. · ${o.competition <= overall() ? "Startelf" : "Reserve"} · Team ${80 + o.strength * 4} OVR</p>${button("sign" + i, i ? "Wechseln" : "Verlängern", true)}</div>`).join("")}`;
  if (p.phase === "draft")
    return `<small>NFL Draft · 40 Yards in ${p.sprint} s</small><h2>${p.draft}</h2>${team(p.team)}<p>Rookie-Vertrag · ${p.salary} Mio. $ pro Jahr · ${p.years} J.</p>${button("accept", "Vertrag unterschreiben", true)}`;
  const college = p.phase === "college";
  return `<small>${2026 + p.log.length} · ${college ? "College" : "NFL"}</small>
 ${college ? "<h3>" + p.school + "</h3>" : team(p.team)}
 <p>${college ? (p.college < 3 ? "Nach drei Spielzeiten kannst du zum Draft." : p.college === 3 ? "Noch ein College-Jahr oder direkt zum Draft?" : "Deine College-Zeit ist vorbei.") : p.salary + " Mio. $ pro Jahr · " + p.years + " J. Restlaufzeit · Stammplatz ab " + p.competition + " OVR"}</p>
 ${college && p.college === 4 ? "" : `<label>Trainingsschwerpunkt<select id="focus"><option value="0">${positions[p.pos][1]} · bessere Statistik</option><option value="1">Athletik · bessere Form</option><option value="2">Fitness · weniger Verletzungen</option></select></label>`}
 <div class="actions">${college && p.college === 4 ? "" : button("simulate", "Saison simulieren", true)}${college && p.college >= 3 ? button("draft", "Zum NFL Draft", p.college === 4) : ""}</div>`;
}
function render() {
  save();
  const p = player,
    profile = positions[p.pos],
    last = p.log.at(-1),
    pro = proYears();
  display(`<div class="wrap"><small>#${p.number} · ${profile[0]} · ${age()} Jahre</small><h2>${safe(p.name)}</h2>
 <div class="muted">${safe(p.country)} · ${p.height} cm · ${p.weight} kg · ${p.school}</div>
 <div class="grid"><div class="panel">${next()}</div>
 <div class="panel"><small>Spielerprofil</small>${stats([
   [overall(), "Overall"],
   [p.potential, "Potenzial"],
   [score(), "Legendenpunkte"],
 ])}
 ${p.skills.map((v, i) => `<div class="row">${[profile[1], "Athletik", "Fitness"][i]} <b>${v}</b></div><meter value="${v}" max="99"></meter>`).join("")}</div></div>
 ${last ? `<div class="panel"><small>Letzte Saison</small>${season(last, p.log.length - 1)}</div>` : ""}
 ${pro.length ? `<h3>NFL-Karriere</h3><div class="muted">${p.draft}</div>${stats([[p.money, "Mio. $ verdient"], ...[0, 1].map((i) => [pro.reduce((n, s) => n + s.values[i], 0), profile[2 + i * 2]]), [pro.filter((s) => s.awards.includes("Super Bowl")).length, "Super Bowls"]])}` : ""}
 ${p.log
   .map(
     (s, i) =>
       `<details><summary>${2026 + i} · ${s.team} · ${s.record}</summary>${season(s, i)}</details>`,
   )
   .reverse()
   .join("")}
 <div class="actions">${button("home", "Hauptmenü")}${pro.length && p.phase !== "end" ? button("retire", "Karriere beenden") : ""}</div></div>`);
}
const actions = {
  home,
  create,
  play: render,
  simulate,
  draft,
  close: () => modal.close(),
  accept: () => {
    player.phase = "pro";
    render();
  },
  retire: () =>
    popup(
      "Karriere beenden?",
      `<p>Deine Bilanz wird in der Rangliste gespeichert. Du kannst diese Karriere danach nicht fortsetzen.</p>${button("finish", "Jetzt beenden", true)}`,
    ),
  finish: retire,
  teams: () =>
    popup(
      "NFL-Teams",
      teams
        .map(
          (_, i) =>
            (i % 4 === 0
              ? `<h3>${i < 16 ? "AFC" : "NFC"} ${["East", "North", "South", "West"][(i / 4) % 4]}</h3>`
              : "") + `<div class="row">${team(i)}</div>`,
        )
        .join(""),
    ),
  hall: () =>
    popup(
      "Hall of Fame",
      `<p>Ab 100 Legendenpunkten wirst du aufgenommen. Jedes NFL-Jahr bringt 2 Punkte, ein Pro Bowl 6, ein Super Bowl 18 und ein MVP 25. Andere NFL-Auszeichnungen zählen je 10.</p><h3>Lokale Rangliste</h3>` +
        (state.history
          .map(
            (s, i) =>
              `<div class="row">${i + 1}. ${safe(s.name)} · ${s.pos} · ${s.years} J.<b>${s.score >= 100 ? "★ " : ""}${s.score}</b></div>`,
          )
          .join("") || "Noch keine abgeschlossene Karriere."),
    ),
  help: () =>
    popup(
      "So spielst du",
      "<h3>01 · College</h3><p>Erstelle deinen Spieler und wähle vor jeder Saison ein Training. Dein Overall (OVR) ist der Durchschnitt deiner drei Fähigkeiten. Nach drei oder vier Jahren entscheidet deine Leistung zusammen mit dem Combine über den Draft.</p><h3>02 · NFL</h3><p>Ein Klick simuliert alle 17 Spiele und mögliche Playoffs. Ab zehn Siegen bist du in dieser Simulation dabei. Vergleiche bei Vertragsende Gehalt und Chancen auf einen Stammplatz.</p><h3>03 · Vermächtnis</h3><p>Ab 30 sinken deine Trainingsgewinne. Spätestens mit 40 endet die Karriere. Dein Spielstand bleibt automatisch in diesem Browser gespeichert. Alle Werte und Ergebnisse sind fiktiv.</p>",
    ),
};
document.addEventListener("click", (event) => {
  const id = event.target.closest("[data-action]")?.dataset.action;
  if (!id) return;
  if (id.startsWith("sign")) {
    Object.assign(player, player.offers[Number(id.slice(4))]);
    delete player.offers;
    actions.accept();
  } else actions[id]();
});
home();
