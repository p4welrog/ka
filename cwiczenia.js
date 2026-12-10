// cwiczenia.js — formularze na zajęciach: treść zadań, backend (Firebase albo tryb próbny), podsumowania.
// Backend to ten sam projekt Firebase co głosowanie (wdi-glos), osobna kolekcja kaSale/{sala}.

const firebaseConfig = {
  apiKey: "AIzaSyD_xjTPLWZZ37waSz-ydPmsKeg_CAwIX3E",
  authDomain: "wdi-glos.firebaseapp.com",
  projectId: "wdi-glos",
  storageBucket: "wdi-glos.firebasestorage.app",
  messagingSenderId: "177178756626",
  appId: "1:177178756626:web:543d8683217ce9b2977acb",
};
const SDK = "https://www.gstatic.com/firebasejs/13.4.0/";

export const parametry = new URLSearchParams(location.search);
export const DEMO = parametry.has("demo");
export const SALA_DOMYSLNA = "czytanie";
export const SALA = (parametry.get("sala") || SALA_DOMYSLNA).replace(/[^a-z0-9_-]/gi, "").slice(0, 40) || SALA_DOMYSLNA;
export const ADRES = "p4welrog.github.io/ka/cwiczenia.html";
export const ADRES_SALI = ADRES + (SALA !== SALA_DOMYSLNA ? "?sala=" + SALA : "");
// cwiczenia-qr.svg koduje adres sali domyślnej — przy innej sali kod QR się nie wyświetla, zostaje sam adres.
export const QR_PASUJE = SALA === SALA_DOMYSLNA;
export const MAKS = 800;   // znaków na pole (tak samo w firestore.rules)

// ───────── Treść zadań (z kart do wydruku) ─────────
export const PRACA = "Zech et al. (2018), PLOS Medicine 15(11): e1002683";

