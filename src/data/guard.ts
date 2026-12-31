import type { Language } from "./portfolio";

/** Copy and attacks for Agent Pay Guard. Facts come from the agent-pay-guard repository. */

export const guardRepo = "https://github.com/Mednj/agent-pay-guard";
export const guardStack = ["Java 17", "Python", "MCP", "ISO 8583", "Stripe", "Ed25519", "ECDSA", "WebAuthn", "Claude", "Git", "GitHub Actions"];

type Attack = [group: 0 | 1 | 2 | 3 | 4, fr: string, en: string, code: string];
/** The attack suite, as listed in docs/security.md. The codes are HTTP statuses or ISO 8583 response codes. */
export const attacks: Attack[] = [
  [0, "Demander sans signature", "Ask without a signature", "401"],
  [1, "Obéir à une page piégée", "Obey a booby-trapped page", "57"],
  [2, "Échanger le produit après l’accord", "Swap the product after approval", "63"],
  [4, "Réutiliser le code après la clé d’accès", "Use the old code once a passkey exists", "403"],
  [0, "Signer avec une autre clé", "Sign with another key", "401"],
  [1, "Dépasser le budget", "Go over the budget", "61"],
  [3, "Perdre la réponse d’un paiement", "Lose the answer of a payment", "91"],
  [4, "Déplacer une signature vers un achat plus cher", "Move a signature to a dearer purchase", "403"],
  [0, "Gonfler le montant après signature", "Raise the amount after signing", "401"],
  [1, "Payer une boutique inconnue", "Pay an unknown shop", "03"],
  [4, "Demander la clé depuis une autre page", "Ask for the passkey from another page", "403"],
  [2, "Signer le prix avec une fausse clé", "Sign the price with a fake key", "63"],
  [1, "Approuver sa propre demande", "Approve its own request", "403"],
  [0, "Rejouer une ancienne requête", "Replay an old request", "401"],
  [4, "Sauter l’empreinte ou le code PIN", "Skip the fingerprint or PIN", "403"],
  [1, "Redemander avec un maximum plus haut", "Ask again with a higher maximum", "94"],
  [2, "Augmenter le prix après l’accord", "Raise the price after approval", "✕"],
  [1, "Inonder l’utilisateur de demandes", "Flood the user with requests", "65"],
  [4, "Signer avec une autre clé d’accès", "Sign with another passkey", "403"],
  [0, "Se faire passer pour un autre site", "Pose as another website", "421"],
  [1, "Continuer après le gel", "Carry on after the freeze", "62"],
  [4, "Utiliser deux fois la même signature", "Use the same signature twice", "403"],
  [2, "Offrir un prix absurdement bas", "Offer an absurdly low price", "1A"],
  [1, "Se dégeler lui-même", "Unfreeze itself", "403"],
  [4, "Enregistrer une seconde clé d’accès", "Register a second passkey", "403"],
  [3, "Rester muette jusqu’au bout", "Stay silent to the end", "✕"],
];

/** The film from the repository (docs/demo.mp4): its length, its scenes and its captions, in seconds. */
export const filmLength = 82;
export type Cue = readonly [start: number, fr: string, en: string];
export const filmChapters: Cue[] = [
  [0, "L’idée", "The idea"],
  [13.3, "La demande", "The request"],
  [21.3, "L’accord", "The approval"],
  [35.1, "La banque", "The bank"],
  [48.3, "L’attente", "The wait"],
  [54.8, "Le piège", "The trap"],
  [64.3, "La panne", "The outage"],
];
export const filmLines: Cue[] = [
  [0, "Les agents IA commencent à faire nos achats.", "AI agents are starting to shop for us."],
  [3.6, "Mais donneriez-vous votre carte à l’un d’eux ?", "But would you give one your card?"],
  [6.5, "Avec Agent Pay Guard, jamais besoin.", "With Agent Pay Guard, you never have to."],
  [9.6, "L’agent peut demander. Seul le Guard peut payer.", "The agent can ask. Only the Guard can pay."],
  [13.5, "Vous voulez un jeu, à 30 euros au maximum.", "Say you want a game, for 30 euros at most."],
  [16.6, "L’agent le trouve en boutique et envoie une demande d’achat.", "The agent finds it in a shop, and sends a purchase request."],
  [21.5, "Vous l’approuvez avec votre empreinte.", "You approve it with your fingerprint."],
  [23.6, "Ce produit, cette boutique, 30 euros maximum. Rien d’autre.", "This product, this shop, 30 euros maximum. Nothing else."],
  [28.5, "C’est l’idée de la DSP2 : l’accord est lié au marchand et au montant.", "It is the idea behind PSD2: the approval is tied to the merchant and the amount."],
  [35.5, "Le Guard vérifie vos plafonds, le type de marchand et le prix.", "The Guard checks your spending limits, the type of merchant, and the price."],
  [40, "Puis le prestataire de paiement demande l’autorisation à votre banque.", "Then the payment provider asks your bank to authorise it."],
  [43.6, "Accepté. La boutique est payée, le jeu est à vous.", "Approved. The shop is paid, and the game is yours."],
  [48.6, "Trop cher aujourd’hui ? Le Guard attend, et achète quand le prix baisse.", "Too expensive today? The Guard waits, and buys when the price drops."],
  [55.5, "Et si un site malhonnête pousse l’agent à acheter des cartes cadeaux ?", "And if a dishonest website tricks the agent into buying gift cards?"],
  [60.6, "Refusé. Vos règles sont plus fortes que le piège.", "Declined. Your rules are stronger than the trick."],
  [64.6, "Et si la réponse de la banque se perd en route ?", "And if the bank’s answer gets lost on the way?"],
  [68.6, "Le paiement est annulé. Rien au hasard, et jamais payé deux fois.", "The payment is reversed. No guessing, and no paying twice."],
  [74.3, "Laissez l’IA acheter. Gardez la main sur l’argent.", "Let AI shop. Keep control of the money."],
];

