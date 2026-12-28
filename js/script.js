"use strict";

/* =====================================================================
   1. DATA
   ===================================================================== */

const BARVY = { noc: "#16264a", bila: "#ffffff", brusinka: "#b3243b", led: "#a9c6d9", okr: "#e0a83e", smrk: "#1f5a4c" };

// Vzor je levá polovina obrázku (7 oček), pravá se dopočítá zrcadlově.
// a = hlavní příze, b = doplňková příze, tečka = podklad
const VYCHOZI_POSTAVY = [
  {
    id: "elsa", jmeno: "Elsa", role: "Královna Arendelle",
    popis: "Starší ze sester, která od narození ovládá led a sníh. Ze strachu, že někomu ublíží, se roky skrývá za zavřenými dveřmi, než zjistí, že klíčem k její moci je láska.",
    podklad: "noc", a: "bila", b: "led",
    vzor: ["......a", ".a..a.a", "..a..aa", "...a..a", ".a..a.a", "..a..ab", "aaaaabb", "..a..ab", ".a..a.a", "...a..a", "..a..aa", ".a..a.a", "......a"]
  },
  {
    id: "anna", jmeno: "Anna", role: "Princezna z Arendelle",
    popis: "Elsina mladší sestra, bezprostřední, odvážná a trochu zbrklá. Když Elsa uteče, vydá se za ní do hor bez váhání, protože v ní nikdy nepřestala vidět především sestru.",
    podklad: "brusinka", a: "bila", b: "okr",
    vzor: [".......", "..aa...", ".aaaa..", "aaaaaa.", "aabaaaa", "abbbaaa", "aabaaaa", ".aaaaab", "..aaabb", "...aaab", "....aaa", ".....aa", "......a"]
  },
  {
    id: "olaf", jmeno: "Olaf", role: "Oživlý sněhulák",
    popis: "Přátelský sněhulák, kterého Elsa přivedla k životu svou mocí. Miluje objetí a sní o tom, že jednou zažije léto. Co s ním teplo udělá, ho zatím nenapadlo.",
    podklad: "led", a: "noc", b: "bila",
    vzor: ["......a", ".a....a", "..a....", "....bbb", "...bbbb", "...bbbb", "aa.bbbb", "...bbbb", "...bbbb", "....bbb", "..a....", ".a....a", "......a"]
  },
  {
    id: "kristoff", jmeno: "Kristoff", role: "Ledař a Annin průvodce",
    popis: "Horal, který se živí těžbou a prodejem ledu. Vyrostl mezi trolly a sobovi věří víc než lidem. Annu nejdřív vede kvůli zásobám, později proto, že mu na ní záleží.",
    podklad: "smrk", a: "bila", b: "okr",
    vzor: [".....aa", "....a..", "....a..", "...aaaa", "..aaaaa", "..a...b", "..a..bb", "..a.bbb", "..a..bb", "..a...b", "..aaaaa", ".aaaaaa", "......."]
  },
  {
    id: "sven", jmeno: "Sven", role: "Sob a Kristoffův parťák",
    popis: "Věrný sob, který s Kristoffem vyrůstal a táhne jeho saně. Nemluví, ale umí dát jasně najevo, co si myslí. Za mrkev udělá skoro cokoliv.",
    podklad: "okr", a: "brusinka", b: "smrk",
    vzor: ["...b..b", "....b.b", "....bbb", ".....bb", "...aaaa", "...aaaa", "...a.aa", "....aaa", "....aa.", ".....aa", ".....aa", "......a", "......a"]
  },
  {
    id: "hans", jmeno: "Hans", role: "Princ z Jižních ostrovů",
    popis: "Okouzlující princ, který Annu požádá o ruku hned v den seznámení. Má dvanáct starších bratrů, takže doma trůn nezíská. Rozhodne se proto dostat k arendellskému.",
    podklad: "bila", a: "noc", b: "brusinka",
    vzor: [".......", "......b", "b.....a", "a.....a", "aa...aa", "aaa.aaa", "aaaaaaa", "aaaaaaa", "aabaaab", "aaaaaaa", ".......", "aaaaaaa", "......."]
  },
  {
    id: "vevoda", jmeno: "Vévoda z Weseltonu", role: "Obchodní partner Arendelle",
    popis: "Vychytralý šlechtic, kterého v Arendelle zajímá hlavně obchod. Jakmile se ukáže Elsina moc, prohlásí ji za zrůdu a pošle za ní do hor své muže.",
    podklad: "brusinka", a: "okr", b: "bila",
    vzor: ["......b", ".aaaaaa", ".a....a", "a.a...a", "a.a...a", "bbb...a", ".b....a", "......a", "......a", "......a", "......a", ".....aa", "...aaaa"]
  },
  {
    id: "oaken", jmeno: "Oaken", role: "Majitel obchodu a sauny",
    popis: "Rozložitý a dobrosrdečný obchodník v horách. Uprostřed léta mu zbyly hlavně plavky a opalovací krém, zimní výbava je drahá. Kdo ho urazí, letí ven do sněhu.",
    podklad: "noc", a: "brusinka", b: "bila",
    vzor: ["......b", ".....ba", "....baa", "...baaa", "..baaaa", ".baaaaa", "baaaaaa", ".aaaaaa", ".abbaaa", ".abbabb", ".aaaabb", ".aaaabb", ".aaaabb"]
  }
];

