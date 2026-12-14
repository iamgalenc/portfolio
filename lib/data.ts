/**
 * centrinOS v2 — content layer
 *
 * Copy rules (from the portfolio review):
 * - First person, specific, no marketing adjectives.
 * - Every project answers "why did I build this", not "what does it do, brilliantly".
 * - Only the technologies that actually matter to the project.
 * - Three tiers: selected work, the laboratory, the archive.
 */

export type AppId =
  | "home"
  | "about"
  | "projects"
  | "videos"
  | "experience"
  | "skills"
  | "contact"
  | "terminal"
  | "files"
  | "notes"
  | "viewer"
  | "monitor"
  | "settings";

export type ProjectTier = "selected" | "lab" | "archive";

export interface ProjectLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface Project {
  id: string;
  name: string;
  year: string;
  tier: ProjectTier;
  kind: string;
  oneLiner: string;
  story?: string;
  detail?: string;
  stack: string[];
  role?: string;
  status?: string;
  links?: ProjectLink[];
  /** Editorial caption for the generated technical plate. */
  plate?: { label: string; caption?: string };
  /** Drop a screenshot in /public/images/projects/<id>.jpg and set this path. */
  image?: string;
}

export interface VideoWork {
  id: string;
  title: string;
  client: string;
  year: string;
  role: string;
  description: string;
  category: string;
  link?: string;
}

export interface Certification {
  name: string;
  issuer?: string;
  year?: string;
}

export interface Award {
  title: string;
  event: string;
  year: string;
}

export interface SocialLink {
  label: string;
  value: string;
  href: string;
  note?: string;
}

export const profile = {
  name: "Aryasatya Maheswara Galen Centrino",
  displayName: "Galen Centrino.",
  shortName: "Galen Centrino",
  nickname: "Galen",
  avatar: "/images/IMG_0520.png",
  osLogo: "/images/logo.png",

  headline: "Data, systems & visual experiments.",
  role: "Data science student",
  secondaryRole: "Video editor",
  roleLine:
    "Data science student. Video editor. Occasionally building things I don't need.",

  intro:
    "I'm a data science student at Universitas Brawijaya, currently working on computer vision and machine learning projects. Outside university I edit videos, run, and experiment with hardware and software.",

  /** Shorter line for mobile and metadata. */
  shortIntro:
    "Data science student in Malang. I work on computer vision and machine learning, edit videos, run, and take apart hardware.",

  university: "Universitas Brawijaya",
  degree: "Undergraduate Data Science (2023 – 2027)",
  location: "Malang, Indonesia",
  locationShort: "Malang, ID",
  year: "2026",
  status: "Open to internships & freelance edits",

  now: [
    {
      label: "Research",
      value: "Computer vision",
      detail: "Image-based freshness experiments, still collecting data.",
    },
    {
      label: "Building",
      value: "bikecomp, second pass",
      detail: "Making the ride screen readable in direct sunlight.",
    },
    {
      label: "Off-screen",
      value: "Running, editing, soldering",
      detail:
        "Half-marathon training, freelance edits, and a drawer of half-working electronics.",
    },
  ],

  email: "amgalenc@gmail.com",
  emailUrl: "mailto:amgalenc@gmail.com",
  github: "github.com/iamgalenc",
  githubUrl: "https://github.com/iamgalenc",
  linkedin: "linkedin.com/in/aryasatya-maheswara-galen-centrino",
  linkedinUrl: "https://www.linkedin.com/in/aryasatya-maheswara-galen-centrino/",
  kaggle: "kaggle.com/aryasatyagalen",
  kaggleUrl: "https://www.kaggle.com/aryasatyagalen",
  resumeUrl: "/resume",

  languages: [
    { lang: "Indonesian", proficiency: "Native" },
    { lang: "English", proficiency: "Working" },
  ],

  topSkills: [
    "Computer vision",
    "BERT fine-tuning",
    "Data pipelines",
    "Video editing",
  ],
};

