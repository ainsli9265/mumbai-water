// Bibliography (filterable by chapter and by type)
// kind: "scholarly", "report" or "news" (news, web and commentary)
const SOURCES = [
  {
    ref: 'Anand, N. (2017). <i>Hydraulic City: Water and the Infrastructures of Citizenship in Mumbai</i>. Duke University Press.',
    url: "https://library.oapen.org/handle/20.500.12657/31718",
    type: "Book (main source)",
    kind: "scholarly",
    chapters: [1, 2, 3, 4, 5, 6, 7],
    adds: "The site's structure and central claim. Ethnography in Jogeshwari (2007–9) introducing hydraulic citizenship: recognition through water that is incremental, intermittent and reversible.",
  },
  {
    ref: "Tiwale, S. (2021). Number narratives of water shortages: Delinking water resources development from water distribution in Mumbai, India. <i>Water Alternatives, 14</i>(3), 841–865.",
    url: "https://doaj.org/article/b961ac637ef44fcda10cb219c9373548",
    type: "Peer-reviewed article",
    kind: "scholarly",
    chapters: [1],
    adds: "How high per capita standards were used again and again to overestimate demand and build 'number narratives' of shortage that justified new dams.",
  },
  {
    ref: 'Tiwale, S., & Wagle, S. (2024). "Taming" a wicked problem: Selective problematisation of issues of urban water supply in Mumbai. <i>Journal of Asian and African Studies</i>.',
    url: "https://www.atree.org/?p=36423",
    type: "Peer-reviewed article",
    kind: "scholarly",
    chapters: [1],
    adds: "Document-based support for the claim that scarcity is manufactured: planners reduced universal access to a city-level shortage, which justified new dams.",
  },
  {
    ref: "Lubeck-Schricker, M., Patil-Deshmukh, A., Murthy, S. L., Chaubey, M. D., Boomkar, B., Shaikh, N., Shitole, T., Eliasziw, M., & Subbaraman, R. (2023). Divided infrastructure: Legal exclusion and water inequality in an urban slum in Mumbai, India. <i>Environment and Urbanization, 35</i>(1), 178–198.",
    url: "https://doi.org/10.1177/09562478221121737",
    type: "Peer-reviewed article",
    kind: "scholarly",
    chapters: [2, 6],
    adds: "A survey of 593 households showing that non-notified households had worse water access even after controlling for religion and socioeconomic status.",
  },
  {
    ref: "Murthy, S. L. (2012). Land security and the challenges of realizing the human right to water and sanitation in the slums of Mumbai, India. <i>Health and Human Rights, 14</i>(2), 61–73.",
    url: "https://www.hhrjournal.org/2013/08/land-security-and-the-challenges-of-realizing-the-human-right-to-water-and-sanitation-in-the-slums-of-mumbai-india/",
    type: "Peer-reviewed article",
    kind: "scholarly",
    chapters: [2, 4],
    adds: "The legal logic behind cut-off dates and document requirements, and the argument that services should be separated from land security.",
  },
  {
    ref: "Subbaraman, R., Shitole, S., Shitole, T., Sawant, K., O'Brien, J., Bloom, D. E., et al. (2013). The social ecology of water in a Mumbai slum: Failures in water quality, quantity, and reliability. <i>BMC Public Health, 13</i>, 173.",
    url: "https://doi.org/10.1186/1471-2458-13-173",
    type: "Peer-reviewed article",
    kind: "scholarly",
    chapters: [2, 6],
    adds: "Ground-level evidence from Kaula Bandar, a non-notified settlement on a wharf, of what lacking legal access to municipal water means for quality, quantity, cost and health.",
  },
  {
    ref: "Subbaraman, R., & Murthy, S. L. (2015). The right to water in the slums of Mumbai, India. <i>Bulletin of the World Health Organization, 93</i>(11), 815–816.",
    url: "https://doi.org/10.2471/BLT.15.155473",
    type: "Perspective article",
    kind: "scholarly",
    chapters: [2, 4],
    adds: "Describes the December 2014 Bombay High Court order that tied water to the right to life and separated it from property rights, and its limits.",
  },
  {
    ref: "Wagle, P. S. (2020). <i>Persistence of water access conflicts in Mumbai: Narratives and politics</i> [Doctoral dissertation, University of California, Irvine].",
    url: "https://escholarship.org/uc/item/1x19c3qt",
    type: "Doctoral dissertation",
    kind: "scholarly",
    chapters: [4, 5],
    adds: "Why the conflict over slum water access persists despite abundant water, comparing the narratives of engineers, officials and politicians, and activists.",
  },
  {
    ref: "Zozmann, H., Klassert, C., Klauer, B., & Gawel, E. (2022). Water procurement time and its implications for household water demand: Insights from a water diary study in five informal settlements of Pune, India. <i>Water, 14</i>(7), 1009.",
    url: "https://par.nsf.gov/servlets/purl/10323698",
    type: "Peer-reviewed article",
    kind: "scholarly",
    chapters: [3],
    adds: "Quantitative evidence from Pune that time spent fetching water is a real cost that lowers how much water households use.",
  },
  {
    ref: "Ghorpade, A., Sinha, A. K., & Kalbar, P. P. (2021). Drivers for intermittent water supply in India: Critical review and perspectives. <i>Frontiers in Water, 3</i>, 696630.",
    url: "https://doi.org/10.3389/frwa.2021.696630",
    type: "Peer-reviewed review",
    kind: "scholarly",
    chapters: [3, 4, 5],
    adds: "Technical background on intermittent supply and its 'vicious cycle', and the case for 24/7 supply that Anand's fieldwork complicates.",
  },
  {
    ref: 'Bayliss, K., & Deekshit, P. (2024). "Water for all": The unlikely confluence of divergent interests (in resisting neoliberalism and promoting human rights) in Mumbai\'s slums. <i>Geoforum</i>.',
    url: "https://doi.org/10.1016/j.geoforum.2024.104024",
    type: "Peer-reviewed article",
    kind: "scholarly",
    chapters: [4],
    adds: "What happened after Anand's fieldwork: reforms did not transform the system, and the 2022 Water for All policy emerged from an unlikely alignment of interests.",
  },
  {
    ref: "Ramakrishnan, K., O'Reilly, K., & Budds, J. (2021). The temporal fragility of infrastructure: Theorizing decay, maintenance, and repair. <i>Environment and Planning E: Nature and Space</i>.",
    url: "https://doi.org/10.1177/2514848620979712",
    type: "Peer-reviewed article",
    kind: "scholarly",
    chapters: [5, 7],
    adds: "A framework for decay, maintenance and repair as phases that produce social difference, used for the leaks and conclusion sections.",
  },
  {
    ref: "Chatterjee, B., & Roy, A. (2021). <i>Creating urban water resilience in India: A water balance study of Chennai, Bengaluru, Coimbatore, and Delhi</i>. Observer Research Foundation.",
    url: "https://www.orfonline.org/public/uploads/posts/pdf/20221229133455.pdf",
    type: "Report",
    kind: "report",
    chapters: [5],
    adds: "Shows that leakage of 20 to 50 percent is a national pattern, not a Mumbai exception.",
  },
  {
    ref: "Sarkar, D. (2023). <i>Gender in the waterscape: Creating economic ripples in India's labour markets</i> (ORF Occasional Paper No. 423). Observer Research Foundation.",
    url: "https://www.orfonline.org/public/uploads/posts/pdf/20231213104704.pdf",
    type: "Report",
    kind: "report",
    chapters: [3],
    adds: "Links women's water work to time poverty and lower female labor-force participation at the national scale.",
  },
  {
    ref: "Sarkar, S. (2025, May 23). Rethinking Mumbai's Gargai dam and urban water futures. Observer Research Foundation.",
    url: "https://www.orfonline.org/english/expert-speak/rethinking-mumbai-s-gargai-dam-and-urban-water-futures",
    type: "Commentary",
    kind: "news",
    chapters: [1, 4, 5],
    adds: "Current figures on the Gargai dam, demand projections to 2041 and the roughly 34 percent of supply lost, and a note that exclusion continues after 2022.",
  },
  {
    ref: "Tiwale, S. (2026, June 17). Water at metropolitan scale: How Mumbai came to dominate regional water resources. India Water Portal.",
    url: "https://www.indiawaterportal.org/drinking-water/water-at-metropolitan-scale-how-mumbai-came-to-dominate-regional-water-resources",
    type: "Web feature",
    kind: "news",
    chapters: [1],
    adds: "Regional per-person supply figures, Mumbai's share of regional water, and the history of the Mumbai Hydrometric Area.",
  },
  {
    ref: "Bhan, T. (2018, May 7). How bureaucracies benefit from political patronage in distribution of public services. <i>India in Transition</i>, Center for the Advanced Study of India.",
    url: "https://casi.sas.upenn.edu/node/4933",
    type: "Policy analysis",
    kind: "news",
    chapters: [2],
    adds: "Evidence from Delhi that patronage can give officials reasons to keep access to services unequal.",
  },
  {
    ref: "Peer, B. (2015, June 19). In India's largest Muslim ghetto. <i>The New York Times</i>.",
    url: "https://newageislam.com/islamic-society/in-india%E2%80%99s-largest-muslim-ghetto/d/103558",
    type: "Newspaper",
    kind: "news",
    chapters: [6],
    adds: "Describes neglect of water and public services in Mumbra, placing Anand's Premnagar chapter in a wider pattern.",
  },
];