const TYPY = {
  sestry: { nazev: "Sestry", barva: "#ffffff", cara: "" },
  pratele: { nazev: "Přátelé", barva: "#8fc7ee", cara: "" },
  laska: { nazev: "Láska", barva: "#ff8a9c", cara: "" },
  rodina: { nazev: "Rodina", barva: "#7fd3a8", cara: "" },
  protivnici: { nazev: "Protivníci", barva: "#f0b94f", cara: "3 9" },
  znami: { nazev: "Známí", barva: "#b7a9ea", cara: "14 8" }
};

const VYCHOZI_VZTAHY = [
  { a: "elsa", b: "anna", typ: "sestry" },
  { a: "anna", b: "kristoff", typ: "laska" },
  { a: "kristoff", b: "sven", typ: "pratele" },
  { a: "anna", b: "olaf", typ: "pratele" },
  { a: "elsa", b: "olaf", typ: "pratele" },
  { a: "anna", b: "hans", typ: "protivnici" },
  { a: "elsa", b: "hans", typ: "protivnici" },
  { a: "elsa", b: "vevoda", typ: "protivnici" },
  { a: "kristoff", b: "oaken", typ: "znami" }
];

const KAPITOLY = [
  {
    nazev: "Zavřené dveře",
    text: "Malé princezny Elsa a Anna si hrají se sněhem, který Elsa umí vyčarovat. Při jedné hře ale Annu nešťastnou náhodou zasáhne do hlavy. Trollové ji uzdraví, zároveň jí však vezmou vzpomínky na sestřinu moc. Elsa se od té doby Anně vyhýbá a brány zámku zůstávají zavřené. Sestry spolu téměř nemluví ani poté, co jejich rodiče zahynou na moři."
  },
  {
    nazev: "Korunovace",
    text: "Elsa dospěje a má být korunována, a tak se zámek po letech otevře hostům. Anna se seznámí s princem Hansem a ještě týž den přijme jeho nabídku k sňatku. Elsa jim odmítne požehnat, sestry se pohádají a Elsina moc se ukáže před celým sálem. Vyděšená královna uteče na Severní horu, kde si postaví palác z ledu. Netuší, že za sebou nechala Arendelle uprostřed léta pod sněhem."
  },
  {
    nazev: "Cesta na Severní horu",
    text: "Anna svěří království Hansovi a jde sestru hledat. Přidají se k ní ledař Kristoff se sobem Svenem a později i sněhulák Olaf. Elsu v paláci najdou, ta se ale vrátit nechce, protože se bojí, že zase někomu ublíží. V rozrušení zasáhne Annu ledem do srdce. Trollové pak Kristoffovi prozradí, že Annu před úplným zmrznutím zachrání jedině čin opravdové lásky."
  },
  {
    nazev: "Čin opravdové lásky",
    text: "Kristoff přiveze Annu zpátky, aby ji Hans zachránil polibkem. Princ se jí ale vysměje: šlo mu jen o trůn. Annu nechá umrzat a Elsu odsoudí k smrti. Na zamrzlém fjordu má Anna na dosah Kristoffa, vtom však uvidí, jak Hans zvedá na Elsu meč. Vrhne se mezi ně a promění se v led. Právě tahle oběť je činem opravdové lásky a Anna rozmrzne. Elsa pochopí, že její moc zkrotí láska, a vrátí do království léto."
  }
];

// Správná odpověď je vždy první, pořadí se při hře zamíchá.
const OTAZKY = [
  { otazka: "Jak se jmenuje království, kde Elsa a Anna žijí?", odpovedi: ["Arendelle", "Weselton", "Jižní ostrovy", "Corona"], proc: "Sestry vyrůstají na zámku v Arendelle. Z Jižních ostrovů pochází Hans." },
  { otazka: "Na co Anna po uzdravení od trollů zapomene?", odpovedi: ["Na Elsinu kouzelnou moc", "Na své rodiče", "Na vlastní jméno", "Na cestu domů"], proc: "Trollové jí vezmou vzpomínky na kouzla, radost ze společných her jí zůstane." },
  { otazka: "Čím se živí Kristoff?", odpovedi: ["Těží a prodává led", "Chová koně", "Loví ryby", "Kuje zbraně"], proc: "Kristoff je ledař. Zimní počasí uprostřed léta mu tak kazí obchod." },
  { otazka: "Co by chtěl Olaf ze všeho nejvíc zažít?", odpovedi: ["Léto", "Korunovaci", "Plavbu po moři", "Závod na saních"], proc: "Olaf sní o létě a slunci, i když je ze sněhu." },
  { otazka: "Kolik starších bratrů má princ Hans?", odpovedi: ["Dvanáct", "Tři", "Sedm", "Žádného"], proc: "Hans je nejmladší z třinácti bratrů, a proto doma nemá šanci na trůn." },
  { otazka: "Kam Elsa po odhalení své moci uteče?", odpovedi: ["Na Severní horu", "K trollům do údolí", "Na Jižní ostrovy", "Do Oakenova obchodu"], proc: "Na Severní hoře si postaví ledový palác." },
  { otazka: "Co podle trollů dokáže zachránit zmrzlé srdce?", odpovedi: ["Čin opravdové lásky", "Horký pramen", "Kouzelný krystal", "První jarní den"], proc: "Všichni si pod tím nejdřív představí polibek, ale mýlí se." },
  { otazka: "Díky čemu Anna nakonec rozmrzne?", odpovedi: ["Obětovala se pro Elsu", "Políbil ji Hans", "Políbil ji Kristoff", "Uzdravili ji trollové"], proc: "Rozhodl její vlastní čin: postavila se mezi Elsu a Hansův meč." }
];

