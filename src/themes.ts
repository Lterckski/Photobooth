import type { PokeType } from './types'

export interface Collection {
  id: string
  name: string
  tagline: string
  accent: string
  previewCardId: string
  hidden?: boolean
}

export interface RectBox {
  x: number
  y: number
  w: number
  h: number
}

export interface PhotoBox extends RectBox {
  radii: [number, number, number, number]
}

export interface TextSlot extends RectBox {
  font: string
  style: string
  size: number
  color: string
  align: 'LEFT' | 'CENTER' | 'RIGHT' | 'JUSTIFIED'
  sample: string
}

export interface PokeSlots {
  typeOrb: RectBox
  ab1Orb: RectBox
  ab1: TextSlot
  ab2Orb: RectBox
  ab2: TextSlot
}

export interface CardTemplate {
  id: string
  collectionId: string
  name: string
  tagline: string
  accent: string
  layout: 'pokemon' | 'standard'
  templateImage: string
  defaultPokeType?: PokeType
  photo: PhotoBox
  nameSlot: TextSlot
  descSlot: TextSlot
  poke?: PokeSlots
}

export const allCollections: Collection[] = [
  { id: 'pokemon', name: 'Elemental', tagline: 'Holographic starter set', accent: '#f2c830', previewCardId: 'pokemon-fire' },
  { id: 'adventure-time', name: 'Retro & Cozy', tagline: 'Pixel & doodle archetypes', accent: '#59c4a6', previewCardId: 'retro-gamer' },
  { id: 'powerpuff-girls', name: 'Pop Trio', tagline: 'Bold stripes & sweet vibes', accent: '#f26b9c', previewCardId: 'pop-leader' },
  { id: 'steven-universe', name: 'Steven Universe', tagline: 'Crystal Gem portraits', accent: '#eb6b7c', previewCardId: 'su-steven', hidden: true },
  { id: 'ben-10', name: 'Ben 10', tagline: 'Omnitrix hero editions', accent: '#8ce01f', previewCardId: 'ben10-classic', hidden: true },
  { id: 'gumball', name: 'Dynamic Duos', tagline: 'Comic frames & buddy energy', accent: '#26b6f5', previewCardId: 'duos-bestie' },
  { id: 'sinulog-2027', name: 'Sinulog 2027', tagline: 'Viva Pit Senyor! Cebu Fiesta', accent: '#d91b24', previewCardId: 'sinulog-pit-senyor' },
  { id: 'career', name: 'Career', tagline: 'Future CIT-U Technologians', accent: '#800000', previewCardId: 'career-engineer' },
]

const hiddenCollectionIds = new Set(allCollections.filter((c) => c.hidden).map((c) => c.id))

export const collections: Collection[] = allCollections.filter((c) => !c.hidden)