export const ZADANIA = {
  decyzja: {
    nazwa: ["Karta 1 · decyzja po pierwszym przejściu", "Card 1 · decision after the first pass"],
    krotko: ["Decyzja", "Decision"],
    opis: ["Po 10 minutach pierwszego przejścia: co robisz z tą pracą?", "After the 10-minute first pass: what do you do with this paper?"],
    opcje: [["czytam dalej (drugie przejście)", "keep reading (second pass)"], ["odkładam", "put it aside"], ["najpierw czytam tło", "read background first"]],
    tloPole: ["Jakie tło? (opcjonalnie)", "What background? (optional)"],
  },
  grupy: {
    nazwa: ["Karty A, B, C · drugie przejście w grupach", "Cards A, B, C · second pass in groups"],
    krotko: ["Grupy A/B/C", "Groups A/B/C"],
    opis: ["Wybierz swoją grupę i wpisz odpowiedzi. Jedna osoba z grupy wystarczy.", "Choose your group and enter your answers. One person per group is enough."],
    grupy: {
      A: {
        temat: ["dane i metoda", "data and methods"],
        gdzie: ["Methods: Datasets, Preprocessing (zwłaszcza generating labels for pathology i separation of patients), Internal and external performance testing. Tabela 1.",
                "Methods: Datasets, Preprocessing (especially generating labels for pathology and separation of patients), Internal and external performance testing. Table 1."],
        pytania: [
          ["Skąd pochodzą zdjęcia? Ile ich jest i ilu pacjentów (dla każdego szpitala)?", "Where do the images come from? How many images and patients (for each hospital)?"],
          ["Skąd wiadomo, które zdjęcie pokazuje zapalenie płuc? Kto lub co nadało etykiety?", "How do we know which image shows pneumonia? Who or what assigned the labels?"],
          ["Jak podzielono dane na treningowe i testowe? Dlaczego ważne, gdzie trafia ten sam pacjent?", "How were the data split into training and test sets? Why does it matter where the same patient ends up?"],
          ["Co autorzy nazywają testem wewnętrznym, a co zewnętrznym?", "What do the authors call an internal and an external test?"],
          ["Jaki model zastosowano? (wystarczy nazwa)", "Which model was used? (the name is enough)"],
        ],
      },
      B: {
        temat: ["wyniki", "results"],
        gdzie: ["Results: Internal and external performance testing, Hospital system and department prediction, Engineered relative risk experiment. Rysunki 1 i 3, tabela 2.",
                "Results: Internal and external performance testing, Hospital system and department prediction, Engineered relative risk experiment. Figures 1 and 3, Table 2."],
        pytania: [
          ["Najlepszy model: jakie AUC na danych z „własnych” szpitali, a jakie na danych z zewnątrz?", "Best model: what AUC on data from its \"own\" hospitals, and what on external data?"],
          ["W ilu z porównań wewnętrzny–zewnętrzny wynik zewnętrzny był istotnie gorszy?", "In how many internal–external comparisons was the external result significantly worse?"],
          ["Jak dobrze model rozpoznaje, z którego szpitala pochodzi zdjęcie? (liczby)", "How well does the model recognise which hospital an image comes from? (numbers)"],
          ["Jak często występuje zapalenie płuc w danych z każdego szpitala?", "How common is pneumonia in the data from each hospital?"],
          ["Co pokazuje rysunek 3 (sztucznie zmieniona częstość choroby)?", "What does Figure 3 show (artificially changed disease prevalence)?"],
        ],
      },
      C: {
        temat: ["dyskusja i ograniczenia", "discussion and limitations"],
        gdzie: ["Discussion i Conclusion, a także Author summary („What do these findings mean?”).",
                "Discussion and Conclusion, and the Author summary (\"What do these findings mean?\")."],
        pytania: [
          ["Jak autorzy wyjaśniają, dlaczego model działa gorzej w innych szpitalach?", "How do the authors explain why the model performs worse in other hospitals?"],
          ["Jakie ograniczenia swojej pracy podają sami autorzy?", "Which limitations of their work do the authors give themselves?"],
          ["Co zalecają, zanim takie modele trafią do szpitali?", "What do they recommend before such models reach hospitals?"],
          ["Czego ta praca nie twierdzi? Jak mógłby wyglądać przesadzony nagłówek o niej?", "What does the paper not claim? What might an overstated headline about it look like?"],
        ],
      },
    },
    pytanieDod: ["Czego nie rozumiemy / pytanie do autorów", "What we do not understand / question for the authors"],
  },
  bledy: {
    nazwa: ["Karta 3 · błędy w streszczeniu", "Card 3 · errors in the summary"],
    krotko: ["Błędy w streszczeniu", "Errors in the summary"],
    opis: ["To streszczenie mógłby napisać asystent AI. Są w nim trzy błędy. Kliknij błędne zdania i przy każdym wpisz, jak jest naprawdę i gdzie w pracy to sprawdziliście.",
           "An AI assistant might have written this summary. It contains three errors. Click the wrong sentences and for each one write what is actually true and where in the paper you checked it."],
    poprawkaPole: ["Jak jest naprawdę i gdzie w pracy?", "What is actually true, and where in the paper?"],
    zdania: [
      ["Autorzy sprawdzili, czy sieci konwolucyjne wykrywające zapalenie płuc na zdjęciach rentgenowskich klatki piersiowej działają równie dobrze w szpitalach, z których nie pochodziły dane treningowe.",
       "The authors examined whether convolutional networks that detect pneumonia in chest X-rays work equally well in hospitals that did not provide the training data."],
      ["Wykorzystali ponad 158 tysięcy zdjęć z pięciu szpitali w Stanach Zjednoczonych.",
       "They used more than 158,000 images from five hospitals in the United States."],
      ["Model (sieć DenseNet-121) trenowano na danych z jednego albo dwóch systemów szpitalnych i testowano zarówno na danych z tych samych szpitali, jak i z pozostałych.",
       "The model (a DenseNet-121 network) was trained on data from one or two hospital systems and tested both on data from the same hospitals and on data from the others."],
      ["W trzech z pięciu porównań skuteczność na danych zewnętrznych była istotnie niższa.",
       "In three out of five comparisons, performance on external data was significantly lower."],
      ["Na danych z własnych szpitali model wykrywał zapalenie płuc z dokładnością 99,95%.",
       "On data from its own hospitals, the model detected pneumonia with 99.95% accuracy."],
      ["Autorzy zauważyli też, że szpitale bardzo różnią się częstością zapalenia płuc, co może zawyżać wyniki modelu.",
       "The authors also noted that the hospitals differ greatly in pneumonia prevalence, which may inflate the model's results."],
      ["Na tej podstawie autorzy dowodzą, że sieci neuronowe nie nadają się do diagnostyki medycznej.",
       "On this basis, the authors prove that neural networks are unsuitable for medical diagnosis."],
    ],
    bledne: [1, 4, 6],
    klucz: {
      1: ["Z trzech systemów szpitalnych (NIH, Mount Sinai, Indiana). „Pięć” to liczba porównań wewnętrzny–zewnętrzny.", "From three hospital systems (NIH, Mount Sinai, Indiana). \"Five\" is the number of internal–external comparisons."],
      4: ["99,95% to odsetek zdjęć z NIH, dla których model rozpoznał szpital, a nie chorobę. Wewnętrzne AUC dla zapalenia płuc: 0,750–0,931.", "99.95% is the share of NIH images for which the model recognised the hospital, not the disease. Internal AUC for pneumonia: 0.750–0.931."],
      6: ["Autorzy zalecają walidację zewnętrzną przed wdrożeniem; nie twierdzą, że sieci się nie nadają.", "The authors recommend external validation before deployment; they do not claim that networks are unsuitable."],
    },
  },
};
export const KOLEJNOSC = ["decyzja", "grupy", "bledy"];