const PREMIERA = new Date(2027, 10, 24, 0, 0, 0); // měsíce se číslují od nuly, 10 = listopad

/* =====================================================================
   2. POMOCNÉ FUNKCE
   ===================================================================== */

const $ = (id) => document.getElementById(id);

// Vytvoří HTML prvek. Text se vkládá přes textContent, takže ho uživatel nemůže zneužít jako HTML.
function prvek(znacka, vlastnosti = {}, ...deti) {
  const p = document.createElement(znacka);
  for (const [klic, hodnota] of Object.entries(vlastnosti)) {
    if (klic === "text") p.textContent = hodnota;
    else if (klic === "klik") p.addEventListener("click", hodnota);
    else p.setAttribute(klic, hodnota);
  }
  p.append(...deti);
  return p;
}

function svgPrvek(znacka, vlastnosti = {}, ...deti) {
  const p = document.createElementNS("http://www.w3.org/2000/svg", znacka);
  for (const [klic, hodnota] of Object.entries(vlastnosti)) p.setAttribute(klic, hodnota);
  p.append(...deti);
  return p;
}

const uprav = (text) => text.normalize("NFC").trim().replace(/\s+/g, " ");
const klicJmena = (text) => uprav(text).toLocaleLowerCase("cs");
const bezDiakritiky = (text) => klicJmena(text).normalize("NFD").replace(/\p{M}/gu, "");

// České skloňování: 1 den, 2 dny, 5 dní
const tvar = (n, jeden, dva, pet) => (n === 1 ? jeden : n >= 2 && n <= 4 ? dva : pet);

function zamichej(pole) {
  const p = [...pole];
  for (let i = p.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [p[i], p[j]] = [p[j], p[i]];
  }
  return p;
}

let casovacHlasky;
function hlaska(text, akce) {
  const h = $("hlaska");
  clearTimeout(casovacHlasky);
  h.replaceChildren(text);
  if (akce) h.append(prvek("button", { type: "button", text: "Vrátit zpět", klik: () => { skryjHlasku(); akce(); } }));
  // Popover drží hlášku nad otevřeným detailem. Znovuotevření ji posune úplně navrch.
  if (h.showPopover) {
    if (h.matches(":popover-open")) h.hidePopover();
    h.showPopover();
  }
  h.hidden = false;
  casovacHlasky = setTimeout(skryjHlasku, akce ? 8000 : 3500);
}
function skryjHlasku() {
  const h = $("hlaska");
  if (h.hidePopover && h.matches(":popover-open")) h.hidePopover();
  h.hidden = true;
}

/* =====================================================================
   3. PLETENÍ – všechny obrázky na stránce se skládají z oček
   ===================================================================== */

// Jedno očko ve tvaru V na pozici sloupec, řada
const ocko = (x, y) => `M${x * 10 + .5} ${y * 10}l4.5 3.6v5.6l-4.5-3.6zM${x * 10 + 9.5} ${y * 10}l-4.5 3.6v5.6l4.5-3.6z`;

const zrcadli = (vzor) => vzor.map((r) => r + [...r.slice(0, -1)].reverse().join(""));

function vzorPostavy(postava) {
  const OKRAJ = 3;
  const rady = zrcadli(postava.vzor);
  const velikost = 13 + OKRAJ * 2;
  const cesty = { podklad: "", a: "", b: "" };
  for (let y = 0; y < velikost; y++) {
    for (let x = 0; x < velikost; x++) {
      const znak = rady[y - OKRAJ]?.[x - OKRAJ];
      cesty[znak === "a" || znak === "b" ? znak : "podklad"] += ocko(x, y);
    }
  }
  const barva = BARVY[postava.podklad];
  const strana = velikost * 10;
  return svgPrvek("svg", { viewBox: `0 0 ${strana} ${strana}`, class: "vzor", "aria-hidden": "true" },
    svgPrvek("rect", { width: strana, height: strana, fill: barva }),
    svgPrvek("path", { d: cesty.podklad, fill: "#7088a8", opacity: ".2" }),
    svgPrvek("path", { d: cesty.a, fill: BARVY[postava.a] }),
    svgPrvek("path", { d: cesty.b, fill: BARVY[postava.b] }));
}