export const socials: SocialLink[] = [
  {
    label: "Email",
    value: profile.email,
    href: profile.emailUrl,
    note: "Fastest way to reach me.",
  },
  {
    label: "GitHub",
    value: profile.github,
    href: profile.githubUrl,
    note: "Source for most things on this site.",
  },
  {
    label: "LinkedIn",
    value: "in/aryasatya-maheswara-galen-centrino",
    href: profile.linkedinUrl,
    note: "The formal version of this page.",
  },
  {
    label: "Kaggle",
    value: profile.kaggle,
    href: profile.kaggleUrl,
    note: "Notebooks and model experiments.",
  },
];

export const projects: Project[] = [
  /* ---------------------------------------------------------------- *
   * SELECTED WORK
   * ---------------------------------------------------------------- */
  {
    id: "geo-text-mining",
    name: "Geo Text Mining",
    year: "2026",
    tier: "selected",
    kind: "NLP / geospatial",
    role: "Internship project · Diskominfo Kabupaten Malang",
    plate: { label: "MAP", caption: "Sentiment by kecamatan" },
    oneLiner: "Local news sentiment, mapped down to the district.",
    story:
      "The office was reading local news by hand and still finding out about problems late. I wanted to know whether a few hundred articles a week could become a map that a five-minute briefing could actually use.",
    detail:
      "Articles are scraped and cleaned, then classified with a fine-tuned BERT model. Each article is joined to the kecamatan it mentions so sentiment can be plotted as a choropleth with a time axis. The modelling was the easy half; the harder decisions were what counts as an issue, and how to keep the map readable for people who are not data scientists.",
    stack: ["Python", "BERT", "Geospatial", "Dashboard"],
    links: [{ label: "GitHub profile", href: "https://github.com/iamgalenc" }],
  },
  {
    id: "echelon",
    name: "echelon",
    year: "2025",
    tier: "selected",
    kind: "Data engineering",
    role: "Course project · data warehouse",
    plate: { label: "FLOW", caption: "OLTP → warehouse → OLAP" },
    oneLiner:
      "News from many Indonesian portals, summarised, with a warehouse underneath.",
    story:
      "I read four news sites every morning and still missed stories. echelon was an attempt to put them in one place and let a model write the first paragraph, so I could decide what deserved a second one.",
    detail:
      "Collected articles are summarised and pushed through an OLTP → OLAP flow into a dimensional warehouse, which is what makes questions like 'which outlets lead which topics' a SQL query instead of a guess. The summary is the visible part; the schema is the part I actually learned from.",
    stack: ["Web + mobile app", "Data warehouse", "NLP summarization", "ETL"],
    links: [
      { label: "Repository", href: "https://github.com/iamgalenc/echelon-project" },
    ],
  },
  {
    id: "runthing",
    name: "RunThing",
    year: "2026",
    tier: "selected",
    kind: "Machine learning / running",
    role: "Celerates CAMP Batch 4",
    plate: { label: "TRACK", caption: "Route, elevation, training zone" },
    oneLiner: "Turns GPX files into something I can act on the next morning.",
    story:
      "My watch records everything and explains nothing. I wanted splits, elevation and a rough answer to 'was that an easy run or did I push too hard', without opening a spreadsheet.",
    detail:
      "A Streamlit app parses GPX tracks, draws the route and elevation profile, and sorts sessions into recovery, tempo and long-run buckets. The pace forecast is a small regression model — good for spotting a trend, not for predicting race day.",
    stack: ["Python", "Streamlit", "GPX", "scikit-learn"],
    links: [
      {
        label: "Repository",
        href: "https://github.com/iamgalenc/RunThing-Celerates",
      },
    ],
  },
  {
    id: "chicken-freshness",
    name: "Chicken freshness",
    year: "2026 — ongoing",
    tier: "selected",
    kind: "Research / computer vision",
    status: "In progress",
    role: "Independent research",
    plate: { label: "STUDY", caption: "Image-based freshness, in progress" },
    oneLiner: "Can a phone camera tell how long poultry has been sitting out?",
    story:
      "This one started with a market question and turned into a dataset problem. I'm photographing samples at fixed intervals and trying to see whether colour and texture carry enough signal to be useful.",
    detail:
      "So far: controlled captures, simple colour and texture features, and a small CNN baseline for comparison. The results are too early to quote, and I would rather publish nothing than publish a number I can't defend — notes will land here when the experiments settle.",
    stack: ["Computer vision", "Dataset collection", "PyTorch"],
    links: [{ label: "GitHub profile", href: "https://github.com/iamgalenc" }],
  },

  /* ---------------------------------------------------------------- *
   * THE LABORATORY
   * ---------------------------------------------------------------- */
  {
    id: "bikecomp",
    name: "bikecomp",
    year: "2026",
    tier: "lab",
    kind: "Small web app",
    plate: { label: "RIDE", caption: "Speed, distance, elapsed" },
    oneLiner: "A bike computer made from an old Android phone.",
    story:
      "I wanted a bike computer without buying one, so I built a browser-based GPS tracker for an old Android phone. It calculates speed and distance locally.",
    detail:
      "One page, no backend, no account. The screen is kept awake while riding, and each ride is cached locally so a signal drop does not erase the last twenty minutes. Installed as a PWA so it opens without a browser bar.",
    stack: ["JavaScript", "Geolocation API", "PWA"],
    links: [
      { label: "Source code", href: "https://github.com/iamgalenc/bikecomp" },
      { label: "Live demo", href: "https://iamgalenc.github.io/bikecomp/" },
    ],
  },
  {
    id: "nanomon",
    name: "nanomon",
    year: "2025",
    tier: "lab",
    kind: "Hardware & IoT",
    plate: { label: "HUD", caption: "CPU / RAM on 0.96 inch" },
    oneLiner:
      "CPU and RAM on a 0.96-inch OLED, because I kept hiding the task manager.",
    story:
      "A spare Arduino and an OLED were sitting in a drawer, and I kept alt-tabbing to the task manager mid-render. Now the numbers sit on the desk instead.",
    detail:
      "A Python daemon reads psutil metrics and writes compact frames over serial; the Arduino drives the I²C display. The microcontroller side is about thirty lines of C++ — no GUI toolkit, no window, just numbers that update fast enough to be trusted.",
    stack: ["Python", "Arduino", "I²C / serial"],
    links: [
      { label: "Repository", href: "https://github.com/iamgalenc/nanomon" },
    ],
  },
  {
    id: "tokoscrapper",
    name: "tokoscrapper",
    year: "2025",
    tier: "lab",
    kind: "Scraping & CLI",
    plate: { label: "PULL", caption: "Product rows → CSV / JSON" },
    oneLiner: "A terminal tool for pulling Tokopedia product data.",
    story:
      "I needed pricing data for a class project and the site did not feel like sharing it. This started as a throwaway script and ended up with a progress bar.",
    detail:
      "Selenium handles the dynamic pages, BeautifulSoup parses, Rich renders the terminal UI, and results export to CSV or JSON. Deliberate delays are built in — it is a tool for small, considered pulls, not for hammering a marketplace.",
    stack: ["Python", "Selenium", "Rich"],
    links: [
      {
        label: "Repository",
        href: "https://github.com/iamgalenc/tokoscrapper",
      },
    ],
  },
  {
    id: "eloshapes-scrapper",
    name: "eloshapes",
    year: "2025",
    tier: "lab",
    kind: "Scraping & data",
    plate: { label: "SET", caption: "Mouse geometry dataset" },
    oneLiner: "Gaming mouse shapes collected as structured data.",
    story:
      "I wanted to compare mouse shapes numerically instead of reading spec sheets and guessing which one would actually fit my hand.",
    detail:
      "A scraper collects dimensions, weight and shell details from eloshapes.com into JSON — the input for shape comparison and, eventually, clustering.",
    stack: ["Python", "BeautifulSoup", "JSON"],
    links: [
      {
        label: "Repository",
        href: "https://github.com/iamgalenc/eloshapes-scrapper",
      },
    ],
  },
  {
    id: "lstm-stock-prediction",
    name: "LSTM stock attempt",
    year: "2024",
    tier: "lab",
    kind: "Learning experiment",
    plate: { label: "SEQ", caption: "Windowed price series" },
    oneLiner: "An honest attempt at forecasting prices with an LSTM.",
    story:
      "Built to learn sequence models. It also taught me why price prediction is such a trap, which was the more useful lesson.",
    detail:
      "Windowing, normalisation and train/test splits over historical NVIDIA prices in PyTorch. The notebook keeps the failures in, including where the model flatters itself on shuffled data.",
    stack: ["PyTorch", "LSTM", "Time series"],
    links: [
      {
        label: "Repository",
        href: "https://github.com/iamgalenc/LSTM-Stock-Prediction-Attempt",
      },
    ],
  },
  {
    id: "kmeans-spotify",
    name: "K-Means Spotify",
    year: "2024",
    tier: "lab",
    kind: "Unsupervised learning",
    plate: { label: "CLUS", caption: "Tracks by audio features" },
    oneLiner:
      "Clustering songs by how they sound, not what genre they are filed under.",
    story:
      "A playlist problem dressed up as an unsupervised learning exercise. Genre labels never matched what I actually wanted to listen to next.",
    detail:
      "K-Means over Spotify audio features, then a look at what each cluster actually contained. The clusters are more useful for building a mood playlist than for anything scientific.",
    stack: ["scikit-learn", "K-Means", "Pandas"],
    links: [
      {
        label: "Repository",
        href: "https://github.com/iamgalenc/K-Means-Spotifty-Clustering",
      },
    ],
  },

  /* ---------------------------------------------------------------- *
   * THE ARCHIVE — course notebooks kept for reference
   * ---------------------------------------------------------------- */
  {
    id: "blood-cell-yolov8",
    name: "Blood cell detection",
    year: "2025",
    tier: "archive",
    kind: "Computer vision",
    oneLiner: "YOLOv8 on microscopy images, with per-class evaluation.",
    detail:
      "A Kaggle notebook training YOLOv8 to localise and classify blood cells, plus annotated outputs and per-class metrics.",
    stack: ["YOLOv8", "PyTorch"],
    links: [
      {
        label: "Notebook",
        href: "https://www.kaggle.com/code/aryasatyagalen/blood-cell-object-detection-using-yolov8",
      },
    ],
  },
  {
    id: "cat-vs-dog",
    name: "Cats vs dogs",
    year: "2024",
    tier: "archive",
    kind: "Computer vision",
    oneLiner: "A CNN built from scratch, before I trusted pretrained weights.",
    detail:
      "A PyTorch pipeline with augmentation and a learning-rate schedule, written to understand what a convolution actually does to an image.",
    stack: ["PyTorch", "CNN"],
    links: [
      {
        label: "Notebook",
        href: "https://www.kaggle.com/code/aryasatyagalen/cat-vs-dog-classification-pytorch",
      },
    ],
  },
  {
    id: "ensemble-regression",
    name: "Ensemble regression",
    year: "2025",
    tier: "archive",
    kind: "Machine learning",
    oneLiner: "Does averaging models actually beat the best single model?",
    detail:
      "Random Forest, Gradient Boosting and a Voting Regressor compared under the same cross-validation, for the machine learning course at Brawijaya.",
    stack: ["scikit-learn", "Cross-validation"],
  },
  {
    id: "votingclassifier-7-models",
    name: "VotingClassifier, seven models",
    year: "2025",
    tier: "archive",
    kind: "Machine learning",
    oneLiner: "Seven heterogeneous classifiers, one vote.",
    detail:
      "A benchmark notebook comparing each model against the ensemble, mostly to see where diversity helps and where it just adds noise.",
    stack: ["scikit-learn", "Ensembles"],
    links: [
      {
        label: "Notebook",
        href: "https://www.kaggle.com/code/aryasatyagalen/votingclassifier-with-7-models",
      },
    ],
  },
];

