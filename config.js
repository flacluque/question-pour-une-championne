// Réglages du site (voir README.md).
// La clé "anon" est faite pour être publique : la sécurité vient des règles du fichier supabase/schema.sql.
window.QUIZ_CONFIG = {
  supabaseUrl: "https://plysqkysxzfzysjggxtp.supabase.co",
  supabaseAnonKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBseXNxa3lzeHpmenlzamdneHRwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU3MDY4MzAsImV4cCI6MjExMTI4MjgzMH0.njpVEWxp09P8HjqbmTy3RMxXUHBXmZd6a-sJ2zC0vTQ",

  // Les joueurs du site.
  // - name : affiché sur l'écran de connexion et dans les bulles
  // - head : la tête détourée (PNG transparent dans img/)
  // - email : le compte admin créé dans Supabase > Authentication > Users ("" = pas encore d'espace admin)
  //   Le code d'accès est le mot de passe de ce compte. Chacun ne voit et ne modifie que ses quiz.
  // - id : le "User UID" de ce compte dans Supabase, pour afficher sa tête sur ses quiz
  // - lines : les phrases que dit sa tête quand on clique dessus sur l'accueil
  // - good / bad : ce que dit sa tête quand on répond juste / faux à un de ses quiz
  people: [
    {
      name: "Flav", head: "img/lui.png", email: "admin@question-pour-une-championne.fr", id: "dd22ed40-8aea-4207-9fae-94225c83249b",
      lines: [
        "Prête la peste ?",
        "Gnegnegne je suis le plus fort",
        "On va voir si tu m'écoutes quand je parle",
        "Tié un monstroooo",
        "Allez le sang c'est quand tu veux",
      ],
      good: ["Tié un tigre"],
      bad: ["Oh, tarpin déçu"],
    },
    {
      name: "Clara", head: "img/elle.png", email: "clara@question-pour-une-championne.fr", id: "74595754-3bb9-4e2a-b242-a00e39c2a682",
      lines: [
        "Gnegnegne je suis la plus forte",
        "Prêt fdp ?",
        "Je suis une pute je perds.",
        "Allez c'est quand tu veux",
      ],
      good: ["Bravo fdp !"],
      bad: ["Ok."],
    },
  ],
  // Les chats qui se baladent sur le site. "secret" : le message qui s'affiche après 5 clics sur le chat.
  // "sound" : son(s) du miaou (un au hasard si plusieurs) ; sans "sound", c'est le miaou commun. "pitch" : plus aigu (> 1) ou plus grave (< 1).
  pets: [
    { name: "Blanche", head: "img/blanche.png", pitch: 1, sound: ["sounds/blanche-1.m4a", "sounds/blanche-2.m4a"], secret: "Je suis la reine Blanche, prosterne toi" },
    { name: "Seven", head: "img/seven.png", pitch: 0.9, secret: "Elles sont où mes croquettes bordel ?" },
  ],
};
