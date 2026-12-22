// Hall of Legends: a tribute to famous game characters. Each card shows original emblem
// art until a portrait named after the legend's id (mario, kratos, ada-wong...) is uploaded
// to the Cloudinary folder vareweb/gaming/legends; it then replaces the emblem by itself
// (src/lib/server/legendArt.ts). Portrait cards are 5:7, so an image of at least
// 1000 x 1400 px looks best. Only upload images the studio has the rights to publish.
// Names belong to their owners.

export type LegendGenre = 'Arcade' | 'Platformer' | 'Action' | 'Adventure' | 'RPG' | 'Fighting' | 'Shooter' | 'Horror' | 'Stealth';

export type LegendIcon =
  | 'star'
  | 'axe'
  | 'crosshair'
  | 'sword'
  | 'flame'
  | 'orbit'
  | 'target'
  | 'mask'
  | 'badge'
  | 'eye'
  | 'bike'
  | 'shield'
  | 'compass'
  | 'map'
  | 'medal'
  | 'box'
  | 'zap'
  | 'ghost'
  | 'feather'
  | 'radiation'
  | 'bow'
  | 'music'
  | 'skull'
  | 'bot';

export type Legend = {
  id: string;
  name: string;
  monogram: string;
  debut: string;
  year: number;
  studio: string;
  genre: LegendGenre;
  role: string;
  why: string;
  signature: string;
  colors: [string, string];
  icon: LegendIcon;
  /** Focal point for a portrait (CSS object-position). Defaults to the upper middle. */
  focus?: string;
};