export const selectedWork = projects.filter((p) => p.tier === "selected");
export const laboratory = projects.filter((p) => p.tier === "lab");
export const archive = projects.filter((p) => p.tier === "archive");

export const projectTiers: { id: ProjectTier; label: string; note: string }[] = [
  {
    id: "selected",
    label: "Selected work",
    note: "Projects with a real user, a deadline, or a result I can point at.",
  },
  {
    id: "lab",
    label: "The laboratory",
    note: "Personal builds — usually solving a small annoyance of mine.",
  },
  {
    id: "archive",
    label: "Archive",
    note: "Course notebooks, kept because the failures are still useful.",
  },
];

export const projectBySlug = (slug: string): Project | undefined =>
  projects.find((p) => p.id === slug);


export const videoWorks: VideoWork[] = [
  {
    id: "pkwu-silkscreen-2021",
    title: "Dokumentasi Tugas PKWU — Teknik Menyablon",
    client: "SMAN 10 Malang",
    year: "2021",
    role: "Videographer & Editor",
    category: "Documentation",
    description:
      "Process documentation for a school craft assignment, covering silkscreen printing start to finish.",
    link: "https://www.youtube.com/watch?v=a7s50qWc7KU",
  },
  {
    id: "sintren-2021",
    title: "Karya Tari Kreasi 'SINTREN' + Behind The Scenes",
    client: "SMAN 10 Malang",
    year: "2021",
    role: "Videographer & Editor",
    category: "Performance",
    description:
      "A creative dance film with behind-the-scenes coverage of the rehearsal process.",
    link: "https://www.youtube.com/watch?v=Ro9vCPSfdRs",
  },
  {
    id: "drama-tari-2022",
    title: "Drama Tari 'Merdeka Ataoe Mati'",
    client: "SMAN 10 Malang — Kelas XI MIPA 3",
    year: "2022",
    role: "Videographer & Editor",
    category: "Performance",
    description: "Full documentation of the class dance-drama performance.",
    link: "https://www.youtube.com/watch?v=ZZczdbnbtcM",
  },
  {
    id: "sma-awards-podcast-2022",
    title: "SMA Awards Podcast 2022",
    client: "SMA Awards Jawa Pos",
    year: "2022",
    role: "Videographer & Editor",
    category: "Event coverage",
    description: "Podcast session production for the 2022 SMA Awards.",
    link: "https://drive.google.com/file/d/1rChO1DhcBUmX3sLGZjmJ9RsfaPOnJo3S/view?usp=sharing",
  },
  {
    id: "xtention-short-movie-2022",
    title: "Lomba Short Movie XTENTION 2022",
    client: "Sekolah Vokasi UGM",
    year: "2022",
    role: "Filmmaker & Editor",
    category: "Short film",
    description:
      "Competition entry for XTENTION 2022 — written, shot and edited as a team.",
    link: "https://drive.google.com/file/d/16kRnTwQUpox61qwf7WG4eJs8r6JmdlfJ/view?usp=drive_link",
  },
  {
    id: "kasta-teaser-2023",
    title: "Teaser KASTA 2023",
    client: "Departemen Statistika Universitas Brawijaya",
    year: "2023",
    role: "Video Editor",
    category: "Event teaser",
    description: "A short teaser cut to build anticipation for KASTA 2023.",
    link: "https://www.instagram.com/p/CzTH5nrr3tG/",
  },
  {
    id: "kasta-aftermovie-2023",
    title: "Aftermovie KASTA 2023",
    client: "Departemen Statistika Universitas Brawijaya",
    year: "2023",
    role: "Video Editor",
    category: "Aftermovie",
    description: "Recap edit of KASTA 2023, cut to the event's own rhythm.",
    link: "https://www.instagram.com/p/C08iwPYL-y4/",
  },
  {
    id: "mku-proyek-2023",
    title: "Video Proyek MKU 'Penggunaan Bahasa Gaul'",
    client: "Mata Kuliah Umum, Universitas Brawijaya",
    year: "2023",
    role: "Videographer & Editor",
    category: "Academic",
    description:
      "A short educational video on slang usage, made for a general course assignment.",
    link: "https://drive.google.com/file/d/1zSP0QxX3tn9N_WFo9X3v4-owlI-ebqB2/view?usp=drive_link",
  },

  {
    id: "uabt-cup-teaser-2024",
    title: "Teaser UABT Cup 2024",
    client: "UABT Universitas Brawijaya",
    year: "2024",
    role: "Video Editor",
    category: "Sports teaser",
    description: "Promotional teaser for the 2024 UABT Cup badminton tournament.",
    link: "https://www.instagram.com/p/C6igjFPh_lz/",
  },
  {
    id: "sevmedia-its-me-2024",
    title: "Short Film 'In the end it's just me.'",
    client: "SEVMEDIA.ID",
    year: "2024",
    role: "Videographer & Editor",
    category: "Short film",
    description: "A quiet, character-led short for SEVMEDIA.ID.",
    link: "https://www.instagram.com/p/C6yuIAuSPFm/",
  },
  {
    id: "sevmedia-history-2024",
    title: "Short Film 'Doing small things that create history.'",
    client: "SEVMEDIA.ID",
    year: "2024",
    role: "Videographer & Editor",
    category: "Short film",
    description: "Second short for SEVMEDIA.ID, built around small gestures.",
    link: "https://www.instagram.com/p/C9wTg1-S1ou/",
  },
  {
    id: "bbc-teaser-2024",
    title: "Teaser Brawijaya Badminton Challenge",
    client: "UABT Universitas Brawijaya",
    year: "2024",
    role: "Video Editor",
    category: "Sports teaser",
    description: "Teaser for the Brawijaya Badminton Challenge.",
    link: "https://www.instagram.com/p/C-kb5tuvWRK/",
  },
  {
    id: "genstat-twibbon-2024",
    title: "Twibbon GENSTAT 2024",
    client: "PK2D Departemen Statistika Universitas Brawijaya",
    year: "2024",
    role: "Motion Graphic Designer",
    category: "Motion graphics",
    description: "Animated twibbon produced to build anticipation for GENSTAT 2024.",
    link: "https://www.instagram.com/p/C_kZL-hyLLS/",
  },
  {
    id: "genstat-pormaba-2024",
    title: "Video Pengenalan PORMABA GENSTAT 2024",
    client: "PK2D Departemen Statistika Universitas Brawijaya",
    year: "2024",
    role: "Video Editor",
    category: "Intro video",
    description: "Introduction video for the GENSTAT 2024 freshman orientation.",
    link: "https://www.instagram.com/p/C_usrTpSVgH/",
  },
  {
    id: "genstat-sambutan-2024",
    title: "Video Sambutan Ketua Himpunan Studio Statistika 2024",
    client: "PK2D Departemen Statistika Universitas Brawijaya",
    year: "2024",
    role: "Video Editor",
    category: "Event media",
    description:
      "Welcome speech video for the 2024 cohort of Himpunan Studio Statistika.",
    link: "https://www.instagram.com/p/C_sQ_b_yS4U/",
  },
  {
    id: "genstat-aftermovie-2024",
    title: "Aftermovie GENSTAT 2024",
    client: "PK2D Departemen Statistika Universitas Brawijaya",
    year: "2024",
    role: "Video Editor & Lead Documentation",
    category: "Aftermovie",
    description: "Official aftermovie covering the multi-day GENSTAT 2024 event.",
    link: "https://www.instagram.com/p/DCquJsHyV35/",
  },
  {
    id: "sportfest-aftermovie-2024",
    title: "Aftermovie Pelepasan Kontingen MIPA Sportfest",
    client: "Departemen Statistika Universitas Brawijaya",
    year: "2024",
    role: "Video Editor",
    category: "Aftermovie",
    description: "Aftermovie for the send-off of the statistics contingent.",
    link: "https://drive.google.com/file/d/1tY8qiciryw_LjVnHqc53IBwM37xVeJd_/view?usp=drive_link",
  },

  {
    id: "selekda-recap-2024",
    title: "Recap Seleksi Daerah 2024",
    client: "Kementerian Ketenagakerjaan Republik Indonesia",
    year: "2024",
    role: "Video Editor",
    category: "Government media",
    description: "Recap video for the 2024 regional selection event.",
    link: "https://drive.google.com/file/d/1yPg9A9dd-LrmUu9s1yZREHGD8YV9_OiK/view?usp=drive_link",
  },
  {
    id: "selekda-videotron-2024",
    title: "Videotron Seleksi Daerah 2024",
    client: "Kementerian Ketenagakerjaan Republik Indonesia",
    year: "2024",
    role: "Motion Graphic Designer",
    category: "Government media",
    description: "Videotron content for the 2024 regional selection event.",
    link: "https://drive.google.com/file/d/1s2ej3inxpJxotaw1AsTAwO2Mempz6q5i/view?usp=drive_link",
  },
  {
    id: "kkn-kiduldalem-2025",
    title: "Videografis KKN Kelurahan Cantik 2025 — Kidul Dalem",
    client: "KKN Kelurahan Kidul Dalem",
    year: "2025",
    role: "Videographer & Editor",
    category: "Documentation",
    description:
      "Videographic documentation of the KKN Kelurahan Cantik programme in Kidul Dalem.",
    link: "https://drive.google.com/file/d/1oNcrsQpCd7QU5bFXSY4goZgicHJ48mbo/view?usp=sharing",
  },
  {
    id: "tiktok-natasha-kg-2025",
    title: "TikTok Content — Natasha Skin Clinic Kelapa Gading",
    client: "Natasha Skin Clinic (Oct–Dec)",
    year: "2025",
    role: "Content Creator & Editor",
    category: "Social media",
    description: "Short-form content production for Natasha Skin Clinic Kelapa Gading.",
    link: "https://www.tiktok.com/@natashaskinclinickg",
  },
  {
    id: "tiktok-naavagreen-2025",
    title: "TikTok Content — Naavagreen Skincare",
    client: "Naavagreen Skincare (Nov–Jan)",
    year: "2025 – 2026",
    role: "Content Creator & Editor",
    category: "Social media",
    description:
      "Short-form content for Naavagreen Skincare. Assets were handed to the client, so there is no public link.",
  },
  {
    id: "tiktok-natasha-semarang-2026",
    title: "TikTok Content — Natasha Skin Clinic Semarang Rejosari",
    client: "Natasha Skin Clinic Semarang",
    year: "2026",
    role: "Content Creator & Editor",
    category: "Social media",
    description: "Short-form content for Natasha Skin Clinic Semarang Rejosari.",
    link: "https://www.tiktok.com/@natasharejosari",
  },
  {
    id: "tiktok-omg-2026",
    title: "TikTok Content — OMG Skincare + OMG Makeup",
    client: "OMG Skincare & OMG Makeup (Feb–Apr)",
    year: "2026",
    role: "Content Creator & Editor",
    category: "Social media",
    description:
      "Short-form content for OMG Skincare and OMG Makeup. Assets were handed to the client, so there is no public link.",
  },
  {
    id: "videografis-malang-2026",
    title: "Videografis Kabupaten Malang",
    client: "Pemerintah Kabupaten Malang",
    year: "2026",
    role: "Video Editor",
    category: "Government media",
    description: "Videographic and infographic content for Kabupaten Malang.",
    link: "https://drive.google.com/drive/folders/1vzv7Zk0MbKVPhh0YNFh3Q1xneOHdW8s5?usp=drive_link",
  },
  {
    id: "geospasial-tutorial-2026",
    title: "Tutorial Penggunaan Website Geospasial Kabupaten Malang",
    client: "Diskominfo Kabupaten Malang",
    year: "2026",
    role: "Video Editor",
    category: "Government media",
    description:
      "Tutorial video for the Kabupaten Malang geospatial website, produced during the Diskominfo internship.",
    link: "https://drive.google.com/file/d/1ZFkOj41pyqRsTqRdY_GN3jnKSFPs8tjx/view?usp=drive_link",
  },
];

