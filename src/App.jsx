import { useState, useEffect, useRef } from "react";
import { getDb } from "./supabase";

// ═══════════════════════════════════════════════════════
// UNDERCOVER — THÈMES & COMPOSANTS
// ═══════════════════════════════════════════════════════
// ─── THEMES ────────────────────────────────────────────────────────────────────
const THEMES = {
  dbz: {
    id: "dbz",
    label: "Dragon Ball Z",
    emoji: "🐉",
    particles: ["🔥","⚡","💥","✨","🌟","👊","💢"],
    playerEmojis: ["🐉","⚡","💥","🌟","👊","🔥","✨","🌀","🎯","⭐","🏆","🎮"],
    accent: "#f5a623",
    accentAlt: "#ff6b00",
    accentText: "#ffdd00",
    bg: "linear-gradient(135deg, #0a0a1a 0%, #1a0505 50%, #0d0d2e 100%)",
    pulseColor: "#f5a623",
    characters: ["Goku","Vegeta","Gohan","Piccolo","Trunks","Krilin","Yamcha","Ten Shin Han","Bulma","C-18","Freezer","Cell","Buu","Broly","Chi-chi"],
    pairs: [
      { civil: "Kamehameha", undercover: "Genkidama" },
      { civil: "Super Saiyan", undercover: "Super Saiyan 2" },
      { civil: "Goku", undercover: "Vegeta" },
      { civil: "C-17", undercover: "C-16" },
      { civil: "Dieu (Kami)", undercover: "Dende" },
      { civil: "Dragon Ball", undercover: "Super Dragon Ball" },
      { civil: "Kaioken", undercover: "Oozaru" },
      { civil: "Freezer", undercover: "Cell" },
      { civil: "Buu", undercover: "Janemba" },
      { civil: "Bulma", undercover: "Chi-Chi" },
      { civil: "Piccolo", undercover: "Kami" },
      { civil: "Shenron", undercover: "Porunga" },
      { civil: "Beerus", undercover: "Champa" },
      { civil: "Senzu", undercover: "Karin" },
      { civil: "Tortue Géniale", undercover: "Maitre Karin" },
      { civil: "Tour Karin", undercover: "Palais de Dieu" },
      { civil: "Salle du temps", undercover: "Chambre de gravité" },
      { civil: "Gohan", undercover: "Goten" },
      { civil: "Trunks", undercover: "Gotenks" },
      { civil: "Makankosappo", undercover: "Masenko" },
      { civil: "Tenshinhan", undercover: "Yamcha" },
      { civil: "Cell junior", undercover: "Saibaiman" },
      { civil: "Nappa", undercover: "Raditz" },
      { civil: "Kaio Shin", undercover: "Beerus" },
      { civil: "Namek", undercover: "Porunga" },
      { civil: "Planète Vegeta", undercover: "Namek" },
      { civil: "Dabra", undercover: "Buu" },
      { civil: "Janemba", undercover: "Hildegarde" },
	  { civil: "Tapion", undercover: "Trunks" },
      { civil: "Vegeto", undercover: "Gogeta" },
	  { civil: "Broly", undercover: "Gohan" },
	  { civil: "Plume", undercover: "Oolong" },
	  { civil: "Buu", undercover: "Uub" },
	  { civil: "Bardock", undercover: "Thales" },
	  { civil: "Cooler", undercover: "Roi Cold" },
    ],
  },

  yugioh: {
    id: "yugioh",
    label: "Yu-Gi-Oh !",
    emoji: "👁️",
    particles: ["👁️","🃏","⚔️","🌀","💜","✦","🔮"],
    playerEmojis: ["👁️","🃏","⚔️","🌀","💜","🔮","✦","🌑","👑","🐉","⚡","🗡️"],
    accent: "#a855f7",
    accentAlt: "#7c3aed",
    accentText: "#e879f9",
    bg: "linear-gradient(135deg, #0a0014 0%, #14001a 50%, #0d0030 100%)",
    pulseColor: "#a855f7",
    characters: ["Yugi","Kaiba","Joey","Jaden","Zane","Bakura","Marek","Pegasus","Sirius","Alexia Rodes","Makuba","Mako Tsunami","Rex","Insector Haga","Mai"],
    pairs: [
      { civil: "Magicien sombre", undercover: "Magicienne des ténébres" },
      { civil: "Dragon blanc aux yeux bleus", undercover: "Dragon noir aux yeux rouges" },
      { civil: "Exodia", undercover: "Exodia Necros" },
      { civil: "Yugi Muto", undercover: "Jaden Yuki" },
      { civil: "Pot de cupidité", undercover: "Pot d'Avarice" },
      { civil: "Force de Mirroir", undercover: "Cylindre magique" },
      { civil: "Puzzle du Millenium", undercover: "L'anneau du Millenium" },
      { civil: "Domino city", undercover: "La duel académie" },
      { civil: "Monstre XYZ", undercover: "Monstre Synchro" },
      { civil: "Carte piège", undercover: "Carte magie" },
      { civil: "Monster Reborn", undercover: "Enterrement prématuré" },
      { civil: "Seto Kaiba", undercover: "Yami Yugi" },
      { civil: "Pegasus", undercover: "Marek" },
      { civil: "L'ile des duelistes", undercover: "Battle City" },
      { civil: "Obelisk le Tourmenteur", undercover: "Le dragon ailé de Ra" },
      { civil: "Seto Kaiba", undercover: "Noa Kaiba" },
      { civil: "Violent orage", undercover: "Tornade géante" },
      { civil: "Trou noir", undercover: "Raigeki" },
      { civil: "Cyber dragon", undercover: "Naga cyber" },
      { civil: "Avian héro élémentaire", undercover: "Sparkman héro élémentaire" },
      { civil: "Néos héro élémentaire", undercover: "Magicien sombre" },
	  { civil: "GX", undercover: "5D's" },
	  { civil: "Format GOAT", undercover: "Format EDISON" },
	  { civil: "Dragon", undercover: "Magicien" },
	  { civil: "Obelisk le Tourmenteur", undercover: "Exodia" },
	  { civil: "Joey", undercover: "Mai" },
	  { civil: "Duel disk", undercover: "Hologramme" },
	  { civil: "Marek", undercover: "Bakura" },
	  { civil: "Ténèbre", undercover: "Terre" },
	  { civil: "Roïd", undercover: "Ojama" },
	  { civil: "Gorz", undercover: "Tragoedia" },
	  { civil: "OTK", undercover: "FTK" },
	  { civil: "Main phase", undercover: "Battle phase" },
	  { civil: "Ban liste", undercover: "Nouvelle extension" },
	  { civil: "Magie continue", undercover: "Piège continu" },
	  { civil: "Sleeves", undercover: "Playmat" },
	  { civil: "WCQ", undercover: "YCS" },
	  { civil: "Mitsurugi", undercover: "Maliss" },
    ],
  },

  pokemon: {
    id: "pokemon",
    label: "Pokémon",
    emoji: "⚡",
    particles: ["⚡","🔴","🌊","🔥","🌿","✨","💫"],
    playerEmojis: ["⚡","🔴","🌊","🔥","🌿","✨","💫","🎯","🏆","🌟","🎮","🦋"],
    accent: "#facc15",
    accentAlt: "#ef4444",
    accentText: "#fde68a",
    bg: "linear-gradient(135deg, #0a1628 0%, #0f2040 50%, #0a1628 100%)",
    pulseColor: "#facc15",
    characters: ["Sacha","Pikachu","Red","Ondine","Métamorphe","Pierre","Jessie","James","Miaouss","Professeur Chen","Agent Jenny","Infirmière Joelle","Dracaufeu","Le byciclette","Régis"],
    pairs: [
      { civil: "Pikachu", undercover: "Raichu" },
      { civil: "Poké Ball", undercover: "Master Ball" },
      { civil: "Dresseur", undercover: "Champion" },
      { civil: "Attaque Tonnerre", undercover: "Fatal foudre" },
      { civil: "Gigamax", undercover: "Méga-Évolution" },
      { civil: "Pokédex", undercover: "PokéNav" },
      { civil: "Arène", undercover: "Ligue Pokémon" },
      { civil: "IV", undercover: "EV" },
      { civil: "Charge", undercover: "Tranche" },
      { civil: "Centre Pokémon", undercover: "Magasin Pokémon" },
      { civil: "Chenipan", undercover: "Chrysacier" },
      { civil: "Rondoudou", undercover: "Mélofée" },
      { civil: "Bulbizarre", undercover: "Herbizarre" },
      { civil: "Carapuce", undercover: "Carabaffe" },
      { civil: "Salamèche", undercover: "Reptincel" },
      { civil: "Dracolosse", undercover: "Dracaufeu" },
      { civil: "Mewtwo", undercover: "Mew" },
      { civil: "Kanto", undercover: "Jotho" },
	  { civil: "Aspicot", undercover: "Cheniti" },
	  { civil: "Tortank", undercover: "Léviator" },
	  { civil: "Tauros", undercover: "Kangourex" },
	  { civil: "Alola", undercover: "Galar" },
	  { civil: "Chenipan", undercover: "Cheniti" },
	  { civil: "Ectoplasma", undercover: "Lugulabre" },
	  { civil: "Dialga", undercover: "Melmetal" },
	  { civil: "Palkia", undercover: "Kyogre" },
	  { civil: "Rayquaza", undercover: "Chenipan" },
	  { civil: "Ronflex", undercover: "Monaflèmit" },
	  { civil: "Métalosse", undercover: "Drattak" },
	  { civil: "Keckleon", undercover: "Queulorior" },
	  { civil: "Zorua", undercover: "Métamorph" },
	  { civil: "Aquali", undercover: "Nymphali" },
	  { civil: "Shaymin", undercover: "Célébi" },
	  { civil: "Ho-Oh", undercover: "Sulfura" },
	  { civil: "Arcanin", undercover: "Entei" },
	  { civil: "Regidrago", undercover: "Registeel" },
	  { civil: "Courronsinge", undercover: "Scalpereur" },
	  { civil: "Mew", undercover: "Jirachi" },
	  { civil: "Mewtwo", undercover: "Deoxys" },
	  { civil: "Bétochef", undercover: "Mackogneur" },
	  { civil: "Pikachu", undercover: "Miaouss" },
	  { civil: "Gardevoir", undercover: "Lockpin" },
    ],
  },

  got: {
    id: "got",
    label: "Game of Thrones",
    emoji: "👑",
    particles: ["👑","🐉","⚔️","🔥","❄️","🌹","🦁"],
    playerEmojis: ["👑","🐉","⚔️","🔥","❄️","🌹","🦁","🐺","🌊","🏰","💀","🗡️"],
    accent: "#c0a060",
    accentAlt: "#8b6914",
    accentText: "#f0d080",
    bg: "linear-gradient(135deg, #0a0800 0%, #1a1200 50%, #0a0800 100%)",
    pulseColor: "#c0a060",
    characters: ["Tyrion","Jon Snow","Daenerys","Cersei","Jaime","Arya","Sansa","Ned Stark","Tywin","Joffrey","Robb Stark","Stannis","Melisandre","Brienne","Rhaenyra"],
    pairs: [
      { civil: "Jon Snow", undercover: "Aegon Targaryen" },
      { civil: "Daenerys", undercover: "Rhaenyra" },
      { civil: "Lannister", undercover: "Baratheon" },
      { civil: "Stark", undercover: "Tully" },
      { civil: "Trône de Fer", undercover: "Port Real" },
      { civil: "Dracarys", undercover: "Valar Morghulis" },
      { civil: "Garde de Nuit", undercover: "Manteau d'or" },
      { civil: "La Main du Roi", undercover: "Le Conseil Restreint" },
      { civil: "Westeros", undercover: "Essos" },
      { civil: "Winterfell", undercover: "Peyredragon" },
      { civil: "Joffrey", undercover: "Ramsay" },
      { civil: "Marcheur Blanc", undercover: "Sauvageons" },
      { civil: "Drogon", undercover: "Viserion" },
      { civil: "Le Limier", undercover: "La montagne" },
      { civil: "Cersei", undercover: "Margaery" },
      { civil: "Arya", undercover: "Sansa" },
      { civil: "Rhaenyra", undercover: "Alicent" },
      { civil: "Valyrien", undercover: "Targaryen" },
      { civil: "Vagar", undercover: "Caraxes" },
      { civil: "Targaryen", undercover: "Velaryon" },
      { civil: "Deamon", undercover: "Aemond" },
      { civil: "Eddard Stark", undercover: "Robert Baratheon" },
    ],
  },

  harrypotter: {
    id: "harrypotter",
    label: "Harry Potter",
    emoji: "🪄",
    particles: ["🪄","🦉","🧙","✨","🔮","🌙","⚡"],
    playerEmojis: ["🪄","🦉","🧙","✨","🔮","🌙","⚡","🐍","🦁","🦅","🦡","📚"],
    accent: "#c084fc",
    accentAlt: "#7c3aed",
    accentText: "#e9d5ff",
    bg: "linear-gradient(135deg, #050010 0%, #0f0520 50%, #050010 100%)",
    pulseColor: "#c084fc",
    characters: ["Harry","Hermione","Ron","Dumbledore","Voldemort","Severus","Drago","Hagrid","Sirius","Lupin","Bellatrix","Neville","Luna","Dobby","McGonagall"],
    pairs: [
      { civil: "Gryffondor", undercover: "Serdaigle" },
      { civil: "Serpentard", undercover: "Poufsouffle" },
      { civil: "Poudlard", undercover: "Pré-au-lard" },
      { civil: "Patronus", undercover: "Horcruxe" },
      { civil: "Expelliarmus", undercover: "Stupefix" },
      { civil: "Avada Kedavra", undercover: "Crucio" },
      { civil: "Baguette magique", undercover: "Balais volant" },
      { civil: "Quidditch", undercover: "Echec" },
      { civil: "Vif d'or", undercover: "Cognard" },
      { civil: "Choixpeau", undercover: "Cape d'invisibilité" },
      { civil: "Placard sous l'escalier", undercover: "Chambre des secrets" },
      { civil: "Potion de polynectar", undercover: "Potion de chance" },
      { civil: "Détraqueur", undercover: "Loup-garou" },
      { civil: "Dobby", undercover: "Créature" },
      { civil: "Mangemort", undercover: "Auror" },
      { civil: "Harry Potter", undercover: "Neville Londubat" },
      { civil: "Dumbledore", undercover: "Grindelwald" },
      { civil: "Moldu", undercover: "Cracmol" },
      { civil: "Voie 9¾", undercover: "Poudlard Express" },
      { civil: "Carte du Marauders", undercover: "Miroir magique" },
      { civil: "Hedwige", undercover: "Croûtard" },
      { civil: "Nagini", undercover: "Le basilic" },
    ],
  },

  starwars: {
    id: "starwars",
    label: "Star Wars",
    emoji: "🚀",
    particles: ["🚀","🌌","💙","❤️","⭐","⚔️","🌠"],
    playerEmojis: ["🚀","🌌","💙","⭐","⚔️","🤖","🌠","🛸","🏛️","👾","🔭","🎖️"],
    accent: "#38bdf8",
    accentAlt: "#0ea5e9",
    accentText: "#7dd3fc",
    bg: "linear-gradient(135deg, #000005 0%, #050510 50%, #000005 100%)",
    pulseColor: "#38bdf8",
    characters: ["Luke","Leia","Han Solo","Yoda","Dark Vador","Obi-Wan","Général Grievous","Ahsoka Tano","Boba Fett","Chewbacca","R2-D2","C-3PO","Palpatine","Mace Windu","Anakin"],
    pairs: [
      { civil: "Luke", undercover: "Anakin" },
      { civil: "Naboo", undercover: "Endor" },
      { civil: "Jedi", undercover: "Sith" },
      { civil: "La Force", undercover: "Le côté obscur" },
      { civil: "X-Wing", undercover: "TIE Fighter" },
      { civil: "L'Empire", undercover: "L'Alliance Rebelle" },
      { civil: "Étoile de la Mort", undercover: "Starkiller" },
      { civil: "R2-D2", undercover: "C-3PO" },
      { civil: "Sabre laser vert", undercover: "Sabre laser violet" },
      { civil: "Kashyyyk", undercover: "Dagobah" },
      { civil: "Tatouïne", undercover: "Jakku" },
      { civil: "Coruscant", undercover: "Naboo" },
      { civil: "Ewok", undercover: "Jawa" },
      { civil: "Dark Maul", undercover: "Compte Doku" },
      { civil: "Sénat Galactique", undercover: "Temple Jedi" },
      { civil: "Padawan", undercover: "Inquisiteur" },
    ],
  },

  onepiece: {
    id: "onepiece",
    label: "One Piece",
    emoji: "🏴‍☠️",
    particles: ["🏴‍☠️","⚓","🌊","🍖","🗺️","⚔️","💰"],
    playerEmojis: ["🏴‍☠️","⚓","🌊","🍖","🗺️","⚔️","💰","👒","🦜","⛵","🐙","🔥"],
    accent: "#ef4444",
    accentAlt: "#f59e0b",
    accentText: "#fca5a5",
    bg: "linear-gradient(135deg, #06121f 0%, #0d0d1a 100%)",
    pulseColor: "#ef4444",
    characters: ["Luffy","Zoro","Nami","Usopp","Sanji","Chopper","Robin","Franky","Brook","Jinbe","Shanks","Ace","Law","Hancock","Baggy"],
    pairs: [
      { civil: "Zoro", undercover: "Mihawk" },
      { civil: "Sanji", undercover: "Zeff" },
      { civil: "Ace", undercover: "Sabo" },
      { civil: "Barbe Blanche", undercover: "Barbe Noire" },
      { civil: "Vogue Merry", undercover: "Thousand Sunny" },
      { civil: "Fruit du démon", undercover: "Haki" },
      { civil: "Kaido", undercover: "Big Mom" },
      { civil: "Law", undercover: "Kid" },
      { civil: "Crocodile", undercover: "Doflamingo" },
      { civil: "Alabasta", undercover: "Dressrosa" },
      { civil: "Impel Down", undercover: "Enies Lobby" },
      { civil: "Gear Second", undercover: "Gear Third" },
      { civil: "Chopper", undercover: "Bepo" },
      { civil: "Marine", undercover: "Armée Révolutionnaire" },
    ],
  },
  simpsons: {
    id: "simpsons",
    label: "Les Simpson",
    emoji: "🍩",
    particles: ["🍩","🍺","🛹","🎷","☢️","📺","🍔"],
    playerEmojis: ["🍩","🍺","🛹","🎷","☢️","📺","🍔","🚌","🐱","🐶","🏠","⭐"],
    accent: "#facc15",
    accentAlt: "#38bdf8",
    accentText: "#fde047",
    bg: "linear-gradient(135deg, #0b2545 0%, #0d0d1a 100%)",
    pulseColor: "#facc15",
    characters: ["Homer","Marge","Bart","Lisa","Maggie","Abraham","Moe","Barney","Ned Flanders","M. Burns","Smithers","Milhouse","Nelson","Krusty","Apu"],
    pairs: [
      { civil: "Homer", undercover: "Barney" },
      { civil: "Bart", undercover: "Nelson" },
      { civil: "Duff", undercover: "Buzz Cola" },
      { civil: "Donut", undercover: "Burger de Krusty" },
      { civil: "Springfield", undercover: "Shelbyville" },
      { civil: "Itchy", undercover: "Scratchy" },
      { civil: "Patty", undercover: "Selma" },
      { civil: "M. Burns", undercover: "Smithers" },
      { civil: "Taverne de Moe", undercover: "Kwik-E-Mart" },
      { civil: "Krusty", undercover: "Tahiti Bob" },
      { civil: "Ned Flanders", undercover: "Révérend Lovejoy" },
      { civil: "Milhouse", undercover: "Ralph" },
      { civil: "Boule de Neige", undercover: "Petit Papa Noël" },
      { civil: "Saxophone", undercover: "Tétine" },
    ],
  },
  nintendo: {
    id: "nintendo",
    label: "Mario & Nintendo",
    emoji: "🍄",
    particles: ["🍄","⭐","🎮","🐢","👑","🍌","🗡️"],
    playerEmojis: ["🍄","⭐","🎮","🐢","👑","🍌","🗡️","🔥","🏎️","🦖","👻","🪙"],
    accent: "#e11d48",
    accentAlt: "#2563eb",
    accentText: "#fda4af",
    bg: "linear-gradient(135deg, #14062a 0%, #0d0d1a 100%)",
    pulseColor: "#e11d48",
    characters: ["Mario","Luigi","Peach","Daisy","Toad","Yoshi","Bowser","Wario","Waluigi","Donkey Kong","Diddy Kong","Link","Zelda","Kirby","Samus"],
    pairs: [
      { civil: "Mario", undercover: "Luigi" },
      { civil: "Peach", undercover: "Daisy" },
      { civil: "Bowser", undercover: "Donkey Kong" },
      { civil: "Wario", undercover: "Waluigi" },
      { civil: "Goomba", undercover: "Koopa" },
      { civil: "Super Champignon", undercover: "Fleur de feu" },
      { civil: "Carapace rouge", undercover: "Carapace bleue" },
      { civil: "Mario Kart", undercover: "Super Smash Bros" },
      { civil: "Link", undercover: "Zelda" },
      { civil: "Hyrule", undercover: "Royaume Champignon" },
      { civil: "Switch", undercover: "Wii" },
      { civil: "Game Boy", undercover: "Nintendo DS" },
      { civil: "Yoshi", undercover: "Birdo" },
      { civil: "Boo", undercover: "Roi Boo" },
    ],
  },
};