// Vlastní postavě se vzor vypočítá ze jména, stejné jméno má vždy stejný vzor.
function vzorZeJmena(jmeno) {
  let h = 2166136261;
  for (const z of klicJmena(jmeno)) h = Math.imul(h ^ z.codePointAt(0), 16777619) >>> 0;
  const nahoda = () => {
    h = (h + 0x6d2b79f5) >>> 0;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const sady = [["noc", "led", "bila"], ["brusinka", "bila", "okr"], ["smrk", "bila", "led"], ["led", "noc", "brusinka"], ["okr", "noc", "bila"], ["bila", "brusinka", "noc"]];
  const [podklad, a, b] = sady[Math.floor(nahoda() * sady.length)];
  const ctvrt = Array.from({ length: 7 }, () => Array(7).fill("."));
  for (let y = 0; y < 7; y++) {
    for (let x = y; x < 7; x++) {
      const n = nahoda();
      const znak = x + y < 4 ? "." : n < .42 ? "a" : n < .6 ? "b" : ".";
      ctvrt[y][x] = ctvrt[x][y] = znak;
    }
  }
  ctvrt[6][6] = "a";
  const horni = ctvrt.map((r) => r.join(""));
  return { podklad, a, b, vzor: [...horni, ...horni.slice(0, 6).reverse()] };
}

/* =====================================================================
   4. ODPOČET – číslice jsou vpletené do pásu
   ===================================================================== */

const CISLICE = {
  0: ["01110", "11011", "11011", "11011", "11011", "11011", "01110"],
  1: ["00110", "01110", "11110", "00110", "00110", "00110", "11111"],
  2: ["01110", "11011", "00011", "00110", "01100", "11000", "11111"],
  3: ["11110", "00011", "00011", "01110", "00011", "00011", "11110"],
  4: ["00011", "00111", "01111", "11011", "11111", "00011", "00011"],
  5: ["11111", "11000", "11110", "00011", "00011", "11011", "01110"],
  6: ["01110", "11000", "11000", "11110", "11011", "11011", "01110"],
  7: ["11111", "00011", "00011", "00110", "00110", "01100", "01100"],
  8: ["01110", "11011", "11011", "01110", "11011", "11011", "01110"],
  9: ["01110", "11011", "11011", "01111", "00011", "00011", "01110"]
};
// Opakující se lemy pásu (b = bílá, r = brusinková, l = ledová)
const LEM_HORNI = ["r.r.r.r.r.r.", "bbbbbbbbbbbb", "l....l.l....", ".l..l...l..l", "..ll..r..ll.", ".l..l...l..l", "l....l.l....", "bbbbbbbbbbbb", "r.r.r.r.r.r."];
const PRIZE = { b: "#ffffff", r: "#e0566d", l: "#a9c6d9" };
const RADA_CISLIC = 12;
const RAD_CELKEM = 34;

let cestaCislic = null, popiskyCislic = [], zacatekCislic = 0, posledniCas = "";

function zbyvajiciCas() {
  const s = Math.max(0, Math.floor((PREMIERA - Date.now()) / 1000));
  return { dny: Math.floor(s / 86400), hodiny: Math.floor(s / 3600) % 24, minuty: Math.floor(s / 60) % 60, sekundy: s % 60, konec: s === 0 };
}

function upletPas() {
  const sirka = $("pas").clientWidth;
  if (!sirka) return;
  const bod = Math.min(13, Math.max(4.4, sirka / 72));
  const sloupcu = Math.ceil(sirka / bod);
  zacatekCislic = Math.floor((sloupcu - 62) / 2);
  const cesty = { podklad: "", b: "", r: "", l: "" };
  for (let y = 0; y < RAD_CELKEM; y++) {
    const lem = LEM_HORNI[y] ?? LEM_HORNI[y - (RAD_CELKEM - LEM_HORNI.length)];
    for (let x = 0; x < sloupcu; x++) {
      const znak = lem?.[x % 12];
      cesty[znak && znak !== "." ? znak : "podklad"] += ocko(x, y);
    }
  }
  const svg = $("pas-svg");
  svg.setAttribute("viewBox", `0 0 ${sloupcu * 10} ${RAD_CELKEM * 10}`);
  svg.setAttribute("width", sloupcu * bod);
  svg.setAttribute("height", RAD_CELKEM * bod);
  cestaCislic = svgPrvek("path", { fill: PRIZE.b });
  svg.replaceChildren(
    svgPrvek("path", { d: cesty.podklad, fill: "#223764" }),
    ...["b", "r", "l"].map((k) => svgPrvek("path", { d: cesty[k], fill: PRIZE[k] })),
    cestaCislic);
  popiskyCislic = [8.5, 28, 43, 58].map((stred) => {
    const s = prvek("span");
    s.style.left = `${(zacatekCislic + stred) * bod}px`;
    s.style.top = `${(RADA_CISLIC + 8) * bod}px`;
    return s;
  });
  $("pas-popisky").replaceChildren(...popiskyCislic);
  posledniCas = "";
  tik();
}

function tik() {
  const c = zbyvajiciCas();
  const otisk = `${c.dny}:${c.hodiny}:${c.minuty}:${c.sekundy}`;
  if (otisk === posledniCas || !cestaCislic) return;
  posledniCas = otisk;
  const dve = (n) => String(n).padStart(2, "0");
  const skupiny = [[0, String(c.dny).padStart(3, "0")], [22, dve(c.hodiny)], [37, dve(c.minuty)], [52, dve(c.sekundy)]];
  let d = "";
  for (const [posun, cislo] of skupiny) {
    [...cislo].forEach((znak, i) => CISLICE[znak].forEach((rada, y) => [...rada].forEach((bit, x) => {
      if (bit === "1") d += ocko(zacatekCislic + posun + i * 6 + x, RADA_CISLIC + y);
    })));
  }
  cestaCislic.setAttribute("d", d);
  const slova = [
    tvar(c.dny, "den", "dny", "dní"), tvar(c.hodiny, "hodina", "hodiny", "hodin"),
    tvar(c.minuty, "minuta", "minuty", "minut"), tvar(c.sekundy, "sekunda", "sekundy", "sekund")];
  slova.forEach((s, i) => { popiskyCislic[i].textContent = s; });
  $("odpocet-text").textContent = `${c.dny} ${slova[0]}, ${c.hodiny} ${slova[1]}, ${c.minuty} ${slova[2]}, ${c.sekundy} ${slova[3]}`;
  if (c.konec) $("odpocet-nadpis").textContent = "Třetí díl už měl premiéru";
}

// Lem v patičce je stejný vzor uložený jako opakované pozadí
function upletPaticku() {
  const cesty = { b: "", r: "", l: "" };
  LEM_HORNI.forEach((rada, y) => [...rada].forEach((z, x) => { if (z !== ".") cesty[z] += ocko(x, y); }));
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 90" width="72" height="54">${Object.keys(cesty).map((k) => `<path d="${cesty[k]}" fill="${PRIZE[k]}"/>`).join("")}</svg>`;
  document.querySelector(".lem").style.backgroundImage = `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

/* =====================================================================
   5. UKLÁDÁNÍ DO PROHLÍŽEČE
   ===================================================================== */

const KLIC_POSTAVY = "ledovy-pruvodce-postavy";
const KLIC_VZTAHY = "ledovy-pruvodce-vztahy";
let vlastni = [];
let vztahy = [];

const vsechny = () => [...VYCHOZI_POSTAVY, ...vlastni];
const najdi = (id) => vsechny().find((p) => p.id === id);
const stejnaDvojice = (v, a, b) => (v.a === a && v.b === b) || (v.a === b && v.b === a);

function nacti(klic) {
  try { return JSON.parse(localStorage.getItem(klic)); } catch { return null; }
}

// Načtená data se kontrolují, poškozený záznam se přeskočí.
function nactiVse() {
  vlastni = [];
  const ulozene = nacti(KLIC_POSTAVY);
  for (const p of Array.isArray(ulozene) ? ulozene : []) {
    if (!p || [p.id, p.jmeno, p.role, p.popis].some((t) => typeof t !== "string") || !uprav(p.jmeno)) continue;
    if (vsechny().some((q) => q.id === p.id || klicJmena(q.jmeno) === klicJmena(p.jmeno))) continue;
    vlastni.push({ id: p.id, jmeno: p.jmeno, role: p.role, popis: p.popis, vlastni: true, ...vzorZeJmena(p.jmeno) });
  }
  const ulozeneVztahy = nacti(KLIC_VZTAHY);
  vztahy = [];
  for (const v of Array.isArray(ulozeneVztahy) ? ulozeneVztahy : VYCHOZI_VZTAHY) {
    if (v && najdi(v.a) && najdi(v.b) && v.a !== v.b && Object.hasOwn(TYPY, v.typ) && !vztahy.some((w) => stejnaDvojice(w, v.a, v.b))) {
      vztahy.push({ a: v.a, b: v.b, typ: v.typ });
    }
  }
}

// Vrací false, když prohlížeč ukládání nedovolí
function uloz() {
  try {
    localStorage.setItem(KLIC_POSTAVY, JSON.stringify(vlastni.map(({ id, jmeno, role, popis }) => ({ id, jmeno, role, popis }))));
    localStorage.setItem(KLIC_VZTAHY, JSON.stringify(vztahy));
    return true;
  } catch { return false; }
}

function zmena(text, akce) {
  const ok = uloz();
  vykresliVse();
  hlaska(ok ? text : `${text} Prohlížeč ale nedovolil uložení, po zavření stránky se změna ztratí.`, akce);
}

/* =====================================================================
   6. POSTAVY
   ===================================================================== */

function vykresliKarty() {
  const dotaz = bezDiakritiky($("hledat").value);
  const nalezene = vsechny().filter((p) => bezDiakritiky(p.jmeno).includes(dotaz));
  $("karty").replaceChildren(...nalezene.map((p) => {
    const text = prvek("div", { class: "karta-text" },
      prvek("h3", {}, prvek("button", { type: "button", class: "otevrit", text: p.jmeno, "aria-haspopup": "dialog", klik: () => otevriDetail(p.id) })),
      prvek("p", { class: "role", text: p.role }),
      prvek("p", { class: "popis", text: p.popis }));
    const karta = prvek("li", { class: "karta" }, vzorPostavy(p), text);
    if (p.vlastni) karta.append(prvek("button", { type: "button", class: "odebrat", text: "Odebrat", "aria-label": `Odebrat postavu ${p.jmeno}`, klik: () => odeberPostavu(p.id) }));
    return karta;
  }));
  $("nic-nenalezeno").hidden = nalezene.length > 0;
  $("nic-nenalezeno").textContent = `Postavu „${uprav($("hledat").value)}“ tu nemáme. Zkuste jiné jméno, nebo si ji níže přidejte.`;
  $("pocet-postav").textContent = `Počet zobrazených postav: ${nalezene.length}`;
}

function ukazChybu(idChyby, text, pole) {
  document.querySelectorAll(`[aria-describedby="${idChyby}"]`).forEach((p) => p.removeAttribute("aria-invalid"));
  $(idChyby).textContent = text;
  if (pole) { pole.setAttribute("aria-invalid", "true"); pole.focus(); }
}

function pridejPostavu(udalost) {
  udalost.preventDefault();
  const [jmeno, role, popis] = ["p-jmeno", "p-role", "p-popis"].map((id) => uprav($(id).value));
  const chyba = (text, id) => ukazChybu("chyba-postava", text, $(id));
  if (!jmeno) return chyba("Vyplňte jméno postavy.", "p-jmeno");
  if (vsechny().some((p) => klicJmena(p.jmeno) === klicJmena(jmeno))) return chyba(`Postava „${jmeno}“ už existuje. Zvolte jiné jméno.`, "p-jmeno");
  if (!role) return chyba("Vyplňte roli postavy.", "p-role");
  if (!popis) return chyba("Vyplňte krátký popis postavy.", "p-popis");
  ukazChybu("chyba-postava", "");
  vlastni.push({ id: `v-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, jmeno, role, popis, vlastni: true, ...vzorZeJmena(jmeno) });
  udalost.target.reset();
  $("hledat").value = "";
  zmena(`Postava ${jmeno} je přidaná.`);
  $("p-jmeno").focus({ preventScroll: true });
}

