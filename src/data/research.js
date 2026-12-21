// ---------------------------------------------------------------------------
// Research papers. Edit the text here; the layout lives in components/Research.jsx.
// Only supplied details are included: no dates, results or venues beyond these.
// ---------------------------------------------------------------------------

// Photos from the conference, in the order they are shown (files in /public/research/).
// `position` frames the face or subject where a picture is cropped (project book cover and thumbnails).
export const aifbPhotos = [
  { src: '/research/aifb-podium.webp', caption: 'At the podium at AIFB 2026', position: '50% 23%' },
  { src: '/research/aifb-banner.webp', caption: 'Beside the AIFB 2026 conference banner', position: '50% 50%' },
  { src: '/research/aifb-certificate.webp', caption: 'Receiving the presentation certificate', position: '50% 40%' },
  { src: '/research/aifb-team.webp', caption: 'The team with the certificate', position: '50% 50%' },
  { src: '/research/aifb-campus.webp', caption: 'IIT Dharwad, the conference venue', position: '50% 43%' },
]

// Plain-language summary of the platform, shown on the paper card and on its project page.
export const ghostEvidence = {
  description:
    'Co-developed a digital forensics platform that reconstructs events when primary evidence is missing, such as deleted chats or cleared browser history. Implemented hybrid inference combining forensic rules, temporal reasoning, machine learning and Bayesian scoring to estimate whether an event happened and when. Added missing-evidence analysis, plain-language explanations, SHA-256 provenance and a hash-chained audit trail to support examiner review. Evaluated on controlled simulated cases.',
  tech: ['Python', 'Django', 'scikit-learn', 'NumPy', 'SciPy', 'SQLite', 'JavaScript'],
}

export const papers = [
  {
    id: 'ghost-evidence',
    number: 'PAPER 01',
    meta: [
      { text: 'AIFB 2026', strong: true },
      { text: '2ND INTERNATIONAL CONFERENCE ON AI FOR FORENSICS AND BIOMETRICS' },
      { text: 'IIT DHARWAD' },
    ],
    status: { label: 'PRESENTED', sub: 'AIFB 2026', tone: 'presented' },
    photos: aifbPhotos,
    // Shown verbatim as a separate reference label. Its meaning has not been supplied, so none is implied.
    reference: 'DECISION BCT 2024',
    title:
      'Ghost Evidence: An Explainable Framework for Digital Evidence Correlation and Event Reconstruction from Missing Primary Evidence',
    authors: [
      { name: 'Andryan Durai Jebin' },
      { name: 'Darshan C S' },
      { name: 'Akshaya P' },
      { name: 'Dinesh G', highlight: true },
    ],
    affiliation: 'Rajalakshmi Engineering College',
    description: ghostEvidence.description,
    tech: ghostEvidence.tech,
    abstract:
      'When the primary artifact has been deleted or overwritten, Ghost Evidence reconstructs the probable digital event and its time interval from the secondary traces that survive. It combines a forensic rule layer, temporal reasoning, interpretable machine-learning correlation, and Bayesian-style evidence aggregation.',
    // The framework figure (a file in /public). Set `src: null` to show the caption on its own.
    figure: {
      src: '/research/ghost-evidence-fig1.webp',
      width: 1483,
      height: 371,
      alt: 'Framework diagram. Surviving secondary traces (event logs, prefetch, registry, thumbnails, cloud sync) pass through four layers: L1 Forensic rules, L2 Temporal reasoning, L3 Interpretable ML correlation and L4 Bayesian-style aggregation. The primary artifact is marked deleted, and the output is the probable event and time interval.',
    },
    caption: {
      label: 'FIG. 1',
      text: 'Surviving secondary traces pass through four reasoning layers to recover the deleted event and when it happened.',
    },
    contributions: [
      'Formal problem definition',
      'Evidence-source taxonomy with reliability weighting',
      'Expected-trace-absence feature',
      'Controlled evidence-removal evaluation',
      'Forensic-validity & governance analysis',
    ],
  },
]