// Thème Mixte : réunit automatiquement les paires des thèmes listés
const MIX_IDS = Object.keys(THEMES); // tous les thèmes définis ci-dessus
THEMES.mixte = {
  id: "mixte",
  label: "Mixte",
  emoji: "🎲",
  particles: ["🎲","🏴‍☠️","🍩","🍄","⭐","✨","🎮"],
  playerEmojis: ["🎲","🏴‍☠️","🍩","🍄","⭐","✨","🎮","👒","🛹","👑","🔥","🏆"],
  accent: "#22c55e",
  accentAlt: "#14b8a6",
  accentText: "#86efac",
  bg: "linear-gradient(135deg, #03140d 0%, #0d0d1a 100%)",
  pulseColor: "#22c55e",
  characters: [...new Set(MIX_IDS.flatMap(id => THEMES[id].characters))],
  pairs: MIX_IDS.flatMap(id => THEMES[id].pairs),
};


// ─── BOT HINTS (pré-programmés par mot) ────────────────────────────────────────
const BOT_HINTS = {
  // Nouveaux thèmes
  "Zoro": ["Sabres","Orientation","Vert"],
  "Mihawk": ["Épée","Faucon","Solitaire"],
  "Sanji": ["Cuisine","Jambes","Blond"],
  "Zeff": ["Chef","Restaurant","Jambe"],
  "Ace": ["Feu","Frère","Taches"],
  "Sabo": ["Frère","Révolution","Chapeau"],
  "Barbe Blanche": ["Père","Moustache","Séisme"],
  "Barbe Noire": ["Ténèbres","Traître","Rire"],
  "Vogue Merry": ["Bélier","Adieu","Caravelle"],
  "Thousand Sunny": ["Lion","Franky","Grand"],
  "Fruit du démon": ["Pouvoir","Nager","Goût"],
  "Haki": ["Volonté","Noir","Aura"],
  "Kaido": ["Dragon","Wano","Boisson"],
  "Big Mom": ["Gâteaux","Famille","Géante"],
  "Law": ["Chirurgien","Tatouages","Alliance"],
  "Kid": ["Métal","Roux","Rival"],
  "Crocodile": ["Sable","Crochet","Désert"],
  "Doflamingo": ["Fils","Lunettes","Rose"],
  "Alabasta": ["Désert","Princesse","Royaume"],
  "Dressrosa": ["Jouets","Colisée","Fleurs"],
  "Impel Down": ["Prison","Étages","Sous-marine"],
  "Enies Lobby": ["Justice","Train","Tribunal"],
  "Gear Second": ["Vapeur","Vitesse","Rouge"],
  "Gear Third": ["Géant","Os","Gonflé"],
  "Chopper": ["Renne","Médecin","Chapeau"],
  "Bepo": ["Ours","Navigateur","Excuses"],
  "Marine": ["Mouettes","Justice","Amiral"],
  "Armée Révolutionnaire": ["Dragon","Rebelles","Secret"],
  "Homer": ["Père","Bière","Chauve"],
  "Barney": ["Ivrogne","Rot","Ami"],
  "Bart": ["Skate","Bêtises","Short"],
  "Nelson": ["Rire","Brute","Gilet"],
  "Duff": ["Bière","Canette","Homer"],
  "Buzz Cola": ["Soda","Bulles","Boisson"],
  "Donut": ["Glaçage","Rond","Sucre"],
  "Burger de Krusty": ["Clown","Gras","Pain"],
  "Springfield": ["Ville","Maison","Jaune"],
  "Shelbyville": ["Voisine","Rivale","Citron"],
  "Itchy": ["Souris","Violence","Dessin"],
  "Scratchy": ["Chat","Victime","Dessin"],
  "Patty": ["Sœur","Cigarette","Tante"],
  "Selma": ["Sœur","Mariages","Iguane"],
  "M. Burns": ["Riche","Vieux","Excellent"],
  "Smithers": ["Assistant","Loyal","Nœud"],
  "Taverne de Moe": ["Comptoir","Canular","Sombre"],
  "Kwik-E-Mart": ["Épicerie","Apu","Nuit"],
  "Krusty": ["Clown","Télé","Cigare"],
  "Tahiti Bob": ["Cheveux","Vengeance","Râteau"],
  "Ned Flanders": ["Voisin","Moustache","Poli"],
  "Révérend Lovejoy": ["Église","Sermon","Ennui"],
  "Milhouse": ["Lunettes","Ami","Bleu"],
  "Ralph": ["Naïf","Police","Colle"],
  "Boule de Neige": ["Chat","Noir","Lisa"],
  "Petit Papa Noël": ["Lévrier","Chien","Course"],
  "Saxophone": ["Lisa","Musique","Jazz"],
  "Tétine": ["Maggie","Bébé","Bruit"],
  "Mario": ["Plombier","Rouge","Saut"],
  "Luigi": ["Frère","Vert","Peur"],
  "Peach": ["Princesse","Rose","Gâteau"],
  "Daisy": ["Princesse","Orange","Fleur"],
  "Bowser": ["Carapace","Méchant","Feu"],
  "Donkey Kong": ["Banane","Cravate","Tonneau"],
  "Wario": ["Ail","Jaune","Cupide"],
  "Waluigi": ["Grand","Violet","Mince"],
  "Goomba": ["Marron","Écraser","Champignon"],
  "Koopa": ["Carapace","Tortue","Marcher"],
  "Super Champignon": ["Grandir","Rouge","Bloc"],
  "Fleur de feu": ["Boules","Blanc","Brûler"],
  "Carapace rouge": ["Viser","Kart","Suivre"],
  "Carapace bleue": ["Premier","Explosion","Injuste"],
  "Mario Kart": ["Course","Circuit","Objets"],
  "Super Smash Bros": ["Combat","Éjecter","Invités"],
  "Link": ["Héros","Épée","Silencieux"],
  "Zelda": ["Princesse","Sagesse","Titre"],
  "Hyrule": ["Royaume","Triforce","Plaine"],
  "Royaume Champignon": ["Château","Toad","Coloré"],
  "Switch": ["Hybride","Manettes","Récente"],
  "Wii": ["Mouvement","Blanc","Salon"],
  "Game Boy": ["Portable","Piles","Gris"],
  "Nintendo DS": ["Stylet","Écrans","Pliable"],
  "Yoshi": ["Dinosaure","Langue","Œuf"],
  "Birdo": ["Rose","Nœud","Bouche"],
  "Boo": ["Fantôme","Timide","Blanc"],
  "Roi Boo": ["Couronne","Manoir","Chef"],

  // DBZ
  "Kamehameha": ["Énergie","Vague","Puissance","Rayon","Charge"],
  "Genkidama": ["Sphère","Univers","Espoir","Énergie","Globe"],
  "Super Saiyan": ["Doré","Transformation","Cheveux","Puissance","Éveil"],
  "Super Saiyan 2": ["Éclairs","Évolution","Combat","Force","Aura"],
  "Goku": ["Héros","Combat","Saiyan","Terre","Sourire"],
  "Vegeta": ["Fierté","Prince","Rival","Élite","Orgueil"],
  "C-17": ["Androïde","Jumeau","Nature","Rebelle","Métal"],
  "C-16": ["Androïde","Paisible","Oiseau","Doux","Géant"],
  "Dieu (Kami)": ["Gardien","Ciel","Namek","Ancien","Palais"],
  "Dende": ["Soins","Namek","Jeune","Guérison","Vert"],
  "Dragon Ball": ["Sphère","Vœu","Orange","Étoile","Quête"],
  "Super Dragon Ball": ["Géant","Univers","Vœu","Rare","Puissant"],
  "Kaioken": ["Rouge","Multiplication","Risque","Vitesse","Aura"],
  "Oozaru": ["Singe","Lune","Transformation","Géant","Rugissement"],
  "Freezer": ["Tyran","Glace","Espace","Cruel","Violet"],
  "Cell": ["Parfait","Absorption","Insecte","Copie","Sombre"],
  "Buu": ["Rose","Magie","Absorption","Enfantin","Chaos"],
  "Janemba": ["Démon","Portail","Maléfique","Dimension","Étrange"],
  "Bulma": ["Génie","Inventrice","Bleue","Capsule","Curieuse"],
  "Chi-Chi": ["Mère","Stricte","Mariage","Cuisine","Protectrice"],
  "Piccolo": ["Vert","Namek","Mentor","Sérieux","Cap"],
  "Kami": ["Dieu","Ancien","Gardien","Séparé","Sage"],
  "Shenron": ["Dragon","Vœu","Vert","Éternel","Invocation"],
  "Porunga": ["Namek","Dragon","Grand","Trois","Vœux"],
  "Beerus": ["Dieu","Destruction","Sommeil","Chat","Puissant"],
  "Champa": ["Jumeau","Gros","Univers","Destruction","Jaloux"],
  "Senzu": ["Haricot","Soin","Récupération","Précieux","Magie"],
  "Karin": ["Chat","Tour","Haricot","Sage","Perché"],
  "Tortue Géniale": ["Maître","Plage","Vieux","Dragueur","Kimono"],
  "Tour Karin": ["Haute","Nuage","Ascension","Entraînement","Ciel"],
  "Palais de Dieu": ["Nuage","Haut","Gardien","Blanc","Céleste"],
  "Salle du temps": ["Année","Jour","Entraînement","Vide","Temps"],
  "Chambre de gravité": ["Pesanteur","Entraînement","Capsule","Effort","Vegeta"],
  "Gohan": ["Studieux","Potentiel","Fils","Lunettes","Calme"],
  "Goten": ["Enfant","Ressemblance","Joueur","Fusion","Petit"],
  "Trunks": ["Épée","Futur","Violet","Demi-Saiyan","Voyage"],
  "Gotenks": ["Fusion","Enfants","Espiègle","Puissant","Caprice"],
  "Makankosappo": ["Spirale","Percée","Piccolo","Doigts","Vrille"],
  "Masenko": ["Énergie","Gohan","Jaune","Attaque","Front"],
  "Tenshinhan": ["Troisième","Œil","Arts","Sérieux","Humain"],
  "Yamcha": ["Désert","Cicatrice","Baseball","Faible","Loup"],
  "Cell junior": ["Bleu","Mini","Violent","Clone","Petit"],
  "Saibaiman": ["Vert","Explosion","Faible","Groupe","Plante"],
  "Nappa": ["Chauve","Géant","Détruire","Végéta","Barbare"],
  "Raditz": ["Cheveux","Frère","Traître","Longue","Saiyan"],

  // Yu-Gi-Oh
  "Magicien sombre": ["Violet","Bâton","Magie","Yugi","Fidèle"],
  "Magicienne des ténébres": ["Féminin","Rose","Magie","Élève","Chapeau"],
  "Dragon blanc aux yeux bleus": ["Blanc","Légendaire","Kaiba","Puissant","Rare"],
  "Dragon noir aux yeux rouges": ["Noir","Potentiel","Joey","Feu","Rare"],
  "Exodia": ["Interdit","Cinq","Pièces","Victoire","Ancien"],
  "Exodia Necros": ["Sombre","Immortel","Maléfique","Rituel","Puissant"],
  "Yugi Muto": ["Puzzle","Petit","Pharaon","Amitié","Champion"],
  "Jaden Yuki": ["Héros","Académie","Fusion","Décontracté","Marron"],
  "Pot de cupidité": ["Piocher","Deux","Cartes","Célèbre","Banni"],
  "Pot d'Avarice": ["Cinq","Recycler","Deck","Mélanger","Puissant"],
  "Force de Mirroir": ["Reflet","Défense","Piège","Attaque","Renvoyer"],
  "Cylindre magique": ["Renvoyer","Dégâts","Piège","Rediriger","Classique"],
  "Puzzle du Millenium": ["Or","Pyramide","Pharaon","Yugi","Ancien"],
  "L'anneau du Millenium": ["Bakura","Blanc","Pointu","Ombre","Maléfique"],
  "Domino city": ["Ville","Yugi","Japon","Tournoi","Moderne"],
  "La duel académie": ["École","Île","Jaden","Formation","Uniforme"],
  "Monstre XYZ": ["Rang","Superposition","Matériaux","Noir","Moderne"],
  "Monstre Synchro": ["Accord","Blanc","Tuner","Niveau","Vitesse"],
  "Carte piège": ["Retourné","Surprise","Défense","Embuscade","Piège"],
  "Carte magie": ["Sort","Effet","Rapide","Terrain","Action"],
  "Monster Reborn": ["Résurrection","Croix","Rappel","Cimetière","Classique"],
  "Enterrement prématuré": ["Cimetière","Rappel","Coût","Équipement","Ancien"],
  "Seto Kaiba": ["Arrogant","Bleu","Dragon","Rival","Riche"],
  "Yami Yugi": ["Pharaon","Sombre","Stratège","Yeux","Ancien"],
  "Pegasus": ["Œil","Millénium","Créateur","Blanc","Lecture"],
  "Marek": ["Tige","Millénium","Contrôle","Blond","Égypte"],
  "L'ile des duelistes": ["Château","Mer","Tournoi","Isolé","Pegasus"],
  "Battle City": ["Tournoi","Ville","Grues","Kaiba","Semi-finals"],
  "Obelisk le Tourmenteur": ["Bleu","Dieu","Géant","Kaiba","Égypte"],
  "Le dragon ailé de Ra": ["Or","Dieu","Soleil","Égypte","Phénix"],
  "Noa Kaiba": ["Virtuel","Enfant","Vert","Jaloux","Numérique"],
  "Violent orage": ["Détruire","Magie","Terrain","Puissant","Nettoyer"],
  "Tornade géante": ["Détruire","Magie","Piège","Rapide","Vent"],
  "Trou noir": ["Détruire","Tous","Monstres","Classique","Noir"],
  "Raigeki": ["Foudre","Détruire","Attaque","Ancien","Banni"],
  "Cyber dragon": ["Machine","Blanc","Kaiba","Mécanique","Moderne"],
  "Naga cyber": ["Serpent","Machine","Fusion","Mécanique","Long"],
  "Avian héro élémentaire": ["Ailes","Vert","Héros","Vol","Jaden"],
  "Sparkman héro élémentaire": ["Électricité","Bleu","Héros","Éclair","Jaden"],
  "Néos héro élémentaire": ["Blanc","Espace","Jaden","Fusion","Puissant"],

  // Pokémon
  "Pikachu": ["Jaune","Électrique","Mascotte","Joues","Tonnerre"],
  "Raichu": ["Évolution","Queue","Orange","Électrique","Adulte"],
  "Poké Ball": ["Rouge","Capture","Rond","Blanc","Lancer"],
  "Master Ball": ["Violet","Rare","Infaillible","Légendaire","Ultime"],
  "Dresseur": ["Voyage","Équipe","Capture","Jeune","Aventure"],
  "Champion": ["Titre","Arène","Combat","Victoire","Élite"],
  "Attaque Tonnerre": ["Électrique","Pikachu","Rapide","Paralysie","Classique"],
  "Fatal foudre": ["Puissant","Électrique","Risque","Légendaire","Ciel"],
  "Gigamax": ["Géant","Moderne","Galar","Transformation","Rare"],
  "Méga-Évolution": ["Pierre","Temporaire","Puissance","Bracelet","Combat"],
  "Pokédex": ["Rouge","Données","Scanner","Informations","Encyclopédie"],
  "PokéNav": ["Hoenn","Navigation","Carte","Rival","Moderne"],
  "Arène": ["Combat","Médaille","Chef","Ville","Défi"],
  "Ligue Pokémon": ["Élite","Quatre","Champion","Finale","Victoire"],
  "IV": ["Statistique","Caché","Naissance","Valeur","Compétitif"],
  "EV": ["Entraînement","Effort","Combat","Points","Compétitif"],
  "Charge": ["Normal","Basique","Attaque","Foncer","Simple"],
  "Tranche": ["Griffes","Coupant","Normal","Rapide","Attaque"],
  "Centre Pokémon": ["Soins","Rose","Joelle","Gratuit","Repos"],
  "Magasin Pokémon": ["Bleu","Acheter","Poké Ball","Objets","Ville"],
  "Chenipan": ["Chenille","Vert","Bois","Faible","Premier"],
  "Chrysacier": ["Cocon","Immobile","Transformation","Carapace","Attente"],
  "Rondoudou": ["Rose","Chant","Sommeil","Micro","Gonflé"],
  "Grodoudou": ["Gros","Sommeil","Chant","Évolution","Rose"],
  "Bulbizarre": ["Plante","Bulbe","Vert","Starter","Kanto"],
  "Herbizarre": ["Évolution","Plante","Fleur","Milieu","Vert"],
  "Carapuce": ["Eau","Tortue","Bleu","Starter","Kanto"],
  "Carabaffe": ["Évolution","Eau","Lunettes","Tortue","Milieu"],
  "Salamèche": ["Feu","Queue","Orange","Starter","Kanto"],
  "Reptincel": ["Feu","Évolution","Griffes","Milieu","Orange"],
  "Dracolosse": ["Dragon","Puissant","Orange","Pseudo","Légendaire"],
  "Dracaufeu": ["Feu","Vol","Starter","Flamme","Iconique"],
  "Mewtwo": ["Clone","Légendaire","Psychique","Laboratoire","Puissant"],
  "Mew": ["Rose","Rare","Originel","Mignon","Mythique"],
  "Kanto": ["Première","Région","Nostalgique","Rouge","Bleu"],
  "Jotho": ["Deuxième","Région","Or","Argent","Classique"],

  // GOT
  "Jon Snow": ["Noir","Bâtard","Mur","Résurrection","Loup"],
  "Aegon Targaryen": ["Vrai","Nom","Secret","Targayren","Héritier"],
  "Daenerys": ["Dragon","Blonde","Reine","Libératrice","Feu"],
  "Rhaenyra": ["Héritière","Dragon","Conflit","Femme","Noire"],
  "Lannister": ["Or","Lion","Dette","Riche","Jumeaux"],
  "Baratheon": ["Cerf","Roi","Robert","Tempête","Noir"],
  "Stark": ["Loup","Nord","Honneur","Hiver","Gris"],
  "Tully": ["Rivière","Poisson","Fidélité","Famille","Bleue"],
  "Trône de Fer": ["Épées","Pouvoir","Convoité","Danger","Acier"],
  "Port Real": ["Capitale","Mer","Politique","Foule","Sud"],
  "Dracarys": ["Feu","Dragon","Ordre","Brûler","Valyrien"],
  "Valar Morghulis": ["Mort","Braavos","Faceless","Salutation","Destin"],
  "Garde de Nuit": ["Noir","Mur","Serment","Froid","Honneur"],
  "Manteau d'or": ["Soldat","Ville","Ordre","Joffrey","Jaune"],
  "La Main du Roi": ["Conseiller","Broche","Pouvoir","Danger","Premier"],
  "Le Conseil Restreint": ["Réunion","Pouvoir","Secret","Trahison","Conseillers"],
  "Westeros": ["Continent","Royaumes","Guerre","Hiver","Carte"],
  "Essos": ["Est","Libre","Cités","Exile","Daenerys"],
  "Winterfell": ["Château","Nord","Stark","Froid","Ancestral"],
  "Peyredragon": ["Île","Volcan","Targaryen","Noir","Forteresse"],
  "Joffrey": ["Cruel","Jeune","Roi","Sadique","Blond"],
  "Ramsay": ["Monstre","Nord","Bolton","Torture","Souriant"],
  "Marcheur Blanc": ["Glace","Mort","Armée","Nuit","Yeux"],
  "Sauvageons": ["Nord","Mur","Libre","Barbare","Libre"],
  "Drogon": ["Noir","Grand","Daenerys","Feu","Dragon"],
  "Viserion": ["Blanc","Mort","Glace","Dragon","Transformé"],
  "Le Limier": ["Cicatrice","Chien","Brutal","Loyal","Feu"],
  "La montagne": ["Géant","Brutal","Zombie","Armure","Fort"],
  "Cersei": ["Blonde","Reine","Vengeance","Vin","Manipulatrice"],
  "Margaery": ["Rose","Douce","Manipulation","Populaire","Jeune"],
  "Arya": ["Épée","Vengeance","Liste","Petite","Masques"],
  "Sansa": ["Rouge","Naïve","Apprentissage","Nord","Survivante"],
  "Alicent": ["Verte","Reine","Mère","Conflit","Rivale"],
  "Valyrien": ["Ancien","Acier","Dragon","Langue","Empire"],
  "Targaryen": ["Dragon","Feu","Argent","Sang","Pouvoir"],
  "Vagar": ["Dragon","Reine","Blanc","Grand","Rhaenyra"],
  "Caraxes": ["Rouge","Serpent","Daemon","Dragon","Étrange"],
  "Velaryon": ["Mer","Argent","Alliés","Bateau","Driftmark"],
  "Deamon": ["Épée","Sombre","Targaryen","Imprévisible","Rebelle"],
  "Aemond": ["Borgne","Vert","Vhagar","Froid","Sérieux"],
  "Eddard Stark": ["Honneur","Tête","Nord","Exécution","Juste"],
  "Robert Baratheon": ["Roi","Gros","Marteau","Alcool","Ancien"],

  // Harry Potter
  "Gryffondor": ["Rouge","Lion","Courage","Or","Brave"],
  "Serdaigle": ["Bleu","Aigle","Intelligence","Bronze","Sagesse"],
  "Serpentard": ["Vert","Serpent","Ambition","Argent","Ruse"],
  "Poufsouffle": ["Jaune","Blaireau","Loyauté","Travail","Doux"],
  "Poudlard": ["Château","École","Magie","Écosse","Mystère"],
  "Pré-au-lard": ["Village","Bonbons","Butterbeer","Visite","Sortie"],
  "Patronus": ["Animal","Lumière","Protection","Souvenir","Charme"],
  "Horcruxe": ["Âme","Fragment","Immortalité","Sombre","Objet"],
  "Expelliarmus": ["Désarmement","Rouge","Harry","Signature","Duel"],
  "Stupefix": ["Paralysie","Rouge","Duel","Simple","Basique"],
  "Avada Kedavra": ["Mort","Vert","Imparable","Maudit","Sombre"],
  "Crucio": ["Torture","Douleur","Impardonnable","Sombre","Cri"],
  "Baguette magique": ["Bois","Noyau","Outil","Choisit","Sort"],
  "Balais volant": ["Quidditch","Ciel","Vitesse","Bois","Vol"],
  "Quidditch": ["Sport","Balais","Vif","Sept","Équipe"],
  "Echec": ["Sorcier","Pièces","Stratégie","Ron","Jeu"],
  "Vif d'or": ["Doré","Rapide","Minuscule","Victoire","Ailes"],
  "Cognard": ["Noir","Violent","Batte","Danger","Frapper"],
  "Choixpeau": ["Chapeau","Tri","Chante","Décision","Vieux"],
  "Cape d'invisibilité": ["Transparent","Cachette","Héritage","Harry","Rare"],
  "Placard sous l'escalier": ["Petit","Sombre","Harry","Dursley","Enfance"],
  "Chambre des secrets": ["Serpent","Basilic","Cachée","Deuxième","Sombre"],
  "Potion de polynectar": ["Transformation","Cheveux","Apparence","Bubulles","Copie"],
  "Potion de chance": ["Chance","Or","Liquide","Felix","Rare"],
  "Détraqueur": ["Noir","Froid","Âme","Prison","Dépression"],
  "Loup-garou": ["Pleine","Lune","Transformation","Lupin","Danger"],
  "Dobby": ["Elfe","Libre","Chaussette","Loyal","Mort"],
  "Créature": ["Elfe","Maison","Servitude","Magie","Domestique"],
  "Mangemort": ["Sombre","Marque","Voldemort","Masque","Serviteur"],
  "Auror": ["Policier","Magie","Sombre","Combat","Ordre"],
  "Harry Potter": ["Cicatrice","Lunettes","Survivant","Éclair","Célèbre"],
  "Neville Londubat": ["Maladroit","Plantes","Courage","Évolution","Rond"],
  "Dumbledore": ["Sage","Barbe","Directeur","Puissant","Secret"],
  "Grindelwald": ["Sombre","Rival","Ancien","Baguette","Européen"],
  "Moldu": ["Non-magique","Ignorant","Normal","Ordinaire","Humain"],
  "Cracmol": ["Mi-magique","Méprisé","Sang","Né","Humain"],
  "Voie 9¾": ["Cachée","Quai","Mur","Train","Passage"],
  "Poudlard Express": ["Train","Rouge","Vapeur","Voyage","Bonbons"],
  "Carte du Marauders": ["Carte","Invisible","Empreintes","Espions","Secrets"],
  "Miroir magique": ["Reflet","Désir","Danger","Piège","Illusion"],
  "Hedwige": ["Blanche","Hibou","Courrier","Fidèle","Harry"],
  "Croûtard": ["Rat","Faux","Trahison","Gris","Peter"],
  "Nagini": ["Serpent","Voldemort","Géant","Horcruxe","Verte"],
  "Le basilic": ["Serpent","Regard","Mortel","Géant","Chambre"],

  // Star Wars
  "Luke": ["Blond","Jedi","Fils","Ferme","Héros"],
  "Anakin": ["Élu","Sombre","Père","Colère","Promesse"],
  "Naboo": ["Planète","Reine","Padmé","Vert","Beau"],
  "Endor": ["Forêt","Ewoks","Lune","Victoire","Vert"],
  "Jedi": ["Sabre","Force","Sagesse","Temple","Lumière"],
  "Sith": ["Sombre","Deux","Passion","Rouge","Maître"],
  "La Force": ["Énergie","Invisible","Pouvoir","Vie","Liant"],
  "Le côté obscur": ["Colère","Puissance","Tentation","Sombre","Chemin"],
  "X-Wing": ["Rouge","Rebelle","Quatre","Ailes","Combat"],
  "TIE Fighter": ["Noir","Empire","Deux","Ailes","Rapide"],
  "L'Empire": ["Noir","Tyranie","Ordre","Stormtrooper","Contrôle"],
  "L'Alliance Rebelle": ["Espoir","Résistance","Étoile","Combat","Liberté"],
  "Étoile de la Mort": ["Sphère","Géant","Laser","Destruction","Empire"],
  "Starkiller": ["Planète","Arme","Premier","Ordre","Détruire"],
  "R2-D2": ["Bleu","Beep","Dôme","Fidèle","Petit"],
  "C-3PO": ["Or","Protocole","Bavard","Humanoïde","Anxieux"],
  "Sabre laser vert": ["Jedi","Maître","Yoda","Luke","Vert"],
  "Sabre laser violet": ["Mace","Unique","Rare","Violet","Maître"],
  "Kashyyyk": ["Wookiee","Forêt","Géant","Chewie","Arbre"],
  "Dagobah": ["Marais","Yoda","Entraînement","Sombre","Isolé"],
  "Tatouïne": ["Désert","Sable","Soleils","Luke","Pauvre"],
  "Jakku": ["Désert","Rey","Épave","Abandonnée","Sable"],
  "Coruscant": ["Capitale","Ville","Sénat","Lumières","Politique"],
  "Ewok": ["Petit","Poilu","Forêt","Mignon","Tribu"],
  "Jawa": ["Désert","Capuche","Droïde","Petit","Marchand"],
  "Dark Maul": ["Tatouage","Deux","Lames","Silence","Rouge"],
  "Compte Doku": ["Cape","Sabre","Courbe","Séparatiste","Ancien"],
  "Sénat Galactique": ["Politique","Discours","Manipulation","Dôme","Votes"],
  "Temple Jedi": ["Formation","Coruscant","Détruit","Ordre","Ancien"],
  "Padawan": ["Apprenti","Tresse","Formation","Jeune","Jedi"],
  "Inquisiteur": ["Chasseur","Sombre","Sabres","Tournant","Empire"],

  // Fallback générique
  "default": ["Mystère","Secret","Caché","Spécial","Unique"],
};

