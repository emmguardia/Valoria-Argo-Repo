// Fichier généré depuis la configuration du serveur (recettes Nexo et caisses CrazyCrates) : ne pas modifier à la main.
import type { Craft } from './types';

export const CRAFTS: Record<'catapulte' | 'belier' | 'baliste' | 'munitions', Craft[]> = {
  "catapulte": [
    {
      "nom": "Catapulte",
      "motif": [
        " B ",
        " T ",
        "RCR"
      ],
      "cles": {
        "B": "brasCatapulte",
        "T": "treuilCatapulte",
        "C": "chassisCatapulte",
        "R": "rouesCatapulte"
      },
      "resultat": {
        "id": "catapulte"
      }
    },
    {
      "nom": "Bras de catapulte",
      "motif": [
        "NCN",
        "DWD",
        " W "
      ],
      "cles": {
        "N": "netherite",
        "C": "chaudron",
        "D": "blocDiamant",
        "W": "buche"
      },
      "resultat": {
        "id": "brasCatapulte"
      }
    },
    {
      "nom": "Treuil de catapulte",
      "motif": [
        "CLC",
        "DND",
        "WLW"
      ],
      "cles": {
        "C": "chaine",
        "L": "laisse",
        "D": "blocDiamant",
        "N": "netherite",
        "W": "buche"
      },
      "resultat": {
        "id": "treuilCatapulte"
      }
    },
    {
      "nom": "Châssis de catapulte",
      "motif": [
        "WIW",
        "DND",
        "WIW"
      ],
      "cles": {
        "W": "buche",
        "I": "blocFer",
        "D": "blocDiamant",
        "N": "netherite"
      },
      "resultat": {
        "id": "chassisCatapulte"
      }
    },
    {
      "nom": "Roues de catapulte",
      "motif": [
        " W ",
        "WDW",
        "IWI"
      ],
      "cles": {
        "I": "blocFer",
        "W": "buche",
        "D": "blocDiamant"
      },
      "resultat": {
        "id": "rouesCatapulte"
      }
    }
  ],
  "belier": [
    {
      "nom": "Bélier",
      "motif": [
        " T ",
        " B ",
        "RCR"
      ],
      "cles": {
        "T": "toitBelier",
        "B": "troncBelier",
        "C": "chassisBelier",
        "R": "rouesBelier"
      },
      "resultat": {
        "id": "belier"
      }
    },
    {
      "nom": "Toit de bélier",
      "motif": [
        "LLL",
        "DLD",
        "W W"
      ],
      "cles": {
        "L": "cuir",
        "D": "blocDiamant",
        "W": "buche"
      },
      "resultat": {
        "id": "toitBelier"
      }
    },
    {
      "nom": "Tronc de bélier",
      "motif": [
        "CDC",
        "NWN",
        "IDI"
      ],
      "cles": {
        "C": "chaine",
        "D": "blocDiamant",
        "N": "netherite",
        "W": "buche",
        "I": "blocFer"
      },
      "resultat": {
        "id": "troncBelier"
      }
    },
    {
      "nom": "Châssis de bélier",
      "motif": [
        "WIW",
        "IDI",
        "WIW"
      ],
      "cles": {
        "W": "buche",
        "I": "blocFer",
        "D": "blocDiamant"
      },
      "resultat": {
        "id": "chassisBelier"
      }
    },
    {
      "nom": "Roues de bélier",
      "motif": [
        "IWI",
        "WDW",
        "IWI"
      ],
      "cles": {
        "I": "blocFer",
        "W": "buche",
        "D": "blocDiamant"
      },
      "resultat": {
        "id": "rouesBelier"
      }
    }
  ],
  "baliste": [
    {
      "nom": "Baliste",
      "motif": [
        " A ",
        " F ",
        " S "
      ],
      "cles": {
        "A": "arcBaliste",
        "F": "futBaliste",
        "S": "piedBaliste"
      },
      "resultat": {
        "id": "baliste"
      }
    },
    {
      "nom": "Arc de baliste",
      "motif": [
        "BNB",
        "SCS",
        " D "
      ],
      "cles": {
        "B": "arc",
        "N": "netherite",
        "S": "ficelle",
        "C": "arbalete",
        "D": "blocDiamant"
      },
      "resultat": {
        "id": "arcBaliste"
      }
    },
    {
      "nom": "Fût de baliste",
      "motif": [
        "DHD",
        "WLW",
        "CIC"
      ],
      "cles": {
        "D": "blocDiamant",
        "H": "crochet",
        "W": "buche",
        "L": "laisse",
        "C": "chaine",
        "I": "blocFer"
      },
      "resultat": {
        "id": "futBaliste"
      }
    },
    {
      "nom": "Pied de baliste",
      "motif": [
        "WDW",
        "IWI",
        "WDW"
      ],
      "cles": {
        "W": "buche",
        "D": "blocDiamant",
        "I": "blocFer"
      },
      "resultat": {
        "id": "piedBaliste"
      }
    }
  ],
  "munitions": [
    {
      "nom": "Boulet explosif",
      "motif": [
        "STS",
        "TIT",
        "STS"
      ],
      "cles": {
        "S": "pierre",
        "T": "tnt",
        "I": "blocFer"
      },
      "resultat": {
        "id": "boulet",
        "nombre": 2
      }
    },
    {
      "nom": "Carreau de baliste",
      "motif": [
        " I ",
        " A ",
        "PWP"
      ],
      "cles": {
        "I": "blocFer",
        "A": "flecheSpectrale",
        "P": "plume",
        "W": "buche"
      },
      "resultat": {
        "id": "carreau"
      }
    },
    {
      "nom": "Dynamite",
      "motif": [
        " S ",
        "TDT",
        " T "
      ],
      "cles": {
        "S": "ficelle",
        "T": "tnt",
        "D": "diamant"
      },
      "resultat": {
        "id": "dynamite"
      }
    }
  ]
};

