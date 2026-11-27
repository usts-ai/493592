export const stats = [
  { id: 1, label: "Apprenants actifs", value: 2847, suffix: "", trend: "+12%", color: "#66BB6A" },
  { id: 2, label: "Modules publiés", value: 48, suffix: "", trend: "+5", color: "#87CEFA" },
  { id: 3, label: "Taux de réussite", value: 87, suffix: "%", trend: "+3%", color: "#FFD700" },
  { id: 4, label: "Attestations délivrées", value: 1923, suffix: "", trend: "+28%", color: "#66BB6A" },
];

export const modules = [
  {
    id: 1,
    title: "Introduction au développement durable",
    category: "Environnement",
    duration: "45 min",
    progress: 100,
    learners: 842,
    lang: ["FR", "EN", "ES"],
    image: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&q=80",
    type: "Vidéo + Quiz",
  },
  {
    id: 2,
    title: "Sécurité au travail : les fondamentaux",
    category: "Sécurité",
    duration: "30 min",
    progress: 72,
    learners: 1205,
    lang: ["FR", "EN"],
    image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800&q=80",
    type: "Texte + Ressources",
  },
  {
    id: 3,
    title: "Communication interculturelle",
    category: "Soft skills",
    duration: "60 min",
    progress: 45,
    learners: 634,
    lang: ["FR", "EN", "DE"],
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80",
    type: "Vidéo + Quiz",
  },
  {
    id: 4,
    title: "RGPD et protection des données",
    category: "Conformité",
    duration: "35 min",
    progress: 90,
    learners: 1560,
    lang: ["FR", "EN"],
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&q=80",
    type: "Quiz + Attestation",
  },
  {
    id: 5,
    title: "Prise de parole en public",
    category: "Soft skills",
    duration: "50 min",
    progress: 28,
    learners: 421,
    lang: ["FR"],
    image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800&q=80",
    type: "Vidéo + Texte",
  },
  {
    id: 6,
    title: "Gestion de projet agile",
    category: "Management",
    duration: "75 min",
    progress: 55,
    learners: 789,
    lang: ["FR", "EN"],
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80",
    type: "Modules complets",
  },
];

export const weeklyActivity = [
  { jour: "Lun", inscriptions: 42, completions: 28, quiz: 35 },
  { jour: "Mar", inscriptions: 58, completions: 41, quiz: 48 },
  { jour: "Mer", inscriptions: 75, completions: 52, quiz: 61 },
  { jour: "Jeu", inscriptions: 63, completions: 47, quiz: 55 },
  { jour: "Ven", inscriptions: 89, completions: 68, quiz: 72 },
  { jour: "Sam", inscriptions: 34, completions: 22, quiz: 18 },
  { jour: "Dim", inscriptions: 21, completions: 15, quiz: 12 },
];

export const categoryDistribution = [
  { name: "Environnement", value: 18, color: "#66BB6A" },
  { name: "Sécurité", value: 22, color: "#87CEFA" },
  { name: "Soft skills", value: 28, color: "#FFD700" },
  { name: "Conformité", value: 15, color: "#4FC3F7" },
  { name: "Management", value: 17, color: "#81C784" },
];

export const recentActivity = [
  {
    id: 1,
    user: "Marie Dupont",
    action: "a obtenu l'attestation",
    target: "RGPD et protection des données",
    time: "Il y a 5 min",
    avatar: "MD",
  },
  {
    id: 2,
    user: "Jean Martin",
    action: "a terminé le quiz",
    target: "Sécurité au travail",
    time: "Il y a 12 min",
    avatar: "JM",
  },
  {
    id: 3,
    user: "Sophie Bernard",
    action: "s'est inscrite au module",
    target: "Communication interculturelle",
    time: "Il y a 28 min",
    avatar: "SB",
  },
  {
    id: 4,
    user: "Lucas Petit",
    action: "a téléchargé les ressources",
    target: "Gestion de projet agile",
    time: "Il y a 1 h",
    avatar: "LP",
  },
  {
    id: 5,
    user: "Emma Rousseau",
    action: "a démarré le parcours",
    target: "Introduction au développement durable",
    time: "Il y a 2 h",
    avatar: "ER",
  },
];

export const languages = [
  { code: "FR", label: "Français", active: true },
  { code: "EN", label: "English", active: false },
  { code: "ES", label: "Español", active: false },
  { code: "DE", label: "Deutsch", active: false },
];

export const navLinks = [
  { id: "vue", label: "Vue d'ensemble" },
  { id: "modules", label: "Modules" },
  { id: "apprenants", label: "Apprenants" },
  { id: "stats", label: "Statistiques" },
  { id: "attestations", label: "Attestations" },
];