function getBotHintLocal(word, usedHints) {
  const hints = BOT_HINTS[word] || BOT_HINTS["default"];
  const available = hints.filter(h => !usedHints.includes(h));
  const pool = available.length > 0 ? available : hints;
  return pool[Math.floor(Math.random() * pool.length)];
}

// ─── HELPERS ───────────────────────────────────────────────────────────────────
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Images intégrées au code : aucun fichier à placer dans public/
const ICONS = {
  dbz: "data:image/png;base64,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",
  got: "data:image/png;base64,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",
  harrypotter: "data:image/png;base64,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",
  nintendo: "data:image/png;base64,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",
  onepiece: "data:image/png;base64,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",
  pokemon: "data:image/png;base64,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",
  simpsons: "data:image/png;base64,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",
  starwars: "data:image/png;base64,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",
  yugioh: "data:image/png;base64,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",
};

// Icône d'un thème : image intégrée, emoji pour le Mixte
function ThemeIcon({ t }) {
  if (t.id === "mixte") return t.emoji;
  return <img src={ICONS[t.id]} alt="" style={{ width: "1.3em", height: "1.3em", objectFit: "contain", verticalAlign: "middle" }} />;
}

// ─── RÈGLES DE VICTOIRE ────────────────────────────────────────────────────────
const normWord = w => (w || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]/g, "");

// "mrwhite" | "guess" (Mr. White éliminé doit proposer un mot) | "civil" | "undercover" | null
function getGameStatus(players, eliminated, guesses) {
  const civilWord = players.find(p => p.role === "civil")?.word;
  for (const i of eliminated) {
    const p = players[i];
    if (p?.role !== "mrwhite" || p.isBot) continue;
    if (guesses[i] === undefined) return "guess";
    if (normWord(guesses[i]) === normWord(civilWord)) return "mrwhite";
  }
  const alive = players.filter((_, i) => !eliminated.includes(i));
  if (!alive.length) return null;
  if (alive.every(p => p.role === "mrwhite")) return "mrwhite";
  const uc = alive.filter(p => p.role === "undercover").length;
  const civils = alive.filter(p => p.role === "civil").length;
  if (uc === 0 && alive.every(p => p.role === "civil")) return "civil";
  if (uc > 0 && uc >= civils) return "undercover";
  return null;
}

function MrWhiteGuess({ onSubmit }) {
  const [word, setWord] = useState("");
  const send = () => word.trim() && onSubmit(word.trim());
  return (
    <div style={{ width: "100%", textAlign: "center", background: "rgba(156,39,176,0.15)", border: "2px solid #9c27b0", borderRadius: 16, padding: 20, boxSizing: "border-box" }}>
      <div style={{ fontSize: 22, color: "#ce93d8", letterSpacing: 2, marginBottom: 12 }}>MR. WHITE, QUEL EST LE MOT DES CIVILS ?</div>
      <input value={word} onChange={e => setWord(e.target.value)} onKeyDown={e => e.key === "Enter" && send()} placeholder="Ta réponse" style={{ width: "100%", boxSizing: "border-box", padding: 12, fontSize: 18, borderRadius: 8, border: "1px solid #9c27b0", background: "#0d0d1a", color: "#fff", marginBottom: 12 }} />
      <button onClick={send} style={{ width: "100%", padding: 12, fontSize: 18, fontFamily: "'Bangers', cursive", letterSpacing: 2, borderRadius: 8, border: "none", background: "#9c27b0", color: "#fff", cursor: "pointer" }}>VALIDER (un seul essai)</button>
    </div>
  );
}

function WinBanner({ status }) {
  const [icon, title, color] = {
    civil: ["🏆", "CIVILS GAGNENT !", "#4caf50"],
    undercover: ["💀", "UNDERCOVER GAGNE !", "#f44336"],
    mrwhite: ["👻", "MR. WHITE GAGNE !", "#ce93d8"],
    guess: ["🤔", "MR. WHITE PROPOSE UN MOT...", "#ce93d8"],
  }[status];
  return (
    <div className="word-reveal card" style={{ textAlign: "center", border: `2px solid ${color}`, padding: 24, width: "100%", boxSizing: "border-box" }}>
      <div style={{ fontSize: 48 }}>{icon}</div>
      <div style={{ fontSize: 32, color, letterSpacing: 2 }}>{title}</div>
    </div>
  );
}