const CHAPTER_FILTERS = [
  ["All", 0],
  ["1 · Scare Cities", 1],
  ["2 · Settlement", 2],
  ["3 · Time Pé", 3],
  ["4 · Social Work", 4],
  ["5 · Leaks", 5],
  ["6 · Disconnection", 6],
  ["Conclusion", 7],
];
const TYPE_FILTERS = [
  ["All", ""],
  ["Scholarly", "scholarly"],
  ["Reports", "report"],
  ["News and web", "news"],
];
const CHAPTER_NAMES = { 1: "Ch. 1", 2: "Ch. 2", 3: "Ch. 3", 4: "Ch. 4", 5: "Ch. 5", 6: "Ch. 6", 7: "Conclusion" };

let currentChapter = 0;
let currentKind = "";

function showEntries() {
  const list = SOURCES.filter(
    (s) =>
      (currentChapter === 0 || s.chapters.includes(currentChapter)) &&
      (currentKind === "" || s.kind === currentKind)
  );
  document.getElementById("entries").innerHTML = list.length
    ? list
        .map(
          (s) => `
      <div class="entry">
        <div class="tags">${s.type} · ${s.chapters.map((c) => CHAPTER_NAMES[c]).join(", ")}</div>
        <p class="ref">${s.ref} <a href="${s.url}" target="_blank" rel="noopener">Link</a></p>
        <p>${s.adds}</p>
      </div>`
        )
        .join("")
    : '<p class="cite">No sources match both filters.</p>';
}

function makeFilters(boxId, options, onPick) {
  const box = document.getElementById(boxId);
  options.forEach(([label, value], i) => {
    const btn = document.createElement("button");
    btn.textContent = label;
    if (i === 0) btn.classList.add("on");
    btn.addEventListener("click", () => {
      box.querySelectorAll("button").forEach((b) => b.classList.remove("on"));
      btn.classList.add("on");
      onPick(value);
      showEntries();
    });
    box.appendChild(btn);
  });
}

makeFilters("chapterFilters", CHAPTER_FILTERS, (v) => (currentChapter = v));
makeFilters("typeFilters", TYPE_FILTERS, (v) => (currentKind = v));
showEntries();
