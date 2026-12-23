export type Language = "fr" | "en";

export const cvHref = "/Mohamed-NAJA-CV.pdf";
export const email = "contact@mohamednaja.com";
export const linkedin = "https://linkedin.com/in/mohamed-naja";
export const github = "https://github.com/Mednj";
// Web3Forms public access key for the contact form (designed to be public). Empty = form opens the visitor's mail app instead.
export const contactFormKey = "d6ba4a26-d1e7-484c-bd04-c8ef1866f211";
export const phone = { label: "+33 7 45 50 11 92", href: "tel:+33745501192" };

export const navItems = {
  en: [
    { label: "Profile", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Work", href: "#projects" },
    { label: "Expertise", href: "#skills" },
    { label: "Education", href: "#education" },
    { label: "Contact", href: "#contact" },
  ],
  fr: [
    { label: "Profil", href: "#about" },
    { label: "Expérience", href: "#experience" },
    { label: "Projets", href: "#projects" },
    { label: "Expertise", href: "#skills" },
    { label: "Formation", href: "#education" },
    { label: "Contact", href: "#contact" },
  ],
};

/*
 * Copy convention: wrap a word in *asterisks* to set it in the italic serif accent.
 */
export const portfolio = {
  en: {
    metaTitle: "Mohamed NAJA | Software Engineer",
    metaDescription:
      "Mohamed NAJA, software engineer in Lyon, France. Java, Spring Boot, Kafka and cloud-native delivery, with production experience on international banking and payment systems.",
    ui: {
      menu: "Menu",
      close: "Close",
      localTime: "Lyon",
      scroll: "Scroll",
      index: "Index",
      theme: "Theme",
      backToTop: "Back to top",
      downloadCv: "Download CV",
      downloadingCv: "Downloading the CV",
      downloadedCv: "Downloaded",
      sendMessage: "Send a message",
      copyEmail: "Copy email address",
      copied: "Copied",
      illustration: "Illustration",
      incidentCaption: "Actual screenshots of the live demo (offline demo mode), December 2026. Select a view; click to enlarge.",
      watcherCaption: "Actual screenshot of an empty local instance (October 2026). Click to open the full capture.",
      readme: "README: setup, architecture and limits",
      engineering: "Engineering notes",
      stack: "Stack",
      status: "Status",
      architecture: "Architecture",
      year: "Year",
      role: "Role",
      client: "Client",
      region: "Region",
      employer: "Employer",
      clientAssignment: "Client assignment",
      viewCertificate: "Verify",
      inProgress: "In progress",
      allRights: "All rights reserved.",
      builtWith: "Designed and built in Lyon.",
    },
    hero: {
      role: "Software Engineer",
      flaps: ["BACKEND", "PAYMENTS", "KAFKA", "CLOUD", "MCP + AI"],
      nextFlap: "Show the next word",
      projectsLabel: "See my projects",
      focus: "Cloud & Distributed Systems",
      status: "Based in Lyon, France",
      statement:
        "I build the *quiet* infrastructure behind payments: Java services, Kafka pipelines and transaction systems that have to work every time.",
      stats: [
        ["02", "Years in production banking"],
        ["04", "International bank programmes"],
        ["05", "Countries delivered for"],
      ],
    },
    about: {
      index: "01",
      eyebrow: "Profile",
      title: "Software engineering grounded in *production*.",
      lead:
        "At HPS, the company behind the PowerCARD payment platform, I worked on critical payment systems for international banks: Java and Spring Boot services, Kafka pipelines, API integrations and production incident analysis.",
      paragraphs: [
        "I care about the parts of a system that only show up when things go wrong: traceability, contracts between services, safe migrations and the ability to explain exactly what happened to a transaction.",
        "I am completing an M2 MIAGE at Polytech Lyon, and I run my own self-hosted projects end to end, from deployment to monitoring and recovery. I use AI tools in my daily work, always with code review, tests and validation.",
      ],
      facts: [
        ["Focus", "Cloud & distributed software systems"],
        ["Domain", "Payments, fintech & banking"],
        ["Languages", "French, English, Arabic"],
        ["Based in", "Lyon, France"],
      ],
    },
    experienceIntro: {
      index: "02",
      eyebrow: "Experience",
      title: "Four banks, five countries, *one* standard: correct transactions.",
      intro:
        "Client programmes delivered while employed at HPS across the UK, South Africa, Hungary and Austria, where reliability, traceability and transaction correctness matter.",
      employer: {
        role: "Software Engineer",
        company: "HPS — Hightech Payment Systems",
        period: "Aug 2024 – Aug 2026",
        place: "Casablanca, Morocco",
        note: "Publisher of the PowerCARD platform. The programmes below are client assignments delivered as an HPS engineer, not direct employment with those banks.",
      },
    },
    experience: [
      {
        client: "HSBC UK",
        metrics: [["3,000", "transactions per second"], ["5,000", "concurrent users"]] as [string, string][],
        logos: ["hsbc"],
        region: "United Kingdom",
        title: "Real-time transaction pipeline",
        period: "Banking monitoring and production stabilization",
        bullets: [
          "Published Visa and PowerCARD transactions to a real-time bank monitoring system.",
          "Implemented Spring Cloud Stream producers secured with SASL/Kerberos, plus Python scripts for technical automation and data analysis.",
          "Delivered transaction flows to monitoring consumers and supported incident investigation and stabilization.",
        ],
        tags: ["Kafka", "Spring Cloud Stream", "Kerberos", "PowerCARD", "Visa"],
      },
      {
        client: "Thales / ABSA",
        metrics: [["2M", "accounts"], ["9", "services migrated"], ["2", "APIs"], ["29", "transaction types"]] as [string, string][],
        logos: ["thales", "absa"],
        region: "South Africa",
        title: "PowerCARD V4 migration",
        period: "Core banking modernization and certification",
        bullets: [
          "Modernized legacy Oracle PL/SQL and C components during the PowerCARD V4 migration.",
          "Contributed Java 17 / Spring Boot microservices, REST and gRPC/Protobuf integrations, Kafka flows and Kubernetes/Helm delivery.",
          "Migrated components validated through functional and non-regression testing and Visa/Mastercard certification campaigns.",
        ],
        tags: ["Java 17", "Spring Boot", "gRPC", "Kubernetes", "Helm"],
      },
      {
        client: "Erste Bank",
        metrics: [] as [string, string][],
        logos: ["erste"],
        region: "Hungary · Austria",
        title: "Event-driven PowerCARD integration",
        period: "CDC, Kafka, testing and production readiness",
        bullets: [
          "Made PowerCARD change events available to downstream banking consumers.",
          "Integrated CDC events with Kafka/Avro and connected business consumers.",
          "Prepared event-based integrations for production through functional and non-regression validation.",
        ],
        tags: ["CDC", "Kafka", "Avro", "Oracle", "Testing"],
      },
      {
        client: "FirstRand Bank",
        metrics: [] as [string, string][],
        logos: ["fnb"],
        region: "South Africa",
        title: "FLEET fuel card system",
        period: "On-site production support and transaction control",
        bullets: [
          "Enforced fuel-card pre-authorization rules: spending limits, fuel types and vehicle parameters.",
          "Contributed to the Java 8 → 17 migration on JBoss.",
          "Provided on-site production support in South Africa.",
        ],
        tags: ["Java", "Rules engine", "Payments", "Production support", "Migration"],
      },
    ],
    skillsIntro: {
      index: "04",
      eyebrow: "Expertise",
      title: "A backend toolkit for systems that *cannot* go down.",
      search: {
        label: "Search a technology",
        placeholder: "Kafka, Java, Docker…",
        clear: "Clear and close the search",
        usedIn: "Used in",
        listed: "Part of the everyday toolkit, highlighted below.",
        none: "Nothing on this site matches that search.",
      },
    },
    educationIntro: {
      index: "05",
      eyebrow: "Education",
      title: "Computer science foundations, backed by *cloud* certifications.",
      certTitle: "Certifications",
    },
    projects: {
      index: "03",
      eyebrow: "Projects",
      title: "Personal systems, built and *operated* end to end.",
      intro:
        "Projects where I own everything: architecture, code, deployment, observability and what happens when something breaks.",
      projectTitle: "AI Incident & Log Investigation Platform",
      kicker: "Distributed systems · Observability",
      description:
        "A distributed platform that ingests production logs, validates Avro events through Schema Registry, groups failures into incidents and gives developers an AI-ready workspace for diagnosis.",
      liveDemoLabel: "Live demo",
      liveDemoUrl: "https://incident-platform-ai.vercel.app/",
      repoLabel: "Source code",
      repoUrl: "https://github.com/Mednj/incident-platform-AI",
      status: "MVP · runnable locally · live demo",
      stack: ["Java 17", "Spring Boot", "Kafka", "Avro", "Schema Registry", "PostgreSQL", "Angular", "Docker", "Kubernetes"],
      metrics: [
        ["6", "Spring Boot services"],
        ["6", "Avro Kafka contracts"],
        ["4", "Demo surfaces"],
      ],
      highlights: [
        "Event-driven microservices with Kafka topics for log ingestion, normalization, incident creation and analysis events.",
        "Confluent Schema Registry and Avro-generated Java classes keep producers and consumers contract-driven.",
        "Deterministic incident grouping using fingerprints built from service, environment, severity, exception class, stack hash and message pattern.",
        "PostgreSQL persistence with status workflow, comments, assignments, timeline and AI analysis history.",
        "Docker Compose demo stack plus Kubernetes manifests for deployment readiness.",
      ],
      note: "The local AI analysis uses a deterministic provider for demos; the service is designed around a pluggable external LLM adapter.",
    },
    contact: {
      index: "06",
      eyebrow: "Contact",
      title: "Let's talk *systems*.",
      paragraph:
        "Java services, Kafka integrations, cloud-native delivery or production reliability. If it moves money or data and has to be right, I'd like to hear about it.",
      emailButton: "Write to me",
      form: {
        intro: "Send a message",
        name: "Name",
        email: "Email",
        message: "Message",
        messagePlaceholder: "A role, a project or a question.",
        send: "Send message",
        sending: "Sending…",
        sentShort: "Sent",
        clear: "Hold to clear",
        clearConfirm: "Press again to clear",
        cleared: "The form is empty again.",
        sent: "Thanks, your message is on its way. I'll reply by email.",
        error: "Something went wrong. Please email me directly.",
        orDirect: "Or write directly",
      },
      labels: { email: "Email", linkedin: "LinkedIn", github: "GitHub", phone: "Phone", location: "Location" },
    },
    footer: "Software Engineer · Cloud & Distributed Systems",
  },
  fr: {
    metaTitle: "Mohamed NAJA | Ingénieur Logiciel",
    metaDescription:
      "Mohamed NAJA, ingénieur logiciel à Lyon. Java, Spring Boot, Kafka et livraison cloud-native, avec une expérience production sur des systèmes bancaires et de paiement internationaux.",
    ui: {
      menu: "Menu",
      close: "Fermer",
      localTime: "Lyon",
      scroll: "Défiler",
      index: "Index",
      theme: "Thème",
      backToTop: "Haut de page",
      downloadCv: "Télécharger le CV",
      downloadingCv: "Téléchargement du CV",
      downloadedCv: "Téléchargé",
      sendMessage: "Envoyer un message",
      copyEmail: "Copier l’adresse email",
      copied: "Copié",
      illustration: "Illustration",
      incidentCaption: "Captures réelles de la démo en ligne (mode démo hors ligne), décembre 2026. Choisir une vue ; cliquer pour agrandir.",
      watcherCaption: "Capture réelle d’une instance locale vide (octobre 2026). Cliquer pour ouvrir la capture complète.",
      readme: "README : installation, architecture et limites",
      engineering: "Notes d’ingénierie",
      stack: "Stack",
      status: "Statut",
      architecture: "Architecture",
      year: "Année",
      role: "Rôle",
      client: "Client",
      region: "Pays",
      employer: "Employeur",
      clientAssignment: "Mission client",
      viewCertificate: "Vérifier",
      inProgress: "En cours",
      allRights: "Tous droits réservés.",
      builtWith: "Conçu et développé à Lyon.",
    },
    hero: {
      role: "Ingénieur Logiciel",
      flaps: ["BACKEND", "PAIEMENTS", "KAFKA", "CLOUD", "MCP + IA"],
      nextFlap: "Afficher le mot suivant",
      projectsLabel: "Voir mes projets",
      focus: "Cloud & Systèmes Distribués",
      status: "Basé à Lyon, France",
      statement:
        "Je construis l’infrastructure *discrète* derrière les paiements : services Java, pipelines Kafka et systèmes transactionnels qui doivent fonctionner à chaque fois.",
      stats: [
        ["02", "Ans en production bancaire"],
        ["04", "Programmes bancaires internationaux"],
        ["05", "Pays livrés"],
      ],
    },
    about: {
      index: "01",
      eyebrow: "Profil",
      title: "Une pratique du logiciel ancrée dans la *production*.",
      lead:
        "Chez HPS, éditeur de la plateforme de paiement PowerCARD, j’ai travaillé sur des systèmes de paiement critiques pour des banques internationales : services Java et Spring Boot, pipelines Kafka, intégrations API et analyse d’incidents de production.",
      paragraphs: [
        "Je m’intéresse aux parties d’un système qui n’apparaissent que lorsque quelque chose casse : traçabilité, contrats entre services, migrations sûres et capacité à expliquer précisément ce qui est arrivé à une transaction.",
        "Je termine un M2 MIAGE à Polytech Lyon et j’exploite mes propres projets auto-hébergés de bout en bout, du déploiement au monitoring et à la restauration. J’utilise des outils d’IA au quotidien, toujours avec revue de code, tests et validation.",
      ],
      facts: [
        ["Spécialité", "Logiciel cloud et systèmes distribués"],
        ["Domaine", "Paiements, fintech et banque"],
        ["Langues", "Français, anglais, arabe"],
        ["Basé à", "Lyon, France"],
      ],
    },
    experienceIntro: {
      index: "02",
      eyebrow: "Expérience",
      title: "Quatre banques, cinq pays, *une* exigence : des transactions justes.",
      intro:
        "Programmes clients réalisés chez HPS au Royaume-Uni, en Afrique du Sud, en Hongrie et en Autriche, où la fiabilité, la traçabilité et la justesse des transactions sont essentielles.",
      employer: {
        role: "Ingénieur Logiciel",
        company: "HPS — Hightech Payment Systems",
        period: "Août 2024 – Août 2026",
        place: "Casablanca, Maroc",
        note: "Éditeur de la plateforme PowerCARD. Les programmes ci-dessous sont des missions clients réalisées en tant qu’ingénieur HPS, et non des emplois directs auprès de ces banques.",
      },
    },
    experience: [
      {
        client: "HSBC UK",
        metrics: [["3 000", "transactions par seconde"], ["5 000", "utilisateurs simultanés"]] as [string, string][],
        logos: ["hsbc"],
        region: "Royaume-Uni",
        title: "Pipeline de transactions temps réel",
        period: "Monitoring bancaire et stabilisation production",
        bullets: [
          "Publication des transactions Visa et PowerCARD vers le monitoring bancaire en temps réel.",
          "Producteurs Spring Cloud Stream sécurisés par SASL/Kerberos et scripts Python pour l’automatisation technique et l’analyse de données.",
          "Flux transactionnels livrés aux consommateurs de monitoring, avec investigation et stabilisation des incidents.",
        ],
        tags: ["Kafka", "Spring Cloud Stream", "Kerberos", "PowerCARD", "Visa"],
      },
      {
        client: "Thales / ABSA",
        metrics: [["2 M", "comptes"], ["9", "services migrés"], ["2", "API"], ["29", "types de transactions"]] as [string, string][],
        logos: ["thales", "absa"],
        region: "Afrique du Sud",
        title: "Migration PowerCARD V4",
        period: "Modernisation core banking et certification",
        bullets: [
          "Modernisation de composants Oracle PL/SQL et C dans la migration PowerCARD V4.",
          "Microservices Java 17 / Spring Boot, intégrations REST et gRPC/Protobuf, flux Kafka et livraison Kubernetes/Helm.",
          "Composants migrés validés par la recette, les tests de non-régression et les campagnes de certification Visa/Mastercard.",
        ],
        tags: ["Java 17", "Spring Boot", "gRPC", "Kubernetes", "Helm"],
      },
      {
        client: "Erste Bank",
        metrics: [] as [string, string][],
        logos: ["erste"],
        region: "Hongrie · Autriche",
        title: "Intégration PowerCARD événementielle",
        period: "CDC, Kafka, tests et préparation production",
        bullets: [
          "Mise à disposition des événements de changement PowerCARD pour les consommateurs bancaires.",
          "Intégration CDC vers Kafka/Avro et raccordement des consommateurs métier.",
          "Intégrations événementielles préparées pour la production par les validations fonctionnelles et de non-régression.",
        ],
        tags: ["CDC", "Kafka", "Avro", "Oracle", "Tests"],
      },
      {
        client: "FirstRand Bank",
        metrics: [] as [string, string][],
        logos: ["fnb"],
        region: "Afrique du Sud",
        title: "Système FLEET de cartes carburant",
        period: "Support production sur site et contrôle transactionnel",
        bullets: [
          "Contrôle des pré-autorisations des cartes carburant : plafonds, types de carburant et paramètres véhicule.",
          "Participation à la migration Java 8 → 17 sur JBoss.",
          "Support production sur site en Afrique du Sud.",
        ],
        tags: ["Java", "Moteur de règles", "Paiements", "Support production", "Migration"],
      },
    ],
    skillsIntro: {
      index: "04",
      eyebrow: "Expertise",
      title: "Une boîte à outils backend pour des systèmes qui ne *peuvent* pas tomber.",
      search: {
        label: "Chercher une technologie",
        placeholder: "Kafka, Java, Docker…",
        clear: "Effacer et fermer la recherche",
        usedIn: "Utilisé dans",
        listed: "Fait partie de la boîte à outils, en évidence ci-dessous.",
        none: "Rien sur ce site ne correspond à cette recherche.",
      },
    },
    educationIntro: {
      index: "05",
      eyebrow: "Formation",
      title: "Des bases solides en informatique, complétées par des certifications *cloud*.",
      certTitle: "Certifications",
    },
    projects: {
      index: "03",
      eyebrow: "Projets",
      title: "Des systèmes personnels, conçus et *exploités* de bout en bout.",
      intro:
        "Des projets dont je porte tout : architecture, code, déploiement, observabilité et ce qui se passe quand quelque chose casse.",
      projectTitle: "Plateforme d’investigation d’incidents et de logs",
      kicker: "Systèmes distribués · Observabilité",
      description:
        "Une plateforme distribuée qui ingère des logs de production, valide les événements Avro via Schema Registry, regroupe les erreurs en incidents et offre aux développeurs un espace d’investigation assisté par IA.",
      liveDemoLabel: "Démo en ligne",
      liveDemoUrl: "https://incident-platform-ai.vercel.app/",
      repoLabel: "Code source",
      repoUrl: "https://github.com/Mednj/incident-platform-AI",
      status: "MVP · exécutable en local · démo en ligne",
      stack: ["Java 17", "Spring Boot", "Kafka", "Avro", "Schema Registry", "PostgreSQL", "Angular", "Docker", "Kubernetes"],
      metrics: [
        ["6", "Services Spring Boot"],
        ["6", "Contrats Kafka Avro"],
        ["4", "Surfaces de démo"],
      ],
      highlights: [
        "Microservices événementiels avec des topics Kafka pour l’ingestion, la normalisation, la création d’incidents et les événements d’analyse.",
        "Confluent Schema Registry et classes Java générées depuis Avro pour fiabiliser les contrats producteurs/consommateurs.",
        "Regroupement déterministe des incidents par empreinte : service, environnement, sévérité, exception, hash de stack et motif du message.",
        "Persistance PostgreSQL avec workflow de statut, commentaires, assignations, timeline et historique des analyses.",
        "Stack de démonstration Docker Compose et manifests Kubernetes pour la préparation au déploiement.",
      ],
      note: "En local, l’analyse utilise un provider déterministe pour la démo ; le service est conçu pour brancher un LLM externe.",
    },
    contact: {
      index: "06",
      eyebrow: "Contact",
      title: "Parlons *systèmes*.",
      paragraph:
        "Services Java, intégrations Kafka, livraison cloud-native ou fiabilité en production. Si cela fait circuler de l’argent ou des données et que ça doit être juste, j’aimerais en entendre parler.",
      emailButton: "M’écrire",
      form: {
        intro: "Envoyer un message",
        name: "Nom",
        email: "Email",
        message: "Message",
        messagePlaceholder: "Un poste, un projet ou une question.",
        send: "Envoyer",
        sending: "Envoi…",
        sentShort: "Envoyé",
        clear: "Maintenir pour effacer",
        clearConfirm: "Appuyer encore pour effacer",
        cleared: "Le formulaire est de nouveau vide.",
        sent: "Merci, votre message est bien parti. Je vous réponds par email.",
        error: "Une erreur est survenue. Écrivez-moi directement par email.",
        orDirect: "Ou écrivez directement",
      },
      labels: { email: "Email", linkedin: "LinkedIn", github: "GitHub", phone: "Téléphone", location: "Localisation" },
    },
    footer: "Ingénieur Logiciel · Cloud & Systèmes Distribués",
  },
};

export const skills = [
  {
    group: "Backend",
    items: ["Java 17", "Spring Boot", "Spring Cloud Stream", "REST", "gRPC", "Protobuf", "Liquibase"],
  },
  {
    group: "Streaming & Data",
    items: ["Kafka", "Avro", "PostgreSQL", "Oracle", "SQL"],
  },
  {
    group: "Cloud & Delivery",
    items: ["Docker", "Kubernetes", "OpenShift", "Helm", "Jenkins", "CI/CD", "Git", "Bitbucket"],
  },
  {
    group: "Quality & Practices",
    items: [
      "JUnit",
      "Non-regression testing",
      "SonarQube",
      "Performance analysis",
      "Observability",
      "Technical documentation",
      "Scrum",
      "Jira",
    ],
  },
  {
    group: "Automation & Operations",
    items: ["Python", "FastAPI", "Scheduled workers", "REST integrations", "Health checks", "Telegram alerts"],
  },
  {
    group: "Frontend",
    items: ["Angular", "TypeScript"],
  },
];

export const jobWatcherStack = ["Python", "FastAPI", "SQLite", "MCP", "OAuth 2.1", "Claude", "Docker Compose", "Cloudflare", "GitHub Actions", "Telegram"];
export const dealWatcherStack = ["Python", "FastAPI", "SQLite", "Docker Compose", "GitHub Actions", "Playwright", "Telegram"];

export const education = {
  en: [
    {
      title: "M2 MIAGE",
      school: "Polytech Lyon",
      logo: "polytech",
      period: "2026–2027",
    },
    {
      title: "Engineering Degree in Computer Science and Networks",
      school: "EMSI",
      logo: "emsi",
      period: "2020–2024",
    },
    {
      title: "CPGE Maths Physique",
      school: "Classe prépa Marrakech",
      logo: "cpge",
      period: "2017–2020",
    },
  ],
  fr: [
    {
      title: "M2 MIAGE",
      school: "Polytech Lyon",
      logo: "polytech",
      period: "2026–2027",
    },
    {
      title: "Diplôme d'ingénieur en informatique et réseaux",
      school: "EMSI",
      logo: "emsi",
      period: "2020–2024",
    },
    {
      title: "CPGE Maths Physique",
      school: "Classe prépa Marrakech",
      logo: "cpge",
      period: "2017–2020",
    },
  ],
};

export const certifications = [
  {
    title: "DevOps, Cloud, and Agile Foundations",
    issuer: "IBM via Coursera",
    url: "https://www.coursera.org/account/accomplishments/specialization/EJ4SSDQ52BAE?utm_source=link&utm_medium=certificate&utm_content=cert_image&utm_campaign=sharing_cta&utm_product=s12n",
    tags: ["DevOps", "Cloud", "Agile"],
  },
  {
    title: "Building Scalable Java Microservices with Spring Boot and Spring Cloud",
    issuer: "Google Cloud via Coursera",
    url: "https://www.coursera.org/account/accomplishments/verify/XUUXL4A4S5XV?utm_source=link&utm_medium=certificate&utm_content=cert_image&utm_campaign=sharing_cta&utm_product=course",
    tags: ["Java", "Spring Boot", "Spring Cloud"],
  },
  {
    title: "Advanced React",
    issuer: "Meta via Coursera",
    url: "https://www.coursera.org/account/accomplishments/verify/PHHUKLQKNG8Z",
    tags: ["React", "Frontend", "Components"],
  },
  {
    title: "Entrepreneurial and Social Skills",
    issuer: "Honoris",
    url: "https://certificate.bcdiploma.com/check/82148F819432E0891D68CD0DE933F421DE0D848E41CC22143CC38B94992278D2RStkNUtKbk1oVVJtSDB0SGNYNm9TSmVnWkRCeWlTQjNPcnpkRG5ubk1aUUhaYXBX",
    tags: ["Entrepreneurship", "Communication", "Leadership"],
  },
];


export const awsLearning = {
  en: {
    title: "AWS Solutions Architect – Associate (SAA)",
    status: "Certification preparation in progress",
    description: "Building a structured foundation in AWS architecture: identity and access, networking, compute, storage, availability, and cost-aware design. This learning complements hands-on delivery with Docker, Kubernetes, Helm, and CI/CD.",
    tags: ["AWS architecture", "Security", "Networking", "Resilience", "Cost awareness"],
  },
  fr: {
    title: "AWS Solutions Architect – Associate (SAA)",
    status: "Préparation à la certification en cours",
    description: "Approfondissement des fondamentaux de l'architecture AWS : identités et accès, réseau, calcul, stockage, disponibilité et maîtrise des coûts. Ce parcours complète la pratique de Docker, Kubernetes, Helm et des pipelines CI/CD.",
    tags: ["Architecture AWS", "Sécurité", "Réseau", "Résilience", "Coûts"],
  },
};

export const dealWatcher = {
  en: {
    eyebrow: "Automation & self-hosting",
    title: "PS5 Deals Watcher",
    description: "A self-hosted service that watches physical PS5 game offers against personal budgets and sends relevant matches to Telegram. Built around scheduled workers, persistent state, and an operational dashboard.",
    highlights: [
      "Per-game budgets, source selection, schedules, and delivery or pickup preferences.",
      "FastAPI dashboard and SQLite persistence with private watches for each account.",
      "Persistent notification outbox with deduplication and delivery retries.",
      "Independent monitoring for service health, worker heartbeats, and source failures.",
      "Docker Compose deployment and GitHub Actions CI/CD on a self-hosted runner.",
    ],
    note: "Marketplace coverage varies by source; browser-based checks remain experimental. The repository documents these limits and the backup and recovery procedures.",
    repoLabel: "Explore the source",
    flow: ["Scheduled checks", "Budget matching", "Persistent outbox", "Telegram alerts"],
  },
  fr: {
    eyebrow: "Automatisation & auto-hébergement",
    title: "PS5 Deals Watcher",
    description: "Un service auto-hébergé qui surveille les offres de jeux PS5 physiques selon des budgets personnalisés et envoie les résultats pertinents sur Telegram. Une application conçue autour de workers planifiés, d'un état persistant et d'un tableau de bord opérationnel.",
    highlights: [
      "Budgets par jeu, choix des sources, horaires et préférences de livraison ou retrait.",
      "Tableau de bord FastAPI et persistance SQLite avec des suivis privés par compte.",
      "File de notifications persistante avec déduplication et nouvelles tentatives d'envoi.",
      "Monitoring indépendant : santé des services, activité du worker et erreurs des sources.",
      "Déploiement Docker Compose et CI/CD GitHub Actions sur un runner auto-hébergé.",
    ],
    note: "La couverture dépend des sources ; les vérifications par navigateur restent expérimentales. Le dépôt documente ces limites ainsi que les procédures de sauvegarde et de restauration.",
    repoLabel: "Explorer le code source",
    flow: ["Vérifications planifiées", "Filtrage par budget", "File persistante", "Alertes Telegram"],
  },
};

export const cloudPractice = {
  en: [
    {title: "Professional delivery", description: "Kubernetes and Helm delivery on banking assignments at HPS, with functional validation and production support."},
    {title: "Personal projects", description: "Docker Compose and GitHub Actions delivery on a self-hosted runner for PS5 Deals Watcher, with health checks and backup procedures."},
    {title: "AWS learning", description: "Solutions Architect – Associate preparation in progress. Focus: access control, networking, availability and cost-aware architecture."},
  ],
  fr: [
    {title: "Pratique professionnelle", description: "Livraison Kubernetes et Helm sur des missions bancaires chez HPS, avec validation fonctionnelle et support production."},
    {title: "Projets personnels", description: "Docker Compose et GitHub Actions sur un runner auto-hébergé pour PS5 Deals Watcher, avec health checks et procédures de sauvegarde."},
    {title: "Apprentissage AWS", description: "Préparation Solutions Architect – Associate en cours : contrôle des accès, réseau, disponibilité et architecture attentive aux coûts."},
  ],
};
export const jobWatcher = {
  en: {
    eyebrow: "Job search automation & reliability",
    description: "A self-hosted job monitoring platform that brings selected French job sources into one dashboard, delivers matching opportunities through each user's Telegram bot, and lets Claude answer questions about them through a remote MCP endpoint.",
    highlights: [
      "Private accounts with individual searches, job history and Telegram settings.",
      "Multi-source searches filtered by keywords, location, contract and experience preferences.",
      "Durable alert queue with delivery retries and discovery-to-delivery timing.",
      "Application tracking with statuses, dates, notes and change history.",
      "Per-source health reporting that distinguishes unavailable sources from empty results.",
      "Remote MCP endpoint at /mcp: Claude on the web or a phone answers \"today's DevOps offers\" or \"is the app healthy?\" through six read-only tools.",
      "OAuth 2.1 sign-in with the Job Watcher account (dynamic client registration, PKCE, rotating refresh tokens); each user sees only their own data.",
    ],
    note: "Source coverage depends on result limits and availability. JobTeaser uses an experimental browser adapter; some integrations remain unavailable placeholders.",
    repoLabel: "Explore the source",
    liveLabel: "Open the live app",
    mcpLabel: "MCP server source",
    architectureTitle: "Architecture: devices, Claude, Cloudflare and the home server",
    architectureCaption: "Docker Compose on an Ubuntu VM at home, published by Cloudflare. Claude reaches /mcp with an OAuth token; the MCP layer calls the REST API as the signed-in user. Click to enlarge.",
    screensNote: "Current interface · demo data · December 2026",
    exploded: {
      title: "What's inside JobWatcher",
      intro: "You only see one screen, but there are six layers. Scroll to take it apart.",
      outro: "Back together: six layers, one screen.",
      layers: [
        {short: "Dashboard", name: "Dashboard", text: "The part people see: matching offers, saved searches, application tracking and the health of every source."},
        {short: "Telegram", name: "Telegram alerts", text: "Each match goes straight to the user's own bot. Applied, Not relevant and Block company buttons write back to the account."},
        {short: "MCP", name: "MCP server for Claude", text: "Claude answers questions about the offers through six read-only tools, signed in with OAuth 2.1."},
        {short: "API", name: "FastAPI application", text: "One worker per job board scans, matches and removes duplicates, then feeds a queue that retries failed deliveries."},
        {short: "SQLite", name: "SQLite database", text: "Offers, searches, accounts and the log of every source check, backed up and integrity-checked before each deployment."},
        {short: "Server", name: "Home server", text: "Docker Compose runs the app and a dedicated Chromium for JobTeaser. Cloudflare publishes it over HTTPS."},
      ],
    },
    telegram: {
      kicker: "Dashboard ↔ Telegram",
      title: "The app finds it, your phone acts on it.",
      intro: "The dashboard and each user's own Telegram bot share the same account and the same job history, so whatever you do on one shows up on the other.",
      steps: [
        {title: "Match", text: "The scanner checks each saved search on its own interval, drops duplicates seen on other boards and scores the match."},
        {title: "Alert", text: "A new match goes into a durable queue and is sent right away: title, company, place, contract, publication time, source and match quality, with a View & apply link. Priority companies are pinned."},
        {title: "Act from the chat", text: "Applied, Not relevant and Block company buttons write back to the account. The offer moves to My applications or out of the feed, and the buttons turn into a confirmation."},
      ],
      phones: ["Dashboard on a phone", "Alerts in Telegram", "Marked as applied"],
      phoneNote: "Actual Telegram screenshots",
    },
    deploy: {
      kicker: "Deployment & testing",
      title: "From a merge to production in about four minutes.",
      intro: "Everything runs on GitHub Actions and the home server that also hosts production. Merging the pull request into dev is the only manual step.",
      steps: [
        {title: "Pull request into dev", text: "A GitHub-hosted runner lints with Ruff, runs the pytest suite in parallel with Playwright UI tests in Chromium, and builds both Docker images."},
        {title: "Merge into dev", text: "At the same time, the self-hosted runner on the server builds the real image and boots it with no network and no ports, checks it answers, then deletes it."},
        {title: "Automatic promotion", text: "When both are green, test, pre-prod and main move to that exact commit in one push. If either fails, nothing moves."},
        {title: "Deploy on main", text: "Back up SQLite and check its integrity, tag rollback images, rebuild with Docker Compose and wait until both containers are healthy."},
      ],
      caption: "CI/CD fast path, from the job-watcher repository documentation. Blue: GitHub cloud runner. Orange: home server. Click to enlarge.",
      docsLabel: "Read the CI/CD write-up",
    },
  },
  fr: {
    eyebrow: "Automatisation de la recherche d'emploi & fiabilité",
    description: "Une plateforme auto-hébergée de veille d'offres d'emploi en France, qui centralise plusieurs sources dans un tableau de bord, transmet les opportunités pertinentes via le bot Telegram de chaque utilisateur et permet à Claude d'y répondre grâce à un endpoint MCP distant.",
    highlights: [
      "Comptes privés avec recherches, historique des offres et paramètres Telegram individuels.",
      "Recherches multisources filtrées par mots-clés, lieu, contrat et expérience.",
      "File d'alertes persistante avec nouvelles tentatives et mesure du délai entre découverte et livraison.",
      "Suivi des candidatures avec statuts, dates, notes et historique des modifications.",
      "Suivi de santé par source distinguant une source indisponible d'une recherche sans résultat.",
      "Endpoint MCP distant sur /mcp : depuis le web ou un téléphone, Claude répond à « les offres DevOps du jour » ou « l'application va-t-elle bien ? » via six outils en lecture seule.",
      "Connexion OAuth 2.1 avec le compte Job Watcher (enregistrement dynamique du client, PKCE, jetons de rafraîchissement renouvelés) ; chaque utilisateur ne voit que ses propres données.",
    ],
    note: "La couverture dépend des limites de résultats et de la disponibilité des sources. JobTeaser utilise un adaptateur navigateur expérimental ; certaines intégrations restent indisponibles.",
    repoLabel: "Explorer le code source",
    liveLabel: "Ouvrir l'application",
    mcpLabel: "Code du serveur MCP",
    architectureTitle: "Architecture : appareils, Claude, Cloudflare et serveur maison",
    architectureCaption: "Docker Compose sur une VM Ubuntu à domicile, publiée par Cloudflare. Claude atteint /mcp avec un jeton OAuth ; la couche MCP appelle l'API REST au nom de l'utilisateur connecté. Cliquer pour agrandir.",
    screensNote: "Interface actuelle · données de démonstration · décembre 2026",
    exploded: {
      title: "Sous le capot de JobWatcher",
      intro: "On ne voit qu'un écran, mais il y a six couches. Faites défiler pour le démonter.",
      outro: "Tout est remonté : six couches, un seul écran.",
      layers: [
        {short: "Interface", name: "Tableau de bord", text: "La partie visible : offres pertinentes, recherches enregistrées, suivi des candidatures et santé de chaque source."},
        {short: "Telegram", name: "Alertes Telegram", text: "Chaque offre pertinente part aussitôt vers le bot de l'utilisateur. Les boutons Applied, Not relevant et Block company mettent à jour le compte."},
        {short: "MCP", name: "Serveur MCP pour Claude", text: "Claude répond aux questions sur les offres via six outils en lecture seule, avec une connexion OAuth 2.1."},
        {short: "API", name: "Application FastAPI", text: "Un worker par site d'emploi scanne, compare et écarte les doublons, puis alimente une file qui relance les envois échoués."},
        {short: "SQLite", name: "Base SQLite", text: "Offres, recherches, comptes et journal de chaque vérification, sauvegardés et contrôlés avant chaque déploiement."},
        {short: "Serveur", name: "Serveur maison", text: "Docker Compose fait tourner l'application et un Chromium dédié à JobTeaser. Cloudflare la publie en HTTPS."},
      ],
    },
    telegram: {
      kicker: "Tableau de bord ↔ Telegram",
      title: "L'application trouve, le téléphone agit.",
      intro: "Le tableau de bord et le bot Telegram de chaque utilisateur partagent le même compte et le même historique d'offres : ce qui est fait d'un côté apparaît de l'autre.",
      steps: [
        {title: "Correspondance", text: "Le scanner vérifie chaque recherche enregistrée à son propre rythme, écarte les doublons vus sur d'autres sites et évalue la pertinence."},
        {title: "Alerte", text: "Une nouvelle offre entre dans une file persistante et part aussitôt : intitulé, entreprise, lieu, contrat, date de publication, source et niveau de correspondance, avec un lien « View & apply ». Les entreprises prioritaires sont épinglées."},
        {title: "Agir depuis la conversation", text: "Les boutons Applied, Not relevant et Block company mettent à jour le compte. L'offre passe dans « Mes candidatures » ou sort du flux, et les boutons laissent place à une confirmation."},
      ],
      phones: ["Tableau de bord sur téléphone", "Alertes Telegram", "Marquée comme postulée"],
      phoneNote: "Captures Telegram réelles",
    },
    deploy: {
      kicker: "Déploiement & tests",
      title: "D'un merge à la production en quatre minutes environ.",
      intro: "Tout passe par GitHub Actions et par le serveur maison qui héberge aussi la production. Fusionner la pull request dans dev est la seule étape manuelle.",
      steps: [
        {title: "Pull request vers dev", text: "Un runner hébergé par GitHub lance Ruff, la suite pytest en parallèle avec les tests d'interface Playwright sous Chromium, et construit les deux images Docker."},
        {title: "Merge dans dev", text: "En parallèle, le runner auto-hébergé sur le serveur construit l'image réelle, la démarre sans réseau ni port, vérifie qu'elle répond puis la supprime."},
        {title: "Promotion automatique", text: "Si les deux sont au vert, test, pre-prod et main passent sur ce même commit en un seul push. Si l'un échoue, rien ne bouge."},
        {title: "Déploiement sur main", text: "Sauvegarde de SQLite avec contrôle d'intégrité, images de rollback étiquetées, reconstruction Docker Compose et attente que les deux conteneurs soient sains."},
      ],
      caption: "Chemin rapide CI/CD, tiré de la documentation du dépôt job-watcher. Bleu : runner cloud GitHub. Orange : serveur maison. Cliquer pour agrandir.",
      docsLabel: "Lire la documentation CI/CD",
    },
  },
};