export const videoCategories = [
  "All",
  ...Array.from(new Set(videoWorks.map((v) => v.category))),
];

/** Trimmed to what I'd actually defend in an interview. */
export const skills = {
  "Analysis & modelling": [
    "Python",
    "pandas",
    "NumPy",
    "scikit-learn",
    "PyTorch",
    "Statistics",
    "R",
  ],
  "Language & text": [
    "BERT fine-tuning",
    "Sentiment analysis",
    "Topic modelling",
    "RAG",
    "LangChain",
    "Gemini / Groq",
  ],
  "Data plumbing": [
    "SQL",
    "MySQL",
    "Dimensional modelling",
    "ETL",
    "OLTP / OLAP",
    "Looker Studio",
  ],
  "Interfaces & tooling": ["Streamlit", "Git & GitHub", "Linux", "Next.js basics"],
  "Collecting data": ["Selenium", "BeautifulSoup", "REST requests", "GPX / geolocation"],
  "Moving image": [
    "Premiere Pro",
    "After Effects",
    "Photoshop",
    "CapCut",
    "Videography",
    "Motion graphics",
  ],
};

export const experience = [
  {
    date: "Jun 2026 – Jul 2026",
    role: "Intern — Data & NLP",
    organization: "Diskominfo Kabupaten Malang",
    detail:
      "Worked on sektoral statistics and public information. Built Geo Text Mining — a scraper, a fine-tuned BERT classifier and a district-level sentiment map — for the office's own monitoring briefings.",
  },
  {
    date: "Mar 2026 – Jun 2026",
    role: "Data Warehousing Teaching Assistant",
    organization: "Universitas Brawijaya",
    detail:
      "Taught dimensional modelling, ETL and OLTP/OLAP to undergraduates, then graded the warehouses they built. Explaining a star schema is a good test of whether you understand one.",
  },
  {
    date: "Mar 2026 – Jun 2026",
    role: "Data Science & Generative AI Trainee",
    organization: "Celerates School (CAMP Batch 4, MBKM)",
    detail:
      "Six months of intensive training through the MBKM programme. RunThing came out of it: GPX parsing, training-zone classification and a pace forecast.",
  },
  {
    date: "Jun 2025 – Jul 2025",
    role: "Coordinator, UMKM Survey Team — KKN Desa Cantik",
    organization: "Badan Pusat Statistik (BPS)",
    detail:
      "Led a small field team collecting UMKM data in Kidul Dalem: scheduling, validation, cleaning, and the write-up at the end. Most of the work was making inconsistent answers comparable.",
  },
  {
    date: "Oct 2024 – Present",
    role: "Freelance Video Editor",
    organization: "Self-employed",
    detail:
      "Edits for clinics, university departments and event organisers — aftermovies, teasers and short-form social content. Usually a fixed deadline, a fixed brand, and no second take.",
  },
  {
    date: "Aug 2024 – Dec 2024",
    role: "Computer Systems Teaching Assistant",
    organization: "Universitas Brawijaya",
    detail:
      "Assisted with hardware, operating systems and system architecture labs, and handled grading and feedback for practical sessions.",
  },
  {
    date: "Aug 2021 – Dec 2022",
    role: "Photographer & Videographer, Marcom Team",
    organization: "SMAN 10 Malang",
    detail:
      "Shot and edited the school's marketing and event material, and kept the visual output consistent across a two-year run.",
  },
  {
    date: "Aug 2021 – Dec 2022",
    role: "Photography Club President",
    organization: "SMAN 10 Malang",
    detail:
      "Ran workshops and event coverage, and taught juniors composition and editing. My first experience of being responsible for other people's schedules.",
  },
];