export const LOTS: Record<string, string[][]> = {
  "vote": [
    [
      "500 pièces d'or",
      "24,5 %"
    ],
    [
      "1 000 pièces d'or",
      "17,6 %"
    ],
    [
      "16 lingots de fer",
      "13,7 %"
    ],
    [
      "8 lingots d'or",
      "9,8 %"
    ],
    [
      "3 diamants",
      "7,8 %"
    ],
    [
      "16 fioles d'expérience",
      "7,8 %"
    ],
    [
      "2 500 pièces d'or",
      "6,9 %"
    ],
    [
      "Parchemin commun",
      "6,9 %"
    ],
    [
      "2 pommes dorées",
      "2,9 %"
    ],
    [
      "Houe du paysan (3x3)",
      "2 %"
    ]
  ],
  "guerre": [
    [
      "5 000 pièces d'or",
      "17,2 %"
    ],
    [
      "4 pommes dorées",
      "12,9 %"
    ],
    [
      "Lame de guerre",
      "10,3 %"
    ],
    [
      "16 perles de l'Ender",
      "10,3 %"
    ],
    [
      "10 000 pièces d'or",
      "8,6 %"
    ],
    [
      "2 clés de vote",
      "8,6 %"
    ],
    [
      "Totem d'immortalité",
      "6,9 %"
    ],
    [
      "Parchemin rare",
      "6,9 %"
    ],
    [
      "Bâton de vente",
      "5,2 %"
    ],
    [
      "Pomme de Notch",
      "4,3 %"
    ],
    [
      "Parchemin unique",
      "3,4 %"
    ],
    [
      "Houe du fermier (5x5)",
      "3,4 %"
    ],
    [
      "25 000 pièces d'or",
      "1,7 %"
    ]
  ],
  "dragon": [
    [
      "10 000 pièces d'or",
      "14,6 %"
    ],
    [
      "16 diamants",
      "10,2 %"
    ],
    [
      "Clé de guerre",
      "8,8 %"
    ],
    [
      "2 totems d'immortalité",
      "7,3 %"
    ],
    [
      "2 pommes de Notch",
      "7,3 %"
    ],
    [
      "25 000 pièces d'or",
      "5,9 %"
    ],
    [
      "Lingot de netherite",
      "5,9 %"
    ],
    [
      "Bâton de vente",
      "5,9 %"
    ],
    [
      "Lame de guerre en netherite",
      "4,4 %"
    ],
    [
      "Parchemin légendaire",
      "4,4 %"
    ],
    [
      "Spawner à zombie",
      "2,9 %"
    ],
    [
      "Marteau (3x3)",
      "2,9 %"
    ],
    [
      "Houe du fermier (5x5)",
      "2,9 %"
    ],
    [
      "Spawner à squelette",
      "2,2 %"
    ],
    [
      "Spawner à araignée",
      "2,2 %"
    ],
    [
      "Spawner à creeper",
      "2,2 %"
    ],
    [
      "50 000 pièces d'or",
      "1,5 %"
    ],
    [
      "Spawner à sorcière",
      "1,5 %"
    ],
    [
      "Bâton de vente x1,5",
      "1,5 %"
    ],
    [
      "Parchemin mythique",
      "1,5 %"
    ],
    [
      "1 fragment du Souverain",
      "1 %"
    ],
    [
      "1 fragment du Samouraï",
      "1 %"
    ],
    [
      "1 fragment du Chevalier",
      "1 %"
    ],
    [
      "1 fragment du Paladin",
      "1 %"
    ]
  ],
  "royale": [
    [
      "Visière creuse",
      "10 %"
    ],
    [
      "2 lingots de netherite",
      "8 %"
    ],
    [
      "3 pommes de Notch",
      "8 %"
    ],
    [
      "50 000 pièces d'or",
      "8 %"
    ],
    [
      "2 fragments du Souverain",
      "7,5 %"
    ],
    [
      "2 fragments du Samouraï",
      "7,5 %"
    ],
    [
      "2 fragments du Chevalier",
      "7,5 %"
    ],
    [
      "2 fragments du Paladin",
      "7,5 %"
    ],
    [
      "Bâton de vente x1,5",
      "6 %"
    ],
    [
      "Houe du seigneur (7x7)",
      "5 %"
    ],
    [
      "Parchemin mythique",
      "4 %"
    ],
    [
      "4 fragments du Souverain",
      "3,5 %"
    ],
    [
      "4 fragments du Samouraï",
      "3,5 %"
    ],
    [
      "4 fragments du Chevalier",
      "3,5 %"
    ],
    [
      "4 fragments du Paladin",
      "3,5 %"
    ],
    [
      "Spawner à blaze",
      "2 %"
    ],
    [
      "8 fragments du Souverain",
      "1 %"
    ],
    [
      "8 fragments du Samouraï",
      "1 %"
    ],
    [
      "8 fragments du Chevalier",
      "1 %"
    ],
    [
      "8 fragments du Paladin",
      "1 %"
    ],
    [
      "Parchemin ultime",
      "1 %"
    ]
  ],
  "boutique": [
    [
      "Visière creuse",
      "6 %"
    ],
    [
      "Parchemin mythique",
      "6 %"
    ],
    [
      "Œuf : Lapin chevalier",
      "5,5 %"
    ],
    [
      "Œuf : Loutre pêcheuse",
      "5 %"
    ],
    [
      "4 fragments du Souverain",
      "5 %"
    ],
    [
      "4 fragments du Samouraï",
      "5 %"
    ],
    [
      "4 fragments du Chevalier",
      "5 %"
    ],
    [
      "4 fragments du Paladin",
      "5 %"
    ],
    [
      "2 lingots de netherite",
      "5 %"
    ],
    [
      "Houe du seigneur (7x7)",
      "5 %"
    ],
    [
      "Œuf : Escargot-château",
      "4 %"
    ],
    [
      "Œuf : Corbeau messager",
      "4 %"
    ],
    [
      "Bâton de vente x1,5",
      "4 %"
    ],
    [
      "Œuf : Coffre mimic",
      "3 %"
    ],
    [
      "Spawner à creeper",
      "3 %"
    ],
    [
      "Parchemin ultime",
      "3 %"
    ],
    [
      "Marteau (3x3)",
      "3 %"
    ],
    [
      "Œuf : Dragonnet rouge",
      "2,5 %"
    ],
    [
      "8 fragments du Souverain",
      "2,5 %"
    ],
    [
      "8 fragments du Samouraï",
      "2,5 %"
    ],
    [
      "8 fragments du Chevalier",
      "2,5 %"
    ],
    [
      "8 fragments du Paladin",
      "2,5 %"
    ],
    [
      "Œuf : Dragonnet vert",
      "2 %"
    ],
    [
      "Œuf : Dragonnet bleu",
      "2 %"
    ],
    [
      "Spawner à enderman",
      "2 %"
    ],
    [
      "Spawner à blaze",
      "2 %"
    ],
    [
      "Œuf : Dragonnet noir",
      "1,5 %"
    ],
    [
      "Spawner à golem de fer",
      "1 %"
    ],
    [
      "Œuf : Dragonnet albinos",
      "0,5 %"
    ]
  ]
};
