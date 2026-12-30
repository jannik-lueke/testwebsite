const $ = (selector) => document.querySelector(selector);
const photos = [
  ["Stille Weiten", "Berge", "Nebel über grünen Berghängen"],
  ["Klare Nächte", "Nacht", "Milchstraße über einem verschneiten Gipfel"],
  ["Sanfte Spiegel", "Wasser", "Bootshaus an einem Bergsee"],
  ["Goldene Höhen", "Berge", "Sonnenstrahlen über felsigen Hügeln"],
  ["Rote Wege", "Berge", "Straße zwischen roten Felswänden"],
  ["Blaues Tal", "Wasser", "Blauer See zwischen bewaldeten Hängen"],
];
const icon = (path) =>
  `<svg width="23" height="23" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" fill="none" aria-hidden="true">${path}</svg>`;
const heart = icon('<path d="M12 21 3 12C-2 5 7 0 12 6c5-6 14-1 9 6Z"/>');
const modal = $("dialog");
let index = 0,
  filter = "Alle";
const favorites = new Set();
try {
  document.body.classList.toggle(
    "light",
    localStorage.getItem("fern-theme") === "light",
  );
  JSON.parse(localStorage.getItem("fern-liked") || "[]").forEach((i) =>
    favorites.add(i),
  );
} catch {}
function save(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* Einstellungen bleiben für diese Sitzung aktiv. */
  }
}
function updateTheme() {
  const light = document.body.classList.contains("light");
  $("#theme").innerHTML = icon(
    light
      ? '<path d="M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z"/>'
      : '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
  );
  $("#theme").ariaLabel = light
    ? "Dunklen Modus aktivieren"
    : "Hellen Modus aktivieren";
  $("#start").style.setProperty("--shade", light ? "0.74" : "1");
}
$("#theme").onclick = () => {
  save(
    "fern-theme",
    document.body.classList.toggle("light") ? "light" : "dark",
  );
  updateTheme();
};
function setMenu(open) {
  $("nav").classList.toggle("open", open);
  $("#menu").setAttribute("aria-expanded", open);
}
$("#menu").onclick = () => setMenu(!$("nav").classList.contains("open"));
$("nav").onclick = () => setMenu(false);
function show(i) {
  index = (i + photos.length) % photos.length;
  const [title, , alt] = photos[index];
  const [first, last] = title.split(" ");
  $("h1").innerHTML = first + " <em>" + last + "</em>";
  $(".controls b").textContent = "0" + (index + 1);
  $(".track div").style.width = ((index + 1) / photos.length) * 100 + "%";
  const scene = $("#scene");
  scene.src = "images/" + index + ".jpg";
  scene.alt = alt;
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    $(".intro").animate(
      [
        { opacity: 0, transform: "translateY(14px)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 480, easing: "ease-out" },
    );
    scene.animate([{ opacity: 0.5 }, { opacity: 1 }], 500);
  }
  if (modal.open) {
    $("dialog img").src = scene.src;
    $("dialog img").alt = alt;
    $("strong").textContent = title;
    $("#like").setAttribute("aria-pressed", favorites.has(index));
  }
}
function enlarge(i) {
  modal.showModal();
  show(i);
}
$("#expand").innerHTML = icon(
  '<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>',
);
$("#expand").onclick = () => enlarge(index);
$("#close").onclick = () => modal.close();
document
  .querySelectorAll("[data-step]")
  .forEach(
    (btn) => (btn.onclick = () => show(index + Number(btn.dataset.step))),
  );
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") setMenu(false);
  if (modal.open || scrollY < 100) {
    if (e.key === "ArrowLeft") show(index - 1);
    if (e.key === "ArrowRight") show(index + 1);
  }
});
function toggleFavorite(i) {
  if (favorites.has(i)) favorites.delete(i);
  else favorites.add(i);
  save("fern-liked", JSON.stringify([...favorites]));
  $("#like").setAttribute("aria-pressed", favorites.has(index));
  render();
}
$("#like").innerHTML = $("#saved").innerHTML = heart;
$("#like").onclick = () => toggleFavorite(index);
$("#saved").onclick = () => {
  filter = "Favoriten";
  render();
  location.hash = "galerie";
};
for (const category of ["Alle", "Berge", "Wasser", "Nacht", "Favoriten"]) {
  const btn = document.createElement("button");
  btn.textContent = category;
  btn.onclick = () => {
    filter = category;
    render();
  };
  $("#filters").append(btn);
}
function render() {
  document
    .querySelectorAll("#filters button")
    .forEach((btn) =>
      btn.setAttribute("aria-pressed", filter === btn.textContent),
    );
  const grid = $("#grid");
  grid.replaceChildren();
  photos.forEach(([title, category, alt], i) => {
    if (
      filter !== "Alle" &&
      filter !== category &&
      !(filter === "Favoriten" && favorites.has(i))
    )
      return;
    const card = document.createElement("article");
    card.innerHTML = `<button class="photo" aria-label="${title} öffnen"><img loading="lazy" src="images/${i}.jpg" alt="${alt}"></button><button aria-label="${title} als Favorit" aria-pressed="${favorites.has(i)}">${heart}</button><h3>${title}</h3>`;
    card.children[0].onclick = () => enlarge(i);
    card.children[1].onclick = () => toggleFavorite(i);
    grid.append(card);
  });
  if (!grid.children.length)
    grid.textContent = "Noch keine Favoriten. Wähle das Herz auf einem Foto.";
}
updateTheme();
show(0);
render();