function odeberPostavu(id) {
  const postava = najdi(id);
  if (!postava?.vlastni) return;
  const jejiVztahy = vztahy.filter((v) => v.a === id || v.b === id);
  vlastni = vlastni.filter((p) => p.id !== id);
  vztahy = vztahy.filter((v) => !jejiVztahy.includes(v));
  if ($("detail").open) $("detail").close();
  zmena(`Postava ${postava.jmeno} je odebraná i se svými vztahy.`, () => {
    if (vsechny().some((p) => klicJmena(p.jmeno) === klicJmena(postava.jmeno))) return hlaska("Postava s tímto jménem už mezitím existuje.");
    vlastni.push(postava);
    vztahy.push(...jejiVztahy.filter((v) => najdi(v.a) && najdi(v.b)));
    zmena(`Postava ${postava.jmeno} je zpátky.`);
  });
  $("hledat").focus({ preventScroll: true });
}

function vztahyPostavy(id) {
  return vztahy.filter((v) => v.a === id || v.b === id).map((v) => ({ druha: najdi(v.a === id ? v.b : v.a), typ: TYPY[v.typ].nazev }));
}

function otevriDetail(id) {
  const p = najdi(id);
  const jeji = vztahyPostavy(id);
  const seznam = jeji.length
    ? prvek("ul", {}, ...jeji.map((v) => prvek("li", { text: `${v.druha.jmeno} (${v.typ.toLowerCase()})` })))
    : prvek("p", { text: "Zatím žádné. Přidat je můžete v sekci Vztahy." });
  const akce = prvek("div", { class: "detail-akce" },
    prvek("button", { type: "button", class: "tlacitko", text: "Zkopírovat vizitku", klik: () => zkopirujVizitku(p) }),
    prvek("button", { type: "button", class: "tlacitko vedlejsi", text: "Zavřít", klik: () => $("detail").close() }));
  if (p.vlastni) akce.append(prvek("button", { type: "button", class: "odebrat", text: "Odebrat postavu", klik: () => odeberPostavu(id) }));
  $("detail").replaceChildren(prvek("div", { class: "detail-obsah" },
    prvek("div", { class: "detail-vzor", style: `background: ${BARVY[p.podklad]}` }, vzorPostavy(p)),
    prvek("div", { class: "detail-text" },
      prvek("h3", { id: "detail-jmeno", text: p.jmeno }),
      prvek("p", { class: "role", text: p.role }),
      prvek("p", { text: p.popis }),
      prvek("h4", { text: "Vztahy" }), seznam, akce)));
  $("detail").showModal();
}