export const LEGENDS: Legend[] = [
  {
    id: 'pac-man',
    name: 'Pac-Man',
    monogram: 'PM',
    debut: 'Pac-Man',
    year: 1980,
    studio: 'Namco',
    genre: 'Arcade',
    role: 'Maze runner',
    why: "Toru Iwatani's pellet-eater was one of the first game characters to become a pop-culture icon, far beyond the arcade.",
    signature: 'Power Pellet',
    colors: ['#f5c400', '#1a237e'],
    icon: 'ghost',
  },
  {
    id: 'mario',
    name: 'Mario',
    monogram: 'M',
    debut: 'Donkey Kong',
    year: 1981,
    studio: 'Nintendo',
    genre: 'Platformer',
    role: 'Plumber, hero',
    why: 'First appeared as "Jumpman" in Donkey Kong. Super Mario Bros. (1985) went on to define side-scrolling level design.',
    signature: 'The jump',
    colors: ['#e52521', '#1f4fc4'],
    icon: 'star',
  },
  {
    id: 'link',
    name: 'Link',
    monogram: 'L',
    debut: 'The Legend of Zelda',
    year: 1986,
    studio: 'Nintendo',
    genre: 'Adventure',
    role: 'Hero of Hyrule',
    why: 'The Legend of Zelda made open exploration the point, and Ocarina of Time (1998) gave 3D combat its lock-on targeting.',
    signature: 'Master Sword',
    colors: ['#2e7d32', '#c9a227'],
    icon: 'compass',
  },
  {
    id: 'samus',
    name: 'Samus Aran',
    monogram: 'SA',
    debut: 'Metroid',
    year: 1986,
    studio: 'Nintendo',
    genre: 'Action',
    role: 'Bounty hunter',
    why: "Metroid's ending revealed the armored hunter was a woman, and its interlocking map gave the 'Metroidvania' half its name.",
    signature: 'Morph Ball',
    colors: ['#e8711c', '#1b5e20'],
    icon: 'orbit',
  },
  {
    id: 'ryu',
    name: 'Ryu',
    monogram: 'R',
    debut: 'Street Fighter',
    year: 1987,
    studio: 'Capcom',
    genre: 'Fighting',
    role: 'Wandering fighter',
    why: 'The heart of Street Fighter. Street Fighter II (1991) turned one-on-one fighting into a competitive scene that still fills arenas.',
    signature: 'Hadoken',
    colors: ['#c62828', '#3a3a3a'],
    icon: 'flame',
  },
  {
    id: 'solid-snake',
    name: 'Solid Snake',
    monogram: 'SS',
    debut: 'Metal Gear',
    year: 1987,
    studio: 'Konami',
    genre: 'Stealth',
    role: 'Special-ops soldier',
    why: "Hideo Kojima's infiltrator. Metal Gear Solid (1998) made stealth and cinematic storytelling mainstream.",
    signature: 'The cardboard box',
    colors: ['#455a64', '#556b2f'],
    icon: 'box',
  },
  {
    id: 'sonic',
    name: 'Sonic',
    monogram: 'S',
    debut: 'Sonic the Hedgehog',
    year: 1991,
    studio: 'Sega',
    genre: 'Platformer',
    role: 'Speedster',
    why: "Sega's blue blur took on Mario head-to-head and turned the 16-bit years into a console war.",
    signature: 'Spin Dash',
    colors: ['#1565c0', '#e53935'],
    icon: 'zap',
  },
  {
    id: 'chun-li',
    name: 'Chun-Li',
    monogram: 'CL',
    debut: 'Street Fighter II',
    year: 1991,
    studio: 'Capcom',
    genre: 'Fighting',
    role: 'Interpol officer',
    why: 'The first playable female fighter in Street Fighter, and still one of the most recognisable characters in the genre.',
    signature: 'Spinning Bird Kick',
    colors: ['#1e40af', '#e0b020'],
    icon: 'feather',
  },
  {
    id: 'doomguy',
    name: 'Doomguy',
    monogram: 'DG',
    debut: 'Doom',
    year: 1993,
    studio: 'id Software',
    genre: 'Shooter',
    role: 'Space marine',
    why: "The silent marine of Doom, the game that popularised the first-person shooter and opened games up to modding.",
    signature: 'Rip and tear',
    colors: ['#4a7a2b', '#b23a1d'],
    icon: 'crosshair',
  },
  {
    id: 'lara-croft',
    name: 'Lara Croft',
    monogram: 'LC',
    debut: 'Tomb Raider',
    year: 1996,
    studio: 'Core Design',
    genre: 'Adventure',
    role: 'Archaeologist',
    why: "One of gaming's first global icons. Crystal Dynamics rebooted her origin story in 2013.",
    signature: 'Twin pistols',
    colors: ['#00796b', '#6d4c41'],
    icon: 'map',
  },
  {
    id: 'cloud',
    name: 'Cloud Strife',
    monogram: 'CS',
    debut: 'Final Fantasy VII',
    year: 1997,
    studio: 'Square',
    genre: 'RPG',
    role: 'Ex-SOLDIER mercenary',
    why: 'Final Fantasy VII brought Japanese role-playing games to a worldwide audience, with Cloud and his oversized sword on the cover.',
    signature: 'Buster Sword',
    colors: ['#2f5d8f', '#e8b931'],
    icon: 'sword',
  },
  {
    id: 'leon',
    name: 'Leon S. Kennedy',
    monogram: 'LK',
    debut: 'Resident Evil 2',
    year: 1998,
    studio: 'Capcom',
    genre: 'Horror',
    role: 'Rookie cop',
    why: 'His first day on the Raccoon City police went badly. He later led Resident Evil 4 (2005), which reshaped third-person action.',
    signature: 'Roundhouse kick',
    colors: ['#34506f', '#b8925a'],
    icon: 'badge',
  },
  {
    id: 'ada-wong',
    name: 'Ada Wong',
    monogram: 'AW',
    debut: 'Resident Evil 2',
    year: 1998,
    studio: 'Capcom',
    genre: 'Horror',
    role: 'Spy',
    why: 'The enigmatic spy in red, always one step ahead of everyone else in the Resident Evil story.',
    signature: 'Grappling hook',
    colors: ['#b71c1c', '#1c1c1c'],
    icon: 'eye',
  },
  {
    id: 'claire',
    name: 'Claire Redfield',
    monogram: 'CR',
    debut: 'Resident Evil 2',
    year: 1998,
    studio: 'Capcom',
    genre: 'Horror',
    role: 'Survivor',
    why: 'Rode into Raccoon City looking for her brother Chris, then led Resident Evil Code: Veronica (2000).',
    signature: 'Grenade launcher',
    colors: ['#c62828', '#7b5e57'],
    icon: 'bike',
  },
  {
    id: 'gordon',
    name: 'Gordon Freeman',
    monogram: 'GF',
    debut: 'Half-Life',
    year: 1998,
    studio: 'Valve',
    genre: 'Shooter',
    role: 'Theoretical physicist',
    why: 'Half-Life told its whole story without cutscenes, through the eyes of a scientist who never says a word.',
    signature: 'The crowbar',
    colors: ['#ef7d00', '#3d3d3d'],
    icon: 'radiation',
  },
  {
    id: 'agent-47',
    name: 'Agent 47',
    monogram: '47',
    debut: 'Hitman: Codename 47',
    year: 2000,
    studio: 'IO Interactive',
    genre: 'Stealth',
    role: 'Assassin',
    why: 'The barcoded assassin turned disguises and sandbox levels into a genre of their own.',
    signature: 'Disguises',
    colors: ['#151515', '#c62828'],
    icon: 'mask',
  },
  {
    id: 'master-chief',
    name: 'Master Chief',
    monogram: 'MC',
    debut: 'Halo: Combat Evolved',
    year: 2001,
    studio: 'Bungie',
    genre: 'Shooter',
    role: 'Spartan super-soldier',
    why: 'Halo proved shooters could feel great on a controller and carried the first Xbox at launch.',
    signature: 'Energy shield',
    colors: ['#4e7a3a', '#e0a22a'],
    icon: 'shield',
  },
  {
    id: 'dante',
    name: 'Dante',
    monogram: 'D',
    debut: 'Devil May Cry',
    year: 2001,
    studio: 'Capcom',
    genre: 'Action',
    role: 'Demon hunter',
    why: 'A half-demon with a red coat and a smart mouth. Devil May Cry created the stylish-action genre.',
    signature: 'Sword and twin pistols',
    colors: ['#a51c1c', '#d9d9d9'],
    icon: 'skull',
  },
  {
    id: 'kratos',
    name: 'Kratos',
    monogram: 'K',
    debut: 'God of War',
    year: 2005,
    studio: 'Santa Monica Studio',
    genre: 'Action',
    role: 'Spartan warrior',
    why: 'Went from vengeful god-slayer to a father in the 2018 reboot, setting the bar for cinematic action combat on the way.',
    signature: 'Blades of Chaos',
    colors: ['#8e1b1b', '#bdbdbd'],
    icon: 'axe',
  },
  {
    id: 'geralt',
    name: 'Geralt of Rivia',
    monogram: 'G',
    debut: 'The Witcher',
    year: 2007,
    studio: 'CD Projekt Red',
    genre: 'RPG',
    role: 'Monster hunter',
    why: "A witcher from Andrzej Sapkowski's novels. The Witcher 3: Wild Hunt (2015) is one of the most awarded role-playing games ever made.",
    signature: 'Signs and a silver sword',
    colors: ['#757575', '#5d4037'],
    icon: 'medal',
  },
  {
    id: 'ellie',
    name: 'Ellie',
    monogram: 'E',
    debut: 'The Last of Us',
    year: 2013,
    studio: 'Naughty Dog',
    genre: 'Adventure',
    role: 'Survivor',
    why: 'Immune in a fungal apocalypse. Her bond with Joel is one of the most celebrated stories in games, and she leads Part II (2020).',
    signature: 'Switchblade and guitar',
    colors: ['#3f5a4c', '#8d6e63'],
    icon: 'music',
  },
  {
    id: 'aloy',
    name: 'Aloy',
    monogram: 'A',
    debut: 'Horizon Zero Dawn',
    year: 2017,
    studio: 'Guerrilla',
    genre: 'RPG',
    role: 'Machine hunter',
    why: 'An outcast hunting machine creatures in a world reclaimed by nature, with a bow and a Focus that reads their weak spots.',
    signature: 'Bow and Focus',
    colors: ['#d84315', '#00897b'],
    icon: 'bow',
  },
  {
    id: '2b',
    name: '2B',
    monogram: '2B',
    debut: 'NieR: Automata',
    year: 2017,
    studio: 'PlatinumGames',
    genre: 'RPG',
    role: 'Combat android',
    why: "A YoRHa android whose story asks what it means to be human, wrapped in PlatinumGames' razor-sharp combat.",
    signature: 'Virtuous Contract',
    colors: ['#1c1c1c', '#cfcfcf'],
    icon: 'bot',
  },
  {
    id: 'arthur-morgan',
    name: 'Arthur Morgan',
    monogram: 'AM',
    debut: 'Red Dead Redemption 2',
    year: 2018,
    studio: 'Rockstar Games',
    genre: 'Adventure',
    role: 'Outlaw',
    why: "An enforcer for the Van der Linde gang whose arc is widely ranked among gaming's best-written stories.",
    signature: 'Dead Eye',
    colors: ['#7a4e2a', '#c9a227'],
    icon: 'target',
  },
];

export const LEGEND_GENRES: ('All' | LegendGenre)[] = ['All', 'Action', 'Adventure', 'RPG', 'Platformer', 'Arcade', 'Fighting', 'Shooter', 'Horror', 'Stealth'];

export const ERAS = [
  { id: '80s', label: '1980s', title: 'The arcade & 8-bit era', from: 1980, to: 1989 },
  { id: '90s', label: '1990s', title: '16-bit to the third dimension', from: 1990, to: 1999 },
  { id: '00s', label: '2000s', title: 'The HD leap', from: 2000, to: 2009 },
  { id: '10s', label: '2010s', title: 'Prestige storytelling', from: 2010, to: 2019 },
] as const;
