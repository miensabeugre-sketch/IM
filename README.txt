/mon-super-chat
│
├── /assets             <-- Logos, icônes PWA, sons
├── /css
│   ├── style.css       <-- Variables globales et login
│   ├── chat.css        <-- Design spécifique au chat
│   └── admin.css       <-- Design du panel admin
│
├── /js
│   ├── config.js       <-- Initialisation Appwrite
│   ├── auth.js         <-- Inscription / Connexion
│   ├── chat.js         <-- Realtime et messages
│   ├── admin.js        <-- Logique admin
│   └── pwa-handler.js  <-- Gestion de l'installation PWA
│
├── index.html          <-- Landing + Auth (Entrée)
├── chat.html           <-- Interface principale
├── admin.html          <-- Panel de contrôle
├── manifest.json       <-- Configuration PWA
└── sw.js               <-- Service Worker (Offline/Push)