export const certifications: Certification[] = [
  { name: "Building Machine Learning from Scratch", issuer: "Pacmann", year: "2025" },
  { name: "Python Fundamental for Data Science", issuer: "DQLab", year: "2024" },
  { name: "Data Wrangling Python", issuer: "DQLab", year: "2024" },
  { name: "Fundamental SQL Using SELECT Statement", issuer: "DQLab", year: "2024" },
  { name: "Populasi dan Sampel", issuer: "DQLab", year: "2024" },
  { name: "RevoU Mini Course Data Analytics", issuer: "RevoU", year: "2023" },
  { name: "Introduction to Python", issuer: "Sololearn", year: "2023" },
];

export const awards: Award[] = [
  { title: "Outstanding Team", event: "SINEC 2025", year: "2025" },
  { title: "Most Innovative", event: "SINEC 2025", year: "2025" },
];

/** Small numbers used on the workspace and in the archive window. */
export const counts = {
  selected: selectedWork.length,
  lab: laboratory.length,
  archive: archive.length,
  projects: projects.length,
  videos: videoWorks.length,
  certifications: certifications.length,
  awards: awards.length,
};

/** Grouped index used by the archive window and the terminal's `ls`. */
export const archiveIndex = projectTiers.map((tier) => ({
  tier: tier.id,
  label: tier.label,
  note: tier.note,
  entries: projects
    .filter((p) => p.tier === tier.id)
    .map((p) => ({ id: p.id, name: p.name, year: p.year, kind: p.kind })),
}));

