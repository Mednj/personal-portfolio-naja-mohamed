import type { Cue } from "./guard";

/** The film from the repository (app/static/video/explainer.mp4): its length, its scenes and its captions, in seconds. */
export const jobFilm = {
  length: 58.6,
  chapters: [
    [0, "Le retard", "Too late"],
    [6.4, "Job Watcher", "Job Watcher"],
    [11.7, "La recherche", "The search"],
    [21.2, "Jour et nuit", "Day and night"],
    [28.2, "L’alerte", "The alert"],
    [40.2, "Le tri", "The sorting"],
    [48.7, "En premier", "First in line"],
  ] satisfies Cue[],
  lines: [
    [0, "Une bonne offre est publiée.", "A good job goes online."],
    [2.4, "Quand vous la voyez, la file est déjà longue.", "By the time you see it, the line is already long."],
    [6.6, "Avec Job Watcher, vous arrivez tôt.", "Job Watcher gets you there early."],
    [8.9, "Il cherche à votre place.", "It does the looking, so you don’t have to."],
    [11.9, "Dites-lui une fois ce que vous voulez : le métier, le lieu, le contrat.", "Tell it once what you want: the job, the place, the contract."],
    [16.4, "Il fait le tour des grands sites d’emploi et des pages carrière des grandes entreprises.", "It goes round the big job boards, and the career sites of large companies."],
    [21.6, "La plupart, environ toutes les minutes.", "Most of them, about every minute."],
    [25.2, "La nuit et le week-end aussi.", "Nights and weekends included."],
    [28.6, "Une nouvelle offre apparaît.", "A new offer appears."],
    [30.2, "De la découverte à votre téléphone : environ deux secondes.", "From finding it to your phone: about two seconds."],
    [35.1, "Un geste ouvre l’offre, et vous postulez tant qu’elle est fraîche.", "One tap opens the offer, and you apply while it is still fresh."],
    [40.5, "La même offre sur deux sites ? Une alerte, pas deux.", "The same job on two sites? One alert, not two."],
    [45.1, "Et toutes vos candidatures restent dans une seule liste.", "And every application stays in one list."],
    [49.1, "Cette fois, vous êtes là tôt.", "So this time, you are there early."],
    [53.3, "Postulez en premier.", "Be first to apply."],
  ] satisfies Cue[],
  fr: { label: "Le film de JobWatcher", time: "59 s", intro: "JobWatcher en 59 secondes. Voix en anglais, sous-titres français ici. Offres inventées, durées habituelles." },
  en: { label: "The JobWatcher film", time: "59 s", intro: "JobWatcher in 59 seconds. Invented offers, typical times." },
};