export const allCardTemplates: CardTemplate[] = [
  {
    "id": "pokemon-fire",
    "collectionId": "pokemon",
    "name": "Fire",
    "tagline": "Blazing holo starter",
    "accent": "#f08030",
    "layout": "pokemon",
    "templateImage": "/cards/pokemon-fire.png",
    "photo": {
      "x": 65,
      "y": 135,
      "w": 618,
      "h": 394,
      "radii": [
        5,
        5,
        5,
        5
      ]
    },
    "nameSlot": {
      "x": 148,
      "y": 54,
      "w": 360,
      "h": 49,
      "font": "Montserrat",
      "style": "ExtraBold",
      "size": 40,
      "color": "#161617",
      "align": "LEFT",
      "sample": "YOUR NAME"
    },
    "descSlot": {
      "x": 50,
      "y": 600,
      "w": 648,
      "h": 76,
      "font": "Montserrat",
      "style": "SemiBold Italic",
      "size": 24,
      "color": "#161617",
      "align": "CENTER",
      "sample": "Brings the heat to every photo!"
    },
    "defaultPokeType": "fire",
    "poke": {
      "typeOrb": {
        "x": 636,
        "y": 46,
        "w": 62,
        "h": 62
      },
      "ab1Orb": {
        "x": 54,
        "y": 708,
        "w": 56,
        "h": 56
      },
      "ab1": {
        "x": 130,
        "y": 715,
        "w": 197,
        "h": 41,
        "font": "Montserrat",
        "style": "ExtraBold",
        "size": 34,
        "color": "#161617",
        "align": "LEFT",
        "sample": "Blaze Pose"
      },
      "ab2Orb": {
        "x": 54,
        "y": 794,
        "w": 56,
        "h": 56
      },
      "ab2": {
        "x": 130,
        "y": 801,
        "w": 218,
        "h": 41,
        "font": "Montserrat",
        "style": "ExtraBold",
        "size": 34,
        "color": "#161617",
        "align": "LEFT",
        "sample": "Flame Flash"
      }
    }
  },
  {
    "id": "pokemon-water",
    "collectionId": "pokemon",
    "name": "Water",
    "tagline": "Aqua wave holo starter",
    "accent": "#4f8fe6",
    "layout": "pokemon",
    "templateImage": "/cards/pokemon-water.png",
    "photo": {
      "x": 65,
      "y": 135,
      "w": 618,
      "h": 394,
      "radii": [
        5,
        5,
        5,
        5
      ]
    },
    "nameSlot": {
      "x": 148,
      "y": 54,
      "w": 360,
      "h": 49,
      "font": "Montserrat",
      "style": "ExtraBold",
      "size": 40,
      "color": "#161617",
      "align": "LEFT",
      "sample": "YOUR NAME"
    },
    "descSlot": {
      "x": 50,
      "y": 600,
      "w": 648,
      "h": 76,
      "font": "Montserrat",
      "style": "SemiBold Italic",
      "size": 24,
      "color": "#161617",
      "align": "CENTER",
      "sample": "Cool, calm & ready to make a splash!"
    },
    "defaultPokeType": "water",
    "poke": {
      "typeOrb": {
        "x": 636,
        "y": 46,
        "w": 62,
        "h": 62
      },
      "ab1Orb": {
        "x": 54,
        "y": 708,
        "w": 56,
        "h": 56
      },
      "ab1": {
        "x": 130,
        "y": 715,
        "w": 228,
        "h": 41,
        "font": "Montserrat",
        "style": "ExtraBold",
        "size": 34,
        "color": "#161617",
        "align": "LEFT",
        "sample": "Splash Wink"
      },
      "ab2Orb": {
        "x": 54,
        "y": 794,
        "w": 56,
        "h": 56
      },
      "ab2": {
        "x": 130,
        "y": 801,
        "w": 208,
        "h": 41,
        "font": "Montserrat",
        "style": "ExtraBold",
        "size": 34,
        "color": "#161617",
        "align": "LEFT",
        "sample": "Tidal Peace"
      }
    }
  },
  {
    "id": "pokemon-grass",
    "collectionId": "pokemon",
    "name": "Grass",
    "tagline": "Emerald leaf holo starter",
    "accent": "#5fbd58",
    "layout": "pokemon",
    "templateImage": "/cards/pokemon-grass.png",
    "photo": {
      "x": 65,
      "y": 135,
      "w": 618,
      "h": 394,
      "radii": [
        5,
        5,
        5,
        5
      ]
    },
    "nameSlot": {
      "x": 148,
      "y": 54,
      "w": 360,
      "h": 49,
      "font": "Montserrat",
      "style": "ExtraBold",
      "size": 40,
      "color": "#161617",
      "align": "LEFT",
      "sample": "YOUR NAME"
    },
    "descSlot": {
      "x": 50,
      "y": 600,
      "w": 648,
      "h": 76,
      "font": "Montserrat",
      "style": "SemiBold Italic",
      "size": 24,
      "color": "#161617",
      "align": "CENTER",
      "sample": "Always growing & glowing bright!"
    },
    "defaultPokeType": "grass",
    "poke": {
      "typeOrb": {
        "x": 636,
        "y": 46,
        "w": 62,
        "h": 62
      },
      "ab1Orb": {
        "x": 54,
        "y": 708,
        "w": 56,
        "h": 56
      },
      "ab1": {
        "x": 130,
        "y": 715,
        "w": 220,
        "h": 41,
        "font": "Montserrat",
        "style": "ExtraBold",
        "size": 34,
        "color": "#161617",
        "align": "LEFT",
        "sample": "Solar Bloom"
      },
      "ab2Orb": {
        "x": 54,
        "y": 794,
        "w": 56,
        "h": 56
      },
      "ab2": {
        "x": 130,
        "y": 801,
        "w": 177,
        "h": 41,
        "font": "Montserrat",
        "style": "ExtraBold",
        "size": 34,
        "color": "#161617",
        "align": "LEFT",
        "sample": "Leaf Twirl"
      }
    }
  },
  {
    "id": "pokemon-electric",
    "collectionId": "pokemon",
    "name": "Electric",
    "tagline": "High-voltage holo starter",
    "accent": "#f4d23c",
    "layout": "pokemon",
    "templateImage": "/cards/pokemon-electric.png",
    "photo": {
      "x": 65,
      "y": 135,
      "w": 618,
      "h": 394,
      "radii": [
        5,
        5,
        5,
        5
      ]
    },
    "nameSlot": {
      "x": 148,
      "y": 54,
      "w": 360,
      "h": 49,
      "font": "Montserrat",
      "style": "ExtraBold",
      "size": 40,
      "color": "#161617",
      "align": "LEFT",
      "sample": "YOUR NAME"
    },
    "descSlot": {
      "x": 50,
      "y": 600,
      "w": 648,
      "h": 76,
      "font": "Montserrat",
      "style": "SemiBold Italic",
      "size": 24,
      "color": "#161617",
      "align": "CENTER",
      "sample": "High-voltage smiles all day long!"
    },
    "defaultPokeType": "electric",
    "poke": {
      "typeOrb": {
        "x": 636,
        "y": 46,
        "w": 62,
        "h": 62
      },
      "ab1Orb": {
        "x": 54,
        "y": 708,
        "w": 56,
        "h": 56
      },
      "ab1": {
        "x": 130,
        "y": 715,
        "w": 264,
        "h": 41,
        "font": "Montserrat",
        "style": "ExtraBold",
        "size": 34,
        "color": "#161617",
        "align": "LEFT",
        "sample": "Thunder Smile"
      },
      "ab2Orb": {
        "x": 54,
        "y": 794,
        "w": 56,
        "h": 56
      },
      "ab2": {
        "x": 130,
        "y": 801,
        "w": 205,
        "h": 41,
        "font": "Montserrat",
        "style": "ExtraBold",
        "size": 34,
        "color": "#161617",
        "align": "LEFT",
        "sample": "Quick Pose"
      }
    }
  },
  {
    "id": "retro-gamer",
    "collectionId": "adventure-time",
    "name": "The Gamer",
    "tagline": "Always ready for player two!",
    "accent": "#59c4a6",
    "layout": "standard",
    "templateImage": "/cards/retro-gamer.png",
    "photo": {
      "x": 62,
      "y": 112,
      "w": 625,
      "h": 560,
      "radii": [
        42,
        42,
        42,
        42
      ]
    },
    "nameSlot": {
      "x": 62,
      "y": 704,
      "w": 480,
      "h": 74,
      "font": "Pixelify Sans",
      "style": "Bold",
      "size": 38,
      "color": "#fff3b0",
      "align": "CENTER",
      "sample": "YOUR NAME HERE"
    },
    "descSlot": {
      "x": 212,
      "y": 797,
      "w": 330,
      "h": 120,
      "font": "Pixelify Sans",
      "style": "Medium",
      "size": 28,
      "color": "#0e3b35",
      "align": "CENTER",
      "sample": "Always ready for player two!"
    }
  },
  {
    "id": "retro-chill",
    "collectionId": "adventure-time",
    "name": "The Chill One",
    "tagline": "Good vibes & golden snacks!",
    "accent": "#f5b82e",
    "layout": "standard",
    "templateImage": "/cards/retro-chill.png",
    "photo": {
      "x": 62,
      "y": 112,
      "w": 625,
      "h": 560,
      "radii": [
        42,
        42,
        42,
        42
      ]
    },
    "nameSlot": {
      "x": 62,
      "y": 704,
      "w": 480,
      "h": 74,
      "font": "Fredoka",
      "style": "Bold",
      "size": 40,
      "color": "#fff3b0",
      "align": "CENTER",
      "sample": "YOUR NAME HERE"
    },
    "descSlot": {
      "x": 209,
      "y": 804,
      "w": 331,
      "h": 118,
      "font": "Fredoka",
      "style": "SemiBold",
      "size": 27,
      "color": "#2a1606",
      "align": "CENTER",
      "sample": "Good vibes & golden snacks!"
    }
  },
  {
    "id": "retro-explorer",
    "collectionId": "adventure-time",
    "name": "The Explorer",
    "tagline": "Always down for an adventure!",
    "accent": "#2d9ee0",
    "layout": "standard",
    "templateImage": "/cards/retro-explorer.png",
    "photo": {
      "x": 107,
      "y": 154,
      "w": 535,
      "h": 456,
      "radii": [
        190,
        190,
        190,
        190
      ]
    },
    "nameSlot": {
      "x": 62,
      "y": 704,
      "w": 625,
      "h": 74,
      "font": "Fredoka",
      "style": "Bold",
      "size": 40,
      "color": "#fff3b0",
      "align": "CENTER",
      "sample": "YOUR NAME HERE"
    },
    "descSlot": {
      "x": 209,
      "y": 804,
      "w": 331,
      "h": 118,
      "font": "Fredoka",
      "style": "SemiBold",
      "size": 27,
      "color": "#10223a",
      "align": "CENTER",
      "sample": "Always down for an adventure!"
    }
  },
  {
    "id": "retro-genius",
    "collectionId": "adventure-time",
    "name": "The Genius",
    "tagline": "Sweet mind, bright ideas!",
    "accent": "#eb7ab5",
    "layout": "standard",
    "templateImage": "/cards/retro-genius.png",
    "photo": {
      "x": 112,
      "y": 204,
      "w": 525,
      "h": 414,
      "radii": [
        200,
        200,
        36,
        36
      ]
    },
    "nameSlot": {
      "x": 62,
      "y": 704,
      "w": 625,
      "h": 74,
      "font": "Fredoka",
      "style": "Bold",
      "size": 40,
      "color": "#fff3b0",
      "align": "CENTER",
      "sample": "YOUR NAME HERE"
    },
    "descSlot": {
      "x": 209,
      "y": 804,
      "w": 331,
      "h": 118,
      "font": "Fredoka",
      "style": "SemiBold",
      "size": 27,
      "color": "#2b0f24",
      "align": "CENTER",
      "sample": "Sweet mind, bright ideas!"
    }
  },
  {
    "id": "retro-rebel",
    "collectionId": "adventure-time",
    "name": "The Rebel",
    "tagline": "Midnight vibes & rockstar energy!",
    "accent": "#a61c2b",
    "layout": "standard",
    "templateImage": "/cards/retro-rebel.png",
    "photo": {
      "x": 105,
      "y": 150,
      "w": 540,
      "h": 486,
      "radii": [
        240,
        240,
        34,
        34
      ]
    },
    "nameSlot": {
      "x": 112,
      "y": 706,
      "w": 525,
      "h": 74,
      "font": "Fredoka",
      "style": "Bold",
      "size": 40,
      "color": "#fff3b0",
      "align": "CENTER",
      "sample": "YOUR NAME HERE"
    },
    "descSlot": {
      "x": 209,
      "y": 804,
      "w": 331,
      "h": 118,
      "font": "Fredoka",
      "style": "SemiBold",
      "size": 27,
      "color": "#fff3b0",
      "align": "CENTER",
      "sample": "Midnight vibes & rockstar energy!"
    }
  },
  {
    "id": "retro-royal",
    "collectionId": "adventure-time",
    "name": "The Royal",
    "tagline": "Coolest crown in the room!",
    "accent": "#59a9eb",
    "layout": "standard",
    "templateImage": "/cards/retro-royal.png",
    "photo": {
      "x": 107,
      "y": 156,
      "w": 535,
      "h": 458,
      "radii": [
        36,
        36,
        36,
        36
      ]
    },
    "nameSlot": {
      "x": 62,
      "y": 704,
      "w": 625,
      "h": 74,
      "font": "Fredoka",
      "style": "Bold",
      "size": 40,
      "color": "#fff3b0",
      "align": "CENTER",
      "sample": "YOUR NAME HERE"
    },
    "descSlot": {
      "x": 209,
      "y": 804,
      "w": 331,
      "h": 118,
      "font": "Fredoka",
      "style": "SemiBold",
      "size": 27,
      "color": "#0f2340",
      "align": "CENTER",
      "sample": "Coolest crown in the room!"
    }
  },
  {
    "id": "pop-leader",
    "collectionId": "powerpuff-girls",
    "name": "The Leader",
    "tagline": "Bold heart & star energy!",
    "accent": "#f26b9c",
    "layout": "standard",
    "templateImage": "/cards/pop-leader.png",
    "photo": {
      "x": 94,
      "y": 118,
      "w": 561,
      "h": 476,
      "radii": [
        30,
        30,
        30,
        30
      ]
    },
    "nameSlot": {
      "x": 62,
      "y": 704,
      "w": 625,
      "h": 74,
      "font": "Fredoka",
      "style": "Bold",
      "size": 40,
      "color": "#ffffff",
      "align": "CENTER",
      "sample": "YOUR NAME HERE"
    },
    "descSlot": {
      "x": 209,
      "y": 804,
      "w": 331,
      "h": 118,
      "font": "Fredoka",
      "style": "SemiBold",
      "size": 27,
      "color": "#1a1014",
      "align": "CENTER",
      "sample": "Bold heart & star energy!"
    }
  },
  {
    "id": "pop-sweetheart",
    "collectionId": "powerpuff-girls",
    "name": "The Sweetheart",
    "tagline": "Kind vibes & sunny smiles!",
    "accent": "#4fb3f6",
    "layout": "standard",
    "templateImage": "/cards/pop-sweetheart.png",
    "photo": {
      "x": 94,
      "y": 118,
      "w": 561,
      "h": 476,
      "radii": [
        30,
        30,
        30,
        30
      ]
    },
    "nameSlot": {
      "x": 62,
      "y": 704,
      "w": 625,
      "h": 74,
      "font": "Fredoka",
      "style": "Bold",
      "size": 40,
      "color": "#ffffff",
      "align": "CENTER",
      "sample": "YOUR NAME HERE"
    },
    "descSlot": {
      "x": 209,
      "y": 804,
      "w": 331,
      "h": 118,
      "font": "Fredoka",
      "style": "SemiBold",
      "size": 27,
      "color": "#1a1014",
      "align": "CENTER",
      "sample": "Kind vibes & sunny smiles!"
    }
  },
  {
    "id": "pop-fierce",
    "collectionId": "powerpuff-girls",
    "name": "The Fierce One",
    "tagline": "Unstoppable spark & style!",
    "accent": "#45c466",
    "layout": "standard",
    "templateImage": "/cards/pop-fierce.png",
    "photo": {
      "x": 94,
      "y": 118,
      "w": 561,
      "h": 476,
      "radii": [
        30,
        30,
        30,
        30
      ]
    },
    "nameSlot": {
      "x": 62,
      "y": 704,
      "w": 625,
      "h": 74,
      "font": "Fredoka",
      "style": "Bold",
      "size": 40,
      "color": "#ffffff",
      "align": "CENTER",
      "sample": "YOUR NAME HERE"
    },
    "descSlot": {
      "x": 209,
      "y": 804,
      "w": 331,
      "h": 118,
      "font": "Fredoka",
      "style": "SemiBold",
      "size": 27,
      "color": "#1a1014",
      "align": "CENTER",
      "sample": "Unstoppable spark & style!"
    }
  },
  {
    "id": "pop-dream-team",
    "collectionId": "powerpuff-girls",
    "name": "The Dream Team",
    "tagline": "Better together, every frame!",
    "accent": "#e63e62",
    "layout": "standard",
    "templateImage": "/cards/pop-dream-team.png",
    "photo": {
      "x": 94,
      "y": 118,
      "w": 561,
      "h": 476,
      "radii": [
        30,
        30,
        30,
        30
      ]
    },
    "nameSlot": {
      "x": 62,
      "y": 704,
      "w": 625,
      "h": 74,
      "font": "Fredoka",
      "style": "Bold",
      "size": 40,
      "color": "#ffffff",
      "align": "CENTER",
      "sample": "YOUR NAME HERE"
    },
    "descSlot": {
      "x": 209,
      "y": 804,
      "w": 331,
      "h": 118,
      "font": "Fredoka",
      "style": "SemiBold",
      "size": 27,
      "color": "#1a1014",
      "align": "CENTER",
      "sample": "Better together, every frame!"
    }
  },
  {
    "id": "su-steven",
    "collectionId": "steven-universe",
    "name": "Steven",
    "tagline": "Half human, half Gem, all heart!",
    "accent": "#eb6b7c",
    "layout": "standard",
    "templateImage": "/cards/su-steven.png",
    "photo": {
      "x": 94,
      "y": 132,
      "w": 561,
      "h": 462,
      "radii": [
        30,
        30,
        30,
        30
      ]
    },
    "nameSlot": {
      "x": 302,
      "y": 704,
      "w": 385,
      "h": 74,
      "font": "Fredoka",
      "style": "Bold",
      "size": 32,
      "color": "#ffffff",
      "align": "CENTER",
      "sample": "YOUR NAME HERE"
    },
    "descSlot": {
      "x": 302,
      "y": 800,
      "w": 280,
      "h": 124,
      "font": "Fredoka",
      "style": "SemiBold",
      "size": 24,
      "color": "#1a1014",
      "align": "CENTER",
      "sample": "Half human, half Gem, all heart!"
    }
  },
  {
    "id": "su-garnet",
    "collectionId": "steven-universe",
    "name": "Garnet",
    "tagline": "Made of love, sees the future!",
    "accent": "#a62458",
    "layout": "standard",
    "templateImage": "/cards/su-garnet.png",
    "photo": {
      "x": 94,
      "y": 132,
      "w": 561,
      "h": 462,
      "radii": [
        30,
        30,
        30,
        30
      ]
    },
    "nameSlot": {
      "x": 302,
      "y": 704,
      "w": 385,
      "h": 74,
      "font": "Fredoka",
      "style": "Bold",
      "size": 32,
      "color": "#ffffff",
      "align": "CENTER",
      "sample": "YOUR NAME HERE"
    },
    "descSlot": {
      "x": 302,
      "y": 800,
      "w": 280,
      "h": 124,
      "font": "Fredoka",
      "style": "SemiBold",
      "size": 24,
      "color": "#1a1014",
      "align": "CENTER",
      "sample": "Made of love, sees the future!"
    }
  },
  {
    "id": "su-amethyst",
    "collectionId": "steven-universe",
    "name": "Amethyst",
    "tagline": "Purple, wild & always hungry!",
    "accent": "#9c70d6",
    "layout": "standard",
    "templateImage": "/cards/su-amethyst.png",
    "photo": {
      "x": 94,
      "y": 132,
      "w": 561,
      "h": 462,
      "radii": [
        30,
        30,
        30,
        30
      ]
    },
    "nameSlot": {
      "x": 302,
      "y": 704,
      "w": 385,
      "h": 74,
      "font": "Fredoka",
      "style": "Bold",
      "size": 32,
      "color": "#ffffff",
      "align": "CENTER",
      "sample": "YOUR NAME HERE"
    },
    "descSlot": {
      "x": 302,
      "y": 800,
      "w": 280,
      "h": 124,
      "font": "Fredoka",
      "style": "SemiBold",
      "size": 24,
      "color": "#1a1014",
      "align": "CENTER",
      "sample": "Purple, wild & always hungry!"
    }
  },
  {
    "id": "su-pearl",
    "collectionId": "steven-universe",
    "name": "Pearl",
    "tagline": "Elegant, wise & always ready!",
    "accent": "#5bc2b8",
    "layout": "standard",
    "templateImage": "/cards/su-pearl.png",
    "photo": {
      "x": 94,
      "y": 132,
      "w": 561,
      "h": 462,
      "radii": [
        30,
        30,
        30,
        30
      ]
    },
    "nameSlot": {
      "x": 302,
      "y": 704,
      "w": 385,
      "h": 74,
      "font": "Fredoka",
      "style": "Bold",
      "size": 32,
      "color": "#ffffff",
      "align": "CENTER",
      "sample": "YOUR NAME HERE"
    },
    "descSlot": {
      "x": 302,
      "y": 800,
      "w": 280,
      "h": 124,
      "font": "Fredoka",
      "style": "SemiBold",
      "size": 24,
      "color": "#1a1014",
      "align": "CENTER",
      "sample": "Elegant, wise & always ready!"
    }
  },
  {
    "id": "ben10-classic",
    "collectionId": "ben-10",
    "name": "Classic Ben 10",
    "tagline": "Ready to save the day!",
    "accent": "#8ce01f",
    "layout": "standard",
    "templateImage": "/cards/ben10-classic.png",
    "photo": {
      "x": 64,
      "y": 106,
      "w": 440,
      "h": 480,
      "radii": [
        26,
        26,
        26,
        26
      ]
    },
    "nameSlot": {
      "x": 62,
      "y": 716,
      "w": 625,
      "h": 74,
      "font": "Fredoka",
      "style": "Bold",
      "size": 40,
      "color": "#111111",
      "align": "CENTER",
      "sample": "YOUR NAME HERE"
    },
    "descSlot": {
      "x": 209,
      "y": 812,
      "w": 331,
      "h": 118,
      "font": "Fredoka",
      "style": "SemiBold",
      "size": 27,
      "color": "#111111",
      "align": "CENTER",
      "sample": "Ready to save the day!"
    }
  },
  {
    "id": "ben10-omniverse",
    "collectionId": "ben-10",
    "name": "Omniverse",
    "tagline": "Hero of the whole galaxy!",
    "accent": "#3ce858",
    "layout": "standard",
    "templateImage": "/cards/ben10-omniverse.png",
    "photo": {
      "x": 64,
      "y": 106,
      "w": 440,
      "h": 480,
      "radii": [
        26,
        26,
        26,
        26
      ]
    },
    "nameSlot": {
      "x": 62,
      "y": 716,
      "w": 625,
      "h": 74,
      "font": "Fredoka",
      "style": "Bold",
      "size": 40,
      "color": "#111111",
      "align": "CENTER",
      "sample": "YOUR NAME HERE"
    },
    "descSlot": {
      "x": 209,
      "y": 812,
      "w": 331,
      "h": 118,
      "font": "Fredoka",
      "style": "SemiBold",
      "size": 27,
      "color": "#111111",
      "align": "CENTER",
      "sample": "Hero of the whole galaxy!"
    }
  },
  {
    "id": "ben10-ultimate-alien",
    "collectionId": "ben-10",
    "name": "Ultimate Alien",
    "tagline": "Ultimate power unlocked!",
    "accent": "#b6f022",
    "layout": "standard",
    "templateImage": "/cards/ben10-ultimate-alien.png",
    "photo": {
      "x": 64,
      "y": 106,
      "w": 440,
      "h": 480,
      "radii": [
        26,
        26,
        26,
        26
      ]
    },
    "nameSlot": {
      "x": 62,
      "y": 716,
      "w": 625,
      "h": 74,
      "font": "Fredoka",
      "style": "Bold",
      "size": 40,
      "color": "#111111",
      "align": "CENTER",
      "sample": "YOUR NAME HERE"
    },
    "descSlot": {
      "x": 209,
      "y": 812,
      "w": 331,
      "h": 118,
      "font": "Fredoka",
      "style": "SemiBold",
      "size": 27,
      "color": "#111111",
      "align": "CENTER",
      "sample": "Ultimate power unlocked!"
    }
  },
  {
    "id": "duos-bestie",
    "collectionId": "gumball",
    "name": "The Bestie",
    "tagline": "Best buds through every chaos!",
    "accent": "#26b6f5",
    "layout": "standard",
    "templateImage": "/cards/duos-bestie.png",
    "photo": {
      "x": 94,
      "y": 138,
      "w": 561,
      "h": 446,
      "radii": [
        20,
        20,
        20,
        20
      ]
    },
    "nameSlot": {
      "x": 62,
      "y": 704,
      "w": 625,
      "h": 74,
      "font": "Fredoka",
      "style": "Bold",
      "size": 38,
      "color": "#ffffff",
      "align": "CENTER",
      "sample": "YOUR NAME HERE"
    },
    "descSlot": {
      "x": 209,
      "y": 802,
      "w": 331,
      "h": 118,
      "font": "Fredoka",
      "style": "SemiBold",
      "size": 24,
      "color": "#111111",
      "align": "CENTER",
      "sample": "Best buds through every chaos!"
    }
  },
  {
    "id": "duos-spooky-cute",
    "collectionId": "gumball",
    "name": "The Spooky Cute",
    "tagline": "Boo-tifully sweet & iconic!",
    "accent": "#9e7bff",
    "layout": "standard",
    "templateImage": "/cards/duos-spooky-cute.png",
    "photo": {
      "x": 94,
      "y": 138,
      "w": 561,
      "h": 446,
      "radii": [
        20,
        20,
        20,
        20
      ]
    },
    "nameSlot": {
      "x": 62,
      "y": 704,
      "w": 625,
      "h": 74,
      "font": "Fredoka",
      "style": "Bold",
      "size": 38,
      "color": "#ffffff",
      "align": "CENTER",
      "sample": "YOUR NAME HERE"
    },
    "descSlot": {
      "x": 209,
      "y": 802,
      "w": 331,
      "h": 118,
      "font": "Fredoka",
      "style": "SemiBold",
      "size": 24,
      "color": "#111111",
      "align": "CENTER",
      "sample": "Boo-tifully sweet & iconic!"
    }
  },
  {
    "id": "duos-golden-heart",
    "collectionId": "gumball",
    "name": "The Golden Heart",
    "tagline": "Shining bright wherever you go!",
    "accent": "#e84a5f",
    "layout": "standard",
    "templateImage": "/cards/duos-golden-heart.png",
    "photo": {
      "x": 94,
      "y": 138,
      "w": 561,
      "h": 446,
      "radii": [
        20,
        20,
        20,
        20
      ]
    },
    "nameSlot": {
      "x": 62,
      "y": 704,
      "w": 625,
      "h": 74,
      "font": "Fredoka",
      "style": "Bold",
      "size": 38,
      "color": "#ffffff",
      "align": "CENTER",
      "sample": "YOUR NAME HERE"
    },
    "descSlot": {
      "x": 209,
      "y": 802,
      "w": 331,
      "h": 118,
      "font": "Fredoka",
      "style": "SemiBold",
      "size": 24,
      "color": "#111111",
      "align": "CENTER",
      "sample": "Shining bright wherever you go!"
    }
  },
  {
    "id": "duos-squad",
    "collectionId": "gumball",
    "name": "The Squad",
    "tagline": "One wild & wonderful crew!",
    "accent": "#3b9df2",
    "layout": "standard",
    "templateImage": "/cards/duos-squad.png",
    "photo": {
      "x": 94,
      "y": 138,
      "w": 561,
      "h": 446,
      "radii": [
        20,
        20,
        20,
        20
      ]
    },
    "nameSlot": {
      "x": 62,
      "y": 704,
      "w": 625,
      "h": 74,
      "font": "Fredoka",
      "style": "Bold",
      "size": 38,
      "color": "#ffffff",
      "align": "CENTER",
      "sample": "YOUR NAME HERE"
    },
    "descSlot": {
      "x": 209,
      "y": 802,
      "w": 331,
      "h": 118,
      "font": "Fredoka",
      "style": "SemiBold",
      "size": 24,
      "color": "#111111",
      "align": "CENTER",
      "sample": "One wild & wonderful crew!"
    }
  },
  {
    "id": "sinulog-pit-senyor",
    "collectionId": "sinulog-2027",
    "name": "Pit Senyor!",
    "tagline": "Viva Pit Senyor! Sinulog 2027!",
    "accent": "#d91b24",
    "layout": "standard",
    "templateImage": "/cards/sinulog-pit-senyor.png",
    "photo": {
      "x": 94,
      "y": 246,
      "w": 561,
      "h": 348,
      "radii": [18, 18, 18, 18]
    },
    "nameSlot": {
      "x": 62,
      "y": 704,
      "w": 625,
      "h": 74,
      "font": "Fredoka",
      "style": "Bold",
      "size": 38,
      "color": "#ffffff",
      "align": "CENTER",
      "sample": "YOUR NAME HERE"
    },
    "descSlot": {
      "x": 209,
      "y": 802,
      "w": 331,
      "h": 118,
      "font": "Fredoka",
      "style": "SemiBold",
      "size": 24,
      "color": "#111111",
      "align": "CENTER",
      "sample": "Viva Pit Senyor! Sinulog 2027!"
    }
  },
  {
    "id": "sinulog-banderitas",
    "collectionId": "sinulog-2027",
    "name": "Fiesta Banderitas",
    "tagline": "One Beat. One Dance. One Vision.",
    "accent": "#00c2d1",
    "layout": "standard",
    "templateImage": "/cards/sinulog-banderitas.png",
    "photo": {
      "x": 94,
      "y": 246,
      "w": 561,
      "h": 348,
      "radii": [18, 18, 18, 18]
    },
    "nameSlot": {
      "x": 62,
      "y": 704,
      "w": 625,
      "h": 74,
      "font": "Fredoka",
      "style": "Bold",
      "size": 38,
      "color": "#ffffff",
      "align": "CENTER",
      "sample": "YOUR NAME HERE"
    },
    "descSlot": {
      "x": 209,
      "y": 802,
      "w": 331,
      "h": 118,
      "font": "Fredoka",
      "style": "SemiBold",
      "size": 24,
      "color": "#111111",
      "align": "CENTER",
      "sample": "One Beat. One Dance. One Vision."
    }
  },
  {
    "id": "sinulog-heritage",
    "collectionId": "sinulog-2027",
    "name": "Golden Heritage",
    "tagline": "Faith. Sustainability. Peace.",
    "accent": "#f5c242",
    "layout": "standard",
    "templateImage": "/cards/sinulog-heritage.png",
    "photo": {
      "x": 94,
      "y": 246,
      "w": 561,
      "h": 348,
      "radii": [18, 18, 18, 18]
    },
    "nameSlot": {
      "x": 62,
      "y": 704,
      "w": 625,
      "h": 74,
      "font": "Fredoka",
      "style": "Bold",
      "size": 38,
      "color": "#540b0e",
      "align": "CENTER",
      "sample": "YOUR NAME HERE"
    },
    "descSlot": {
      "x": 209,
      "y": 802,
      "w": 331,
      "h": 118,
      "font": "Fredoka",
      "style": "SemiBold",
      "size": 24,
      "color": "#111111",
      "align": "CENTER",
      "sample": "Faith. Sustainability. Peace."
    }
  },
  {
    "id": "career-engineer",
    "collectionId": "career",
    "name": "Future Engineer",
    "tagline": "Building tomorrow, one blueprint at a time!",
    "accent": "#1b5e9e",
    "layout": "standard",
    "templateImage": "/cards/career-engineer.png",
    "photo": { "x": 94, "y": 138, "w": 561, "h": 446, "radii": [20, 20, 20, 20] },
    "nameSlot": {
      "x": 62, "y": 704, "w": 625, "h": 74,
      "font": "Fredoka", "style": "Bold", "size": 38, "color": "#ffffff", "align": "CENTER",
      "sample": "YOUR NAME HERE"
    },
    "descSlot": {
      "x": 209, "y": 802, "w": 331, "h": 118,
      "font": "Fredoka", "style": "SemiBold", "size": 23, "color": "#111111", "align": "CENTER",
      "sample": "Building tomorrow, one blueprint at a time!"
    }
  },
  {
    "id": "career-architect",
    "collectionId": "career",
    "name": "Future Architect",
    "tagline": "Designing spaces that inspire!",
    "accent": "#c45d3e",
    "layout": "standard",
    "templateImage": "/cards/career-architect.png",
    "photo": { "x": 94, "y": 138, "w": 561, "h": 446, "radii": [20, 20, 20, 20] },
    "nameSlot": {
      "x": 62, "y": 704, "w": 625, "h": 74,
      "font": "Fredoka", "style": "Bold", "size": 38, "color": "#ffffff", "align": "CENTER",
      "sample": "YOUR NAME HERE"
    },
    "descSlot": {
      "x": 209, "y": 802, "w": 331, "h": 118,
      "font": "Fredoka", "style": "SemiBold", "size": 24, "color": "#111111", "align": "CENTER",
      "sample": "Designing spaces that inspire!"
    }
  },
  {
    "id": "career-developer",
    "collectionId": "career",
    "name": "Future Developer",
    "tagline": "Turning coffee into clean code!",
    "accent": "#7c3aed",
    "layout": "standard",
    "templateImage": "/cards/career-developer.png",
    "photo": { "x": 94, "y": 138, "w": 561, "h": 446, "radii": [20, 20, 20, 20] },
    "nameSlot": {
      "x": 62, "y": 704, "w": 625, "h": 74,
      "font": "Fredoka", "style": "Bold", "size": 38, "color": "#ffffff", "align": "CENTER",
      "sample": "YOUR NAME HERE"
    },
    "descSlot": {
      "x": 209, "y": 802, "w": 331, "h": 118,
      "font": "Fredoka", "style": "SemiBold", "size": 24, "color": "#111111", "align": "CENTER",
      "sample": "Turning coffee into clean code!"
    }
  },
  {
    "id": "career-nurse",
    "collectionId": "career",
    "name": "Future Nurse",
    "tagline": "Healing hands & a caring heart!",
    "accent": "#0d9488",
    "layout": "standard",
    "templateImage": "/cards/career-nurse.png",
    "photo": { "x": 94, "y": 138, "w": 561, "h": 446, "radii": [20, 20, 20, 20] },
    "nameSlot": {
      "x": 62, "y": 704, "w": 625, "h": 74,
      "font": "Fredoka", "style": "Bold", "size": 38, "color": "#ffffff", "align": "CENTER",
      "sample": "YOUR NAME HERE"
    },
    "descSlot": {
      "x": 209, "y": 802, "w": 331, "h": 118,
      "font": "Fredoka", "style": "SemiBold", "size": 24, "color": "#111111", "align": "CENTER",
      "sample": "Healing hands & a caring heart!"
    }
  },
  {
    "id": "career-accountant",
    "collectionId": "career",
    "name": "Future CPA",
    "tagline": "Balancing dreams & big goals!",
    "accent": "#065f46",
    "layout": "standard",
    "templateImage": "/cards/career-accountant.png",
    "photo": { "x": 94, "y": 138, "w": 561, "h": 446, "radii": [20, 20, 20, 20] },
    "nameSlot": {
      "x": 62, "y": 704, "w": 625, "h": 74,
      "font": "Fredoka", "style": "Bold", "size": 38, "color": "#ffffff", "align": "CENTER",
      "sample": "YOUR NAME HERE"
    },
    "descSlot": {
      "x": 209, "y": 802, "w": 331, "h": 118,
      "font": "Fredoka", "style": "SemiBold", "size": 24, "color": "#111111", "align": "CENTER",
      "sample": "Balancing dreams & big goals!"
    }
  },
  {
    "id": "career-educator",
    "collectionId": "career",
    "name": "Future Educator",
    "tagline": "Shaping bright minds every day!",
    "accent": "#d97706",
    "layout": "standard",
    "templateImage": "/cards/career-educator.png",
    "photo": { "x": 94, "y": 138, "w": 561, "h": 446, "radii": [20, 20, 20, 20] },
    "nameSlot": {
      "x": 62, "y": 704, "w": 625, "h": 74,
      "font": "Fredoka", "style": "Bold", "size": 38, "color": "#ffffff", "align": "CENTER",
      "sample": "YOUR NAME HERE"
    },
    "descSlot": {
      "x": 209, "y": 802, "w": 331, "h": 118,
      "font": "Fredoka", "style": "SemiBold", "size": 24, "color": "#111111", "align": "CENTER",
      "sample": "Shaping bright minds every day!"
    }
  },
  {
    "id": "career-psychologist",
    "collectionId": "career",
    "name": "Future Psychologist",
    "tagline": "Listening with empathy & insight!",
    "accent": "#6d28d9",
    "layout": "standard",
    "templateImage": "/cards/career-psychologist.png",
    "photo": { "x": 94, "y": 138, "w": 561, "h": 446, "radii": [20, 20, 20, 20] },
    "nameSlot": {
      "x": 62, "y": 704, "w": 625, "h": 74,
      "font": "Fredoka", "style": "Bold", "size": 38, "color": "#ffffff", "align": "CENTER",
      "sample": "YOUR NAME HERE"
    },
    "descSlot": {
      "x": 209, "y": 802, "w": 331, "h": 118,
      "font": "Fredoka", "style": "SemiBold", "size": 24, "color": "#111111", "align": "CENTER",
      "sample": "Listening with empathy & insight!"
    }
  },
  {
    "id": "career-criminologist",
    "collectionId": "career",
    "name": "Future Criminologist",
    "tagline": "Serving truth, justice & honor!",
    "accent": "#7f1d1d",
    "layout": "standard",
    "templateImage": "/cards/career-criminologist.png",
    "photo": { "x": 94, "y": 138, "w": 561, "h": 446, "radii": [20, 20, 20, 20] },
    "nameSlot": {
      "x": 62, "y": 704, "w": 625, "h": 74,
      "font": "Fredoka", "style": "Bold", "size": 38, "color": "#111111", "align": "CENTER",
      "sample": "YOUR NAME HERE"
    },
    "descSlot": {
      "x": 209, "y": 802, "w": 331, "h": 118,
      "font": "Fredoka", "style": "SemiBold", "size": 24, "color": "#111111", "align": "CENTER",
      "sample": "Serving truth, justice & honor!"
    }
  }
]

export const cardTemplates: CardTemplate[] = allCardTemplates.filter((c) => !hiddenCollectionIds.has(c.collectionId))

// Card art comes in three sizes. The 750 x 1050 PNG is the print master. The WebP files are for the screen:
// "thumb" (390 x 546, ~15 KB) for grids and small previews, "screen" (750 x 1050, ~35 KB) for the big previews.
export type CardArtSize = 'thumb' | 'screen' | 'print'
export const cardArt = (theme: CardTemplate, size: CardArtSize = 'screen') =>
  size === 'print' ? theme.templateImage : theme.templateImage.replace(/\.png$/, size === 'thumb' ? '-thumb.webp' : '.webp')

export const cardById = (id: string | null): CardTemplate =>
  cardTemplates.find((c) => c.id === id) ?? cardTemplates[0]

export const collectionById = (id: string): Collection =>
  collections.find((c) => c.id === id) ?? collections[0]
