// ---------- Bibliography (filterable by chapter) ----------
// Annotations are working drafts: rewrite them in your own words after reading each source.
const SOURCES = [
  {
    ref: 'Anand, N. (2017). <i>Hydraulic City: Water and the Infrastructures of Citizenship in Mumbai</i>. Duke University Press.',
    url: "https://library.oapen.org/handle/20.500.12657/31718",
    type: "Book (main source)",
    chapters: [1, 2, 3, 4, 5, 6, 7],
    adds: "The site's structure and central claim. Ethnography in Jogeshwari (2007–9) introducing hydraulic citizenship: recognition through water that is incremental, intermittent and reversible.",
  },
  {
    ref: 'Tiwale, S., & Wagle, S. (2024). "Taming" a wicked problem: Selective problematisation of issues of urban water supply in Mumbai. <i>Journal of Asian and African Studies</i>.',
    url: "https://www.atree.org/?p=36423",
    type: "Peer-reviewed article",
    chapters: [1],
    adds: "Document-based support for the claim that scarcity is manufactured: planners reduced universal access to a city-level shortage, which justified new dams.",
  },
  {
    ref: "Lubeck-Schricker, M., Patil-Deshmukh, A., Murthy, S. L., Chaubey, M. D., Boomkar, B., Shaikh, N., Shitole, T., Eliasziw, M., & Subbaraman, R. (2023). Divided infrastructure: Legal exclusion and water inequality in an urban slum in Mumbai, India. <i>Environment and Urbanization, 35</i>(1), 178–198.",
    url: "https://doi.org/10.1177/09562478221121737",
    type: "Peer-reviewed article",
    chapters: [2, 6],
    adds: "A survey of 593 households showing that non-notified households had worse water access even after controlling for religion and socioeconomic status.",
  },
  {
    ref: "Murthy, S. L. (2012). Land security and the challenges of realizing the human right to water and sanitation in the slums of Mumbai, India. <i>Health and Human Rights, 14</i>(2), 61–73.",
    url: "https://www.hhrjournal.org/2013/08/land-security-and-the-challenges-of-realizing-the-human-right-to-water-and-sanitation-in-the-slums-of-mumbai-india/",
    type: "Peer-reviewed article",
    chapters: [2, 4],
    adds: "The legal logic behind cut-off dates and document requirements, and the argument that services should be separated from land security.",
  },
  {
    ref: "Zozmann, H., Klassert, C., Klauer, B., & Gawel, E. (2022). Water procurement time and its implications for household water demand: Insights from a water diary study in five informal settlements of Pune, India. <i>Water, 14</i>(7), 1009.",
    url: "https://par.nsf.gov/servlets/purl/10323698",
    type: "Peer-reviewed article",
    chapters: [3],
    adds: "Quantitative evidence from Pune that time spent fetching water is a real cost that lowers how much water households use.",
  },
  {
    ref: "Ghorpade, A., Sinha, A. K., & Kalbar, P. P. (2021). Drivers for intermittent water supply in India: Critical review and perspectives. <i>Frontiers in Water, 3</i>, 696630.",
    url: "https://doi.org/10.3389/frwa.2021.696630",
    type: "Peer-reviewed review",
    chapters: [3, 4],
    adds: "Technical background on intermittent supply and its 'vicious cycle', and the case for 24/7 supply that Anand's fieldwork complicates.",
  },
  {
    ref: 'Bayliss, K., & Deekshit, P. (2024). "Water for all": The unlikely confluence of divergent interests (in resisting neoliberalism and promoting human rights) in Mumbai\'s slums. <i>Geoforum</i>.',
    url: "https://doi.org/10.1016/j.geoforum.2024.104024",
    type: "Peer-reviewed article",
    chapters: [4],
    adds: "What happened after Anand's fieldwork: reforms did not transform the system, and the 2022 Water for All policy emerged from an unlikely alignment of interests.",
  },
  {
    ref: "Ramakrishnan, K., O'Reilly, K., & Budds, J. (2021). The temporal fragility of infrastructure: Theorizing decay, maintenance, and repair. <i>Environment and Planning E: Nature and Space</i>.",
    url: "https://doi.org/10.1177/2514848620979712",
    type: "Peer-reviewed article",
    chapters: [5, 7],
    adds: "A framework for decay, maintenance and repair as phases that produce social difference, used for the leaks and care sections.",
  },
  {
    ref: "Chatterjee, B., & Roy, A. (2021). <i>Creating urban water resilience in India: A water balance study of Chennai, Bengaluru, Coimbatore, and Delhi</i>. Observer Research Foundation.",
    url: "https://www.orfonline.org/public/uploads/posts/pdf/20221229133455.pdf",
    type: "Report",
    chapters: [5],
    adds: "Shows that leakage of 20 to 50 percent is a national pattern, not a Mumbai exception.",
  },
  {
    ref: "Sarkar, D. (2023). <i>Gender in the waterscape: Creating economic ripples in India's labour markets</i> (ORF Occasional Paper No. 423). Observer Research Foundation.",
    url: "https://www.orfonline.org/public/uploads/posts/pdf/20231213104704.pdf",
    type: "Report",
    chapters: [3],
    adds: "Links women's water work to time poverty and lower female labor-force participation at the national scale.",
  },
  {
    ref: "Sarkar, S. (2025, May 23). Rethinking Mumbai's Gargai dam and urban water futures. Observer Research Foundation.",
    url: "https://www.orfonline.org/english/expert-speak/rethinking-mumbai-s-gargai-dam-and-urban-water-futures",
    type: "Commentary",
    chapters: [1, 4, 5],
    adds: "Current figures on the Gargai dam and on the roughly 34 percent of supply lost, and a note that exclusion continues after 2022.",
  },
  {
    ref: "Tiwale, S. (2026, June 17). Water at metropolitan scale: How Mumbai came to dominate regional water resources. India Water Portal.",
    url: "https://www.indiawaterportal.org/drinking-water/water-at-metropolitan-scale-how-mumbai-came-to-dominate-regional-water-resources",
    type: "Web feature",
    chapters: [1],
    adds: "Regional per-person supply figures and the history of the Mumbai Hydrometric Area.",
  },
  {
    ref: "Bhan, T. (2018, May 7). How bureaucracies benefit from political patronage in distribution of public services. <i>India in Transition</i>, Center for the Advanced Study of India.",
    url: "https://casi.sas.upenn.edu/node/4933",
    type: "Policy analysis",
    chapters: [2],
    adds: "Evidence from Delhi that patronage can give officials reasons to keep access to services unequal.",
  },
  {
    ref: "Peer, B. (2015, June 19). In India's largest Muslim ghetto. <i>The New York Times</i>.",
    url: "https://newageislam.com/islamic-society/in-india%E2%80%99s-largest-muslim-ghetto/d/103558",
    type: "Newspaper",
    chapters: [6],
    adds: "Describes neglect of water and public services in Mumbra, placing Anand's Premnagar chapter in a wider pattern.",
  },
];