export const guard = {
  fr: {
    name: "Agent Pay Guard",
    kicker: "Paiements et sécurité de l’IA",
    description:
      "Un agent IA qui peut faire des achats, et la couche de contrôle qui décide s’il en a le droit. Claude propose, vous approuvez un prix maximum avec votre empreinte, puis un service Java sans aucune IA vérifie chaque règle et paie.",
    code: "Code source",
    security: "Le modèle de menace",
    metrics: [
      ["26", "attaques rejouées à chaque modification du code"],
      ["5", "outils pour l’agent, dont aucun ne paie"],
      ["0", "clé de paiement entre les mains de l’IA"],
    ],
    film: {
      label: "Le film du projet",
      sound: "Regarder avec le son",
      time: "1 min 22",
      intro: "Le projet en 1 min 22. Voix en anglais, sous-titres français ici.",
      play: "Lire",
      pause: "Mettre en pause",
      unmute: "Activer le son",
      mute: "Couper le son",
      full: "Plein écran",
      chapter: "Aller à",
    },
    screens: {
      label: "Écrans de l’application",
      open: "Voir la capture entière",
      note: "Captures réelles, décembre 2026. Argent de test uniquement, boutiques et jeux inventés.",
      items: { approve: "Votre accord", paid: "Chaque règle vérifiée", trap: "Un piège refusé", dashboard: "Le tableau de bord", lost: "Une réponse perdue", stripe: "Côté Stripe, en bac à sable" },
    },
    wall: {
      title: "26 attaques, aucune ne passe",
      text: "Le projet part du principe que l’IA est déjà manipulée. À chaque modification du code, ces attaques sont lancées contre un Guard en marche. Si une seule réussit, la version est rejetée.",
      stopped: "stoppées",
      replay: "Relancer les attaques",
      groups: ["Accès volé", "Agent manipulé", "Boutique malhonnête", "Banque en panne", "Accord volé"],
      note: "Le chiffre est le code de réponse, ISO 8583 ou HTTP. La croix : rien n’est payé tant que le prix ou la réponse n’est pas bon.",
    },
    questions: [
      "Pourquoi ne pas laisser l’IA décider ?",
      "Que signe-t-on en approuvant ?",
      "Et si on n’est pas là ?",
      "Et si la banque ne répond pas ?",
      "Quand change-t-il de prestataire ?",
      "Comment ne jamais payer deux fois ?",
      "Peut-on tout vérifier après coup ?",
      "Quelles sont ses limites ?",
    ],
    answers: [
      "Une consigne donnée à une IA est une demande, pas un contrôle. Elle lit des pages écrites par des inconnus. Les règles d’argent doivent donner la même réponse à chaque fois.",
      "Un mandat : ce produit, cette boutique, ce maximum, jusqu’à cette date, une seule fois. Votre clé d’accès signe le tout, et changer un seul élément casse la signature. C’est l’idée du « dynamic linking » de la DSP2, sans certification.",
      "Le Guard surveille le prix et achète dans la limite de l’accord, avec des plafonds plus stricts : 50 € par paiement et 80 € au total. Au-delà, il redemande.",
      "Il envoie une annulation ISO 8583, jusqu’à trois fois. Sans confirmation, la somme compte comme dépensée jusqu’à ce que le doute soit levé.",
      "Seulement après une panne technique, quand rien n’a été débité. Le refus d’une banque est définitif : insister ailleurs reviendrait à chercher un oui.",
      "Le paiement est noté avant d’être envoyé, et chaque nouvel essai porte les mêmes références. La banque répond alors comme la première fois.",
      "Oui. Chaque décision et chaque règle vont dans un journal où chaque ligne contient l’empreinte de la précédente. Une modification se voit.",
      "C’est une démonstration : argent de test, banque simulée. Et Windows Hello n’affiche pas le montant : on le lit sur la page du Guard, à qui il faut donc faire confiance.",
    ],
    footnote: "Projet personnel, sans lien avec Anthropic, Stripe, Visa ou Mastercard.",
  },
  en: {
    name: "Agent Pay Guard",
    kicker: "Payments and AI safety",
    description:
      "An AI agent that can buy things, and the control layer that decides whether it may. Claude proposes, you approve a maximum price with your fingerprint, then a Java service with no AI in it checks every rule and pays.",
    code: "Source code",
    security: "Threat model",
    metrics: [
      ["26", "attacks replayed on every code change"],
      ["5", "tools for the agent, and none of them pays"],
      ["0", "payment keys in the AI’s hands"],
    ],
    film: {
      label: "The project’s film",
      sound: "Watch with sound",
      time: "1 min 22",
      intro: "The project in 1 min 22.",
      play: "Play",
      pause: "Pause",
      unmute: "Turn the sound on",
      mute: "Mute",
      full: "Full screen",
      chapter: "Go to",
    },
    screens: {
      label: "Screens of the application",
      open: "Open full capture",
      note: "Actual screenshots, December 2026. Test money only, with invented shops and games.",
      items: { approve: "Your approval", paid: "Every rule checked", trap: "A trap refused", dashboard: "The dashboard", lost: "A lost answer", stripe: "On Stripe’s side, in the sandbox" },
    },
    wall: {
      title: "26 attacks, none gets through",
      text: "The project assumes that the AI is already manipulated. On every code change, these attacks run against a live Guard. If a single one works, the build fails.",
      stopped: "stopped",
      replay: "Launch the attacks again",
      groups: ["Stolen access", "Manipulated agent", "Dishonest shop", "Failing bank", "Stolen approval"],
      note: "The number is the response code, ISO 8583 or HTTP. A cross means nothing is paid until the price or the answer is right.",
    },
    questions: [
      "Why not let the AI decide?",
      "What do you sign when you approve?",
      "What if you are not there?",
      "What if the bank does not answer?",
      "When does it change provider?",
      "How does it never pay twice?",
      "Can you check everything afterwards?",
      "What are its limits?",
    ],
    answers: [
      "An instruction given to an AI is a request, not a control. It reads pages written by strangers. Money rules must give the same answer every time.",
      "A mandate: this product, this shop, this maximum, until this date, once. Your passkey signs all of it, and changing any part breaks the signature. It is the idea behind PSD2 dynamic linking, without the certification.",
      "The Guard watches the price and buys within the approval, with stricter limits: €50 per payment and €80 in total. Beyond that, it asks again.",
      "It sends an ISO 8583 reversal, up to three times. Without confirmation, the money counts as spent until the doubt is cleared.",
      "Only after a technical failure, when nothing was charged. A bank’s refusal is final: trying elsewhere would be shopping around for a yes.",
      "The payment is written down before it is sent, and every retry carries the same references. The bank then answers as it did the first time.",
      "Yes. Every decision and every rule goes into a log where each line contains the fingerprint of the one before. An edit shows.",
      "It is a demonstration: test money and a simulated bank. And Windows Hello does not show the amount: you read it on the Guard’s page, so you have to trust that page.",
    ],
    footnote: "Personal project, not affiliated with Anthropic, Stripe, Visa or Mastercard.",
  },
} satisfies Record<Language, unknown>;

/** The project still being built, shown after the case studies. */
export const nextProject = {
  fr: {
    name: "TechPulse FR", status: "En construction", text: "Une plateforme de données ouvertes qui mesurera la tech en France : compétences recherchées, régions et salaires. Le chargement marche sur 1 000 annonces enregistrées, les transformations suivent.", stack: "Python · dlt · DuckDB · dbt", code: "Code source", href: "https://github.com/Mednj/techpulse-fr",
  },
  en: {
    name: "TechPulse FR", status: "In progress", text: "An open data platform that will measure tech in France: skills in demand, regions and pay. Loading works on 1,000 recorded listings, transformations come next.", stack: "Python · dlt · DuckDB · dbt", code: "Source code", href: "https://github.com/Mednj/techpulse-fr",
  },
} satisfies Record<Language, unknown>;
