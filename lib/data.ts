export type AppId =
  | "welcome"
  | "home"
  | "about"
  | "projects"
  | "videos"
  | "experience"
  | "skills"
  | "contact"
  | "terminal"
  | "files"
  | "monitor"
  | "settings";

export interface Project {
  id: string;
  name: string;
  category: string;
  year: string;
  description: string;
  problem: string;
  solution: string;
  technology: string[];
  result: string;
  source?: string;
  sourceLabel?: string;
  demo?: string;
  demoLabel?: string;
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

export const profile = {
  name: "Aryasatya Maheswara Galen Centrino",
  nickname: "Galen",
  avatar: "/images/IMG_0520.png",
  osLogo: "/images/logo.png",
  role: "Undergraduate Data Science Student",
  secondaryRole: "Freelance Video Editor",
  university: "Universitas Brawijaya, Malang",
  degree: "Undergraduate Data Science (2023 – 2027)",
  location: "Malang, Indonesia",
  status: "AVAILABLE FOR ROLES",
  tagline:
    "Data science student with a solid foundation in data analytics, machine learning, and programming, always exploring the intersection between technology, creativity, and problem-solving. My journey spans both analytical and creative worlds — from freelance video editing and graphic design to teaching assistantships and hands-on data projects.",
  email: "amgalenc@gmail.com",
  github: "github.com/iamgalenc",
  githubUrl: "https://github.com/iamgalenc",
  linkedin: "linkedin.com/in/aryasatya-maheswara-galen-centrino",
  linkedinUrl: "https://www.linkedin.com/in/aryasatya-maheswara-galen-centrino/",
  kaggle: "kaggle.com/aryasatyagalen",
  kaggleUrl: "https://www.kaggle.com/aryasatyagalen",
  languages: [
    { lang: "Indonesian", proficiency: "Native or Bilingual" },
    { lang: "English", proficiency: "Limited Working" },
  ],
  topSkills: [
    "BERT (Language Model)",
    "Sentiment Analysis",
    "Retrieval-Augmented Generation (RAG)",
    "Machine Learning",
    "Deep Learning",
  ],
};

export const projects: Project[] = [
  {
    id: "geo-text-mining",
    name: "Geo Text Mining Kabupaten Malang",
    category: "NLP & LLM",
    year: "2026",
    description:
      "Web-based spatial sentiment analysis and early detection system mapping public news sentiment across districts for Diskominfo Kabupaten Malang.",
    problem:
      "Regional governments needed a way to detect emerging issues from local digital news instead of relying on manual monitoring and scattered reports.",
    solution:
      "Built an automated pipeline that scrapes and preprocesses local news articles, classifies sentiment with a fine-tuned BERT model, and links detected issues to specific sub-districts (kecamatan) through an interactive web dashboard with temporal trends and choropleth maps.",
    technology: [
      "Python",
      "BERT (Fine-tuned)",
      "NLP",
      "Web Scraping",
      "Geospatial Data",
      "Choropleth Maps",
      "Dashboard",
    ],
    result:
      "Delivered a production early detection dashboard for regional stakeholders to monitor public sentiment and make data-driven decisions.",
    source: "github.com/iamgalenc",
    sourceLabel: "LAUNCH GITHUB PROFILE",
  },
  {
    id: "echelon-news",
    name: "echelon",
    category: "DATA ENGINEERING",
    year: "2025",
    description:
      "Web and mobile application that aggregates news from Indonesian portals and provides AI-generated summaries to enhance readability.",
    problem:
      "Information overload and misinformation make it hard for readers to get a trustworthy overview of what is happening across many news outlets.",
    solution:
      "Aggregated articles from multiple Indonesian news portals, generated AI summaries, and integrated OLTP/OLAP processes backed by a data warehouse for insights.",
    technology: ["Web App", "Mobile App", "Data Warehouse", "OLTP / OLAP", "NLP Summarization", "ETL"],
    result:
      "A news intelligence platform offering concise AI summaries and data-driven insight tools for data professionals while combating misinformation.",
    source: "github.com/iamgalenc/echelon-project",
    sourceLabel: "LAUNCH GITHUB REPOSITORY",
  },
  {
    id: "runthing",
    name: "RunThing",
    category: "WEB APPLICATION",
    year: "2026",
    description:
      "Streamlit-based running performance tracker featuring machine learning pace forecasting and spatial-temporal data visualization.",
    problem:
      "Runners capture raw GPS activity data but have no simple way to turn GPX files into structured performance insights.",
    solution:
      "Automated parsing and preprocessing of GPX files to generate interactive route maps, elevation profiles, and split breakdowns, plus ML models for pace forecasting and workout classification into training zones such as recovery, tempo, and long runs.",
    technology: ["Python", "Streamlit", "GPX Parsing", "scikit-learn", "Pandas", "Pace Forecasting", "Data Visualization"],
    result:
      "An end-to-end dashboard that lets runners monitor fitness trends and optimize training, built as part of the Celerates CAMP Batch 4 program.",
    source: "github.com/iamgalenc/RunThing-Celerates",
    sourceLabel: "LAUNCH GITHUB REPOSITORY",
  },
  {
    id: "bikecomp",
    name: "bikecomp",
    category: "WEB APPLICATION",
    year: "2026",
    description:
      "Lightweight web-based bike computer built to upcycle an old Android phone into a cycling device.",
    problem:
      "Dedicated bike computers are expensive, while old Android phones sit unused despite having the GPS and sensors needed.",
    solution:
      "Collected GPS coordinates directly from the browser, calculated speed, distance, and pace locally, and visualized the ride in real time as a progressive web app that works offline on any phone.",
    technology: ["JavaScript", "GPS API", "PWA", "Local Storage", "Data Visualization"],
    result:
      "A free, lightweight GPS bike computer that turns an old smartphone into a functional cycling companion.",
    source: "github.com/iamgalenc/bikecomp",
    sourceLabel: "LAUNCH GITHUB REPOSITORY",
    demo: "https://iamgalenc.github.io/bikecomp/",
    demoLabel: "OPEN LIVE DEMO",
  },
  {
    id: "blood-cell-yolov8",
    name: "Blood Cell Object Detection (YOLOv8)",
    category: "COMPUTER VISION",
    year: "2025",
    description:
      "Kaggle notebook detecting blood cell types in microscopy images using a YOLOv8 object detection model.",
    problem:
      "Manual blood cell counting and classification in microscopy images is time-consuming and error-prone.",
    solution:
      "Trained and evaluated a YOLOv8 object detection model to localize and classify blood cells directly from images, iterating on preprocessing and hyperparameters in a Kaggle notebook.",
    technology: ["YOLOv8", "Object Detection", "PyTorch", "Computer Vision", "Kaggle"],
    result:
      "A working blood cell detection pipeline with annotated visualizations and per-class detection evaluation.",
    demo: "https://www.kaggle.com/code/aryasatyagalen/blood-cell-object-detection-using-yolov8",
    demoLabel: "OPEN KAGGLE NOTEBOOK",
  },
  {
    id: "cat-vs-dog-pytorch",
    name: "Cat vs Dog Classification (PyTorch)",
    category: "COMPUTER VISION",
    year: "2024",
    description:
      "Image classification experiment distinguishing cats and dogs using a convolutional neural network in PyTorch.",
    problem:
      "Building an image classifier from scratch to understand CNN training, data augmentation, and transfer learning.",
    solution:
      "Implemented a PyTorch CNN pipeline with dataset loading, augmentation, training, and evaluation, comparing approaches in a Kaggle notebook.",
    technology: ["PyTorch", "CNN", "Image Classification", "Transfer Learning", "Kaggle"],
    result:
      "A trained cat-vs-dog classifier with documented training curves and accuracy on the validation set.",
    demo: "https://www.kaggle.com/code/aryasatyagalen/cat-vs-dog-classification-pytorch",
    demoLabel: "OPEN KAGGLE NOTEBOOK",
  },
  {
    id: "ensemble-regression",
    name: "Ensemble Regression for Predictive Modeling",
    category: "MACHINE LEARNING",
    year: "2025",
    description:
      "Ensemble-based regression pipeline combining Random Forest, Gradient Boosting, and Voting Regressor, built for the Machine Learning course at Brawijaya University.",
    problem:
      "Single models often overfit or fail to generalize on real-world regression datasets.",
    solution:
      "Combined multiple models into a Voting Regressor, with thorough data preprocessing, feature analysis, model comparison, and cross-validated evaluation using regression metrics.",
    technology: ["scikit-learn", "Random Forest", "Gradient Boosting", "Voting Regressor", "Cross-Validation"],
    result:
      "Improved prediction accuracy and generalization, demonstrating how ensemble learning reduces overfitting and increases robustness.",
  },
  {
    id: "votingclassifier-7-models",
    name: "VotingClassifier with 7 Models",
    category: "MACHINE LEARNING",
    year: "2025",
    description:
      "Kaggle notebook stacking seven classifiers into a single VotingClassifier ensemble for stronger predictions.",
    problem:
      "Determining whether combining many diverse classifiers beats any single model on a given benchmark.",
    solution:
      "Trained seven heterogeneous models and combined them with a VotingClassifier, comparing ensemble performance against individual baselines.",
    technology: ["scikit-learn", "VotingClassifier", "Ensemble Learning", "Model Comparison", "Kaggle"],
    result:
      "A benchmark of seven-model ensembles with per-model and ensemble accuracy comparisons.",
    demo: "https://www.kaggle.com/code/aryasatyagalen/votingclassifier-with-7-models",
    demoLabel: "OPEN KAGGLE NOTEBOOK",
  },
  {
    id: "lstm-stock-prediction",
    name: "LSTM Stock Prediction Attempt",
    category: "MACHINE LEARNING",
    year: "2024",
    description:
      "Attempt to predict NVIDIA stock prices using an LSTM sequence model.",
    problem:
      "Stock price forecasting is a notoriously hard sequence modeling problem — a useful sandbox for learning recurrent architectures.",
    solution:
      "Built an LSTM-based model over historical price series, experimenting with windowing, normalization, and training regimes to forecast future prices.",
    technology: ["LSTM", "PyTorch", "Time Series", "Financial Data", "Sequence Modeling"],
    result:
      "A documented experiment on LSTM stock forecasting with honest discussion of the limits of price prediction.",
    source: "github.com/iamgalenc/LSTM-Stock-Prediction-Attempt",
    sourceLabel: "LAUNCH GITHUB REPOSITORY",
  },
  {
    id: "kmeans-spotify-clustering",
    name: "K-Means Spotify Clustering",
    category: "MACHINE LEARNING",
    year: "2024",
    description:
      "Unsupervised K-Means clustering of Spotify songs by audio features.",
    problem:
      "Understanding how songs group together by their audio characteristics without predefined labels.",
    solution:
      "Applied K-Means clustering to Spotify track features, analyzed cluster composition, and interpreted the resulting groups of similar tracks.",
    technology: ["K-Means", "scikit-learn", "Pandas", "Unsupervised Learning", "Audio Features"],
    result:
      "Interpretable clusters of songs with shared audio traits, useful for playlist discovery and exploration.",
    source: "github.com/iamgalenc/K-Means-Spotifty-Clustering",
    sourceLabel: "LAUNCH GITHUB REPOSITORY",
  },
  {
    id: "tokoscrapper",
    name: "tokoscrapper",
    category: "WEB SCRAPING & AUTOMATION",
    year: "2025",
    description:
      "Command-line tool to scrape product data from Tokopedia using Python, Selenium, BeautifulSoup, and Rich.",
    problem:
      "E-commerce product data (pricing, ratings, merchant location) is locked inside dynamic single-page apps that are hard to scrape reliably.",
    solution:
      "Built a CLI automation engine with Selenium for dynamic pages, BeautifulSoup for parsing, and a styled Rich terminal UI with progress bars and multiple export options.",
    technology: ["Python", "Selenium", "BeautifulSoup", "Rich CLI", "Data Export"],
    result:
      "A clean, reusable CLI scraper that exports structured product data for downstream analysis.",
    source: "github.com/iamgalenc/tokoscrapper",
    sourceLabel: "LAUNCH GITHUB REPOSITORY",
  },
  {
    id: "eloshapes-scrapper",
    name: "eloshapes-scrapper",
    category: "WEB SCRAPING & AUTOMATION",
    year: "2025",
    description:
      "Python scraper that collects gaming mouse ergonomic shape and dimension data from eloshapes.com.",
    problem:
      "Comparing mouse ergonomics requires structured geometric and weight data that is only scattered across product pages.",
    solution:
      "Automated extraction of shape dimensions, weights, and specs, storing the results in structured JSON for comparison and analysis.",
    technology: ["Python", "BeautifulSoup", "Requests", "JSON", "Data Collection"],
    result:
      "A structured database of gaming peripheral geometry for shape comparison and clustering experiments.",
    source: "github.com/iamgalenc/eloshapes-scrapper",
    sourceLabel: "LAUNCH GITHUB REPOSITORY",
  },
  {
    id: "nanomon",
    name: "nanomon",
    category: "HARDWARE & IOT",
    year: "2025",
    description:
      "OLED monitor for CPU, RAM, and network stats, powered by Python + Arduino.",
    problem:
      "Monitoring system workloads and network activity without sacrificing screen space on the main monitor.",
    solution:
      "Built a Python daemon that queries system metrics and serial-transmits binary frames to an Arduino driving an I2C OLED display.",
    technology: ["Python", "Arduino", "C++", "I2C OLED", "Serial", "psutil"],
    result:
      "A low-latency physical telemetry display for CPU, RAM, and network stats with minimal host overhead.",
    source: "github.com/iamgalenc/nanomon",
    sourceLabel: "LAUNCH GITHUB REPOSITORY",
  },
];
export const videoWorks: VideoWork[] = [
  {
    id: "pkwu-silkscreen-2021",
    title: "Dokumentasi Tugas PKWU — Teknik Menyablon",
    client: "SMAN 10 Malang",
    year: "2021",
    role: "Videographer & Editor",
    category: "School Documentation",
    description:
      "Documentation video for a school craft (PKWU) assignment covering the silkscreen printing process.",
    link: "https://www.youtube.com/watch?v=a7s50qWc7KU",
  },
  {
    id: "sintren-2021",
    title: "Karya Tari Kreasi 'SINTREN' + Behind The Scenes",
    client: "SMAN 10 Malang",
    year: "2021",
    role: "Videographer & Editor",
    category: "School Performance",
    description:
      "Creative dance performance film with behind-the-scenes coverage.",
    link: "https://www.youtube.com/watch?v=Ro9vCPSfdRs",
  },
  {
    id: "drama-tari-2022",
    title: "Drama Tari 'Merdeka Ataoe Mati'",
    client: "SMAN 10 Malang — Kelas XI MIPA 3",
    year: "2022",
    role: "Videographer & Editor",
    category: "School Performance",
    description:
      "Full documentation of the class dance-drama performance.",
    link: "https://www.youtube.com/watch?v=ZZczdbnbtcM",
  },
  {
    id: "sma-awards-podcast-2022",
    title: "SMA Awards Podcast 2022",
    client: "SMA Awards Jawa Pos",
    year: "2022",
    role: "Videographer & Editor",
    category: "Event Coverage",
    description:
      "Podcast session production for the SMA Awards 2022 event.",
    link: "https://drive.google.com/file/d/1rChO1DhcBUmX3sLGZjmJ9RsfaPOnJo3S/view?usp=sharing",
  },
  {
    id: "xtention-short-movie-2022",
    title: "Lomba Short Movie XTENTION 2022",
    client: "Sekolah Vokasi UGM",
    year: "2022",
    role: "Filmmaker & Editor",
    category: "Short Film",
    description:
      "Short film entry for the XTENTION 2022 competition organized by Sekolah Vokasi UGM.",
    link: "https://drive.google.com/file/d/16kRnTwQUpox61qwf7WG4eJs8r6JmdlfJ/view?usp=drive_link",
  },
  {
    id: "kasta-teaser-2023",
    title: "Teaser KASTA 2023",
    client: "Departemen Statistika Universitas Brawijaya",
    year: "2023",
    role: "Video Editor",
    category: "Event Teaser",
    description:
      "High-energy teaser building anticipation for the KASTA 2023 event.",
    link: "https://www.instagram.com/p/CzTH5nrr3tG/",
  },
  {
    id: "kasta-aftermovie-2023",
    title: "Aftermovie KASTA 2023",
    client: "Departemen Statistika Universitas Brawijaya",
    year: "2023",
    role: "Video Editor",
    category: "Event Aftermovie",
    description:
      "Recap aftermovie documenting the KASTA 2023 event atmosphere and highlights.",
    link: "https://www.instagram.com/p/C08iwPYL-y4/",
  },
  {
    id: "mku-proyek-2023",
    title: "Video Proyek MKU 'Penggunaan Bahasa Gaul'",
    client: "Mata Kuliah Umum, Universitas Brawijaya",
    year: "2023",
    role: "Videographer & Editor",
    category: "Academic Project",
    description:
      "Short educational video project on the use of slang language for a general course assignment.",
    link: "https://drive.google.com/file/d/1zSP0QxX3tn9N_WFo9X3v4-owlI-ebqB2/view?usp=drive_link",
  },
  {
    id: "uabt-cup-teaser-2024",
    title: "Teaser UABT Cup 2024",
    client: "UABT Universitas Brawijaya",
    year: "2024",
    role: "Video Editor",
    category: "Sports Event Teaser",
    description:
      "Promotional teaser for the UABT Cup 2024 badminton tournament.",
    link: "https://www.instagram.com/p/C6igjFPh_lz/",
  },
  {
    id: "sevmedia-its-me-2024",
    title: "Short Film 'In the end it's just me.'",
    client: "SEVMEDIA.ID",
    year: "2024",
    role: "Videographer & Editor",
    category: "Short Film",
    description:
      "Cinematic short film project for SEVMEDIA.ID.",
    link: "https://www.instagram.com/p/C6yuIAuSPFm/",
  },
  {
    id: "sevmedia-history-2024",
    title: "Short Film 'Doing small things that create history.'",
    client: "SEVMEDIA.ID",
    year: "2024",
    role: "Videographer & Editor",
    category: "Short Film",
    description:
      "Cinematic short film project for SEVMEDIA.ID.",
    link: "https://www.instagram.com/p/C9wTg1-S1ou/",
  },
  {
    id: "bbc-teaser-2024",
    title: "Teaser Brawijaya Badminton Challenge",
    client: "UABT Universitas Brawijaya",
    year: "2024",
    role: "Video Editor",
    category: "Sports Event Teaser",
    description:
      "Teaser for the Brawijaya Badminton Challenge event.",
    link: "https://www.instagram.com/p/C-kb5tuvWRK/",
  },
  {
    id: "genstat-twibbon-2024",
    title: "Twibbon GENSTAT 2024",
    client: "PK2D Departemen Statistika Universitas Brawijaya",
    year: "2024",
    role: "Motion Graphic Designer",
    category: "Motion Graphics",
    description:
      "Animated twibbon designed to build anticipation for GENSTAT 2024.",
    link: "https://www.instagram.com/p/C_kZL-hyLLS/",
  },
  {
    id: "genstat-pormaba-2024",
    title: "Video Pengenalan PORMABA GENSTAT 2024",
    client: "PK2D Departemen Statistika Universitas Brawijaya",
    year: "2024",
    role: "Video Editor",
    category: "Intro Video",
    description:
      "Introduction video for the PORMABA (freshman orientation) of GENSTAT 2024.",
    link: "https://www.instagram.com/p/C_usrTpSVgH/",
  },
  {
    id: "genstat-sambutan-2024",
    title: "Video Sambutan Ketua Himpunan Studio Statistika 2024",
    client: "PK2D Departemen Statistika Universitas Brawijaya",
    year: "2024",
    role: "Video Editor",
    category: "Event Media",
    description:
      "Welcome speech video from the head of Himpunan Studio Statistika for the 2024 cohort.",
    link: "https://www.instagram.com/p/C_sQ_b_yS4U/",
  },
  {
    id: "genstat-aftermovie-2024",
    title: "Aftermovie GENSTAT 2024",
    client: "PK2D Departemen Statistika Universitas Brawijaya",
    year: "2024",
    role: "Video Editor & Lead Documentation",
    category: "Event Aftermovie",
    description:
      "Official aftermovie capturing the multi-day GENSTAT 2024 event.",
    link: "https://www.instagram.com/p/DCquJsHyV35/",
  },
  {
    id: "sportfest-aftermovie-2024",
    title: "Aftermovie Pelepasan Kontingen MIPA Sportfest",
    client: "Departemen Statistika Universitas Brawijaya",
    year: "2024",
    role: "Video Editor",
    category: "Event Aftermovie",
    description:
      "Aftermovie covering the send-off of the statistics contingent for the MIPA Sportfest.",
    link: "https://drive.google.com/file/d/1tY8qiciryw_LjVnHqc53IBwM37xVeJd_/view?usp=drive_link",
  },
  {
    id: "selekda-recap-2024",
    title: "Recap Seleksi Daerah 2024",
    client: "Kementerian Ketenagakerjaan Republik Indonesia",
    year: "2024",
    role: "Video Editor",
    category: "Government Media",
    description:
      "Recap video for the 2024 regional selection event (Seleksi Daerah).",
    link: "https://drive.google.com/file/d/1yPg9A9dd-LrmUu9s1yZREHGD8YV9_OiK/view?usp=drive_link",
  },
  {
    id: "selekda-videotron-2024",
    title: "Videotron Seleksi Daerah 2024",
    client: "Kementerian Ketenagakerjaan Republik Indonesia",
    year: "2024",
    role: "Motion Graphic Designer",
    category: "Government Media",
    description:
      "Videotron screen content production for the 2024 regional selection event.",
    link: "https://drive.google.com/file/d/1s2ej3inxpJxotaw1AsTAwO2Mempz6q5i/view?usp=drive_link",
  },
  {
    id: "kkn-kiduldalem-2025",
    title: "Videografis KKN Kelurahan Cantik 2025 — Kidul Dalem",
    client: "KKN Kelurahan Kidul Dalem",
    year: "2025",
    role: "Videographer & Editor",
    category: "Documentation Video",
    description:
      "Videographic documentation of the KKN Kelurahan Cantik program in Kelurahan Kidul Dalem.",
    link: "https://drive.google.com/file/d/1oNcrsQpCd7QU5bFXSY4goZgicHJ48mbo/view?usp=sharing",
  },
  {
    id: "tiktok-natasha-kg-2025",
    title: "TikTok Content — Natasha Skin Clinic Kelapa Gading",
    client: "Natasha Skin Clinic (Oct–Dec)",
    year: "2025",
    role: "Content Creator & Editor",
    category: "Social Media Content",
    description:
      "Short-form TikTok content production for Natasha Skin Clinic Kelapa Gading.",
    link: "https://www.tiktok.com/@natashaskinclinickg",
  },
  {
    id: "tiktok-naavagreen-2025",
    title: "TikTok Content — Naavagreen Skincare",
    client: "Naavagreen Skincare (Nov–Jan)",
    year: "2025 – 2026",
    role: "Content Creator & Editor",
    category: "Social Media Content",
    description:
      "Short-form TikTok content for Naavagreen Skincare. Assets transferred to the client, so public links are not available.",
  },
  {
    id: "tiktok-natasha-semarang-2026",
    title: "TikTok Content — Natasha Skin Clinic Semarang Rejosari",
    client: "Natasha Skin Clinic Semarang",
    year: "2026",
    role: "Content Creator & Editor",
    category: "Social Media Content",
    description:
      "Short-form TikTok content production for Natasha Skin Clinic Semarang Rejosari.",
    link: "https://www.tiktok.com/@natasharejosari",
  },
  {
    id: "tiktok-omg-2026",
    title: "TikTok Content — OMG Skincare + OMG Makeup",
    client: "OMG Skincare & OMG Makeup (Feb–Apr)",
    year: "2026",
    role: "Content Creator & Editor",
    category: "Social Media Content",
    description:
      "Short-form TikTok content for OMG Skincare and OMG Makeup. Assets transferred to the client, so public links are not available.",
  },
  {
    id: "videografis-malang-2026",
    title: "Videografis Kabupaten Malang",
    client: "Pemerintah Kabupaten Malang",
    year: "2026",
    role: "Video Editor",
    category: "Government Media",
    description:
      "Videographic and infographic content for Kabupaten Malang.",
    link: "https://drive.google.com/drive/folders/1vzv7Zk0MbKVPhh0YNFh3Q1xneOHdW8s5?usp=drive_link",
  },
  {
    id: "geospasial-tutorial-2026",
    title: "Tutorial Penggunaan Website Geospasial Kabupaten Malang",
    client: "Diskominfo Kabupaten Malang",
    year: "2026",
    role: "Video Editor",
    category: "Government Media",
    description:
      "Tutorial video on using the Kabupaten Malang geospatial website, produced during the Diskominfo internship.",
    link: "https://drive.google.com/file/d/1ZFkOj41pyqRsTqRdY_GN3jnKSFPs8tjx/view?usp=drive_link",
  },
];

export const skills = {
  "NATURAL LANGUAGE PROCESSING": [
    "BERT (Language Model)",
    "Sentiment Analysis",
    "Topic Modeling",
    "Retrieval-Augmented Generation (RAG)",
    "Natural Language Processing (NLP)",
    "Large Language Models (LLM)",
    "LangChain",
    "Prompt Engineering",
    "Generative AI",
    "Google Gemini",
    "Groq",
  ],
  "DATA SCIENCE & MACHINE LEARNING": [
    "Python (Programming Language)",
    "NumPy",
    "Pandas",
    "Scikit-Learn",
    "PyTorch",
    "XGBoost",
    "LightGBM",
    "CatBoost",
    "Optuna",
    "Machine Learning Algorithms",
    "Deep Learning",
    "YOLO",
    "Machine Learning",
    "Data Science",
    "Data Analytics",
    "Data Wrangling",
    "Data Cleaning",
    "Statistics",
    "R (Programming Language)",
    "Artificial Intelligence (AI)",
    "Geospatial Data",
  ],
  "WEB DEVELOPMENT & DATA APPS": [
    "Web Development",
    "Streamlit",
    "Data Pipelines",
    "Git & GitHub",
  ],
  "DATABASES & DATA WAREHOUSING": [
    "SQL",
    "MySQL",
    "Data Warehousing",
    "Data Engineering",
    "Google Looker",
    "Dimensional Modeling",
    "ETL",
  ],
  "WEB SCRAPING & AUTOMATION": [
    "Selenium",
    "BeautifulSoup",
    "Requests",
    "Rich CLI",
    "Automation Scripts",
  ],
  "HARDWARE & EMBEDDED": [
    "Arduino",
    "I2C OLED",
    "Serial Protocols",
    "Linux",
    "Computer Hardware",
    "Telemetry Displays",
  ],
  "CREATIVE & VIDEO EDITING": [
    "Adobe Premiere Pro",
    "After Effects",
    "Adobe Photoshop",
    "CapCut",
    "Video Editing",
    "Videography",
    "Digital Photography",
    "Event Photography",
    "Sports Photography",
    "Event Videography",
    "Sports Videography",
    "Motion Graphics",
    "Graphic Design",
    "Event Branding",
    "Journalism",
    "Public Relations",
    "Decoration",
  ],
  "LEADERSHIP & ORGANIZATION": [
    "Team Leadership",
    "Team Coordination",
    "Project Coordination",
    "Project Management",
    "Teamwork",
    "Problem Solving",
    "Creative Problem Solving",
    "Public Speaking",
    "Teaching",
    "Surveyor",
    "Guide",
  ],
};
export const experience = [
  {
    date: "Jun 2026 – Jul 2026",
    role: "Intern — Data & NLP",
    organization: "Diskominfo Kabupaten Malang",
    detail:
      "Contributed to data-driven initiatives focused on Data Statistik Sektoral Daerah and information management. Supported collection, processing, validation, and analysis of sectoral statistical data, and contributed to the development of a news monitoring and sentiment analysis project (Geo Text Mining) applying data science and ML to generate insights from public information.",
  },
  {
    date: "Mar 2026 – Jun 2026",
    role: "Data Warehousing Teaching Assistant",
    organization: "Universitas Brawijaya",
    detail:
      "Assisted in delivering course materials on data warehousing — dimensional modeling, ETL processes, data integration, OLTP/OLAP systems, and data warehouse architecture. Guided students through SQL queries, data warehouse design, and implementation tasks, and evaluated assignments and projects.",
  },
  {
    date: "Mar 2026 – Jun 2026",
    role: "Data Science & Generative AI Trainee",
    organization: "Celerates School (CAMP Batch 4, MBKM)",
    detail:
      "Selected for a competitive digital talent acceleration program (CAMP Batch 4) under the MBKM initiative by the Ministry of Education, Culture, Research, and Technology. Completed intensive training and hands-on project development, including RunThing.",
  },
  {
    date: "Jun 2025 – Jul 2025",
    role: "Coordinator of UMKM Survey Team — KKN Desa Cantik Kidul Dalem",
    organization: "Badan Pusat Statistik (BPS)",
    detail:
      "Led a field survey initiative collecting and analyzing data on local UMKM for the KKN Desa Cantik program. Coordinated a team of surveyors, ensured data quality through validation and cleaning, and processed survey results to generate insights on business conditions and growth opportunities.",
  },
  {
    date: "Oct 2024 – Present",
    role: "Freelance Video Editor",
    organization: "Self-Employed",
    detail:
      "Edited promotional videos, event aftermovies, and trending content tailored for platforms like Instagram and TikTok. Delivered projects under tight deadlines while ensuring high-quality output and consistent brand aesthetics.",
  },
  {
    date: "Aug 2024 – Dec 2024",
    role: "Basics of Computer Systems Teaching Assistant",
    organization: "Universitas Brawijaya",
    detail:
      "Assisted in delivering course materials on fundamental computer system concepts — hardware, operating systems, and basic system architecture. Supported students in practical sessions and helped with grading and feedback.",
  },
  {
    date: "Aug 2021 – Dec 2022",
    role: "Photographer & Videographer — Marketing & Communications Team",
    organization: "SMAN 10 Malang",
    detail:
      "Produced photo and video content to support school marketing and communication initiatives, planned and executed visual campaigns, documented events, and managed editing and post-production to maintain consistent quality and brand alignment.",
  },
  {
    date: "Aug 2021 – Dec 2022",
    role: "Photography Club President",
    organization: "SMAN 10 Malang",
    detail:
      "Led the photography club by organizing training sessions, workshops, and school event coverage. Mentored juniors in photography techniques such as composition, lighting, and editing while managing club activities.",
  },
];






export const certifications: Certification[] = [
  { name: "RevoU Mini Course Data Analytics", issuer: "RevoU", year: "2023" },
  { name: "Introduction to Python", issuer: "Sololearn", year: "2023" },
  { name: "Python Fundamental for Data Science", issuer: "DQLab", year: "2024" },
  { name: "Data Wrangling Python", issuer: "DQLab", year: "2024" },
  { name: "Fundamental SQL Using SELECT Statement", issuer: "DQLab", year: "2024" },
  { name: "Populasi dan Sampel", issuer: "DQLab", year: "2024" },
  { name: "Building Machine Learning from Scratch", issuer: "Pacmann", year: "2025" },
];

export const awards: Award[] = [
  {
    title: "Outstanding Team",
    event: "SINEC 2025",
    year: "2025",
  },
  {
    title: "Most Innovative",
    event: "SINEC 2025",
    year: "2025",
  },
];

export const monitorStats = {
  projects: String(projects.length).padStart(2, "0"),
  languages: "08",
  videos: String(videoWorks.length).padStart(2, "0"),
  certifications: String(certifications.length).padStart(2, "0"),
  awards: "02",
  gpaProgress: "Undergrad",
  currentTask: "FINE-TUNING BERT & BUILDING BIKE COMPUTER",
  progress: 88,
};

export const fileSystem = [
  { name: "Projects", type: "folder", app: "projects" },
  { name: "Videos & Media", type: "folder", app: "videos" },
  { name: "Experience", type: "folder", app: "experience" },
  { name: "Skills & Tech", type: "folder", app: "skills" },
  { name: "About Me", type: "file", app: "about" },
  { name: "Terminal CLI", type: "file", app: "terminal" },
  { name: "Welcome Tour", type: "file", app: "welcome" },
];