// ─── APP ───────────────────────────────────────────────────────────────────────
function UndercoverApp({ onBack }) {
  const [screen, setScreen] = useState("modeSelect");
  const [selectedThemeId, setSelectedThemeId] = useState("dbz");
  const [playerCount, setPlayerCount] = useState(5);
  const [undercoverCount, setUndercoverCount] = useState(1);
  const [mrWhite, setMrWhite] = useState(false);
  const [botCount, setBotCount] = useState(0);
  const [players, setPlayers] = useState([]);
  const [currentReveal, setCurrentReveal] = useState(0);
  const [showWord, setShowWord] = useState(false);
  const [particles, setParticles] = useState([]);

  const theme = THEMES[selectedThemeId];

  useEffect(() => {
    const p = Array.from({ length: 14 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      char: theme.particles[Math.floor(Math.random() * theme.particles.length)],
      duration: 3 + Math.random() * 4,
      delay: Math.random() * 3,
      size: 10 + Math.random() * 20,
    }));
    setParticles(p);
  }, [screen, selectedThemeId]);

  function startGame() {
    const pair = theme.pairs[Math.floor(Math.random() * theme.pairs.length)];
    const totalPlayers = playerCount;
    const shuffledChars = shuffle(theme.characters).slice(0, totalPlayers);
    const indices = shuffle(Array.from({ length: totalPlayers }, (_, i) => i));
    const undercoverIndices = indices.slice(0, undercoverCount);
    const mrWhiteIndex = mrWhite ? indices[undercoverCount] : -1;

    // Les bots occupent les dernières positions
    const botStartIndex = totalPlayers - botCount;

    const roles = Array.from({ length: totalPlayers }, (_, i) => {
      const isBot = i >= botStartIndex;
      const role = undercoverIndices.includes(i) ? "undercover"
        : i === mrWhiteIndex ? "mrwhite"
        : "civil";
      const word = role === "undercover" ? pair.undercover
        : role === "mrwhite" ? "???"
        : pair.civil;
      return { name: shuffledChars[i], role, word, isBot };
    });

    // S'assurer que le joueur 0 n'est pas Mr. White
    // Si c'est le cas, on échange avec le premier non-Mr. White
    if (roles[0]?.role === "mrwhite") {
      const swapIdx = roles.findIndex((r, i) => i > 0 && r.role !== "mrwhite");
      if (swapIdx !== -1) {
        [roles[0], roles[swapIdx]] = [roles[swapIdx], roles[0]];
      }
    }

    setPlayers(roles);
    setCurrentReveal(0);
    setShowWord(false);
    setScreen("reveal");
  }

  // Mode: local | remote | null (not chosen yet)
  if (screen === "modeSelect") return (
    <ModeSelectScreen theme={theme} onLocal={() => setScreen("home")} onRemote={() => setScreen("remoteSetup")} onBack={onBack} />
  );
  if (screen === "remoteSetup") return (
    <RemoteSetupScreen theme={theme} selectedThemeId={selectedThemeId} setSelectedThemeId={setSelectedThemeId} onBack={() => setScreen("modeSelect")} />
  );

  return (
    <div style={{
      minHeight: "100vh",
      background: theme.bg,
      fontFamily: "'Bangers', 'Impact', cursive",
      color: "#fff",
      overflowX: "hidden",
      position: "relative",
      transition: "background 0.5s ease",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bangers&family=Rajdhani:wght@500;700&display=swap');
        @keyframes float {
          from { transform: translateY(0px) rotate(0deg); opacity: 0.1; }
          to { transform: translateY(-30px) rotate(15deg); opacity: 0.25; }
        }
        @keyframes slideUp {
          from { transform: translateY(40px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes zoomIn {
          from { transform: scale(0.5); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          20% { transform: translateX(-5px); }
          40% { transform: translateX(5px); }
          60% { transform: translateX(-3px); }
          80% { transform: translateX(3px); }
        }
        .card {
          background: rgba(255,255,255,0.04);
          border-radius: 16px;
          padding: 24px;
          backdrop-filter: blur(10px);
          animation: slideUp 0.4s ease forwards;
        }
        .counter-btn {
          width: 44px; height: 44px; border-radius: 8px;
          font-size: 24px; cursor: pointer;
          font-family: 'Bangers', cursive;
          transition: all 0.15s;
          display: flex; align-items: center; justify-content: center;
          background: rgba(255,255,255,0.08);
          border: 1px solid rgba(255,255,255,0.15);
          color: #fff;
        }
        .counter-btn:active { transform: scale(0.9); }
        .role-badge-civil {
          background: linear-gradient(135deg, #1a4a1a, #2d7a2d);
          border: 2px solid #4caf50 !important; color: #a5d6a7;
        }
        .role-badge-undercover {
          background: linear-gradient(135deg, #4a0000, #8b0000);
          border: 2px solid #f44336 !important; color: #ffcdd2;
          animation: shake 0.5s ease;
        }
        .role-badge-mrwhite {
          background: linear-gradient(135deg, #1a1a4a, #2d2d8b);
          border: 2px solid #9c27b0 !important; color: #e1bee7;
        }
        .word-reveal { animation: zoomIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) forwards; }
        .theme-option {
          border-radius: 12px; padding: 14px 16px;
          cursor: pointer; transition: all 0.2s;
          display: flex; align-items: center; gap: 12px;
          border: 2px solid transparent;
          font-family: 'Rajdhani', sans-serif;
          background: rgba(255,255,255,0.04);
        }
        .theme-option:active { transform: scale(0.98); }
      `}</style>

      {/* Particles */}
      {particles.map(p => (
        <div key={p.id} style={{
          position: "fixed", left: `${p.x}%`, top: `${p.y}%`,
          fontSize: `${p.size}px`, opacity: 0.15,
          animation: `float ${p.duration}s ease-in-out ${p.delay}s infinite alternate`,
          pointerEvents: "none", zIndex: 0,
        }}>{p.char}</div>
      ))}

      <div style={{ position: "relative", zIndex: 1, minHeight: "100vh", display: "flex", flexDirection: "column" }}>
        {screen === "home" && (
          <HomeScreen theme={theme} selectedThemeId={selectedThemeId} setSelectedThemeId={setSelectedThemeId} onStart={() => setScreen("setup")} onBack={onBack} />
        )}
        {screen === "setup" && (
          <SetupScreen
            theme={theme}
            playerCount={playerCount} setPlayerCount={setPlayerCount}
            undercoverCount={undercoverCount} setUndercoverCount={setUndercoverCount}
            mrWhite={mrWhite} setMrWhite={setMrWhite}
            botCount={botCount} setBotCount={setBotCount}
            onStart={startGame} onBack={() => setScreen("home")}
          />
        )}
        {screen === "reveal" && (
          <RevealScreen
            theme={theme} players={players}
            currentReveal={currentReveal} setCurrentReveal={setCurrentReveal}
            showWord={showWord} setShowWord={setShowWord}
            onDone={() => setScreen("play")}
          />
        )}
        {screen === "play" && (
          <PlayScreen
            theme={theme} players={players}
            onRestart={() => setScreen("home")} onNewGame={startGame}
          />
        )}
      </div>
    </div>
  );
}

// ─── MODE SELECT ──────────────────────────────────────────────────────────────
function ModeSelectScreen({ theme, onLocal, onRemote, onBack }) {
  return (
    <div style={{ minHeight: "100vh", background: theme.bg, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 24, gap: 28, fontFamily: "'Bangers', cursive", color: "#fff" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Bangers&family=Rajdhani:wght@500;700&display=swap');`}</style>
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 72, marginBottom: 8 }}><ThemeIcon t={theme} /></div>
        <h1 style={{ fontSize: 56, letterSpacing: 4, margin: 0, lineHeight: 1, backgroundImage: `linear-gradient(135deg, ${theme.accent}, ${theme.accentText}, ${theme.accentAlt})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>UNDERCOVER</h1>
        <p style={{ fontFamily: "'Rajdhani', sans-serif", color: "#888", letterSpacing: 3, fontSize: 13, marginTop: 8, textTransform: "uppercase" }}>Choisis ton mode de jeu</p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 16, width: "100%" }}>
        {/* Local */}
        <div onClick={onLocal} style={{ background: `${theme.accent}10`, border: `2px solid ${theme.accent}60`, borderRadius: 20, padding: "28px 24px", cursor: "pointer", textAlign: "center", transition: "all 0.2s" }}>
          <div style={{ fontSize: 48, marginBottom: 8 }}>📱</div>
          <div style={{ fontSize: 28, letterSpacing: 2, color: theme.accentText }}>MODE LOCAL</div>
          <div style={{ fontFamily: "'Rajdhani', sans-serif", color: "#aaa", fontSize: 14, marginTop: 6 }}>
            Un seul téléphone — on se le passe à tour de rôle
          </div>
        </div>

        {/* Remote */}
        <div onClick={onRemote} style={{ background: "rgba(56,189,248,0.08)", border: "2px solid rgba(56,189,248,0.4)", borderRadius: 20, padding: "28px 24px", cursor: "pointer", textAlign: "center", transition: "all 0.2s" }}>
          <div style={{ fontSize: 48, marginBottom: 8 }}>🌐</div>
          <div style={{ fontSize: 28, letterSpacing: 2, color: "#7dd3fc" }}>MODE DISTANCE</div>
          <div style={{ fontFamily: "'Rajdhani', sans-serif", color: "#aaa", fontSize: 14, marginTop: 6 }}>
            Chaque joueur sur son propre téléphone — jouez partout
          </div>
        </div>
      </div>

      <button onClick={onBack} style={{ background: "transparent", color: "#666", border: "1px solid rgba(255,255,255,0.1)", padding: "12px", fontSize: 16, fontFamily: "'Bangers', cursive", letterSpacing: 2, borderRadius: 8, cursor: "pointer", width: "100%", textTransform: "uppercase" }}>← MENU PRINCIPAL</button>
    </div>
  );
}

// ─── REMOTE SETUP ─────────────────────────────────────────────────────────────
function RemoteSetupScreen({ theme, selectedThemeId, setSelectedThemeId, onBack }) {
  const [playerCount, setPlayerCount] = useState(4);
  const [undercoverCount, setUndercoverCount] = useState(1);
  const [mrWhite, setMrWhite] = useState(false);
  const [gameId, setGameId] = useState(null);
  const [gameLinks, setGameLinks] = useState([]);
  const [creating, setCreating] = useState(false);
  const t = THEMES[selectedThemeId];
  const maxUndercover = Math.floor((playerCount - (mrWhite ? 1 : 0)) / 2);
  const safeUC = Math.min(undercoverCount, maxUndercover);

  async function createGame() {
    setCreating(true);
    try {
      const db = await getDb();
      if (!db) { alert("Service indisponible"); setCreating(false); return; }

      const pair = t.pairs[Math.floor(Math.random() * t.pairs.length)];
      const chars = shuffle([...t.characters]).slice(0, playerCount);
      const indices = shuffle(Array.from({ length: playerCount }, (_, i) => i));
      const undercoverIndices = indices.slice(0, safeUC);
      const mrWhiteIndex = mrWhite ? indices[safeUC] : -1;

      const roles = Array.from({ length: playerCount }, (_, i) => {
        const role = undercoverIndices.includes(i) ? "undercover" : i === mrWhiteIndex ? "mrwhite" : "civil";
        const word = role === "undercover" ? pair.undercover : role === "mrwhite" ? "???" : pair.civil;
        return { name: chars[i], role, word };
      });

      // Ensure player 0 is not Mr. White
      if (roles[0]?.role === "mrwhite") {
        const swapIdx = roles.findIndex((r, i) => i > 0 && r.role !== "mrwhite");
        if (swapIdx !== -1) [roles[0], roles[swapIdx]] = [roles[swapIdx], roles[0]];
      }

      const id = Math.random().toString(36).slice(2, 8).toUpperCase();
      await db.doc(`games/${id}`).set({
        roles,
        theme: selectedThemeId,
        status: "waiting",
        eliminated: [],
        createdAt: Date.now(),
      });

      const base = window.location.href.split("?")[0];
      const links = roles.map((_, i) => `${base}?game=${id}&player=${i}`);
      setGameId(id);
      setGameLinks(links);
    } catch(e) {
      console.error(e);
      alert("Erreur lors de la création : " + (e?.message || e?.details || JSON.stringify(e)));
    }
    setCreating(false);
  }

  if (gameId) return <RemoteHostScreen gameId={gameId} gameLinks={gameLinks} theme={t} onBack={onBack} />;

  return (
    <div style={{ minHeight: "100vh", background: theme.bg, fontFamily: "'Bangers', cursive", color: "#fff", padding: 24, display: "flex", flexDirection: "column", gap: 20, paddingTop: 48 }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Bangers&family=Rajdhani:wght@500;700&display=swap'); .card{background:rgba(255,255,255,0.04);border-radius:16px;padding:24px;backdrop-filter:blur(10px);} .counter-btn{width:44px;height:44px;border-radius:8px;font-size:24px;cursor:pointer;font-family:'Bangers',cursive;transition:all 0.15s;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.15);color:#fff;}`}</style>

      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <button onClick={onBack} style={{ background: "transparent", border: "1px solid rgba(255,255,255,0.2)", color: "#888", borderRadius: 8, padding: "8px 14px", cursor: "pointer", fontFamily: "'Bangers', cursive", fontSize: 16 }}>←</button>
        <div>
          <h2 style={{ fontSize: 32, margin: 0, color: "#7dd3fc", letterSpacing: 3 }}>MODE DISTANCE</h2>
          <p style={{ fontFamily: "'Rajdhani', sans-serif", color: "#888", margin: 0, fontSize: 12, letterSpacing: 2, textTransform: "uppercase" }}>Configuration de la partie</p>
        </div>
      </div>

      {/* Theme selector */}
      <div className="card" style={{ border: `1px solid ${theme.accent}30` }}>
        <div style={{ fontFamily: "'Rajdhani', sans-serif", color: theme.accent, fontSize: 13, letterSpacing: 2, marginBottom: 12, textTransform: "uppercase" }}>🎨 Thème</div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {Object.values(THEMES).map(th => (
            <div key={th.id} onClick={() => setSelectedThemeId(th.id)} style={{ padding: "8px 14px", borderRadius: 10, cursor: "pointer", background: selectedThemeId === th.id ? `${th.accent}20` : "rgba(255,255,255,0.04)", border: `1px solid ${selectedThemeId === th.id ? th.accent : "rgba(255,255,255,0.1)"}`, fontFamily: "'Rajdhani', sans-serif", fontSize: 13, color: selectedThemeId === th.id ? th.accentText : "#aaa", transition: "all 0.15s" }}>
              <ThemeIcon t={th} /> {th.label}
            </div>
          ))}
        </div>
      </div>

      {/* Players */}
      <div className="card" style={{ border: `1px solid ${theme.accent}30` }}>
        <div style={{ fontFamily: "'Rajdhani', sans-serif", color: theme.accent, fontSize: 13, letterSpacing: 2, marginBottom: 16, textTransform: "uppercase" }}>👥 Nombre de joueurs</div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <button className="counter-btn" onClick={() => setPlayerCount(Math.max(3, playerCount - 1))}>−</button>
          <span style={{ fontSize: 52, color: theme.accentText }}>{playerCount}</span>
          <button className="counter-btn" onClick={() => setPlayerCount(Math.min(12, playerCount + 1))}>+</button>
        </div>
      </div>

      {/* Undercovers */}
      <div className="card" style={{ border: "1px solid rgba(244,67,54,0.3)" }}>
        <div style={{ fontFamily: "'Rajdhani', sans-serif", color: "#f44336", fontSize: 13, letterSpacing: 2, marginBottom: 16, textTransform: "uppercase" }}>🕵️ Undercovers</div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <button className="counter-btn" onClick={() => setUndercoverCount(Math.max(1, safeUC - 1))}>−</button>
          <span style={{ fontSize: 52, color: "#f44336" }}>{safeUC}</span>
          <button className="counter-btn" onClick={() => setUndercoverCount(Math.min(maxUndercover, safeUC + 1))}>+</button>
        </div>
      </div>

      {/* Mr White */}
      <div className="card" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", border: "1px solid rgba(156,39,176,0.3)" }}>
        <div>
          <div style={{ fontSize: 20, marginBottom: 4 }}>🤷 Mr. White</div>
          <div style={{ fontFamily: "'Rajdhani', sans-serif", color: "#888", fontSize: 13 }}>Un joueur sans aucun mot</div>
        </div>
        <div onClick={() => setMrWhite(!mrWhite)} style={{ width: 56, height: 30, borderRadius: 15, background: mrWhite ? "linear-gradient(135deg, #7b1fa2, #9c27b0)" : "rgba(255,255,255,0.1)", border: mrWhite ? "1px solid #ce93d8" : "1px solid rgba(255,255,255,0.2)", cursor: "pointer", position: "relative", transition: "all 0.3s" }}>
          <div style={{ position: "absolute", top: 3, left: mrWhite ? 28 : 3, width: 22, height: 22, borderRadius: "50%", background: mrWhite ? "#e1bee7" : "#666", transition: "all 0.3s" }} />
        </div>
      </div>

      <button onClick={createGame} disabled={creating} style={{ background: "linear-gradient(135deg, #38bdf8, #0ea5e9)", color: "#000", border: "none", padding: "16px 32px", fontSize: 22, fontFamily: "'Bangers', cursive", letterSpacing: 2, borderRadius: 8, cursor: creating ? "wait" : "pointer", width: "100%", textTransform: "uppercase", opacity: creating ? 0.7 : 1 }}>
        {creating ? "⏳ CRÉATION..." : "🌐 CRÉER LA PARTIE"}
      </button>
    </div>
  );
}

// ─── REMOTE HOST ──────────────────────────────────────────────────────────────
function RemoteHostScreen({ gameId, gameLinks, theme, onBack }) {
  const [gameData, setGameData] = useState(null);
  const [copied, setCopied] = useState(null);
  const [showRoles, setShowRoles] = useState(false);
  const [confirmReveal, setConfirmReveal] = useState(false);
  const [eliminated, setEliminated] = useState([]);

  useEffect(() => {
    let unsub;
    (async () => {
      const db = await getDb();
      if (!db) return;
      unsub = db.doc(`games/${gameId}`).onSnapshot(snap => {
        if (snap.exists) setGameData(snap.data);
      });
    })();
    return () => unsub?.();
  }, [gameId]);

  async function startGame() {
    const db = await getDb();
    await db.doc(`games/${gameId}`).update({ status: "playing" });
  }

  async function toggleEliminate(i) {
    const db = await getDb();
    const current = gameData?.eliminated || [];
    const next = current.includes(i) ? current.filter(x => x !== i) : [...current, i];
    const { [i]: _, ...mwGuesses } = gameData?.mwGuesses || {};
    await db.doc(`games/${gameId}`).update({ eliminated: next, mwGuesses });
  }

  async function revealRoles() {
    const db = await getDb();
    await db.doc(`games/${gameId}`).update({ status: "revealed" });
    setShowRoles(true);
    setConfirmReveal(false);
  }

  function copyLink(link, i) {
    navigator.clipboard.writeText(link).then(() => {
      setCopied(i);
      setTimeout(() => setCopied(null), 2000);
    });
  }

  const roles = gameData?.roles || [];
  const status = gameData?.status || "waiting";
  const elim = gameData?.eliminated || eliminated;
  const activePlayers = roles.filter((_, i) => !elim.includes(i));
  const activeUC = activePlayers.filter(p => p.role === "undercover").length;
  const activeCivils = activePlayers.filter(p => p.role === "civil").length;
  const activeMW = activePlayers.filter(p => p.role === "mrwhite").length;
  const gameStatus = getGameStatus(roles, elim, gameData?.mwGuesses || {});

  return (
    <div style={{ minHeight: "100vh", background: theme.bg, fontFamily: "'Bangers', cursive", color: "#fff", padding: "24px", paddingTop: 40, display: "flex", flexDirection: "column", gap: 16 }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Bangers&family=Rajdhani:wght@500;700&display=swap'); .card{background:rgba(255,255,255,0.04);border-radius:16px;padding:20px;backdrop-filter:blur(10px);} .word-reveal{animation:zoomIn 0.4s cubic-bezier(0.34,1.56,0.64,1) forwards;} @keyframes zoomIn{from{transform:scale(0.5);opacity:0;}to{transform:scale(1);opacity:1;}}`}</style>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <button onClick={onBack} style={{ background: "transparent", border: "1px solid rgba(255,255,255,0.15)", color: "#888", borderRadius: 8, padding: "6px 12px", cursor: "pointer", fontFamily: "'Bangers', cursive", fontSize: 14 }}>← MENU</button>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 22, color: theme.accentText, letterSpacing: 2 }}>🌐 HÔTE</div>
          <div style={{ fontFamily: "'Rajdhani', sans-serif", color: "#888", fontSize: 11, letterSpacing: 2 }}>CODE : {gameId}</div>
        </div>
        <div style={{ fontFamily: "'Rajdhani', sans-serif", color: theme.accent, fontSize: 12 }}><ThemeIcon t={theme} /> {theme.label}</div>
      </div>

      {/* Waiting phase: show links */}
      {status === "waiting" && (
        <div className="card" style={{ border: `1px solid ${theme.accent}30` }}>
          <div style={{ fontFamily: "'Rajdhani', sans-serif", color: theme.accent, fontSize: 13, letterSpacing: 2, textTransform: "uppercase", marginBottom: 12 }}>📤 Envoie ces liens à chaque joueur</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {gameLinks.map((link, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, background: "rgba(255,255,255,0.04)", borderRadius: 10, padding: "10px 12px" }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 16, letterSpacing: 1, color: theme.accentText }}>{roles[i]?.name || `Joueur ${i+1}`}</div>
                  <div style={{ fontFamily: "'Rajdhani', sans-serif", color: "#666", fontSize: 11, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{link}</div>
                </div>
                <button onClick={() => copyLink(link, i)} style={{ background: copied === i ? "#4caf50" : `${theme.accent}20`, border: `1px solid ${copied === i ? "#4caf50" : theme.accent}`, color: copied === i ? "#fff" : theme.accent, borderRadius: 8, padding: "6px 12px", cursor: "pointer", fontFamily: "'Bangers', cursive", fontSize: 13, letterSpacing: 1, whiteSpace: "nowrap", transition: "all 0.2s" }}>
                  {copied === i ? "✓ COPIÉ" : "📋 COPIER"}
                </button>
              </div>
            ))}
          </div>
          <button onClick={startGame} style={{ background: `linear-gradient(135deg, ${theme.accent}, ${theme.accentAlt})`, color: "#000", border: "none", padding: "14px 32px", fontSize: 20, fontFamily: "'Bangers', cursive", letterSpacing: 2, borderRadius: 8, cursor: "pointer", width: "100%", textTransform: "uppercase", marginTop: 16 }}>
            🎮 TOUT LE MONDE EST PRÊT — DÉMARRER
          </button>
        </div>
      )}

      {/* Playing phase */}
      {(status === "playing" || status === "revealed") && (
        <>
          {gameStatus && <WinBanner status={gameStatus} />}

          {/* Stats */}
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "center" }}>
            {[{label:"Civils",count:activeCivils,color:"#4caf50"},{label:"Undercover",count:activeUC,color:"#f44336"},{label:"Mr. White",count:activeMW,color:"#9c27b0"}].filter(s=>s.count>0).map(s=>(
              <div key={s.label} style={{ background: "rgba(255,255,255,0.05)", border: `1px solid ${s.color}40`, borderRadius: 8, padding: "8px 14px", textAlign: "center", fontFamily: "'Rajdhani', sans-serif" }}>
                <div style={{ fontSize: 20, color: s.color, fontWeight: 700 }}>{s.count}</div>
                <div style={{ fontSize: 11, color: "#888", textTransform: "uppercase" }}>{s.label}</div>
              </div>
            ))}
          </div>

          {/* Player list */}
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {roles.map((player, i) => {
              const isOut = elim.includes(i);
              return (
                <div key={i} onClick={() => toggleEliminate(i)} style={{ background: isOut ? "rgba(255,255,255,0.02)" : "rgba(255,255,255,0.06)", border: isOut ? "1px solid rgba(255,255,255,0.05)" : `1px solid ${theme.accent}30`, borderRadius: 12, padding: "14px 18px", display: "flex", alignItems: "center", justifyContent: "space-between", cursor: "pointer", opacity: isOut ? 0.35 : 1, filter: isOut ? "grayscale(1)" : "none", transition: "all 0.2s" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <span style={{ fontSize: 28 }}>{isOut ? "💀" : theme.playerEmojis[i % theme.playerEmojis.length]}</span>
                    <div>
                      <div style={{ fontSize: 20, letterSpacing: 1, textDecoration: isOut ? "line-through" : "none", color: isOut ? "#666" : "#fff" }}>{player.name}</div>
                      {(showRoles || status === "revealed") && (
                        <div style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: 13, color: player.role === "undercover" ? "#f44336" : player.role === "mrwhite" ? "#ce93d8" : "#4caf50", marginTop: 2 }}>
                          {player.role === "undercover" ? "🕵️ UNDERCOVER" : player.role === "mrwhite" ? "❓ MR. WHITE" : "✅ CIVIL"} — {player.word}
                        </div>
                      )}
                    </div>
                  </div>
                  <div style={{ fontSize: 12, color: isOut ? "#555" : theme.accent, fontFamily: "'Rajdhani', sans-serif", letterSpacing: 1 }}>
                    {isOut ? "ÉLIMINÉ" : "ACTIF"}
                  </div>
                </div>
              );
            })}
          </div>

          {!showRoles && status !== "revealed" && (
            <button style={{ background: "transparent", color: "#ce93d8", border: "2px solid #9c27b0", padding: "12px 24px", fontSize: 18, fontFamily: "'Bangers', cursive", letterSpacing: 2, borderRadius: 8, cursor: "pointer", width: "100%", textTransform: "uppercase" }} onClick={() => setConfirmReveal(true)}>
              🔍 RÉVÉLER LES RÔLES
            </button>
          )}

          {confirmReveal && (
            <div className="card word-reveal" style={{ textAlign: "center", background: "rgba(156,39,176,0.1)", border: "1px solid #9c27b0" }}>
              <p style={{ fontFamily: "'Rajdhani', sans-serif", color: "#ce93d8", fontSize: 15, margin: "0 0 16px" }}>Révéler met fin à la partie. Confirmer ?</p>
              <div style={{ display: "flex", gap: 12 }}>
                <button style={{ flex: 1, background: "transparent", color: "#ce93d8", border: "2px solid #9c27b0", padding: "12px", fontSize: 18, fontFamily: "'Bangers', cursive", letterSpacing: 2, borderRadius: 8, cursor: "pointer", textTransform: "uppercase" }} onClick={revealRoles}>✅ OUI</button>
                <button style={{ flex: 1, background: "transparent", color: theme.accent, border: `2px solid ${theme.accent}`, padding: "12px", fontSize: 18, fontFamily: "'Bangers', cursive", letterSpacing: 2, borderRadius: 8, cursor: "pointer", textTransform: "uppercase" }} onClick={() => setConfirmReveal(false)}>❌ NON</button>
              </div>
            </div>
          )}

          <div style={{ display: "flex", gap: 12 }}>
            <button style={{ flex: 1, background: "transparent", color: theme.accent, border: `2px solid ${theme.accent}`, padding: "12px 24px", fontSize: 18, fontFamily: "'Bangers', cursive", letterSpacing: 2, borderRadius: 8, cursor: "pointer", textTransform: "uppercase" }} onClick={onBack}>🏠 ACCUEIL</button>
          </div>
        </>
      )}
    </div>
  );
}

// ─── REMOTE PLAYER ────────────────────────────────────────────────────────────
function RemotePlayerScreen({ gameId, playerIndex }) {
  const [gameData, setGameData] = useState(null);
  const [wordRevealed, setWordRevealed] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let unsub;
    (async () => {
      const db = await getDb();
      if (!db) { setLoading(false); return; }
      unsub = db.doc(`games/${gameId}`).onSnapshot(snap => {
        setGameData(snap.exists ? snap.data : null);
        setLoading(false);
      });
    })();
    return () => unsub?.();
  }, [gameId]);

  if (loading) return (
    <div style={{ minHeight: "100vh", background: "#0a0a1a", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontFamily: "'Bangers', cursive", fontSize: 28 }}>
      ⏳ Chargement...
    </div>
  );

  if (!gameData) return (
    <div style={{ minHeight: "100vh", background: "#0a0a1a", display: "flex", alignItems: "center", justifyContent: "center", color: "#f44336", fontFamily: "'Bangers', cursive", fontSize: 24, textAlign: "center", padding: 24 }}>
      ❌ Partie introuvable.<br/>Demande un nouveau lien à l'hôte.
    </div>
  );

  const theme = THEMES[gameData.theme] || THEMES.dbz;
  const player = gameData.roles?.[playerIndex];
  const status = gameData.status;
  const isEliminated = gameData.eliminated?.includes(playerIndex);

  if (!player) return (
    <div style={{ minHeight: "100vh", background: theme.bg, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontFamily: "'Bangers', cursive", fontSize: 24, textAlign: "center", padding: 24 }}>
      ❌ Joueur introuvable.
    </div>
  );

  return (
    <div style={{ minHeight: "100vh", background: theme.bg, fontFamily: "'Bangers', cursive", color: "#fff", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 24, gap: 24 }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Bangers&family=Rajdhani:wght@500;700&display=swap'); @keyframes zoomIn{from{transform:scale(0.5);opacity:0;}to{transform:scale(1);opacity:1;}} .word-reveal{animation:zoomIn 0.4s cubic-bezier(0.34,1.56,0.64,1) forwards;}`}</style>

      {/* Header */}
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 48, marginBottom: 4 }}><ThemeIcon t={theme} /></div>
        <div style={{ fontSize: 28, letterSpacing: 2, color: theme.accentText }}>{player.name}</div>
        <div style={{ fontFamily: "'Rajdhani', sans-serif", color: "#888", fontSize: 12, letterSpacing: 2, textTransform: "uppercase" }}>Partie : {gameId}</div>
      </div>

      {/* Waiting */}
      {status === "waiting" && (
        <div style={{ background: "rgba(255,255,255,0.04)", border: `1px solid ${theme.accent}30`, borderRadius: 16, padding: 32, textAlign: "center", width: "100%" }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>⏳</div>
          <div style={{ fontSize: 24, color: theme.accentText, letterSpacing: 2 }}>En attente du démarrage...</div>
          <div style={{ fontFamily: "'Rajdhani', sans-serif", color: "#888", fontSize: 14, marginTop: 8 }}>L'hôte va lancer la partie</div>
        </div>
      )}

      {/* Playing */}
      {(status === "playing" || status === "revealed") && (
        <>
          {getGameStatus(gameData.roles, gameData.eliminated || [], gameData.mwGuesses || {}) === "mrwhite" && <WinBanner status="mrwhite" />}
          {isEliminated && player.role === "mrwhite" && gameData.mwGuesses?.[playerIndex] === undefined && status !== "revealed" && (
            <MrWhiteGuess onSubmit={async w => {
              const db = await getDb();
              await db.doc(`games/${gameId}`).update({ mwGuesses: { ...(gameData.mwGuesses || {}), [playerIndex]: w } });
            }} />
          )}
          {isEliminated ? (
            <div style={{ background: "rgba(244,67,54,0.1)", border: "2px solid #f44336", borderRadius: 16, padding: 32, textAlign: "center", width: "100%" }}>
              <div style={{ fontSize: 64 }}>💀</div>
              <div style={{ fontSize: 32, color: "#f44336", letterSpacing: 2 }}>ÉLIMINÉ</div>
              {status === "revealed" && (
                <div style={{ fontFamily: "'Rajdhani', sans-serif", color: "#aaa", fontSize: 15, marginTop: 12 }}>
                  Tu étais : <span style={{ color: player.role === "undercover" ? "#f44336" : player.role === "mrwhite" ? "#ce93d8" : "#4caf50" }}>
                    {player.role === "undercover" ? "🕵️ UNDERCOVER" : player.role === "mrwhite" ? "❓ MR. WHITE" : "✅ CIVIL"}
                  </span>
                  <br/>Mot : <span style={{ color: theme.accentText }}>{player.word}</span>
                </div>
              )}
            </div>
          ) : !wordRevealed ? (
            <button onClick={() => setWordRevealed(true)} style={{ background: `linear-gradient(135deg, ${theme.accent}, ${theme.accentAlt})`, color: "#000", border: "none", padding: "20px 32px", fontSize: 24, fontFamily: "'Bangers', cursive", letterSpacing: 2, borderRadius: 8, cursor: "pointer", width: "100%", textTransform: "uppercase", boxShadow: `0 0 20px ${theme.accent}50` }}>
              👁️ VOIR MON MOT
            </button>
          ) : (
            <div className="word-reveal" style={{ display: "flex", flexDirection: "column", gap: 16, width: "100%" }}>
              {player.role === "mrwhite" ? (
                <div style={{ background: "linear-gradient(135deg, #1a1a4a, #2d2d8b)", border: "2px solid #9c27b0", borderRadius: 16, padding: 32, textAlign: "center" }}>
                  <div style={{ fontSize: 48, marginBottom: 8 }}>❓</div>
                  <div style={{ fontSize: 32, letterSpacing: 3, color: "#e1bee7", marginBottom: 4 }}>MR. WHITE</div>
                  <div style={{ fontFamily: "'Rajdhani', sans-serif", color: "#ce93d8", fontSize: 14 }}>Tu ne sais rien... bluff !</div>
                </div>
              ) : (
                <div style={{ background: "rgba(255,255,255,0.04)", border: `2px solid ${theme.accent}60`, borderRadius: 16, padding: 40, textAlign: "center" }}>
                  <div style={{ fontFamily: "'Rajdhani', sans-serif", color: "#888", fontSize: 12, letterSpacing: 2, textTransform: "uppercase", marginBottom: 16 }}>Ton mot secret</div>
                  <div style={{ fontSize: 48, color: theme.accentText, letterSpacing: 2, fontWeight: "bold", textShadow: `0 0 20px ${theme.accent}80` }}>
                    {player.word}
                  </div>
                </div>
              )}
              {status === "revealed" && (
                <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, padding: 16, textAlign: "center", fontFamily: "'Rajdhani', sans-serif" }}>
                  <div style={{ color: "#888", fontSize: 12, letterSpacing: 2, textTransform: "uppercase", marginBottom: 8 }}>Tu étais</div>
                  <div style={{ fontSize: 18, color: player.role === "undercover" ? "#f44336" : player.role === "mrwhite" ? "#ce93d8" : "#4caf50" }}>
                    {player.role === "undercover" ? "🕵️ UNDERCOVER" : player.role === "mrwhite" ? "❓ MR. WHITE" : "✅ CIVIL"}
                  </div>
                </div>
              )}
            </div>
          )}
        </>
      )}

      {/* Status indicator */}
      <div style={{ fontFamily: "'Rajdhani', sans-serif", color: "#555", fontSize: 12, letterSpacing: 2, textAlign: "center", textTransform: "uppercase" }}>
        {status === "waiting" ? "⏳ En attente" : status === "playing" ? "🎮 Partie en cours" : "🏁 Partie terminée"}
      </div>
    </div>
  );
}

