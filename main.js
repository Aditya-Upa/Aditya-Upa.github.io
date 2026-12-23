{
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $ = id => document.getElementById(id);

/* ---------------- key figures ---------------- */
const nums = [
  ['326', 'genomes in the global plague phylogeny I built, 68 of them ancient'],
  ['6', 'peer-reviewed papers, one as joint first author'],
  ['10,258', 'curated entries in CyanoCIN, from 1,512 cyanobacterial strains'],
  ['587', 'commits to the lab’s public code, the most of anyone'],
];
$('nums').innerHTML = nums.map(([b, s]) => `<div><b>${b}</b><span>${s}</span></div>`).join('');

/* ---------------- research strands ---------------- */
const strands = [
  {
    h: 'Ancient pathogen genomics',
    with: 'With R. H. Y. Jiang, University of South Florida',
    items: [
      'Led the computational analysis of <i>Y. pestis</i> genomes from five people buried in a sixth-century mass grave at the Jerash hippodrome, Jordan: the first reported from the Eastern Mediterranean, and the closest yet to where the Plague of Justinian is recorded to have begun.',
      'Built a 326-genome phylogeny on a 31,453-site core SNP alignment. It shows the First and Second Pandemic lineages arising <mark>independently</mark>, not from one ancestral clade.',
      'Found that no single molecular clock holds across the tree, while separate local clocks do within the Bronze Age, First and Second Pandemic intervals. Presented as an oral talk at EMBL Heidelberg, 2026.',
    ],
  },
  {
    h: 'Machine learning for sequence design',
    with: 'CSIR–IICB, with experimental collaborators',
    items: [
      'Conditional variational autoencoders that generate peptides and enzymes, with masked convolutional encoders, KL annealing and a mask-aware reconstruction loss.',
      'Ensemble predictors for antimicrobial and cell-penetrating activity, at cross-validated ROC-AUC 0.75–0.79 and 0.85–0.86.',
      'Collaborators synthesised generated peptides and measured <mark>MIC below 8 mg/L</mark>, with activity confirmed in host cells.',
    ],
  },
  {
    h: 'Genome data infrastructure',
    with: 'CSIR–IICB',
    items: [
      'Lead developer of cgload and galEupy: relational schemas, transactional loading, and reconciling annotation formats from four different producers.',
      'Built CyanoCIN, the first integrated platform for cyanobacterial RiPPs and bacteriocins, mining 1,921 assemblies for 5,116 of its precursors.',
      'galEupy served as the database and web application for four published comparative genomics studies.',
    ],
  },
];
$('strands').innerHTML = strands.map(s => `
  <article class="strand">
    <h3>${s.h}</h3>
    <p class="with">${s.with}</p>
    <ul>${s.items.map(i => `<li>${i}</li>`).join('')}</ul>
  </article>`).join('');

/* ---------------- software ---------------- */
const gh = 'https://github.com/computational-genomics-lab/';
$('feature').innerHTML = `
  <div>
    <p class="tag">Lead developer · Python · all 139 commits</p>
    <h3><a href="${gh}cgload">cgload</a></h3>
    <p>Loads a genome assembly and its annotation into SQLite, MySQL or PostgreSQL in one all-or-nothing
      transaction, reconciling the RefSeq, funannotate, AUGUSTUS/BRAKER and GenBank dialects. An independent
      count checks that every feature arrived; this four-tier check found four defects in a published reference
      annotation. One more command turns the database into a searchable genome portal with a browser and BLAST.</p>
    <div class="cta">
      <a class="btn solid" href="http://cgload.eumicrobedb.org">Live portal, 30 RefSeq genomes</a>
      <a class="btn" href="${gh}cgload">Code</a>
      <a class="btn" href="https://doi.org/10.5281/zenodo.24683469">Zenodo</a>
    </div>
  </div>
  <div class="bench">
    <div><b>2 min 34 s</b><span>to load and verify the maize B73 genome</span></div>
    <div><b>2.18 Gb · 696,928 features</b><span>in that benchmark, through one transaction</span></div>
    <div><b>3 databases</b><span>SQLite, MySQL and PostgreSQL from one code path</span></div>
  </div>`;

const cards = [
  {n: 'CyanoCIN', href: 'http://bgagenomics.iicb.res.in', live: true,
   d: 'Database and analysis platform for cyanobacterial natural products: 10,258 curated RiPP and bacteriocin entries from 144 genera, with BLAST, BiG-SCAPE and MultiGeneBLAST running on site.',
   tags: ['Joint first author', 'Minor revisions, Microbiology Spectrum']},
  {n: 'hybrid-peptide-CDSPO', href: gh + 'hybrid-peptide-CDSPO',
   d: 'Negative training sets built from measured inactivity, and a cross-classifier control that tests whether a peptide classifier learned the intended activity. Applied to a conditional VAE for antimicrobial, cell-penetrating peptides.',
   tags: ['PyTorch', 'all 35 commits']},
  {n: 'Protein_stability_prediction', href: gh + 'Protein_stability_prediction',
   d: 'A conditional VAE with a CNN stability predictor that generates fungal cellulase sequences. Lab-tested first-round candidates anchor the second round of generation.',
   tags: ['Python', 'all 37 commits', 'data on Zenodo']},
  {n: 'P. melonis genome portal', href: gh + 'P_melonis_web_app',
   d: 'Next.js portal for three Phytophthora melonis strains, with JBrowse, BLAST, EMBOSS tools and gene search by COG, KEGG and Pfam.',
   tags: ['Next.js', 'MySQL', 'all 96 commits']},
  {n: 'galEupy', href: gh + 'galEupy',
   d: 'Genome data warehouse and visualisation system that backed four published comparative genomics studies. Now retired in favour of cgload.',
   tags: ['Python', 'MySQL', '171 of 193 commits']},
];
$('cards').innerHTML = cards.map(c => `
  <article class="card">
    <h3><a href="${c.href}">${esc(c.n)}</a></h3>
    <p>${esc(c.d)}</p>
    <div class="meta">${c.live ? '<span class="live">Live site</span>' : ''}${c.tags.map(t => `<span class="pill">${esc(t)}</span>`).join('')}</div>
  </article>`).join('');

const small = [
  ['RIS_downloader', gh + 'RIS_downloader', 'turns a reference list into RIS records checked against Crossref, DataCite, OpenAlex and Europe PMC'],
  ['overlapping_genes', 'https://github.com/Aditya-Upa/overlapping_genes', 'exact 4-nt gene overlaps across prokaryotic genomes'],
  ['Machine_Learning_Nostoc', gh + 'Machine_Learning_Nostoc', 'promoter classifiers for Nostoc sphaeroides'],
  ['scripts-for-SSR-project', gh + 'scripts-for-SSR-project', 'Perl, Python and R scripts for microsatellite (SSR) analysis'],
];
$('small').innerHTML = small.map(([n, h, d]) => `<li><a href="${h}">${n}</a>: ${d}</li>`).join('');

/* ---------------- publications ---------------- */
const me = s => s.replace(/Upadhyay A#?/, m => `<b>${m}</b>`);
const pubs = [
  {y: 2026, a: 'Mandal K, Malar C M, Upadhyay A, Geeta A, Ravichandran V, Bilodeau GJ, Corradi N, Behera S, Tripathy S.',
   t: 'Three-dimensional genome architecture of the pathogenic oomycete Phytophthora capsici provides insights into its chromatin architecture and regulatory complexity.',
   j: '<i>Communications Biology</i>, 2026.'},
  {y: 2025, lead: true, a: 'Dutta S#, Upadhyay A#, Adapa SR, O’Corry-Crowe G, Tripathy S, Jiang RHY.',
   t: 'Ancient origins and global diversity of plague: genomic evidence for deep Eurasian reservoirs and recurrent emergence.',
   j: '<i>Pathogens</i> 14(8):797, 2025.', doi: '10.3390/pathogens14080797',
   note: 'Joint first author. I did the genomic, phylogenomic and temporal analysis.'},
  {y: 2025, a: 'Adapa SR, Hendrix K, Upadhyay A, Dutta S, Vianello A, O’Corry-Crowe G, Monroy J, Ferrer T, Remily-Wood E, Ferreira GC, Decker M.',
   t: 'Genetic evidence of Yersinia pestis from the first pandemic.',
   j: '<i>Genes</i> 16(8):926, 2025.', doi: '10.3390/genes16080926',
   note: 'Comparative genomic and phylogenetic analysis of the Jerash genomes.'},
  {y: 2025, a: 'Kant S, Das S, Dutta S, Mandal K, Upadhyay A, Sarangi AN, Majumder R, Tripathy S.',
   t: 'Comparative genomics of the endophytic fungus Apiospora malaysiana with related ascomycetes indicates adaptation attuned to lifestyle choices with potential sustainable cellulolytic activity.',
   j: '<i>DNA Research</i> 32(3):dsaf011, 2025.', doi: '10.1093/dnares/dsaf011'},
  {y: 2025, a: 'Dutta S, Mandal K, Upadhyay A, Das S, Dey T, Roy SG, Tripathy S.',
   t: 'Comparative genome analysis of Phytophthora melonis MCC 9865 WB isolated from Eastern India with other isolates reveals host-mediated adaptation.',
   j: '<i>The Nucleus</i>, 2025.'},
  {y: 2022, a: 'Mandal K, Dutta S, Upadhyay A, Panda A, Tripathy S.',
   t: 'Comparative genome analysis across 128 Phytophthora isolates reveals species-specific microsatellite distribution and localized evolution of compartmentalized genomes.',
   j: '<i>Frontiers in Microbiology</i> 13:806398, 2022.', doi: '10.3389/fmicb.2022.806398'},
];
$('pubs').innerHTML = pubs.map(p => `
  <li class="${p.lead ? 'lead' : ''}">
    <span class="yr">${p.y}</span>
    <div>
      <span class="t">${p.doi ? `<a href="https://doi.org/${p.doi}">${esc(p.t)}</a>` : esc(p.t)}</span>
      <span class="a">${me(esc(p.a))}</span>
      <span class="j">${p.j}</span>
      ${p.note ? `<span class="note">${esc(p.note)}</span>` : ''}
    </div>
  </li>`).join('');
$('pending').innerHTML = [
  '<b>CyanoCIN</b>: an integrated platform for cyanobacterial RiPP and bacteriocin discovery. Joint first author; minor revisions submitted to <i>ASM Microbiology Spectrum</i>.',
  '<b>cgload</b>: scalable transactional loading and portal generation for annotated genomes. Lead author; manuscript in preparation.',
].map(x => `<li>${x}</li>`).join('');

/* ---------------- talks ---------------- */
const talks = [
  ['Oral talk', 'Yersinia pestis from the Eastern Mediterranean: global phylogenomics of plague', 'EMBO | EMBL Symposium “Reconstructing the Human Past: Using Ancient and Modern Genomics”, EMBL Heidelberg, Germany, September 2026'],
  ['Oral talk', 'galEupy: a scalable data management and visualisation system for annotated genomes', 'International Conference on Bioinformatics and Computational Biology (ICBCB), Kitakyushu, Japan, 2026'],
  ['Poster', 'CyanoCIN: an integrated platform for cyanobacterial RiPP discovery and comparative genomic analysis', 'EMBO Workshop on Computational Structural Biology, EMBL Heidelberg, Germany, December 2025'],
  ['Poster', 'Challenges and solutions in managing biological data: a focus on specialised repositories', 'InCoB 2025, Bose Institute, West Bengal, India'],
];
$('talklist').innerHTML = talks.map(([k, t, w]) =>
  `<li><span class="kind">${k}</span><span class="tt">${esc(t)}</span><span class="where">${esc(w)}</span></li>`).join('');

/* ---------------- timeline and skills ---------------- */
const tl = [
  ['2026 – present', 'Project Associate', 'Computational Genomics Laboratory, CSIR–IICB, Kolkata. Ancient pathogen genomics, machine learning for biomolecular sequence, methods development.'],
  ['2021 – 2026', 'PhD, Computational Biology', 'AcSIR, research at CSIR–IICB under Dr Sucheta Tripathy, as a CSIR Junior then Senior Research Fellow (awarded through the CSIR-UGC National Eligibility Test). Thesis on comparative and ancient pathogen genomics, genome annotation infrastructure and generative sequence models; submitted August 2026, viva pending.'],
  ['2015 – 2020', 'Integrated MSc, Biotechnology', 'St. Xavier’s College (Autonomous), University of Calcutta. Five-year programme, CGPA 7.71/10, Class I.'],
];
$('timeline').innerHTML = tl.map(([w, h, d]) =>
  `<li><span class="when">${w}</span><span class="what">${h}</span><span class="detail">${esc(d)}</span></li>`).join('');

const skills = [
  ['Ancient and evolutionary genomics', 'Ancient DNA processing, authentication and damage assessment; mapping and core-SNP calling from low-coverage data; maximum-likelihood phylogenetics; temporal signal and molecular dating (LSD2, TreeTime, Nextstrain); pangenome and virulence-locus analysis.'],
  ['Genome mining', 'Biosynthetic gene cluster detection and classification, domain architecture, BiG-SCAPE, MultiGeneBLAST, curated databases over thousands of assemblies.'],
  ['Machine learning', 'Variational autoencoders and conditional generative models, CNNs, ensemble classifiers, latent-space analysis; PyTorch, TensorFlow, scikit-learn.'],
  ['Engineering', 'Python, R, Bash, SQL (MySQL, PostgreSQL, SQLite), relational schema design, cluster computing, Git, open-source releases.'],
];
$('skills').innerHTML = skills.map(([t, d]) => `<dt>${t}</dt><dd>${d}</dd>`).join('');

const social = [
  ['GitHub', 'https://github.com/Aditya-Upa'],
  ['Google Scholar', 'https://scholar.google.com/citations?user=IdtJWPgAAAAJ'],
  ['ORCID', 'https://orcid.org/0000-0001-9829-5115'],
  ['ResearchGate', 'https://www.researchgate.net/profile/Aditya-Upadhyay-16'],
  ['LinkedIn', 'https://www.linkedin.com/in/aditya-upadhyay-b0a3631ba/'],
];
$('social').innerHTML = social.map(([n, h]) => `<a class="btn" href="${h}">${n}</a>`).join('');

/* ---------------- hero tree ---------------- */
// Years CE (negative = BCE) mapped onto a compressed time axis.
const stops = [[-5000, 0], [-1000, .3], [500, .45], [800, .56], [1300, .64], [1880, .82], [2030, 1]];
const X = t => {
  for (let i = 1; i < stops.length; i++) {
    const [t0, f0] = stops[i - 1], [t1, f1] = stops[i];
    if (t <= t1) return f0 + (f1 - f0) * (t - t0) / (t1 - t0);
  }
  return 1;
};
const eras = [
  ['Neolithic–Bronze Age', -3000, -900],
  ['First Pandemic', 541, 750],
  ['Second Pandemic', 1346, 1850],
  ['Third Pandemic', 1894, 2026],
];
const L = (t, a = true) => ({t, a});
const N = (t, ...k) => ({t, k});
// Schematic topology: Bronze Age lineages die out; First and Second Pandemic clades branch off separately.
const tree = N(-4600,
  N(-3400, L(-2900), N(-2600, L(-2300), L(-2050), N(-1900, L(-1700), L(-1400)))),
  N(-1600,
    N(-700, L(1990, false), L(2010, false), N(400, L(1960, false), L(2015, false))),
    N(-100,
      N(380, L(541), L(545), N(520, L(560), L(600), L(650)), L(720)),
      N(1000,
        N(1300, L(1347), L(1349), N(1360, L(1400), L(1460), L(1530)), L(1630), L(1720)),
        N(1700, L(1894, false), L(1910, false), N(1800, L(1950, false), L(1985, false), L(2005, false), L(2018, false)))))));

const svg = $('tree');
const draw = () => {
  const W = svg.clientWidth, H = svg.clientHeight;
  if (!W || !H) return;
  const padT = 52, padB = 24, padL = 6, padR = 10;
  const leaves = [];
  const walk = n => n.k ? n.k.forEach(walk) : leaves.push(n);
  walk(tree);
  const step = (H - padT - padB) / (leaves.length - 1);
  leaves.forEach((l, i) => l.y = padT + i * step);
  const place = n => { if (n.k) { n.k.forEach(place); n.y = n.k.reduce((s, c) => s + c.y, 0) / n.k.length; } };
  place(tree);
  const x = t => padL + X(t) * (W - padL - padR);
  let out = '';
  eras.forEach(([name, a, b], i) => {
    const x0 = x(a), x1 = x(b);
    out += `<rect x="${x0}" y="0" width="${Math.max(2, x1 - x0)}" height="${H}" fill="${i % 2 ? 'rgba(220,201,163,.16)' : 'rgba(255,255,255,.07)'}" rx="6"/>`;
  });
  const lines = [], dots = [];
  const edge = (p, c) => {
    lines.push(`M${x(p.t)},${p.y}V${c.y}H${x(c.t)}`);
    if (c.k) c.k.forEach(g => edge(c, g));
    else dots.push(c);
  };
  tree.k.forEach(c => edge(tree, c));
  out += `<path d="M${x(tree.t) - 14},${tree.y}H${x(tree.t)}" stroke="#dcc9a3" stroke-width="2" fill="none"/>`;
  out += `<path d="${lines.join('')}" stroke="#dcc9a3" stroke-width="2" fill="none" stroke-linejoin="round"/>`;
  out += dots.map(d => d.a
    ? `<circle cx="${x(d.t)}" cy="${d.y}" r="5" fill="#f0699a"/>`
    : `<circle cx="${x(d.t)}" cy="${d.y}" r="4.5" fill="#0b3c49" stroke="#ffffff" stroke-width="2"/>`).join('');
  // era labels in the clear space at the top, placed so they never overlap
  let lastEnd = -1;
  const fs = W < 520 ? 11 : 13;
  eras.forEach(([name, a, b], i) => {
    const [l1, l2] = name.split(/ |–/).length > 2 ? ['Neolithic–', 'Bronze Age'] : name.split(' ');
    const w = Math.max(l1.length, l2.length) * fs * .58;
    let cx = Math.max(x(a) + 4, lastEnd + 8);
    if (i === eras.length - 1) cx = Math.max(lastEnd + 8, Math.min(cx, W - padR - w));
    out += `<text x="${cx}" y="15" fill="#dcc9a3" font-size="${fs}" font-family="Public Sans, sans-serif"><tspan x="${cx}">${esc(l1)}</tspan><tspan x="${cx}" dy="${fs + 3}">${esc(l2)}</tspan></text>`;
    lastEnd = cx + w;
  });
  // the Jerash genomes, the study this page leads with
  const j = leaves.find(l => l.t === 545);
  if (j) {
    const jx = x(j.t), jy = j.y;
    out += `<circle cx="${jx}" cy="${jy}" r="10" fill="none" stroke="#f0699a" stroke-width="1.5"/>`;
    const tx = Math.min(jx + 16, W - 120);
    out += `<text x="${tx}" y="${jy + 4}" fill="#ffffff" font-size="${fs}" font-weight="600" font-family="Public Sans, sans-serif">Jerash, 6th c.</text>`;
  }
  // legend for the two tip kinds, bottom right
  const ly = H - 6;
  out += `<circle cx="${W - 190}" cy="${ly - 4}" r="4.5" fill="#f0699a"/><text x="${W - 180}" y="${ly}" fill="#cfdddc" font-size="12" font-family="Public Sans, sans-serif">ancient</text>`;
  out += `<circle cx="${W - 110}" cy="${ly - 4}" r="4" fill="#0b3c49" stroke="#fff" stroke-width="2"/><text x="${W - 100}" y="${ly}" fill="#cfdddc" font-size="12" font-family="Public Sans, sans-serif">modern</text>`;
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.innerHTML = out;
};
const ro = new ResizeObserver(draw);
ro.observe(svg);
}