async function zkopirujVizitku(p) {
  const jeji = vztahyPostavy(p.id).map((v) => `${v.druha.jmeno} (${v.typ.toLowerCase()})`).join(", ");
  const text = `${p.jmeno} – ${p.role}\n${p.popis}\nVztahy: ${jeji || "žádné"}`;
  let ok = false;
  try {
    await navigator.clipboard.writeText(text);
    ok = true;
  } catch {
    // Záložní způsob pro prohlížeče, které schránku na file:// nepovolí
    const pole = prvek("textarea", { class: "jen-ctecka", "aria-hidden": "true" });
    pole.value = text;
    const predtim = document.activeElement;
    $("detail").append(pole);
    pole.select();
    try { ok = document.execCommand("copy"); } catch { ok = false; }
    pole.remove();
    predtim?.focus();
  }
  hlaska(ok ? `Vizitka postavy ${p.jmeno} je ve schránce.` : "Vizitku se nepodařilo zkopírovat, prohlížeč to nepovolil.");
}

/* =====================================================================
   7. VZTAHY
   ===================================================================== */

function naplnVyber(select, polozky, vyzva) {
  const predtim = select.value;
  select.replaceChildren(prvek("option", { value: "", text: vyzva }), ...polozky.map(([h, t]) => prvek("option", { value: h, text: t })));
  if (polozky.some(([h]) => h === predtim)) select.value = predtim;
}

function vykresliVztahy() {
  const postavy = vsechny().map((p) => [p.id, p.jmeno]);
  naplnVyber($("v-a"), postavy, "Vyberte postavu");
  naplnVyber($("v-b"), postavy, "Vyberte postavu");
  $("seznam-vztahu").replaceChildren(...vztahy.map((v) => {
    const dvojice = `${najdi(v.a).jmeno} a ${najdi(v.b).jmeno}`;
    return prvek("li", {},
      prvek("span", {}, dvojice, prvek("small", { text: TYPY[v.typ].nazev })),
      prvek("button", { type: "button", class: "odebrat", text: "Smazat", "aria-label": `Smazat vztah ${dvojice}`, klik: () => smazVztah(v) }));
  }));
  if (!vztahy.length) $("seznam-vztahu").append(prvek("li", { text: "Zatím tu není žádný vztah." }));
  vykresliMapu();
}