// ─── HOME ──────────────────────────────────────────────────────────────────────
function HomeScreen({ theme, selectedThemeId, setSelectedThemeId, onStart, onBack }) {
  const [open, setOpen] = useState(false);

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "100vh", padding: "24px", gap: 28 }}>
      {/* Title */}
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 72, marginBottom: 8, filter: "drop-shadow(0 0 20px rgba(255,255,255,0.3))" }}><ThemeIcon t={theme} /></div>
        <h1 style={{
          fontSize: 64, letterSpacing: 4, margin: 0, lineHeight: 1,
          backgroundImage: `linear-gradient(135deg, ${theme.accent}, ${theme.accentText}, ${theme.accentAlt})`,
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          filter: `drop-shadow(0 0 20px ${theme.accent}80)`,
        }}>
          UNDER<br/>COVER
        </h1>
        <p style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: 14, color: "#aaa", letterSpacing: 3, marginTop: 8, textTransform: "uppercase" }}>
          Jeu de déduction sociale
        </p>
      </div>

      {/* Theme selector */}
      <div style={{ width: "100%" }}>
        <div style={{ fontFamily: "'Rajdhani', sans-serif", color: "#888", fontSize: 12, letterSpacing: 3, textTransform: "uppercase", marginBottom: 10, textAlign: "center" }}>
          🎨 Choisir un thème
        </div>

        {/* Selected theme button */}
        <div
          onClick={() => setOpen(!open)}
          style={{
            background: `rgba(255,255,255,0.06)`,
            border: `2px solid ${theme.accent}`,
            borderRadius: 12, padding: "14px 18px",
            display: "flex", alignItems: "center", justifyContent: "space-between",
            cursor: "pointer", transition: "all 0.2s",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ fontSize: 28 }}><ThemeIcon t={theme} /></span>
            <div>
              <div style={{ fontSize: 22, letterSpacing: 1, color: theme.accentText }}>{theme.label}</div>
              <div style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: 12, color: "#888", letterSpacing: 1 }}>{theme.pairs.length} paires de mots</div>
            </div>
          </div>
          <div style={{ fontSize: 20, color: theme.accent, transition: "transform 0.3s", transform: open ? "rotate(180deg)" : "rotate(0deg)" }}>▾</div>
        </div>

        {/* Dropdown */}
        {open && (
          <div className="word-reveal" style={{
            background: "rgba(10,10,20,0.95)",
            border: `1px solid ${theme.accent}40`,
            borderRadius: 12, marginTop: 8, overflow: "hidden",
            backdropFilter: "blur(20px)",
          }}>
            {Object.values(THEMES).map(t => (
              <div
                key={t.id}
                className="theme-option"
                onClick={() => { setSelectedThemeId(t.id); setOpen(false); }}
                style={{
                  borderRadius: 0,
                  borderLeft: selectedThemeId === t.id ? `4px solid ${t.accent}` : "4px solid transparent",
                  background: selectedThemeId === t.id ? `${t.accent}15` : "transparent",
                  padding: "14px 18px",
                }}
              >
                <span style={{ fontSize: 28 }}><ThemeIcon t={t} /></span>
                <div>
                  <div style={{ fontSize: 18, letterSpacing: 1, color: selectedThemeId === t.id ? t.accentText : "#ccc" }}>{t.label}</div>
                  <div style={{ fontSize: 12, color: "#666", letterSpacing: 1 }}>{t.pairs.length} paires • {t.characters.length} personnages</div>
                </div>
                {selectedThemeId === t.id && <div style={{ marginLeft: "auto", color: t.accent, fontSize: 18 }}>✓</div>}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Rules */}
      <div className="card" style={{ width: "100%", textAlign: "center", border: `1px solid ${theme.accent}30` }}>
        <p style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: 15, color: "#ccc", lineHeight: 1.7, margin: 0 }}>
          Les <span style={{ color: "#4caf50" }}>civils</span> ont le même mot.<br/>
          L'<span style={{ color: "#f44336" }}>undercover</span> a un mot similaire.<br/>
          <span style={{ color: "#ce93d8" }}>Mr. White</span> ne sait rien du tout !<br/>
          Votez pour éliminer l'imposteur.
        </p>
      </div>

      {/* Start */}
      <button
        onClick={onStart}
        style={{
          background: `linear-gradient(135deg, ${theme.accent}, ${theme.accentAlt})`,
          color: "#0a0a1a", border: "none", padding: "16px 32px",
          fontSize: 22, fontFamily: "'Bangers', cursive", letterSpacing: 2,
          borderRadius: 8, cursor: "pointer", width: "100%",
          boxShadow: `0 0 20px ${theme.accent}60, 0 0 40px ${theme.accent}30`,
          transition: "transform 0.1s", textTransform: "uppercase",
        }}
        onMouseDown={e => e.currentTarget.style.transform = "scale(0.97)"}
        onMouseUp={e => e.currentTarget.style.transform = "scale(1)"}
      >
        <ThemeIcon t={theme} /> COMMENCER <ThemeIcon t={theme} />
      </button>
    </div>
  );
}