const FILTERS = [
  ["All", 0],
  ["1 · Scare Cities", 1],
  ["2 · Settlement", 2],
  ["3 · Time Pé", 3],
  ["4 · Social Work", 4],
  ["5 · Leaks", 5],
  ["6 · Disconnection", 6],
  ["Conclusion", 7],
];
const CHAPTER_NAMES = { 1: "Ch. 1", 2: "Ch. 2", 3: "Ch. 3", 4: "Ch. 4", 5: "Ch. 5", 6: "Ch. 6", 7: "Conclusion" };

function showEntries(chapter) {
  const list = SOURCES.filter((s) => chapter === 0 || s.chapters.includes(chapter));
  document.getElementById("entries").innerHTML = list
    .map(
      (s) => `
      <div class="entry">
        <div class="tags">${s.type} · ${s.chapters.map((c) => CHAPTER_NAMES[c]).join(", ")}</div>
        <p class="ref">${s.ref} <a href="${s.url}" target="_blank" rel="noopener">Link</a></p>
        <p>${s.adds}</p>
      </div>`
    )
    .join("");
}

const filterBox = document.getElementById("filters");
FILTERS.forEach(([label, chapter]) => {
  const btn = document.createElement("button");
  btn.textContent = label;
  if (chapter === 0) btn.classList.add("on");
  btn.addEventListener("click", () => {
    filterBox.querySelectorAll("button").forEach((b) => b.classList.remove("on"));
    btn.classList.add("on");
    showEntries(chapter);
  });
  filterBox.appendChild(btn);
});
showEntries(0);
