import { SiteData } from "../types";
import { CLOUDINARY_IMAGES } from "../lib/cloudinary";

export const INITIAL_SITE_DATA: SiteData = {
  "profile": {
    "fullName": "Osama Azab",
    "dob": "27 August 1986",
    "placeOfBirth": "Port Said, Egypt",
    "nationality": "Egyptian",
    "height": "178 cm",
    "primaryPosition": "Right Back",
    "otherPositions": "Centre Back · Right Midfield",
    "preferredFoot": "Right",
    "title": "OSAMA AZAB",
    "role": "Former Professional Footballer · Football Agent",
    "location": "CAIRO · EGYPT",
    "heroHeadline1": "OSAMA",
    "heroHeadline2": "AZAB",
    "heroSubheadline": "Former Professional Footballer · Football Agent",
    "heroImage": "https://res.cloudinary.com/bvbb6x9o/image/upload/f_auto,q_auto/v1788074769/os_img/tjdwqo0dhyph7s50vfmw.png"
  },
  "heroStats": [
    {
      "id": "stat-1",
      "value": "300+",
      "label": "Professional Appearances",
      "highlight": true
    },
    {
      "id": "stat-2",
      "value": "13",
      "label": "League Goals"
    },
    {
      "id": "stat-3",
      "value": "RIGHT BACK",
      "label": "Primary Position"
    },
    {
      "id": "stat-4",
      "value": "FORMER CAPTAIN",
      "label": "Al Masry SC",
      "highlight": true
    }
  ],
  "aboutHeadline": "FROM THE PITCH TO THE NEXT MOVE.",
  "aboutText": [
    "For more than fifteen seasons at the highest tier of professional football, I lived every dimension of the game — from youth academies and intense league derbies to continental African competition and wearing the captain’s armband for Al Masry SC.",
    "True career management in modern football cannot be learned solely in an office. It requires genuine first-hand knowledge of the dressing room atmosphere, the physical and psychological pressures of high-stakes matchdays, and the decisive moments that define a player’s trajectory.",
    "Today as a football agent, I bridge the world between professional players and ambitious clubs. I provide players with the strategic guidance, fierce contract protection, and career roadmaps I wish every player had access to during their prime years."
  ],
  "aboutPillars": [
    {
      "title": "Player-First Perspective",
      "description": "Direct empathy with the demands of top-flight football, from tactical development to injury recovery and team integration."
    },
    {
      "title": "Strategic Club Placement",
      "description": "Aligning a player’s tactical profile and personality with clubs where they will genuinely thrive and progress."
    },
    {
      "title": "Relentless Negotiation",
      "description": "Protecting player value, securing robust contract terms, and navigating modern transfer complexities."
    },
    {
      "title": "Long-Term Legacy Building",
      "description": "Preparing athletes for post-career opportunities, financial longevity, and international transitions."
    }
  ],
  "aboutCutoutImage": "https://res.cloudinary.com/bvbb6x9o/image/upload/f_auto,q_auto/v1788074702/os_img/nwadotoz3y21dhfukzqm.png",
  "youtubeCover": "https://res.cloudinary.com/bvbb6x9o/image/upload/f_auto,q_auto/v1788074693/os_img/ve7qksfxpi9uuh0phmja.png",
  "careerClubs": [
    {
      "id": "club-masry",
      "clubName": "Al Masry SC",
      "shortName": "Al Masry",
      "position": "Right Back / Captain",
      "period": "2005 – 2011 · 2014 – 2018",
      "league": "Egyptian Premier League · CAF Confederation Cup",
      "appearances": "200+ Matches",
      "goals": "8 Goals",
      "description": "Long-serving defensive pillar and club captain. Led the Green Eagles through historic domestic campaigns and into the CAF Confederation Cup continental stages.",
      "isCaptain": true,
      "highlightNote": "Club Captain & Continental Campaigner"
    },
    {
      "id": "club-degla",
      "clubName": "Wadi Degla SC",
      "shortName": "Wadi Degla",
      "position": "Right Back / Centre Back",
      "period": "2011 – 2013",
      "league": "Egyptian Premier League",
      "appearances": "34 Matches",
      "goals": "2 Goals",
      "description": "Key defensive figure during Degla’s rapid rise in the Egyptian top flight, bringing tactical discipline and defensive versatility.",
      "isCaptain": false,
      "highlightNote": "Defensive Versatility"
    },
    {
      "id": "club-ittihad",
      "clubName": "Al Ittihad Alexandria",
      "shortName": "Al Ittihad",
      "position": "Right Back",
      "period": "2013 – 2014",
      "league": "Egyptian Premier League",
      "appearances": "28 Matches",
      "goals": "1 Goal",
      "description": "Represented one of Egypt’s most historic and passionate football institutions with relentless work-rate on the right flank.",
      "isCaptain": false,
      "highlightNote": "Historic Alexandria Giants"
    },
    {
      "id": "club-makkasa",
      "clubName": "Misr Lel Makkasa",
      "shortName": "Makkasa",
      "position": "Right Back / Centre Back",
      "period": "2018 – 2019",
      "league": "Egyptian Premier League",
      "appearances": "24 Matches",
      "goals": "1 Goal",
      "description": "Provided veteran tactical composure and defensive organization during Makkasa’s competitive top-half league campaign.",
      "isCaptain": false,
      "highlightNote": "Top-Flight Composure"
    },
    {
      "id": "club-ahly-tripoli",
      "clubName": "Al Ahly Tripoli",
      "shortName": "Al Ahly Tripoli",
      "position": "Right Back",
      "period": "2019 – 2020",
      "league": "Libyan Premier League · Regional Competitions",
      "appearances": "18 Matches",
      "goals": "1 Goal",
      "description": "International playing experience representing Libya’s most decorated powerhouse in domestic and regional Arab competitions.",
      "isCaptain": false,
      "highlightNote": "International Club Experience"
    },
    {
      "id": "club-eastern",
      "clubName": "Eastern Company SC",
      "shortName": "Eastern Co.",
      "position": "Right Back / Senior Leader",
      "period": "2021 – 2022",
      "league": "Egyptian Premier League",
      "appearances": "22 Matches",
      "goals": "0 Goals",
      "description": "Senior defensive leader anchoring the squad in the Egyptian Premier League with tactical awareness and leadership.",
      "isCaptain": false,
      "highlightNote": "Veteran Leadership"
    }
  ],
  "legacyStats": [
    {
      "id": "legacy-1",
      "number": "341",
      "label": "TOTAL RECORDED APPEARANCES",
      "subtext": "Across Egyptian Premier League and Continental Tournaments",
      "highlight": true
    },
    {
      "id": "legacy-2",
      "number": "321",
      "label": "LEAGUE APPEARANCES",
      "subtext": "Top-flight Egyptian Premier League matches"
    },
    {
      "id": "legacy-3",
      "number": "13",
      "label": "LEAGUE GOALS",
      "subtext": "Scored from defensive and right-back positions"
    },
    {
      "id": "legacy-4",
      "number": "CAPTAIN",
      "label": "AL MASRY SC",
      "subtext": "Honored to wear the armband for Port Said’s historic club",
      "highlight": true
    }
  ],
  "transitionQuote": "The modern game demands more than talent alone. It requires an agent who understands what happens inside the 90 minutes — and knows how to build the career outside of it.",
  "services": [
    {
      "id": "service-rep",
      "title": "PLAYER REPRESENTATION",
      "subtitle": "Holistic Career Advocacy",
      "description": "Full-spectrum representation tailored to the specific ambition, tactical fit, and lifestyle of the modern athlete.",
      "deliverables": [
        "Career trajectory mapping and goal setting",
        "Direct agent accessibility and personal counsel",
        "Reputation management and media strategy"
      ],
      "icon": "Shield"
    },
    {
      "id": "service-mgmt",
      "title": "CAREER MANAGEMENT",
      "subtitle": "360° Athlete Support",
      "description": "Managing off-pitch logistics, fitness partnerships, mental preparation, and long-term brand development.",
      "deliverables": [
        "Performance analysis and tactical debriefs",
        "Medical and nutritional advisory networks",
        "Post-football transition and asset planning"
      ],
      "icon": "TrendingUp"
    },
    {
      "id": "service-transfer",
      "title": "TRANSFER MANAGEMENT",
      "subtitle": "Domestic & Cross-Border Moves",
      "description": "Executing seamless player transitions between leagues and clubs with complete discretion and professionalism.",
      "deliverables": [
        "Targeted club outreach and scouting coordination",
        "Market timing and valuation structuring",
        "Cross-border relocation and onboarding oversight"
      ],
      "icon": "ArrowRightLeft"
    },
    {
      "id": "service-contract",
      "title": "CONTRACT NEGOTIATION",
      "subtitle": "Protecting Player Value",
      "description": "Securing optimum remuneration, performance bonuses, release clauses, and long-term legal security.",
      "deliverables": [
        "Comprehensive wage and bonus structuring",
        "Release clause & contract extension terms",
        "Legal compliance and dispute protection"
      ],
      "icon": "FileText"
    },
    {
      "id": "service-placement",
      "title": "CLUB PLACEMENT",
      "subtitle": "Data & Tactical Alignment",
      "description": "Matching players with head coaches and tactical systems where their specific technical strengths will be utilized.",
      "deliverables": [
        "Tactical system compatibility assessment",
        "Direct relationships with Sporting Directors",
        "Trial and showcase negotiations"
      ],
      "icon": "Target"
    },
    {
      "id": "service-strategy",
      "title": "CAREER STRATEGY",
      "subtitle": "Navigating Critical Windows",
      "description": "Strategic advisory on contract renewals, international opportunities, and optimal timing for major career decisions.",
      "deliverables": [
        "Next-step risk and reward analysis",
        "Multi-season transfer roadmaps",
        "Market demand forecasting"
      ],
      "icon": "Compass"
    }
  ],
  "transfers": [
    {
      "id": "deal-01",
      "playerName": "Fagrie Lakay",
      "playerImage": "",
      "fromClub": "Pyramids FC",
      "toClub": "Al Ahly Tripoli",
      "season": "Season-long Loan",
      "transferType": "Loan",
      "status": "Completed",
      "representationStatus": "Represented / Managed by Osama Azab",
      "description": "Every chapter has an ending, but our story still has many pages to write.\n\nOne of the most important deals of my professional career.\n\nProud to have been part of Fagrie Lakay's move to Al Ahly Tripoli on a season-long loan.\n\nA new chapter, a major step, and hopefully the beginning of many more successes.\n\nAlhamdulillah always. The best is yet to come.",
      "featured": true,
      "sortOrder": 1
    },
    {
      "id": "deal-02",
      "playerName": "Abdelrahman Gouda",
      "playerImage": "",
      "fromClub": "Pyramids FC",
      "toClub": "ZED FC",
      "transferType": "Loan",
      "status": "Completed",
      "representationStatus": "Represented / Managed by Osama Azab",
      "description": "Alhamdulillah, always and forever.\n\nAbdelrahman Gouda joins ZED FC on loan from Pyramids FC.",
      "featured": true,
      "sortOrder": 2
    },
    {
      "id": "deal-03",
      "playerName": "Khaled El Nabriss",
      "playerImage": "",
      "fromClub": "",
      "toClub": "Ceramica Cleopatra FC",
      "contractDuration": "3 Seasons",
      "transferType": "Permanent Transfer",
      "status": "Completed",
      "representationStatus": "Represented / Managed by Osama Azab",
      "description": "Khaled El Nabriss joins Ceramica Cleopatra FC on a three-season contract.",
      "featured": true,
      "sortOrder": 3
    }
  ],
  "players": [
    {
      "id": "player-1",
      "name": "Fagrie Lakay",
      "position": "Forward / Winger",
      "currentClub": "Al Ahly Tripoli",
      "nationality": "South African",
      "status": "Active Client",
      "marketNote": "Dynamic international forward on loan from Pyramids FC"
    },
    {
      "id": "player-2",
      "name": "Abdelrahman Gouda",
      "position": "Defender / Centre-Back",
      "currentClub": "ZED FC",
      "nationality": "Egyptian",
      "status": "Active Client",
      "marketNote": "Egyptian top-flight defender on loan from Pyramids FC"
    },
    {
      "id": "player-3",
      "name": "Khaled El Nabriss",
      "position": "Forward / Striker",
      "currentClub": "Ceramica Cleopatra FC",
      "nationality": "Palestinian",
      "status": "Active Client",
      "marketNote": "Prolific attacker on a 3-season contract with Ceramica Cleopatra FC"
    }
  ],
  "gallery": [
    {
      "id": "gal-1",
      "title": "Matchday Leadership",
      "category": "CAPTAINCY",
      "imageUrl": "https://res.cloudinary.com/bvbb6x9o/image/upload/f_auto,q_auto/v1/os_img/pkw3fl5dlnw8x2fubguq.jpg",
      "year": "Al Masry SC",
      "caption": "Osama Azab captaining Al Masry SC during a high-stakes Egyptian Premier League fixture."
    },
    {
      "id": "gal-2",
      "title": "Executive Advisory",
      "category": "MEETINGS",
      "imageUrl": "https://res.cloudinary.com/bvbb6x9o/image/upload/f_auto,q_auto/v1/os_img/i9x1jvdyoo051gplli1o.jpg",
      "year": "2026",
      "caption": "Strategic discussions and representation meetings for professional athletes in Cairo."
    }
  ],
  "brandQuote": {
    "line1": "EXPERIENCE THE GAME.",
    "line2": "UNDERSTAND THE PLAYER.",
    "line3": "CREATE THE NEXT OPPORTUNITY."
  },
  "contact": {
    "whatsapp": "+201000000000",
    "email": "contact@osamaazab.com",
    "phone": "+20 (2) 2000 0000",
    "location": "Cairo · Port Said, Egypt",
    "instagram": "https://instagram.com/osamaazab",
    "tiktok": "https://tiktok.com/@osamaazab",
    "facebook": "https://facebook.com/osamaazabofficial",
    "snapchat": "https://snapchat.com/add/osamaazab",
    "linkedin": "https://linkedin.com/in/osama-azab",
    "officeHours": "Mon - Sat: 10:00 - 19:00 (EET)"
  },
  "updatedAt": "2026-08-30T07:25:03.232Z"
};