// ─── SETUP ─────────────────────────────────────────────────────────────────────
function SetupScreen({ theme, playerCount, setPlayerCount, undercoverCount, setUndercoverCount, mrWhite, setMrWhite, botCount, setBotCount, onStart, onBack }) {
  const maxUndercover = Math.floor((playerCount - (mrWhite ? 1 : 0)) / 2);
  const safeUC = Math.min(undercoverCount, maxUndercover);
  const humanCount = playerCount - botCount;

  const BtnPrimary = ({ children, onClick, style = {} }) => (
    <button onClick={onClick} style={{
      background: `linear-gradient(135deg, ${theme.accent}, ${theme.accentAlt})`,
      color: "#0a0a1a", border: "none", padding: "16px 32px",
      fontSize: 22, fontFamily: "'Bangers', cursive", letterSpacing: 2,
      borderRadius: 8, cursor: "pointer", width: "100%",
      boxShadow: `0 0 20px ${theme.accent}50`,
      textTransform: "uppercase", ...style,
    }}>{children}</button>
  );

  const BtnSecondary = ({ children, onClick }) => (
    <button onClick={onClick} style={{
      background: "transparent", color: theme.accent,
      border: `2px solid ${theme.accent}`, padding: "12px 24px",
      fontSize: 18, fontFamily: "'Bangers', cursive", letterSpacing: 2,
      borderRadius: 8, cursor: "pointer", width: "100%", textTransform: "uppercase",
    }}>{children}</button>
  );

  return (
    <div style={{ padding: "24px", display: "flex", flexDirection: "column", gap: 20, paddingTop: 48 }}>
      <div style={{ textAlign: "center", marginBottom: 4 }}>
        <div style={{ fontSize: 36 }}><ThemeIcon t={theme} /></div>
        <h2 style={{ fontSize: 36, margin: "4px 0 0", color: theme.accent, letterSpacing: 3 }}>CONFIGURATION</h2>
        <p style={{ fontFamily: "'Rajdhani', sans-serif", color: "#888", margin: "4px 0 0", letterSpacing: 2, fontSize: 12, textTransform: "uppercase" }}>{theme.label}</p>
      </div>

      {/* Players */}
      <div className="card" style={{ border: `1px solid ${theme.accent}30` }}>
        <div style={{ fontFamily: "'Rajdhani', sans-serif", color: theme.accent, fontSize: 13, letterSpacing: 2, marginBottom: 16, textTransform: "uppercase" }}>👥 Nombre de joueurs</div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <button className="counter-btn" onClick={() => { const n = Math.max(3, playerCount - 1); setPlayerCount(n); setBotCount(Math.min(botCount, n - 1)); }}>−</button>
          <div style={{ textAlign: "center" }}>
            <span style={{ fontSize: 52, lineHeight: 1, color: theme.accentText }}>{playerCount}</span>
            <div style={{ fontFamily: "'Rajdhani', sans-serif", color: "#888", fontSize: 12, textTransform: "uppercase", letterSpacing: 1 }}>joueurs</div>
          </div>
          <button className="counter-btn" onClick={() => setPlayerCount(Math.min(12, playerCount + 1))}>+</button>
        </div>
      </div>

      {/* Bots */}
      <div className="card" style={{ border: "1px solid rgba(100,200,255,0.3)" }}>
        <div style={{ fontFamily: "'Rajdhani', sans-serif", color: "#60c8ff", fontSize: 13, letterSpacing: 2, marginBottom: 4, textTransform: "uppercase" }}>🤖 Nombre de bots</div>
        <div style={{ fontFamily: "'Rajdhani', sans-serif", color: "#666", fontSize: 11, letterSpacing: 1, marginBottom: 12 }}>Les bots génèrent leurs indices via IA</div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <button className="counter-btn" onClick={() => setBotCount(Math.max(0, botCount - 1))}>−</button>
          <div style={{ textAlign: "center" }}>
            <span style={{ fontSize: 52, lineHeight: 1, color: "#60c8ff" }}>{botCount}</span>
            <div style={{ fontFamily: "'Rajdhani', sans-serif", color: "#888", fontSize: 12, textTransform: "uppercase", letterSpacing: 1 }}>bot{botCount > 1 ? "s" : ""}</div>
          </div>
          <button className="counter-btn" onClick={() => setBotCount(Math.min(playerCount - 1, botCount + 1))}>+</button>
        </div>
      </div>

      {/* Undercovers */}
      <div className="card" style={{ border: "1px solid rgba(244,67,54,0.3)" }}>
        <div style={{ fontFamily: "'Rajdhani', sans-serif", color: "#f44336", fontSize: 13, letterSpacing: 2, marginBottom: 16, textTransform: "uppercase" }}>🕵️ Nombre d'undercovers</div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <button className="counter-btn" onClick={() => setUndercoverCount(Math.max(1, safeUC - 1))}>−</button>
          <div style={{ textAlign: "center" }}>
            <span style={{ fontSize: 52, lineHeight: 1, color: "#f44336" }}>{safeUC}</span>
            <div style={{ fontFamily: "'Rajdhani', sans-serif", color: "#888", fontSize: 12, textTransform: "uppercase", letterSpacing: 1 }}>undercover(s)</div>
          </div>
          <button className="counter-btn" onClick={() => setUndercoverCount(Math.min(maxUndercover, safeUC + 1))}>+</button>
        </div>
      </div>

      {/* Mr White toggle */}
      <div className="card" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", border: "1px solid rgba(156,39,176,0.3)" }}>
        <div>
          <div style={{ fontSize: 22, marginBottom: 4 }}>🤷 Mr. White</div>
          <div style={{ fontFamily: "'Rajdhani', sans-serif", color: "#888", fontSize: 13 }}>Un joueur sans aucun mot</div>
        </div>
        <div onClick={() => setMrWhite(!mrWhite)} style={{
          width: 56, height: 30, borderRadius: 15,
          background: mrWhite ? "linear-gradient(135deg, #7b1fa2, #9c27b0)" : "rgba(255,255,255,0.1)",
          border: mrWhite ? "1px solid #ce93d8" : "1px solid rgba(255,255,255,0.2)",
          cursor: "pointer", position: "relative", transition: "all 0.3s",
        }}>
          <div style={{
            position: "absolute", top: 3, left: mrWhite ? 28 : 3,
            width: 22, height: 22, borderRadius: "50%",
            background: mrWhite ? "#e1bee7" : "#666", transition: "all 0.3s",
          }} />
        </div>
      </div>

      {/* Summary */}
      <div style={{ background: `${theme.accent}08`, border: `1px solid ${theme.accent}15`, borderRadius: 12, padding: "12px 16px", fontFamily: "'Rajdhani', sans-serif", color: "#888", fontSize: 13, textAlign: "center", letterSpacing: 1 }}>
        {playerCount} joueurs • {humanCount} humains • {botCount} bot{botCount > 1 ? "s" : ""} • {safeUC} undercover{safeUC > 1 ? "s" : ""}{mrWhite ? " • 1 Mr. White" : ""}
      </div>

      <BtnPrimary onClick={onStart}>🔥 LANCER LA PARTIE</BtnPrimary>
      <BtnSecondary onClick={onBack}>← RETOUR</BtnSecondary>
    </div>
  );
}

// ─── REVEAL ────────────────────────────────────────────────────────────────────
function RevealScreen({ theme, players, currentReveal, setCurrentReveal, showWord, setShowWord, onDone }) {
  const player = players[currentReveal];
  const isLast = currentReveal === players.length - 1;
  const isBot = player.isBot;

  function next() {
    if (isLast) onDone();
    else { setCurrentReveal(currentReveal + 1); setShowWord(false); }
  }

  // Auto-skip bots après 1.5s
  useEffect(() => {
    if (!isBot) return;
    const t = setTimeout(() => {
      if (isLast) onDone();
      else { setCurrentReveal(prev => prev + 1); setShowWord(false); }
    }, 1500);
    return () => clearTimeout(t);
  }, [currentReveal, isLast, isBot]);

  return (
    <div style={{ padding: "24px", display: "flex", flexDirection: "column", gap: 20, paddingTop: 40, minHeight: "100vh" }}>
      {/* Progress */}
      <div style={{ textAlign: "center" }}>
        <div style={{ fontFamily: "'Rajdhani', sans-serif", color: "#888", fontSize: 12, letterSpacing: 3, textTransform: "uppercase", marginBottom: 8 }}>
          Joueur {currentReveal + 1} / {players.length}
        </div>
        <div style={{ display: "flex", gap: 4, justifyContent: "center", marginBottom: 8 }}>
          {players.map((p, i) => (
            <div key={i} style={{
              height: 3, borderRadius: 2, flex: 1, maxWidth: 32,
              background: i <= currentReveal ? `linear-gradient(90deg, ${theme.accent}, ${theme.accentAlt})` : "rgba(255,255,255,0.1)"
            }} />
          ))}
        </div>
      </div>

      {/* Player card */}
      <div className="card" style={{ textAlign: "center", padding: 32, border: `1px solid ${isBot ? "rgba(100,200,255,0.3)" : theme.accent + "30"}` }}>
        <div style={{ fontSize: 56, marginBottom: 12 }}>
          {isBot ? "🤖" : theme.playerEmojis[currentReveal % theme.playerEmojis.length]}
        </div>
        <h2 style={{ fontSize: 36, margin: 0, color: isBot ? "#60c8ff" : theme.accentText, letterSpacing: 2 }}>{player.name}</h2>
        <p style={{ fontFamily: "'Rajdhani', sans-serif", color: "#888", margin: "8px 0 0", fontSize: 13, letterSpacing: 1 }}>
          {isBot ? "🤖 Bot — attribution du rôle en cours..." : "Passe le téléphone à ce joueur"}
        </p>
      </div>

      {isBot ? (
        <div className="card" style={{ textAlign: "center", border: "1px solid rgba(100,200,255,0.2)", padding: 20 }}>
          <div style={{ fontFamily: "'Rajdhani', sans-serif", color: "#60c8ff", fontSize: 14, letterSpacing: 1 }}>
            ⚙️ Rôle assigné automatiquement
          </div>
        </div>
      ) : !showWord ? (
        <button onClick={() => setShowWord(true)} style={{
          background: `linear-gradient(135deg, ${theme.accent}, ${theme.accentAlt})`,
          color: "#0a0a1a", border: "none", padding: "16px 32px",
          fontSize: 22, fontFamily: "'Bangers', cursive", letterSpacing: 2,
          borderRadius: 8, cursor: "pointer", width: "100%",
          boxShadow: `0 0 20px ${theme.accent}50`, textTransform: "uppercase",
        }}>👁️ VOIR MON MOT</button>
      ) : (
        <div className="word-reveal" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {player.role === "mrwhite" ? (
            <div className="card role-badge-mrwhite" style={{ textAlign: "center", padding: 28 }}>
              <div style={{ fontSize: 40, marginBottom: 8 }}>❓</div>
              <div style={{ fontSize: 28, letterSpacing: 3, marginBottom: 4 }}>MR. WHITE</div>
              <div style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: 14, opacity: 0.8 }}>Tu ne sais rien... bluff !</div>
            </div>
          ) : (
            <div className="card" style={{ textAlign: "center", padding: 40, border: `1px solid ${theme.accent}30` }}>
              <div style={{ fontFamily: "'Rajdhani', sans-serif", color: "#888", fontSize: 12, letterSpacing: 2, textTransform: "uppercase", marginBottom: 16 }}>Ton mot secret</div>
              <div style={{ fontSize: 42, color: theme.accentText, letterSpacing: 2, fontWeight: "bold", textShadow: `0 0 20px ${theme.accent}80` }}>
                {player.word}
              </div>
            </div>
          )}
          <button onClick={next} style={{
            background: `linear-gradient(135deg, ${theme.accent}, ${theme.accentAlt})`,
            color: "#0a0a1a", border: "none", padding: "16px 32px",
            fontSize: 22, fontFamily: "'Bangers', cursive", letterSpacing: 2,
            borderRadius: 8, cursor: "pointer", width: "100%",
            boxShadow: `0 0 20px ${theme.accent}50`, textTransform: "uppercase",
          }}>
            {isLast ? "🎮 COMMENCER À JOUER" : "➡️ JOUEUR SUIVANT"}
          </button>
        </div>
      )}
    </div>
  );
}