function vykresliMapu() {
  const postavy = vsechny();
  const poloha = new Map(postavy.map((p, i) => {
    const uhel = (i / postavy.length) * Math.PI * 2 - Math.PI / 2;
    return [p.id, { x: 300 + Math.cos(uhel) * 215, y: 245 + Math.sin(uhel) * 195 }];
  }));
  const strana = Math.max(30, Math.min(72, 900 / postavy.length));
  // Vlákna jsou prohnutá ke středu, aby se tolik nepřekrývala
  const vlakna = vztahy.map((v) => {
    const a = poloha.get(v.a), b = poloha.get(v.b);
    const sx = (a.x + b.x) / 2 * .7 + 90, sy = (a.y + b.y) / 2 * .7 + 73.5;
    return svgPrvek("path", { d: `M${a.x} ${a.y}Q${sx} ${sy} ${b.x} ${b.y}`, fill: "none", stroke: TYPY[v.typ].barva, "stroke-width": 4, "stroke-linecap": "round", "stroke-dasharray": TYPY[v.typ].cara });
  });
  const uzly = postavy.map((p) => {
    const { x, y } = poloha.get(p.id);
    const obrazek = vzorPostavy(p);
    for (const [k, h] of Object.entries({ x: x - strana / 2, y: y - strana / 2, width: strana, height: strana })) obrazek.setAttribute(k, h);
    obrazek.removeAttribute("class");
    const popisek = svgPrvek("text", { x, y: y + strana / 2 + 21 });
    popisek.textContent = p.jmeno.length > 18 ? `${p.jmeno.slice(0, 17)}…` : p.jmeno;
    const uzel = svgPrvek("g", { class: "uzel", tabindex: 0, role: "button", "aria-label": `Detail postavy ${p.jmeno}` },
      obrazek, svgPrvek("rect", { class: "ramecek", x: x - strana / 2, y: y - strana / 2, width: strana, height: strana, fill: "transparent", stroke: "#a9c6d9", "stroke-width": 2 }), popisek);
    uzel.addEventListener("click", () => otevriDetail(p.id));
    uzel.addEventListener("keydown", (u) => { if (u.key === "Enter" || u.key === " ") { u.preventDefault(); otevriDetail(p.id); } });
    return uzel;
  });
  $("mapa").replaceChildren(...vlakna, ...uzly);
}

function pridejVztah(udalost) {
  udalost.preventDefault();
  const a = $("v-a").value, b = $("v-b").value, typ = $("v-typ").value;
  const chyba = (text, id) => ukazChybu("chyba-vztah", text, $(id));
  if (!a) return chyba("Vyberte první postavu.", "v-a");
  if (!b) return chyba("Vyberte druhou postavu.", "v-b");
  if (a === b) return chyba("Postava nemůže mít vztah sama k sobě.", "v-b");
  if (vztahy.some((v) => stejnaDvojice(v, a, b))) return chyba("Tahle dvojice už vztah má. Nejdřív ho smažte.", "v-b");
  if (!typ) return chyba("Vyberte typ vztahu.", "v-typ");
  ukazChybu("chyba-vztah", "");
  vztahy.push({ a, b, typ });
  udalost.target.reset();
  zmena(`Vztah je přidaný: ${najdi(a).jmeno} a ${najdi(b).jmeno}.`);
}

function smazVztah(vztah) {
  vztahy = vztahy.filter((v) => v !== vztah);
  zmena("Vztah je smazaný.", () => {
    if (!najdi(vztah.a) || !najdi(vztah.b) || vztahy.some((v) => stejnaDvojice(v, vztah.a, vztah.b))) return hlaska("Vztah už nejde vrátit.");
    vztahy.push(vztah);
    zmena("Vztah je zpátky.");
  });
  $("obnovit-vztahy").focus({ preventScroll: true });
}

// Vrátí původní vztahy filmových postav, vztahy vlastních postav nechá být
function obnovVztahy() {
  const predtim = vztahy;
  const jeVlastni = (id) => Boolean(najdi(id).vlastni);
  vztahy = [...VYCHOZI_VZTAHY.map((v) => ({ ...v })), ...vztahy.filter((v) => jeVlastni(v.a) || jeVlastni(v.b))];
  zmena("Vztahy z filmu jsou obnovené.", () => {
    vztahy = predtim.filter((v) => najdi(v.a) && najdi(v.b));
    zmena("Obnovení je vrácené zpět.");
  });
}

/* =====================================================================
   8. PŘÍBĚH
   ===================================================================== */

function otevriKapitolu(cislo, zamerit = false) {
  [...$("zalozky").children].forEach((z, i) => {
    z.setAttribute("aria-selected", String(i === cislo));
    z.tabIndex = i === cislo ? 0 : -1;
    if (i === cislo && zamerit) z.focus();
  });
  $("kapitola").setAttribute("aria-labelledby", `zalozka-${cislo}`);
  $("kapitola").replaceChildren(prvek("h3", { text: KAPITOLY[cislo].nazev }), prvek("p", { text: KAPITOLY[cislo].text }));
}

function pripravPribeh() {
  $("zalozky").append(...KAPITOLY.map((k, i) => prvek("button", { type: "button", role: "tab", id: `zalozka-${i}`, "aria-controls": "kapitola", text: `${i + 1}. ${k.nazev}`, klik: () => otevriKapitolu(i) })));
  $("zalozky").addEventListener("keydown", (u) => {
    const ted = [...$("zalozky").children].indexOf(document.activeElement);
    const n = KAPITOLY.length;
    const cil = { ArrowDown: ted + 1, ArrowRight: ted + 1, ArrowUp: ted - 1, ArrowLeft: ted - 1, Home: 0, End: n - 1 }[u.key];
    if (cil === undefined) return;
    u.preventDefault();
    otevriKapitolu((cil + n) % n, true);
  });
  otevriKapitolu(0);
}