// ───────── Podsumowania (wspólne dla panelu i projekcji) ─────────
export function podsumuj(zad, odp) {
  const lista = odp.filter((o) => o.zad === zad);
  if (zad === "decyzja") {
    const n = [0, 0, 0], tlo = [];
    for (const o of lista) { if (o.d >= 0 && o.d < 3) n[o.d]++; if (o.d === 2 && o.p0) tlo.push(o.p0); }
    return { ile: lista.length, n, tlo };
  }
  if (zad === "grupy") {
    const g = { A: [], B: [], C: [] };
    for (const o of lista) if (g[o.g]) g[o.g].push(o);
    return { ile: lista.length, g };
  }
  if (zad === "bledy") {
    const n = Array(ZADANIA.bledy.zdania.length).fill(0), pop = n.map(() => []);
    for (const o of lista) for (const k of o.z || []) { if (k >= 0 && k < n.length) { n[k]++; if (o["p" + k]) pop[k].push(o["p" + k]); } }
    return { ile: lista.length, n, pop };
  }
}

// ───────── Backend: Firebase ─────────
async function backendFirebase() {
  const [{ initializeApp }, A, F] = await Promise.all([
    import(SDK + "firebase-app.js"),
    import(SDK + "firebase-auth.js"),
    import(SDK + "firebase-firestore.js"),
  ]);
  const app = initializeApp(firebaseConfig, "ka");
  const auth = A.getAuth(app);
  const db = F.getFirestore(app);
  const salaRef = F.doc(db, "kaSale", SALA);
  const odpCol = F.collection(db, "kaSale", SALA, "odp");
  const gotowe = new Promise((ok) => { const u = A.onAuthStateChanged(auth, (x) => { u(); ok(x); }); });
  return {
    demo: false,
    async zalogujAnonimowo() { const u = await gotowe; return u ? u.uid : (await A.signInAnonymously(auth)).user.uid; },
    async biezacyProwadzacy() { const u = await gotowe; return u && !u.isAnonymous ? u.email : null; },
    async zalogujProwadzacego(e, h) { return (await A.signInWithEmailAndPassword(auth, e, h)).user.email; },
    async wyloguj() { await A.signOut(auth); },
    sluchajSali(cb, blad) { return F.onSnapshot(salaRef, (s) => cb(s.exists() ? s.data() : null), blad); },
    ustawSale(stan) { return F.setDoc(salaRef, stan); },
    async wyslij(runda, zad, dane) {
      const uid = auth.currentUser.uid;
      await F.setDoc(F.doc(odpCol, `${runda}_${zad}_${uid}`), { ...dane, runda, zad, uid, t: F.serverTimestamp() });
    },
    sluchajOdpowiedzi(runda, cb, blad) {
      return F.onSnapshot(F.query(odpCol, F.where("runda", "==", runda)), (q) => cb(q.docs.map((d) => d.data())), blad);
    },
  };
}

// ───────── Backend: tryb próbny (localStorage + BroadcastChannel, jedna przeglądarka) ─────────
function backendDemo() {
  const klucz = (k) => `ka-cw-demo:${SALA}:${k}`;
  const kanal = new BroadcastChannel(klucz("kanal"));
  const czytaj = (k, d) => { try { return JSON.parse(localStorage.getItem(klucz(k))) ?? d; } catch { return d; } };
  const sluchacze = new Set();
  const powiadom = (k) => sluchacze.forEach((f) => f(k));
  const pisz = (k, v) => { localStorage.setItem(klucz(k), JSON.stringify(v)); kanal.postMessage(k); powiadom(k); };
  kanal.onmessage = (e) => powiadom(e.data);
  let uid = sessionStorage.getItem("ka-cw-demo-uid");
  if (!uid) { uid = "demo-" + Math.random().toString(36).slice(2, 10); sessionStorage.setItem("ka-cw-demo-uid", uid); }
  const sluchaj = (k, f) => { const g = (x) => { if (x === k) f(); }; sluchacze.add(g); f(); return () => sluchacze.delete(g); };
  return {
    demo: true,
    async zalogujAnonimowo() { return uid; },
    async biezacyProwadzacy() { return "tryb próbny"; },
    async zalogujProwadzacego() { return "tryb próbny"; },
    async wyloguj() {},
    sluchajSali(cb) { return sluchaj("stan", () => cb(czytaj("stan", null))); },
    async ustawSale(stan) { pisz("stan", stan); },
    async wyslij(runda, zad, dane, kto = uid) {
      const s = czytaj("stan", null);
      if (!s || s.runda !== runda || !s.otwarte?.[zad]) throw new Error("closed");
      const o = czytaj("odp", {}); o[`${runda}_${zad}_${kto}`] = { ...dane, runda, zad, uid: kto }; pisz("odp", o);
    },
    sluchajOdpowiedzi(runda, cb) { return sluchaj("odp", () => cb(Object.values(czytaj("odp", {})).filter((o) => o.runda === runda))); },
  };
}

export async function backend() { return DEMO ? backendDemo() : backendFirebase(); }

// Pomocnicze
export const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
export const D = ([pl, en]) => `<span data-l="pl">${pl}</span><span data-l="en">${en}</span>`;