// ─── PLAY ──────────────────────────────────────────────────────────────────────
function PlayScreen({ theme, players, onRestart, onNewGame }) {
  const [eliminated, setEliminated] = useState([]);
  const [showRoles, setShowRoles] = useState(false);
  const [confirmReveal, setConfirmReveal] = useState(false);
  const [botHints, setBotHints] = useState({});
  const [mwGuesses, setMwGuesses] = useState({});
  const [round, setRound] = useState(1);

  function newRound() {
    setBotHints({});
    setRound(r => r + 1);
  }

  const activePlayers = players.filter((_, i) => !eliminated.includes(i));
  const activeUC = activePlayers.filter(p => p.role === "undercover").length;
  const activeCivils = activePlayers.filter(p => p.role === "civil").length;
  const activeMW = activePlayers.filter(p => p.role === "mrwhite").length;

  const gameStatus = getGameStatus(players, eliminated, mwGuesses);
  const mwIndex = eliminated.find(i => players[i].role === "mrwhite" && !players[i].isBot && mwGuesses[i] === undefined);

  function getBotHint(player, index) {
    if (botHints[index]) return;
    const usedHints = Object.values(botHints);
    const hint = player.role === "mrwhite"
      ? ["Peut-être","Intéressant","Hmm","Spécial","Mystérieux","Curieux","Étrange","Disons"][Math.floor(Math.random() * 8)]
      : getBotHintLocal(player.word, usedHints);
    setBotHints(prev => ({ ...prev, [index]: hint }));
  }

  const BtnSecondary = ({ children, onClick, style = {} }) => (
    <button onClick={onClick} style={{
      background: "transparent", color: theme.accent,
      border: `2px solid ${theme.accent}`, padding: "12px 24px",
      fontSize: 18, fontFamily: "'Bangers', cursive", letterSpacing: 2,
      borderRadius: 8, cursor: "pointer", width: "100%",
      textTransform: "uppercase", ...style,
    }}>{children}</button>
  );

  return (
    <div style={{ padding: "24px", display: "flex", flexDirection: "column", gap: 20, paddingTop: 40, minHeight: "100vh" }}>
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 32 }}><ThemeIcon t={theme} /></div>
        <h2 style={{ fontSize: 36, margin: "4px 0 0", color: theme.accent, letterSpacing: 3 }}>EN JEU</h2>
        <p style={{ fontFamily: "'Rajdhani', sans-serif", color: "#888", margin: "4px 0 0", fontSize: 12, letterSpacing: 2, textTransform: "uppercase" }}>
          Appuyez sur un joueur pour l'éliminer
        </p>
      </div>

      {gameStatus === "guess" && (
        <MrWhiteGuess onSubmit={w => setMwGuesses(prev => ({ ...prev, [mwIndex]: w }))} />
      )}

      {gameStatus && gameStatus !== "guess" && <WinBanner status={gameStatus} />}

      {/* Stats */}
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "center" }}>
        {[
          { label: "Civils", count: activeCivils, color: "#4caf50" },
          { label: "Undercover", count: activeUC, color: "#f44336" },
          { label: "Mr. White", count: activeMW, color: "#9c27b0" },
        ].filter(s => s.count > 0).map(s => (
          <div key={s.label} style={{ background: "rgba(255,255,255,0.05)", border: `1px solid ${s.color}40`, borderRadius: 8, padding: "8px 14px", textAlign: "center", fontFamily: "'Rajdhani', sans-serif" }}>
            <div style={{ fontSize: 20, color: s.color, fontWeight: 700 }}>{s.count}</div>
            <div style={{ fontSize: 11, color: "#888", textTransform: "uppercase", letterSpacing: 1 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Player list */}
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {players.map((player, i) => {
          const isOut = eliminated.includes(i);
          const isBot = player.isBot;
          const hint = botHints[i];
          return (
            <div key={i} style={{
              background: isOut ? "rgba(255,255,255,0.02)" : isBot ? "rgba(100,200,255,0.04)" : "rgba(255,255,255,0.06)",
              border: isOut ? "1px solid rgba(255,255,255,0.05)" : isBot ? "1px solid rgba(100,200,255,0.25)" : `1px solid ${theme.accent}30`,
              borderRadius: 12, padding: "14px 18px",
              transition: "all 0.2s",
              opacity: isOut ? 0.35 : 1, filter: isOut ? "grayscale(1)" : "none",
            }}>
              <div
                onClick={() => !showRoles && (isOut
                  ? (setEliminated(prev => prev.filter(x => x !== i)), setMwGuesses(({ [i]: _, ...rest }) => rest))
                  : setEliminated(prev => [...prev, i])
                )}
                style={{ cursor: showRoles ? "default" : "pointer", display: "flex", alignItems: "center", justifyContent: "space-between" }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span style={{ fontSize: 28 }}>{isOut ? "💀" : isBot ? "🤖" : theme.playerEmojis[i % theme.playerEmojis.length]}</span>
                  <div>
                    <div style={{ fontSize: 20, letterSpacing: 1, textDecoration: isOut ? "line-through" : "none", color: isOut ? "#666" : isBot ? "#60c8ff" : "#fff" }}>
                      {player.name} {isBot && <span style={{ fontSize: 13, opacity: 0.6 }}>· bot</span>}
                    </div>
                    {showRoles && (
                      <div className="word-reveal" style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: 13, color: player.role === "undercover" ? "#f44336" : player.role === "mrwhite" ? "#ce93d8" : "#4caf50", marginTop: 2 }}>
                        {player.role === "undercover" ? "🕵️ UNDERCOVER" : player.role === "mrwhite" ? "❓ MR. WHITE" : "✅ CIVIL"} — {player.word}
                      </div>
                    )}
                  </div>
                </div>
                {!showRoles && (
                  <div style={{ fontSize: 12, color: isOut ? "#555" : isBot ? "#60c8ff" : theme.accent, fontFamily: "'Rajdhani', sans-serif", letterSpacing: 1 }}>
                    {isOut ? "ÉLIMINÉ" : isBot ? "BOT" : "ACTIF"}
                  </div>
                )}
              </div>

              {/* Bot hint section */}
              {isBot && !isOut && (
                <div style={{ marginTop: 10, borderTop: "1px solid rgba(100,200,255,0.1)", paddingTop: 10 }}>
                  {hint ? (
                    <div className="word-reveal" style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: 15, color: "#e0f0ff", fontStyle: "italic", textAlign: "center" }}>
                      💬 "{hint}"
                    </div>
                  ) : (
                    <button
                      onClick={() => getBotHint(player, i)}
                      style={{
                        background: "rgba(100,200,255,0.1)",
                        border: "1px solid rgba(100,200,255,0.3)",
                        color: "#60c8ff", borderRadius: 8, padding: "8px 14px",
                        fontFamily: "'Rajdhani', sans-serif", fontSize: 13,
                        letterSpacing: 1, cursor: "pointer",
                        width: "100%", textTransform: "uppercase",
                      }}
                    >
                      🤖 Obtenir l'indice du bot
                    </button>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {!showRoles && (
        <BtnSecondary style={{ borderColor: "#9c27b0", color: "#ce93d8" }} onClick={() => setConfirmReveal(true)}>
          🔍 RÉVÉLER LES RÔLES
        </BtnSecondary>
      )}

      {confirmReveal && !showRoles && (
        <div className="word-reveal card" style={{ textAlign: "center", background: "rgba(156,39,176,0.1)", border: "1px solid #9c27b0" }}>
          <p style={{ fontFamily: "'Rajdhani', sans-serif", color: "#ce93d8", fontSize: 15, margin: "0 0 16px" }}>Révéler met fin à la partie. Confirmer ?</p>
          <div style={{ display: "flex", gap: 12 }}>
            <BtnSecondary style={{ borderColor: "#9c27b0", color: "#ce93d8", flex: 1 }} onClick={() => { setShowRoles(true); setConfirmReveal(false); }}>✅ OUI</BtnSecondary>
            <BtnSecondary style={{ flex: 1 }} onClick={() => setConfirmReveal(false)}>❌ NON</BtnSecondary>
          </div>
        </div>
      )}

      {/* Nouvelle manche pour les bots */}
      {players.some(p => p.isBot) && !gameStatus && (
        <BtnSecondary style={{ borderColor: "#60c8ff", color: "#60c8ff" }} onClick={newRound}>
          🤖 NOUVELLE MANCHE (manche {round})
        </BtnSecondary>
      )}

      <div style={{ display: "flex", gap: 12 }}>
        <BtnSecondary style={{ flex: 1 }} onClick={onNewGame}>🔄 REJOUER</BtnSecondary>
        <BtnSecondary style={{ flex: 1 }} onClick={onRestart}>🏠 ACCUEIL</BtnSecondary>
      </div>
    </div>
  );
}



// ═══════════════════════════════════════════════════════
// ENCHÈRES — DONNÉES & COMPOSANTS
// ═══════════════════════════════════════════════════════
// ─── DATA ──────────────────────────────────────────────────────────────────────
const SERIES = {
  dbz: {
    id: "dbz",
    label: "Dragon Ball Z",
    emoji: "🔥",
    accent: "#f5a623",
    accentAlt: "#ff6b00",
    accentText: "#ffdd00",
    bg: "linear-gradient(135deg, #0a0a1a 0%, #1a0500 60%, #0d0d2e 100%)",
    characters: [
      { name: "Goku", power: "⚡⚡⚡⚡⚡", desc: "Super Saiyan légendaire", evolution: "Super Saiyan 3" },
      { name: "Vegeta", power: "⚡⚡⚡⚡⚡", desc: "Prince des Saiyans", evolution: "Super Saiyan 2" },
      { name: "Gohan", power: "⚡⚡⚡⚡", desc: "Fils de Goku", evolution: "Super Saiyan 2" },
      { name: "Piccolo", power: "⚡⚡⚡", desc: "Guerrier Namek", evolution: "Namek fusionné" },
      { name: "Trunks", power: "⚡⚡⚡⚡", desc: "Fils de Vegeta du futur", evolution: "Super Saiyan" },
      { name: "Krilin", power: "⚡⚡", desc: "Meilleur ami de Goku", evolution: "Base" },
      { name: "C-18", power: "⚡⚡⚡", desc: "Cyborg redoutable", evolution: "Androïde" },
      { name: "C-17", power: "⚡⚡⚡", desc: "Frère jumeau de C-18", evolution: "Androïde" },
      { name: "Freezer", power: "⚡⚡⚡⚡", desc: "Seigneur de l'univers", evolution: "Forme finale" },
      { name: "Cell", power: "⚡⚡⚡⚡", desc: "Être parfait", evolution: "Forme parfaite" },
      { name: "Buu", power: "⚡⚡⚡⚡⚡", desc: "Majin déchaîné", evolution: "Buu Pur" },
      { name: "Gotenks", power: "⚡⚡⚡⚡", desc: "Fusion de Goten et Trunks", evolution: "Super Saiyan 3" },
      { name: "Vegeto", power: "⚡⚡⚡⚡⚡", desc: "Fusion Goku & Vegeta", evolution: "Super Saiyan" },
      { name: "Gogeta", power: "⚡⚡⚡⚡⚡", desc: "Fusion par Fusion Dance", evolution: "Super Saiyan" },
      { name: "Broly", power: "⚡⚡⚡⚡⚡", desc: "Super Saiyan légendaire", evolution: "Super Saiyan Légendaire" },
      { name: "Bardock", power: "⚡⚡", desc: "Père de Goku", evolution: "Base" },
      { name: "Raditz", power: "⚡⚡", desc: "Frère de Goku", evolution: "Base" },
      { name: "Nappa", power: "⚡⚡", desc: "Guerrier Saiyan d'élite", evolution: "Grande Ape" },
      { name: "Yamcha", power: "⚡", desc: "Ancien rival de Goku", evolution: "Base" },
      { name: "Ten Shin Han", power: "⚡⚡", desc: "Maître des arts martiaux", evolution: "Base" },
      { name: "Janemba", power: "⚡⚡⚡⚡", desc: "Démon maléfique", evolution: "Super Janemba" },
      { name: "Majin Vegeta", power: "⚡⚡⚡⚡", desc: "Vegeta sous contrôle de Babidi", evolution: "Super Saiyan 2 Majin" },
      { name: "Pikkon", power: "⚡⚡⚡", desc: "Guerrier de l'autre monde", evolution: "Base" },
      { name: "Dabura", power: "⚡⚡⚡", desc: "Roi des démons", evolution: "Base" },
    ],
  },
  dbs: {
    id: "dbs",
    label: "Dragon Ball Super",
    emoji: "✨",
    accent: "#38bdf8",
    accentAlt: "#0ea5e9",
    accentText: "#7dd3fc",
    bg: "linear-gradient(135deg, #000510 0%, #050a20 60%, #000510 100%)",
    characters: [
      { name: "Goku Ultra Instinct", power: "⚡⚡⚡⚡⚡", desc: "Maîtrise de l'instinct", evolution: "Ultra Instinct Maîtrisé" },
      { name: "Vegeta Ultra Ego", power: "⚡⚡⚡⚡⚡", desc: "Puissance du dieu", evolution: "Ultra Ego" },
      { name: "Beerus", power: "⚡⚡⚡⚡⚡", desc: "Dieu de la destruction", evolution: "Dieu de la destruction" },
      { name: "Whis", power: "⚡⚡⚡⚡⚡", desc: "Guide angélique", evolution: "Ange" },
      { name: "Zamasu", power: "⚡⚡⚡⚡", desc: "Kaïo immortel corrompu", evolution: "Zamasu Fusionné" },
      { name: "Goku Black", power: "⚡⚡⚡⚡⚡", desc: "Zamasu dans le corps de Goku", evolution: "Super Saiyan Rosé" },
      { name: "Jiren", power: "⚡⚡⚡⚡⚡", desc: "Le plus fort de l'univers 11", evolution: "Pleine Puissance" },
      { name: "Hit", power: "⚡⚡⚡⚡", desc: "Assassin de l'univers 6", evolution: "Base" },
      { name: "Kefla", power: "⚡⚡⚡⚡⚡", desc: "Fusion de Kale et Caulifla", evolution: "Super Saiyan 2" },
      { name: "Toppo", power: "⚡⚡⚡⚡", desc: "Dieu de la destruction en devenir", evolution: "Dieu de la Destruction" },
      { name: "Broly (DBS)", power: "⚡⚡⚡⚡⚡", desc: "Légende qui s'éveille", evolution: "Super Saiyan Légendaire" },
      { name: "Gogeta SS Blue", power: "⚡⚡⚡⚡⚡", desc: "Fusion ultime Super Saiyan Blue", evolution: "Super Saiyan Blue" },
      { name: "Moro", power: "⚡⚡⚡⚡⚡", desc: "Dévoreur de planètes", evolution: "Moro Absorbé" },
      { name: "Granolah", power: "⚡⚡⚡⚡⚡", desc: "Le guerrier le plus fort", evolution: "Cerealien Ultime" },
      { name: "Gas", power: "⚡⚡⚡⚡⚡", desc: "Heeters transformé", evolution: "Forme Finale" },
      { name: "Freezer Black", power: "⚡⚡⚡⚡⚡", desc: "Freezer forme ultime", evolution: "Black Freezer" },
      { name: "Gohan Beast", power: "⚡⚡⚡⚡⚡", desc: "Potentiel libéré ultime", evolution: "Beast" },
      { name: "Cell Max", power: "⚡⚡⚡⚡⚡", desc: "Cell version améliorée", evolution: "Cell Max" },
      { name: "Caulifla", power: "⚡⚡⚡", desc: "Super Saiyan de l'univers 6", evolution: "Super Saiyan 2" },
      { name: "Kale", power: "⚡⚡⚡⚡", desc: "Super Saiyan légendaire U6", evolution: "Super Saiyan Berserk" },
      { name: "Cabba", power: "⚡⚡", desc: "Premier Saiyan de l'univers 6", evolution: "Super Saiyan" },
      { name: "Android 17 (DBS)", power: "⚡⚡⚡⚡", desc: "Vainqueur du tournoi du pouvoir", evolution: "Androïde" },
      { name: "Dyspo", power: "⚡⚡⚡", desc: "Super vitesse de l'univers 11", evolution: "Base" },
      { name: "Vegeto Blue", power: "⚡⚡⚡⚡⚡", desc: "Fusion Super Saiyan Blue", evolution: "Super Saiyan Blue" },
    ],
  },
};


// ─── MAIN APP (MENU) ────────────────────────────────────────────────────────────
export default function App() {
  const [app, setApp] = useState("menu"); // "menu" | "undercover" | "auction"

  // Check URL params for remote player mode
  const params = new URLSearchParams(window.location.search);
  const remoteGame = params.get("game");
  const remotePlayer = params.get("player");

  // If URL has game+player params, show player view directly
  if (remoteGame && remotePlayer !== null) {
    return <RemotePlayerScreen gameId={remoteGame} playerIndex={parseInt(remotePlayer)} />;
  }

  if (app === "auction") return <AuctionApp onBack={() => setApp("menu")} />;
  if (app === "undercover") return <UndercoverApp onBack={() => setApp("menu")} />;

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #050005 0%, #0a0015 50%, #050005 100%)",
      fontFamily: "'Bangers', cursive",
      color: "#fff",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: 24,
      gap: 32,
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bangers&family=Rajdhani:wght@500;700&display=swap');
        @keyframes float { from { transform: translateY(0) rotate(0deg); opacity:0.1; } to { transform: translateY(-20px) rotate(10deg); opacity:0.2; } }
        @keyframes glow { 0%,100% { filter: drop-shadow(0 0 8px currentColor); } 50% { filter: drop-shadow(0 0 24px currentColor); } }
        @keyframes slideUp { from { transform: translateY(30px); opacity:0; } to { transform: translateY(0); opacity:1; } }
        .menu-card {
          border-radius: 20px; padding: 28px 24px; cursor: pointer;
          transition: all 0.25s; text-align: center;
          animation: slideUp 0.4s ease forwards;
        }
        .menu-card:hover { transform: translateY(-4px) scale(1.02); }
        .menu-card:active { transform: scale(0.98); }
      `}</style>

      {/* Floating particles */}
      {["🐉","⚡","🔥","✨","💥","🌟","👊"].map((c, i) => (
        <div key={i} style={{
          position: "fixed", left: `${10 + i * 13}%`, top: `${15 + (i % 3) * 25}%`,
          fontSize: `${14 + (i % 3) * 8}px`, opacity: 0.12, pointerEvents: "none",
          animation: `float ${3 + i * 0.5}s ease-in-out ${i * 0.4}s infinite alternate`,
        }}>{c}</div>
      ))}

      <div style={{ textAlign: "center", zIndex: 1 }}>
        <div style={{ fontSize: 64, marginBottom: 8 }}>🎮</div>
        <h1 style={{
          fontSize: 56, letterSpacing: 4, margin: 0, lineHeight: 1,
          background: "linear-gradient(135deg, #f5a623, #ffdd00, #38bdf8)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
        }}>
          GAME<br/>HUB
        </h1>
        <p style={{ fontFamily: "'Rajdhani', sans-serif", color: "#888", letterSpacing: 3, fontSize: 13, marginTop: 8, textTransform: "uppercase" }}>
          Choisis ton jeu
        </p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 16, width: "100%", zIndex: 1 }}>

        {/* Undercover */}
        <div className="menu-card" style={{
          background: "rgba(245,166,35,0.08)", border: "2px solid rgba(245,166,35,0.4)",
          animationDelay: "0.1s",
        }} onClick={() => setApp("undercover")}>
          <div style={{ fontSize: 48, marginBottom: 8 }}>🕵️</div>
          <div style={{ fontSize: 32, letterSpacing: 2, color: "#ffdd00" }}>UNDERCOVER</div>
          <div style={{ fontFamily: "'Rajdhani', sans-serif", color: "#aaa", fontSize: 14, marginTop: 6 }}>
            Jeu de déduction sociale • 3 joueurs min
          </div>
          <div style={{ display: "flex", gap: 6, justifyContent: "center", marginTop: 12, flexWrap: "wrap" }}>
            {["DBZ","Yu-Gi-Oh","Pokémon","Star Wars","GOT","HP"].map(t => (
              <span key={t} style={{ background: "rgba(245,166,35,0.15)", border: "1px solid rgba(245,166,35,0.3)", borderRadius: 6, padding: "2px 8px", fontFamily: "'Rajdhani', sans-serif", fontSize: 11, color: "#f5a623", letterSpacing: 1 }}>{t}</span>
            ))}
          </div>
        </div>

        {/* Auction */}
        <div className="menu-card" style={{
          background: "rgba(56,189,248,0.08)", border: "2px solid rgba(56,189,248,0.4)",
          animationDelay: "0.2s",
        }} onClick={() => setApp("auction")}>
          <div style={{ fontSize: 48, marginBottom: 8 }}>🐉</div>
          <div style={{ fontSize: 32, letterSpacing: 2, color: "#7dd3fc" }}>ENCHÈRES</div>
          <div style={{ fontFamily: "'Rajdhani', sans-serif", color: "#aaa", fontSize: 14, marginTop: 6 }}>
            Achetez vos personnages préférés • 2 joueurs min
          </div>
          <div style={{ display: "flex", gap: 6, justifyContent: "center", marginTop: 12 }}>
            {["Dragon Ball Z","Dragon Ball Super"].map(t => (
              <span key={t} style={{ background: "rgba(56,189,248,0.15)", border: "1px solid rgba(56,189,248,0.3)", borderRadius: 6, padding: "2px 8px", fontFamily: "'Rajdhani', sans-serif", fontSize: 11, color: "#38bdf8", letterSpacing: 1 }}>{t}</span>
            ))}
          </div>
        </div>

      </div>

      <p style={{ fontFamily: "'Rajdhani', sans-serif", color: "#444", fontSize: 12, letterSpacing: 2, zIndex: 1, textAlign: "center" }}>
        D'AUTRES JEUX ARRIVENT BIENTÔT...
      </p>
    </div>
  );
}

// ─── AUCTION APP ───────────────────────────────────────────────────────────────
function AuctionApp({ onBack }) {
  const [screen, setScreen] = useState("setup"); // setup | game | end
  const [selectedSeries, setSelectedSeries] = useState("dbz");
  const [playerCount, setPlayerCount] = useState(2);
  const [playerNames, setPlayerNames] = useState(["Joueur 1", "Joueur 2"]);
  const [gameData, setGameData] = useState(null);

  const series = SERIES[selectedSeries];

  function updateName(i, val) {
    const n = [...playerNames];
    n[i] = val;
    setPlayerNames(n);
  }

  function startGame() {
    const names = playerNames.slice(0, playerCount);
    const players = names.map(name => ({ name, points: 500, characters: [] }));
    const deck = shuffle([...series.characters]);
    setGameData({ players, deck, currentCard: 0, currentBidder: 0, currentBid: 0, bidHistory: [], phase: "reveal" });
    setScreen("game");
  }

  if (screen === "game") return (
    <AuctionGame
      series={series}
      initialData={gameData}
      onEnd={() => setScreen("end")}
      onBack={onBack}
    />
  );

  // SETUP SCREEN
  return (
    <div style={{
      minHeight: "100vh", background: "linear-gradient(135deg, #000510 0%, #050a20 60%, #000510 100%)",
      fontFamily: "'Bangers', cursive", color: "#fff", padding: 24,
      display: "flex", flexDirection: "column", gap: 20, paddingTop: 48,
          }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bangers&family=Rajdhani:wght@500;700&display=swap');
        @keyframes slideUp { from { transform: translateY(30px); opacity:0; } to { transform: translateY(0); opacity:1; } }
        .acard { background: rgba(255,255,255,0.04); border-radius: 16px; padding: 20px; backdrop-filter: blur(10px); animation: slideUp 0.4s ease forwards; }
        .counter-btn { width:44px; height:44px; border-radius:8px; font-size:24px; cursor:pointer; font-family:'Bangers',cursive; transition:all 0.15s; display:flex; align-items:center; justify-content:center; background:rgba(255,255,255,0.08); border:1px solid rgba(255,255,255,0.15); color:#fff; }
        .counter-btn:active { transform:scale(0.9); }
        .name-input { background:rgba(255,255,255,0.06); border:1px solid rgba(255,255,255,0.15); border-radius:10px; padding:10px 14px; color:#fff; font-size:16px; font-family:'Rajdhani',sans-serif; width:100%; outline:none; box-sizing:border-box; }
        .name-input:focus { border-color: rgba(56,189,248,0.5); }
      `}</style>

      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <button onClick={onBack} style={{ background: "transparent", border: "1px solid rgba(255,255,255,0.2)", color: "#888", borderRadius: 8, padding: "8px 14px", cursor: "pointer", fontFamily: "'Bangers', cursive", fontSize: 16 }}>← MENU</button>
        <div>
          <h2 style={{ fontSize: 32, margin: 0, color: "#7dd3fc", letterSpacing: 3 }}>ENCHÈRES</h2>
          <p style={{ fontFamily: "'Rajdhani', sans-serif", color: "#888", margin: 0, fontSize: 12, letterSpacing: 2, textTransform: "uppercase" }}>Configuration</p>
        </div>
      </div>

      {/* Series selector */}
      <div className="acard" style={{ border: "1px solid rgba(56,189,248,0.2)" }}>
        <div style={{ fontFamily: "'Rajdhani', sans-serif", color: "#38bdf8", fontSize: 13, letterSpacing: 2, marginBottom: 12, textTransform: "uppercase" }}>📺 Série</div>
        <div style={{ display: "flex", gap: 10 }}>
          {Object.values(SERIES).map(s => (
            <div key={s.id} onClick={() => setSelectedSeries(s.id)} style={{
              flex: 1, textAlign: "center", padding: "12px 8px", borderRadius: 12, cursor: "pointer",
              background: selectedSeries === s.id ? `${s.accent}20` : "rgba(255,255,255,0.03)",
              border: `2px solid ${selectedSeries === s.id ? s.accent : "rgba(255,255,255,0.1)"}`,
              transition: "all 0.2s",
            }}>
              <div style={{ fontSize: 28 }}>{s.emoji}</div>
              <div style={{ fontSize: 14, letterSpacing: 1, color: selectedSeries === s.id ? s.accentText : "#aaa", marginTop: 4 }}>{s.label}</div>
              <div style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: 11, color: "#666", marginTop: 2 }}>{s.characters.length} persos</div>
            </div>
          ))}
        </div>
      </div>

      {/* Player count */}
      <div className="acard" style={{ border: "1px solid rgba(56,189,248,0.2)" }}>
        <div style={{ fontFamily: "'Rajdhani', sans-serif", color: "#38bdf8", fontSize: 13, letterSpacing: 2, marginBottom: 16, textTransform: "uppercase" }}>👥 Nombre de joueurs</div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <button className="counter-btn" onClick={() => { const n = Math.max(2, playerCount - 1); setPlayerCount(n); setPlayerNames(prev => prev.slice(0, n).concat(Array.from({length: Math.max(0, n - prev.length)}, (_, i) => `Joueur ${prev.length + i + 1}`))); }}>−</button>
          <div style={{ textAlign: "center" }}>
            <span style={{ fontSize: 52, lineHeight: 1, color: "#7dd3fc" }}>{playerCount}</span>
            <div style={{ fontFamily: "'Rajdhani', sans-serif", color: "#888", fontSize: 12, textTransform: "uppercase", letterSpacing: 1 }}>joueurs</div>
          </div>
          <button className="counter-btn" onClick={() => { const n = Math.min(6, playerCount + 1); setPlayerCount(n); setPlayerNames(prev => prev.slice(0, n).concat(Array.from({length: Math.max(0, n - prev.length)}, (_, i) => `Joueur ${prev.length + i + 1}`))); }}>+</button>
        </div>
      </div>

      {/* Player names */}
      <div className="acard" style={{ border: "1px solid rgba(56,189,248,0.2)", display: "flex", flexDirection: "column", gap: 10 }}>
        <div style={{ fontFamily: "'Rajdhani', sans-serif", color: "#38bdf8", fontSize: 13, letterSpacing: 2, textTransform: "uppercase" }}>✏️ Noms des joueurs</div>
        {Array.from({ length: playerCount }, (_, i) => (
          <input key={i} className="name-input" value={playerNames[i] || ""} onChange={e => updateName(i, e.target.value)} placeholder={`Joueur ${i + 1}`} />
        ))}
      </div>

      {/* Info */}
      <div style={{ background: "rgba(56,189,248,0.05)", border: "1px solid rgba(56,189,248,0.1)", borderRadius: 12, padding: "12px 16px", fontFamily: "'Rajdhani', sans-serif", color: "#888", fontSize: 13, textAlign: "center", letterSpacing: 1 }}>
        500 pts par joueur • 6 personnages max • {series.characters.length} personnages disponibles
      </div>

      <button onClick={startGame} style={{
        background: "linear-gradient(135deg, #38bdf8, #0ea5e9)",
        color: "#000", border: "none", padding: "16px 32px",
        fontSize: 22, fontFamily: "'Bangers', cursive", letterSpacing: 2,
        borderRadius: 8, cursor: "pointer", width: "100%",
        boxShadow: "0 0 20px rgba(56,189,248,0.4)", textTransform: "uppercase",
      }}>
        🎮 LANCER LES ENCHÈRES
      </button>
    </div>
  );
}

// ─── AUCTION GAME ──────────────────────────────────────────────────────────────
function AuctionGame({ series, initialData, onEnd, onBack }) {
  const [players, setPlayers] = useState(initialData.players);
  const [deck] = useState(initialData.deck);
  const [cardIndex, setCardIndex] = useState(0);
  const [firstBidder, setFirstBidder] = useState(0); // tracks who starts each round
  const [phase, setPhase] = useState("reveal"); // reveal | bidding | sold
  const [currentBid, setCurrentBid] = useState(0);
  const [currentBidder, setCurrentBidder] = useState(null); // index of highest bidder
  const [bidderTurn, setBidderTurn] = useState(0); // whose turn to bid
  const [bidInput, setBidInput] = useState("");
  const [passedPlayers, setPassedPlayers] = useState([]);
  const [log, setLog] = useState([]);
  const [soldTo, setSoldTo] = useState(null);

  const MAX_CHARS = 6;
  const card = deck[cardIndex];

  // Check if game is over: all players have 6 chars OR no more cards
  const gameOver = players.every(p => p.characters.length >= MAX_CHARS) || cardIndex >= deck.length;

  function addLog(msg) {
    setLog(prev => [msg, ...prev].slice(0, 20));
  }

  function activeBidders() {
    return players.map((p, i) => i).filter(i =>
      !passedPlayers.includes(i) && players[i].characters.length < MAX_CHARS
    );
  }

  function startBidding() {
    // Start from firstBidder, find first eligible from that position
    const eligible = players.map((p, i) => i).filter(i => players[i].characters.length < MAX_CHARS);
    const startFrom = eligible.find(i => i >= firstBidder) ?? eligible[0] ?? 0;
    setBidderTurn(startFrom);
    setCurrentBid(0);
    setCurrentBidder(null);
    setPassedPlayers([]);
    setBidInput("");
    setSoldTo(null);
    setPhase("bidding");
    addLog(`🃏 Enchères ouvertes pour ${card.name} !`);
  }

  function placeBid() {
    const amount = parseInt(bidInput);
    if (isNaN(amount) || amount <= currentBid || amount > players[bidderTurn].points) return;
    const playerName = players[bidderTurn].name;
    addLog(`💰 ${playerName} mise ${amount} pts !`);
    setCurrentBid(amount);
    setCurrentBidder(bidderTurn);
    setBidInput("");
    nextBidder(bidderTurn, amount);
  }

  function pass() {
    const playerName = players[bidderTurn].name;
    addLog(`⏭️ ${playerName} passe`);
    const newPassed = [...passedPlayers, bidderTurn];
    setPassedPlayers(newPassed);
    nextBidder(bidderTurn, currentBid, newPassed);
  }

  function nextBidder(currentTurn, bid, passed = passedPlayers) {
    const active = players.map((_, i) => i).filter(i =>
      !passed.includes(i) && players[i].characters.length < MAX_CHARS
    );

    // Only one active bidder left — they win (if they bid, or if no one bid)
    if (active.length === 1 && (bid > 0 || passed.length === players.filter(p => p.characters.length < MAX_CHARS).length - 1)) {
      const winner = active[0];
      if (bid > 0) {
        resolveSale(currentBidder ?? winner, bid);
      } else {
        // Everyone passed, no one bids — skip card
        addLog(`🚫 Personne n'a enchéri, personnage ignoré`);
        nextCard();
      }
      return;
    }

    // If no active bidders left
    if (active.length === 0) {
      if (bid > 0 && currentBidder !== null) {
        resolveSale(currentBidder, bid);
      } else {
        addLog(`🚫 Personne n'a enchéri, personnage ignoré`);
        nextCard();
      }
      return;
    }

    // Find next active bidder after currentTurn
    const idx = active.indexOf(currentTurn);
    const next = active[(idx + 1) % active.length];
    setBidderTurn(next);
  }

  function resolveSale(winnerIndex, amount) {
    const winner = players[winnerIndex];
    addLog(`🏆 ${winner.name} remporte ${card.name} pour ${amount} pts !`);
    setSoldTo(winnerIndex);
    setPhase("sold");
    setPlayers(prev => prev.map((p, i) => {
      if (i !== winnerIndex) return p;
      return { ...p, points: p.points - amount, characters: [...p.characters, { ...card, paid: amount }] };
    }));
  }

  function nextCard() {
    const next = cardIndex + 1;
    setCardIndex(next);
    setPhase("reveal");
    setCurrentBid(0);
    setCurrentBidder(null);
    setPassedPlayers([]);
    setBidInput("");
    setSoldTo(null);
    // Rotate first bidder for next card
    setFirstBidder(prev => (prev + 1) % players.length);
    if (next >= deck.length || players.every(p => p.characters.length >= MAX_CHARS)) {
      onEnd();
    }
  }

  const eligible = players.filter(p => p.characters.length < MAX_CHARS);

  // ── GAME OVER
  if (gameOver) {
    return (
      <div style={{ minHeight: "100vh", background: series.bg, fontFamily: "'Bangers', cursive", color: "#fff", padding: 24 }}>
        <style>{`@import url('https://fonts.googleapis.com/css2?family=Bangers&family=Rajdhani:wght@500;700&display=swap'); @keyframes slideUp { from { transform:translateY(30px);opacity:0; } to { transform:translateY(0);opacity:1; } } .acard{background:rgba(255,255,255,0.04);border-radius:16px;padding:20px;backdrop-filter:blur(10px);animation:slideUp 0.4s ease forwards;}`}</style>
        <div style={{ paddingTop: 40, display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 64 }}>🏆</div>
            <h2 style={{ fontSize: 48, margin: 0, color: series.accentText, letterSpacing: 3 }}>FIN DES ENCHÈRES</h2>
          </div>
          {players.map((p, i) => (
            <div key={i} className="acard" style={{ border: `1px solid ${series.accent}40` }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                <div style={{ fontSize: 24, letterSpacing: 1, color: series.accentText }}>{p.name}</div>
                <div style={{ fontFamily: "'Rajdhani', sans-serif", color: series.accent, fontSize: 18, fontWeight: 700 }}>{p.points} pts restants</div>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {p.characters.map((c, j) => (
                  <div key={j} style={{ background: `${series.accent}15`, border: `1px solid ${series.accent}30`, borderRadius: 8, padding: "4px 10px", fontFamily: "'Rajdhani', sans-serif", fontSize: 13, color: "#ddd" }}>
                    {c.name} <span style={{ color: series.accent }}>({c.paid}pts)</span>
                  </div>
                ))}
                {p.characters.length === 0 && <div style={{ fontFamily: "'Rajdhani', sans-serif", color: "#555", fontSize: 13 }}>Aucun personnage</div>}
              </div>
            </div>
          ))}
          <button onClick={onBack} style={{ background: `linear-gradient(135deg, ${series.accent}, ${series.accentAlt})`, color: "#000", border: "none", padding: "16px 32px", fontSize: 22, fontFamily: "'Bangers', cursive", letterSpacing: 2, borderRadius: 8, cursor: "pointer", width: "100%", textTransform: "uppercase" }}>
            🏠 RETOUR AU MENU
          </button>
        </div>
      </div>
    );
  }

  // ── MAIN GAME UI
  return (
    <div style={{ minHeight: "100vh", background: series.bg, fontFamily: "'Bangers', cursive", color: "#fff" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bangers&family=Rajdhani:wght@500;700&display=swap');
        @keyframes slideUp { from { transform:translateY(30px);opacity:0; } to { transform:translateY(0);opacity:1; } }
        @keyframes zoomIn { from { transform:scale(0.7);opacity:0; } to { transform:scale(1);opacity:1; } }
        @keyframes pulse { 0%,100% { box-shadow:0 0 20px ${series.accent}80; } 50% { box-shadow:0 0 40px ${series.accent}; } }
        .acard { background:rgba(255,255,255,0.04); border-radius:16px; padding:20px; backdrop-filter:blur(10px); }
        .bid-input { background:rgba(255,255,255,0.08); border:2px solid rgba(255,255,255,0.2); border-radius:10px; padding:12px 16px; color:#fff; font-size:22px; font-family:'Bangers',cursive; width:100%; outline:none; box-sizing:border-box; text-align:center; letter-spacing:2px; }
        .bid-input:focus { border-color:${series.accent}; }
      `}</style>

      <div style={{ padding: "20px 20px 40px", display: "flex", flexDirection: "column", gap: 16 }}>

        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <button onClick={onBack} style={{ background: "transparent", border: "1px solid rgba(255,255,255,0.15)", color: "#888", borderRadius: 8, padding: "6px 12px", cursor: "pointer", fontFamily: "'Bangers', cursive", fontSize: 14 }}>← MENU</button>
          <div style={{ fontFamily: "'Rajdhani', sans-serif", color: "#888", fontSize: 12, letterSpacing: 2, textTransform: "uppercase" }}>
            Carte {cardIndex + 1} / {Math.min(deck.length, players.length * MAX_CHARS)}
          </div>
          <div style={{ fontFamily: "'Rajdhani', sans-serif", color: series.accent, fontSize: 13, letterSpacing: 1 }}>
            {series.emoji} {series.label}
          </div>
        </div>

        {/* Character card */}
        <div className="acard" style={{
          border: `2px solid ${series.accent}60`, textAlign: "center", padding: 32,
          background: `linear-gradient(135deg, rgba(0,0,0,0.4), ${series.accent}08)`,
          animation: "zoomIn 0.4s cubic-bezier(0.34,1.56,0.64,1)",
        }}>
          <div style={{ fontSize: 72, marginBottom: 8 }}>🐉</div>
          <h2 style={{ fontSize: 42, margin: 0, color: series.accentText, letterSpacing: 3 }}>{card.name}</h2>
          <div style={{ fontSize: 24, margin: "8px 0 4px", letterSpacing: 4 }}>{card.power}</div>
          <p style={{ fontFamily: "'Rajdhani', sans-serif", color: "#aaa", margin: "0 0 12px", fontSize: 15 }}>{card.desc}</p>
          <div style={{ display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap" }}>
            <span style={{ background: `${series.accent}20`, border: `1px solid ${series.accent}50`, borderRadius: 8, padding: "4px 12px", fontFamily: "'Rajdhani', sans-serif", fontSize: 13, color: series.accentText, letterSpacing: 1 }}>
              ✨ {card.evolution}
            </span>
          </div>
        </div>

        {/* Players scores */}
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {players.map((p, i) => (
            <div key={i} style={{
              flex: 1, minWidth: 80, background: bidderTurn === i && phase === "bidding" ? `${series.accent}20` : "rgba(255,255,255,0.04)",
              border: `1px solid ${bidderTurn === i && phase === "bidding" ? series.accent : "rgba(255,255,255,0.1)"}`,
              borderRadius: 10, padding: "8px 10px", textAlign: "center",
              opacity: passedPlayers.includes(i) ? 0.4 : 1,
              transition: "all 0.2s",
              animation: soldTo === i ? "pulse 0.5s ease" : "none",
            }}>
              <div style={{ fontSize: 14, letterSpacing: 1, color: bidderTurn === i && phase === "bidding" ? series.accentText : "#ccc", marginBottom: 2 }}>
                {p.name} {passedPlayers.includes(i) ? "✗" : bidderTurn === i && phase === "bidding" ? "👆" : ""}
              </div>
              <div style={{ fontFamily: "'Rajdhani', sans-serif", color: series.accent, fontWeight: 700, fontSize: 18 }}>{p.points}pts</div>
              <div style={{ fontFamily: "'Rajdhani', sans-serif", color: "#666", fontSize: 11 }}>{p.characters.length}/{MAX_CHARS} persos</div>
            </div>
          ))}
        </div>

        {/* Phase: reveal */}
        {phase === "reveal" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 12, animation: "slideUp 0.3s ease" }}>
            <div style={{ textAlign: "center", background: `${series.accent}10`, border: `1px solid ${series.accent}30`, borderRadius: 12, padding: "10px 16px", fontFamily: "'Rajdhani', sans-serif" }}>
              <span style={{ color: "#888", fontSize: 13, letterSpacing: 1, textTransform: "uppercase" }}>Commence à miser : </span>
              <span style={{ color: series.accentText, fontSize: 18, fontWeight: 700 }}>👆 {players[firstBidder]?.name}</span>
            </div>
            <button onClick={startBidding} style={{
              background: `linear-gradient(135deg, ${series.accent}, ${series.accentAlt})`,
              color: "#000", border: "none", padding: "18px 32px",
              fontSize: 24, fontFamily: "'Bangers', cursive", letterSpacing: 2,
              borderRadius: 8, cursor: "pointer", width: "100%",
              boxShadow: `0 0 20px ${series.accent}50`, textTransform: "uppercase",
            }}>
              🔨 LANCER LES ENCHÈRES
            </button>
            <button onClick={nextCard} style={{
              background: "transparent", color: "#888", border: "1px solid rgba(255,255,255,0.15)",
              padding: "12px", fontSize: 16, fontFamily: "'Bangers', cursive", letterSpacing: 1,
              borderRadius: 8, cursor: "pointer", width: "100%", textTransform: "uppercase",
            }}>
              ⏭️ PASSER CE PERSONNAGE
            </button>
          </div>
        )}

        {/* Phase: bidding */}
        {phase === "bidding" && (
          <div className="acard" style={{ border: `1px solid ${series.accent}40`, animation: "slideUp 0.3s ease", display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "'Rajdhani', sans-serif", color: "#888", fontSize: 12, letterSpacing: 2, textTransform: "uppercase" }}>Enchère actuelle</div>
              <div style={{ fontSize: 48, color: currentBid > 0 ? series.accentText : "#555", letterSpacing: 2 }}>
                {currentBid > 0 ? `${currentBid} pts` : "—"}
              </div>
              {currentBidder !== null && (
                <div style={{ fontFamily: "'Rajdhani', sans-serif", color: series.accent, fontSize: 13 }}>par {players[currentBidder].name}</div>
              )}
            </div>

            <div style={{ borderTop: `1px solid rgba(255,255,255,0.08)`, paddingTop: 14 }}>
              <div style={{ fontFamily: "'Rajdhani', sans-serif", color: series.accentText, fontSize: 16, letterSpacing: 1, marginBottom: 10, textAlign: "center" }}>
                👆 Tour de {players[bidderTurn]?.name} ({players[bidderTurn]?.points} pts disponibles)
              </div>
              <input
                className="bid-input"
                type="number"
                min={currentBid + 1}
                max={players[bidderTurn]?.points}
                value={bidInput}
                onChange={e => setBidInput(e.target.value)}
                placeholder={`> ${currentBid} pts`}
              />
              <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
                <button onClick={placeBid} style={{
                  flex: 2, background: `linear-gradient(135deg, ${series.accent}, ${series.accentAlt})`,
                  color: "#000", border: "none", padding: "14px", fontSize: 20,
                  fontFamily: "'Bangers', cursive", letterSpacing: 2, borderRadius: 8, cursor: "pointer", textTransform: "uppercase",
                }}>💰 MISER</button>
                <button onClick={pass} style={{
                  flex: 1, background: "rgba(255,255,255,0.06)", color: "#aaa",
                  border: "1px solid rgba(255,255,255,0.15)", padding: "14px", fontSize: 20,
                  fontFamily: "'Bangers', cursive", letterSpacing: 1, borderRadius: 8, cursor: "pointer", textTransform: "uppercase",
                }}>PASSER</button>
              </div>
            </div>
          </div>
        )}

        {/* Phase: sold */}
        {phase === "sold" && soldTo !== null && (
          <div className="acard" style={{ textAlign: "center", border: "2px solid #4caf50", background: "rgba(76,175,80,0.1)", animation: "zoomIn 0.4s cubic-bezier(0.34,1.56,0.64,1)" }}>
            <div style={{ fontSize: 48, marginBottom: 8 }}>🏆</div>
            <div style={{ fontSize: 32, color: "#a5d6a7", letterSpacing: 2 }}>{players[soldTo].name}</div>
            <div style={{ fontFamily: "'Rajdhani', sans-serif", color: "#888", fontSize: 16, marginTop: 4 }}>
              remporte <span style={{ color: series.accentText }}>{card.name}</span> pour <span style={{ color: "#4caf50" }}>{currentBid} pts</span>
            </div>
            <button onClick={nextCard} style={{
              background: "linear-gradient(135deg, #4caf50, #2e7d32)",
              color: "#fff", border: "none", padding: "14px 32px",
              fontSize: 20, fontFamily: "'Bangers', cursive", letterSpacing: 2,
              borderRadius: 8, cursor: "pointer", width: "100%", marginTop: 16, textTransform: "uppercase",
            }}>➡️ PERSONNAGE SUIVANT</button>
          </div>
        )}

        {/* Log */}
        {log.length > 0 && (
          <div className="acard" style={{ border: "1px solid rgba(255,255,255,0.08)", maxHeight: 160, overflowY: "auto" }}>
            <div style={{ fontFamily: "'Rajdhani', sans-serif", color: "#888", fontSize: 11, letterSpacing: 2, textTransform: "uppercase", marginBottom: 8 }}>Historique</div>
            {log.map((entry, i) => (
              <div key={i} style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: 13, color: i === 0 ? "#fff" : "#666", padding: "2px 0", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                {entry}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}