/* =====================================================================
   9. KVÍZ
   ===================================================================== */

let hra;

function novaHra(zamerit) {
  hra = { otazky: zamichej(OTAZKY), cislo: 0, body: 0, vysledky: [] };
  vykresliOtazku(zamerit);
}

function stavKvizu() {
  return [
    prvek("div", { class: "kviz-stav" },
      prvek("span", { text: `Otázka ${hra.cislo + 1} z ${hra.otazky.length}` }),
      prvek("span", { id: "skore", text: `Skóre: ${hra.body}` })),
    prvek("div", { class: "prubeh", id: "prubeh", "aria-hidden": "true" }, ...dilkyPrubehu())];
}
function dilkyPrubehu() {
  return hra.otazky.map((_, i) => {
    const v = hra.vysledky[i];
    return prvek("i", { class: v === true ? "dobre" : v === false ? "spatne" : i === hra.cislo ? "ted" : "" });
  });
}

function vykresliOtazku(zamerit = true) {
  const o = hra.otazky[hra.cislo];
  const nadpis = prvek("h3", { tabindex: -1, text: o.otazka });
  const vysvetleni = prvek("p", { class: "vysvetleni", role: "status" });
  const dalsi = prvek("button", { type: "button", class: "tlacitko", text: hra.cislo + 1 < hra.otazky.length ? "Další otázka" : "Zobrazit výsledek", klik: () => { hra.cislo++; hra.cislo < hra.otazky.length ? vykresliOtazku() : vykresliVysledek(); } });
  dalsi.hidden = true;
  const odpovedi = prvek("div", { class: "odpovedi" });
  zamichej(o.odpovedi).forEach((text) => odpovedi.append(prvek("button", {
    type: "button", text, klik: (u) => {
      const spravne = text === o.odpovedi[0];
      hra.vysledky[hra.cislo] = spravne;
      if (spravne) hra.body++;
      for (const b of odpovedi.children) {
        b.disabled = true;
        if (b.textContent === o.odpovedi[0]) { b.classList.add("spravna"); b.textContent = `✓ ${b.textContent}`; }
      }
      if (!spravne) { u.currentTarget.classList.add("chybna"); u.currentTarget.textContent = `✗ ${text}`; }
      $("skore").textContent = `Skóre: ${hra.body}`;
      $("prubeh").replaceChildren(...dilkyPrubehu());
      vysvetleni.textContent = `${spravne ? "Správně." : `Špatně, správná odpověď je: ${o.odpovedi[0]}.`} ${o.proc}`;
      dalsi.hidden = false;
      dalsi.focus({ preventScroll: true });
    }
  })));
  $("kviz-obsah").replaceChildren(...stavKvizu(), nadpis, odpovedi, vysvetleni, dalsi);
  if (zamerit) nadpis.focus({ preventScroll: true });
}

function vykresliVysledek() {
  const celkem = hra.otazky.length;
  const podil = hra.body / celkem;
  const slovne = podil === 1 ? "Bez jediné chyby. Arendelle znáte jako vlastní boty."
    : podil >= .75 ? "Výborně, film máte opravdu nakoukaný."
    : podil >= .5 ? "Slušný základ. Pár podrobností ale zapadlo sněhem."
    : "Zkuste si nejdřív projít sekci Příběh a pak to dejte znovu.";
  const nadpis = prvek("h3", { tabindex: -1, text: "Váš výsledek" });
  $("kviz-obsah").replaceChildren(nadpis,
    prvek("p", { class: "vysledek", text: `${hra.body} z ${celkem}` }),
    prvek("p", { text: slovne }),
    prvek("button", { type: "button", class: "tlacitko", text: "Začít znovu", klik: () => novaHra(true) }));
  nadpis.focus({ preventScroll: true });
}

/* =====================================================================
   10. SPUŠTĚNÍ
   ===================================================================== */

function vykresliVse() {
  vykresliKarty();
  vykresliVztahy();
}

nactiVse();
naplnVyber($("v-typ"), Object.entries(TYPY).map(([k, t]) => [k, t.nazev]), "Vyberte typ");
$("legenda").append(...Object.values(TYPY).map((t) => prvek("span", {},
  svgPrvek("svg", { viewBox: "0 0 34 8", "aria-hidden": "true" }, svgPrvek("path", { d: "M2 4H32", stroke: t.barva, "stroke-width": 4, "stroke-linecap": "round", "stroke-dasharray": t.cara })), t.nazev)));
vykresliVse();
pripravPribeh();
novaHra(false);
upletPaticku();
upletPas();
setInterval(tik, 250);

$("hledat").addEventListener("input", vykresliKarty);
$("form-postava").addEventListener("submit", pridejPostavu);
$("form-vztah").addEventListener("submit", pridejVztah);
$("obnovit-vztahy").addEventListener("click", obnovVztahy);
// Kliknutí mimo kartičku detail zavře
$("detail").addEventListener("click", (u) => { if (u.target === $("detail")) $("detail").close(); });

let casovacSirky;
addEventListener("resize", () => { clearTimeout(casovacSirky); casovacSirky = setTimeout(upletPas, 120); });
// Změna v jiném panelu prohlížeče se projeví i tady
addEventListener("storage", (u) => { if (u.key === KLIC_POSTAVY || u.key === KLIC_VZTAHY) { nactiVse(); vykresliVse(); } });