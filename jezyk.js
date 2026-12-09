// Wspólny przełącznik języka PL/EN dla wszystkich stron.
// Strona: elementy z data-l="pl" / data-l="en" (ukrywane przez style.css),
// przyciski [data-jezyk], na <html> atrybuty data-tytul-pl/-en i data-opis-pl/-en.
// Skrypt strony: KA.naZmiane(L => {...}); KA.start();
(function () {
  "use strict";
  const KLUCZ = "ka-jezyk";
  let L = "pl";
  const sluchacze = [];

  function linki() {
    document.querySelectorAll("a[href]").forEach(a => {
      if (!a.dataset.href) a.dataset.href = a.getAttribute("href");
      const oryg = a.dataset.href;
      if (!/^[\w-]+\.html(#.*)?$/.test(oryg)) return;          // tylko linki wewnętrzne
      const [plik, kotwica] = oryg.split("#");
      a.setAttribute("href", plik + (L === "en" ? "?lang=en" : "") + (kotwica ? "#" + kotwica : ""));
    });
  }

  function ustaw(j, zapisz) {
    L = j === "en" ? "en" : "pl";
    const h = document.documentElement;
    h.lang = L;
    const tyt = h.getAttribute("data-tytul-" + L), opis = h.getAttribute("data-opis-" + L);
    if (tyt) document.title = tyt;
    const meta = document.querySelector('meta[name="description"]');
    if (meta && opis) meta.setAttribute("content", opis);
    document.querySelectorAll("[data-jezyk]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.jezyk === L)));
    linki();
    if (zapisz) {
      try { localStorage.setItem(KLUCZ, L); } catch (e) { /* brak pamięci przeglądarki */ }
      try {
        const u = new URL(location.href);
        if (L === "en") u.searchParams.set("lang", "en"); else u.searchParams.delete("lang");
        history.replaceState(null, "", u);
      } catch (e) { /* np. podgląd bez historii */ }
    }
    sluchacze.forEach(f => f(L));
  }

  function start() {
    document.querySelectorAll("[data-jezyk]").forEach(b => b.addEventListener("click", () => ustaw(b.dataset.jezyk, true)));
    let j = "pl";
    try { j = localStorage.getItem(KLUCZ) || "pl"; } catch (e) { /* ignoruj */ }
    const zAdresu = new URLSearchParams(location.search).get("lang");
    if (zAdresu === "en" || zAdresu === "pl") j = zAdresu;
    ustaw(j, false);
  }

  window.KA = {
    get L() { return L; },
    naZmiane(f) { sluchacze.push(f); },
    start,
    ustaw,
    // liczba z przecinkiem (PL) albo kropką (EN); minus typograficzny
    liczba(v, d) { const s = v.toFixed(d).replace("-", "−"); return L === "pl" ? s.replace(".", ",") : s; },
    // grupowanie tysięcy zgodne z językiem
    tys(v, opcje) { return v.toLocaleString(L === "pl" ? "pl-PL" : "en-GB", opcje); },
  };
})();
