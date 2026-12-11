// Bibliography
const SOURCES = [
  {
    ref: 'Anand, N. (2017). <i>Hydraulic City: Water and the Infrastructures of Citizenship in Mumbai</i>. Duke University Press.',
    url: "https://library.oapen.org/handle/20.500.12657/31718",
    chapters: [1, 2, 3, 4, 5, 6, 7],
    adds: "An ethnography of Jogeshwari (2007–9) that introduces hydraulic citizenship: recognition through water that is incremental, intermittent and reversible.",
  },
  {
    ref: "Tiwale, S. (2021). Number narratives of water shortages: Delinking water resources development from water distribution in Mumbai, India. <i>Water Alternatives</i>.",
    url: "https://doaj.org/article/b961ac637ef44fcda10cb219c9373548",
    chapters: [1],
    adds: "How high per capita standards were used again and again to overestimate demand and build \"number narratives\" of shortage that justified new dams.",
  },
  {
    ref: 'Tiwale, S., & Wagle, S. (2025). "Taming" a wicked problem: Selective problematisation of issues of urban water supply in Mumbai. <i>Journal of Asian and African Studies</i>.',
    url: "https://doi.org/10.1177/00219096241287718",
    chapters: [1],
    adds: "Argues that planners reduced the problem of universal access to a city-level shortage, which justified new dams.",
  },
  {
    ref: "Lubeck-Schricker, M., Patil-Deshmukh, A., Murthy, S. L., Chaubey, M. D., Boomkar, B., Shaikh, N., Shitole, T., Eliasziw, M., & Subbaraman, R. (2023). Divided infrastructure: Legal exclusion and water inequality in an urban slum in Mumbai, India. <i>Environment and Urbanization</i>.",
    url: "https://doi.org/10.1177/09562478221121737",
    chapters: [2, 6],
    adds: "A survey of 593 households showing that non-notified households had worse water access even after controlling for religion and socioeconomic status.",
  },
  {
    ref: "Murthy, S. L. (2012). Land security and the challenges of realizing the human right to water and sanitation in the slums of Mumbai, India. <i>Health and Human Rights</i>.",
    url: "https://www.hhrjournal.org/2013/08/14/land-security-and-the-challenges-of-realizing-the-human-right-to-water-and-sanitation-in-the-slums-of-mumbai-india/",
    chapters: [2, 4],
    adds: "The legal logic behind cut-off dates and document requirements, and the argument that services should be separated from land security.",
  },
  {
    ref: "Subbaraman, R., Shitole, S., Shitole, T., Sawant, K., O'Brien, J., Bloom, D. E., & Patil-Deshmukh, A. (2013). The social ecology of water in a Mumbai slum: Failures in water quality, quantity, and reliability. <i>BMC Public Health</i>.",
    url: "https://doi.org/10.1186/1471-2458-13-173",
    chapters: [2, 6],
    adds: "Ground-level evidence from Kaula Bandar, a non-notified settlement on a wharf, of what lacking legal access to municipal water means for quality, quantity, cost and health.",
  },
  {
    ref: "Subbaraman, R., & Murthy, S. L. (2015). The right to water in the slums of Mumbai, India. <i>Bulletin of the World Health Organization</i>.",
    url: "https://doi.org/10.2471/BLT.15.155473",
    chapters: [2, 4],
    adds: "Describes the December 2014 Bombay High Court order that tied water to the right to life and separated it from property rights, and its limits.",
  },
  {
    ref: "Zozmann, H., Klassert, C., Klauer, B., & Gawel, E. (2022). Water procurement time and its implications for household water demand: Insights from a water diary study in five informal settlements of Pune, India. <i>Water</i>.",
    url: "https://par.nsf.gov/servlets/purl/10323698",
    chapters: [3],
    adds: "Quantitative evidence from Pune that time spent fetching water is a real cost that lowers how much water households use.",
  },
  {
    ref: "Ghorpade, A., Sinha, A. K., & Kalbar, P. P. (2021). Drivers for intermittent water supply in India: Critical review and perspectives. <i>Frontiers in Water</i>.",
    url: "https://doi.org/10.3389/frwa.2021.696630",
    chapters: [3, 4, 5],
    adds: "Reviews the causes of intermittent supply in India, its \"vicious cycle\" of failure, and the case for 24/7 supply.",
  },
  {
    ref: 'Bayliss, K., & Deekshit, P. (2024). "Water for all": The unlikely confluence of divergent interests (in resisting neoliberalism and promoting human rights) in Mumbai\'s slums. <i>Geoforum</i>.',
    url: "https://doi.org/10.1016/j.geoforum.2024.104024",
    chapters: [4],
    adds: "What happened after Anand's fieldwork: reforms did not transform the system, and the 2022 Water for All policy emerged from an unlikely alignment of interests.",
  },
  {
    ref: "Ramakrishnan, K., O'Reilly, K., & Budds, J. (2021). The temporal fragility of infrastructure: Theorizing decay, maintenance, and repair. <i>Environment and Planning E: Nature and Space</i>.",
    url: "https://journals.sagepub.com/doi/10.1177/2514848620979712",
    chapters: [5, 7],
    adds: "A framework for decay, maintenance and repair as phases that produce social difference.",
  },
  {
    ref: "Chatterjee, B., & Roy, A. (2021). <i>Creating urban water resilience in India: A water balance study of Chennai, Bengaluru, Coimbatore, and Delhi</i>. Observer Research Foundation.",
    url: "https://www.orfonline.org/public/uploads/posts/pdf/20221229133455.pdf",
    chapters: [5],
    adds: "Finds leakage of 20 to 50% in Chennai, Bengaluru, Coimbatore and Delhi.",
  },
  {
    ref: "Sarkar, D. (2023). <i>Gender in the waterscape: Creating economic ripples in India's labour markets</i> (ORF Occasional Paper No. 423). Observer Research Foundation.",
    url: "https://www.orfonline.org/public/uploads/posts/pdf/20231213104704.pdf",
    chapters: [3],
    adds: "Links women's water work to time poverty and lower female labor-force participation at the national scale.",
  },
  {
    ref: "Sarkar, S. (2025, May 23). Rethinking Mumbai's Gargai dam and urban water futures. Observer Research Foundation.",
    url: "https://www.orfonline.org/english/expert-speak/rethinking-mumbai-s-gargai-dam-and-urban-water-futures",
    chapters: [1, 4, 5],
    adds: "Current figures on the Gargai dam, demand projections to 2041 and the roughly 34% of supply lost, and a note that exclusion continues after 2022.",
  },
  {
    ref: "Tiwale, S. (2026, June 17). Water at metropolitan scale: How Mumbai came to dominate regional water resources. India Water Portal.",
    url: "https://www.indiawaterportal.org/drinking-water/water-at-metropolitan-scale-how-mumbai-came-to-dominate-regional-water-resources",
    chapters: [1],
    adds: "Regional per-person supply figures, Mumbai's share of regional water, and the history of the Mumbai Hydrometric Area.",
  },
  {
    ref: "Kothari, S. (2026, January). Gargai dam project: Mumbai's next water source or a threat to state's ecological integrity? Land Conflict Watch.",
    url: "https://www.landconflictwatch.org/conflicts/gargai-dam-project-mumbai-s-next-water-source-or-a-threat-to-state-s-ecological-integrity",
    chapters: [1],
    adds: "The Gargai dam's footprint: about 844 hectares including about 652 hectares of the Tansa Wildlife Sanctuary, about 310,000 trees, two villages submerged and about 2,500 people affected.",
  },
  {
    ref: "Business Today Desk. (2024, February 14). Mumbai's water stock hits lowest level in three years, city stares at cuts. <i>Business Today</i>.",
    url: "https://businesstoday.in/india/story/mumbais-water-stock-hits-lowest-level-in-three-years-city-stares-at-cuts-417437-2024-02-14",
    chapters: [1],
    adds: "Lake stock figures for 2022–24 and the 10% cut after the late 2023 monsoon, showing how the city's supply depends on each year's rainfall.",
  },
  {
    ref: "Business Today Desk. (2026, June 20). 40 days to empty: Inside Mumbai's desperate race to conserve water as reservoirs fall below 10%. <i>Business Today</i>.",
    url: "https://businesstoday.in/india/story/40-days-to-empty-inside-mumbais-desperate-race-to-conserve-water-as-reservoirs-fall-below-10-538243-2026-06-20",
    chapters: [1],
    adds: "Lake levels and water cuts during the delayed 2026 monsoon, when the city had fewer than 40 days of drinking water left.",
  },
  {
    ref: "Parab-Pandit, S. (2026, September 30). Mumbai water cut: BMC holds off on 10% rollback despite 96.54 per cent lake stock, cites El Niño risk. <i>Free Press Journal</i>.",
    url: "https://www.freepressjournal.in/mumbai/mumbai-water-cut-bmc-holds-off-on-10-rollback-despite-9654-per-cent-lake-stock-cites-el-nio-risk",
    chapters: [1, 5],
    adds: "Why the BMC kept its water cut after the lakes refilled: El Niño risk, a daily deficit of about 500 million liters and losses of 32–35%.",
  },
  {
    ref: "Brihanmumbai Municipal Corporation. (2022). <i>Mumbai Climate Action Plan 2022: Summary for policymakers</i>. Brihanmumbai Municipal Corporation.",
    url: "https://www.mcgm.gov.in/irj/go/km/docs/documents/Environment/Climate/MCAP%20Summary%20for%20Policymakers.pdf",
    chapters: [1],
    adds: "The city's own climate assessment: warming of 0.25°C per decade since 1973 and a steady increase in extreme rainfall events.",
  },
  {
    ref: "Bhan, T. (2018, May 7). How bureaucracies benefit from political patronage in distribution of public services. <i>India in Transition</i>, Center for the Advanced Study of India, University of Pennsylvania.",
    url: "https://casi.sas.upenn.edu/node/4933",
    chapters: [2],
    adds: "Evidence from Delhi that patronage can give officials reasons to keep access to services unequal.",
  },
];

const CHAPTER_NAMES = { 1: "Ch. 1", 2: "Ch. 2", 3: "Ch. 3", 4: "Ch. 4", 5: "Ch. 5", 6: "Ch. 6", 7: "Conclusion" };

document.getElementById("entries").innerHTML = SOURCES.map(
  (s) => `
  <div class="entry">
    <div class="tags">${s.chapters.map((c) => CHAPTER_NAMES[c]).join(", ")}</div>
    <p>${s.ref} <a href="${s.url}" target="_blank" rel="noopener">Link</a></p>
    <p>${s.adds}</p>
  </div>`
).join("");
