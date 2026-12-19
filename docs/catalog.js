"use strict";
const gallery = document.querySelector("section");
const tray = document.querySelector("aside");
const entries = Array.from(gallery.querySelectorAll("article"), (row) => ({
  row,
  pick: row.querySelector(".pick"),
  panel: row.querySelector(".panel"),
}));
const desktop = matchMedia("(min-width:1024px)");
let current = null;
const fromHash = () => entries.find((x) => "#" + x.row.id === location.hash) || entries[0];
function choose(entry, scroll = false) {
  current = entry;
  const wide = desktop.matches;
  entries.forEach(({ row, pick, panel }) => {
    const active = row === entry?.row;
    row.classList.toggle("active", active);
    pick.setAttribute(wide ? "aria-selected" : "aria-expanded", String(active));
    pick.tabIndex = wide && !active ? -1 : 0;
    panel.hidden = !active;
    if (active) panel.querySelector("img").loading = "eager";
  });
  if (scroll) {
    history.replaceState(null, "", location.pathname + location.search + (entry ? "#" + entry.row.id : ""));
    if (entry && !wide) entry.row.scrollIntoView({ block: "start" });
  }
}
function layout() {
  const wide = desktop.matches;
  gallery.setAttribute("role", wide ? "tablist" : "region");
  if (wide) gallery.setAttribute("aria-orientation", "vertical");
  else gallery.removeAttribute("aria-orientation");
  for (const { row, pick, panel } of entries) {
    if (wide) {
      row.setAttribute("role", "presentation");
      pick.setAttribute("role", "tab");
      pick.removeAttribute("aria-expanded");
      panel.setAttribute("role", "tabpanel");
      tray.append(panel);
    } else {
      row.removeAttribute("role");
      pick.removeAttribute("role");
      pick.removeAttribute("aria-selected");
      panel.setAttribute("role", "region");
      row.append(panel);
    }
  }
  choose(current || fromHash());
}
entries.forEach((entry, i) => {
  entry.pick.addEventListener("click", () =>
    choose(!desktop.matches && entry === current ? null : entry, true),
  );
  entry.pick.addEventListener("keydown", (e) => {
    if (!desktop.matches) return;
    const n = entries.length;
    const j = { ArrowUp: (i + n - 1) % n, ArrowDown: (i + 1) % n, Home: 0, End: n - 1 }[e.key];
    if (typeof j === "number") {
      e.preventDefault();
      entries[j].pick.focus();
      choose(entries[j], true);
    }
  });
});
window.addEventListener("hashchange", () => {
  // Jumping to the tools below the gallery should preserve the selected case.
  if (location.hash !== "#tools") choose(fromHash());
});
desktop.addEventListener("change", layout);
layout();
document.documentElement.classList.add("js");
