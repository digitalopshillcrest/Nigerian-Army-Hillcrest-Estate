export const ESTATE_NAME = 'Nigerian Army Hillcrest Estate';
export const ESTATE_SUBTITLE = 'Asokoro II · Abuja';

export const PARTNERS = [
  {
    id: 'nigerian-army',
    num: '01',
    name: 'Nigerian Army',
    role: 'Institutional Partner',
    logo: '/assets/images/nigerian-army-logo.webp',
    width: 320,
    height: 320,
    summary:
      'Project sponsor of Nigerian Army Hillcrest Estate.'
  },
  {
    id: 'senl',
    num: '02',
    name: 'Sappers Engineering Nigerian Limited',
    shortName: 'SENL',
    role: 'Nigeria Army Engineers',
    logo: '/assets/images/senl-logo.webp',
    width: 342,
    height: 288,
    summary:
      'Engineering partner. Oversees roads, drainage and site works, with offices in Abuja and Lagos.'
  },
  {
    id: 'city-birds',
    num: '03',
    name: 'City Birds Group',
    role: 'Development Partner',
    logo: '/assets/images/city-birds-logo.webp',
    width: 960,
    height: 472,
    summary:
      'Development partner. Works on the design of the homes and the estate plan.'
  }
];

export const RESIDENCES = [
  {
    id: 'diamond-villa',
    num: '01',
    name: 'Diamond Villa',
    category: '6-Bedroom Fully Detached Villa',
    filterGroup: 'villas',
    floorsLabel: '3 Floors',
    plotSize: '1,000 SQM',
    bedrooms: '6 Bedrooms',
    bathrooms: '6.5 Bathrooms',
    lounges: '1 Primary + 2 Secondary',
    parking: '4 Car Parks',
    kitchen: '1 Large Kitchen (24.9 sqm)',
    extras: "Study (11.1 sqm), Gym (24.5 sqm), Attached Boys' Quarters",
    shortDesc:
      "Six bedrooms on a 1,000 sqm plot, with a study, home gym, three lounges and attached boys' quarters.",
    inspiration:
      'The largest home on the estate. It stands on a 1,000 square metre plot and has three floors, three lounges, a home gym and a rooftop terrace.',
    image: '/assets/images/sappers-arena.webp',
    alt: 'Diamond Villa six-bedroom fully detached villa exterior',
    views: [
      { key: 'exterior', label: 'Exterior', src: '/assets/images/sappers-arena.webp', darkBg: false },
      { key: 'ground', label: 'Ground Floor', src: '/assets/images/fp-sappers-ground.webp', darkBg: true },
      { key: 'first', label: 'First Floor', src: '/assets/images/fp-sappers-first.webp', darkBg: true },
      { key: 'second', label: 'Second Floor', src: '/assets/images/fp-sappers-second.webp', darkBg: true }
    ],
    floorNotes: [
      {
        level: 'Ground Floor Plan',
        detail: "33.6 sqm living room, 16.2 sqm dining hall, 24.9 sqm kitchen, 19.4 sqm ante room, 24.5 sqm gym, 19.2 sqm guest bedroom, and 15.3 sqm maid's quarters."
      },
      {
        level: 'First Floor Plan',
        detail: '24.3 sqm family room, 11.1 sqm office/study, two en-suite bedrooms (up to 29.4 sqm), walk-in closets, and a 12.9 sqm balcony.'
      },
      {
        level: 'Second Floor Plan',
        detail: 'Upper primary suites (29.1 sqm and 29.3 sqm) with walk-in closets (9.8 sqm and 10.1 sqm), 19.2 sqm upper lounge, and 42.5 sqm rooftop terrace.'
      }
    ]
  },
  {
    id: 'sapphire-duplex',
    num: '02',
    name: 'Sapphire Duplex',
    category: '5-Bedroom Fully Detached Duplex',
    filterGroup: 'duplexes',
    floorsLabel: '2 Floors',
    plotSize: '700 SQM',
    bedrooms: '5 Bedrooms',
    bathrooms: '5.5 Bathrooms',
    lounges: '37.4 sqm Living + 44.2 sqm Family',
    parking: '3 Car Parks',
    kitchen: '1 Large Kitchen (21.9 sqm)',
    extras: '45.5 sqm Primary Suite, Laundry & Store',
    shortDesc:
      'Five bedrooms on a 700 sqm plot, with a 45.5 sqm main bedroom suite.',
    inspiration:
      'A detached family home on a 700 square metre plot. Two bedrooms are on the ground floor. Upstairs, the family room opens onto a balcony.',
    image: '/assets/images/queen-of-the-battle.webp',
    alt: 'Sapphire Duplex five-bedroom fully detached duplex exterior',
    views: [
      { key: 'exterior', label: 'Exterior', src: '/assets/images/queen-of-the-battle.webp', darkBg: false },
      { key: 'ground', label: 'Ground Floor', src: '/assets/images/fp-queen-ground.webp', darkBg: true },
      { key: 'first', label: 'First Floor', src: '/assets/images/fp-queen-first.webp', darkBg: true }
    ],
    floorNotes: [
      {
        level: 'Ground Floor Plan',
        detail: '6.5 sqm entrance porch, 12.9 sqm ante room, 37.4 sqm living room, 20.0 sqm dining, 21.9 sqm kitchen with store (5.6 sqm) and laundry (4.5 sqm), plus two ground bedrooms.'
      },
      {
        level: 'First Floor Plan',
        detail: '45.5 sqm primary suite with 8.9 sqm walk-in closet, 44.2 sqm family room opening onto a 23.5 sqm balcony, plus 31.9 sqm and 33.9 sqm en-suite bedrooms.'
      }
    ]
  },
  {
    id: 'emerald-residence',
    num: '03',
    name: 'Emerald Residence',
    category: '4-Bedroom Fully Detached Duplex',
    filterGroup: 'duplexes',
    floorsLabel: '2 Floors',
    plotSize: '500 SQM',
    bedrooms: '4 Bedrooms',
    bathrooms: '4.5 Bathrooms',
    lounges: '32.9 sqm Living + 18.9 sqm Family',
    parking: '2 Car Parks',
    kitchen: '18.1 sqm Kitchen + 4.6 sqm Store',
    extras: '13.1 sqm Ante Room, 18.4 sqm Dining',
    shortDesc:
      'Four bedrooms on a 500 sqm plot, planned for daylight and fresh air.',
    inspiration:
      'A detached home on a 500 square metre plot, planned for daylight and fresh air. There is a guest suite on the ground floor and three bedrooms upstairs.',
    image: '/assets/images/troopers-villa.webp',
    alt: 'Emerald Residence four-bedroom fully detached duplex exterior',
    views: [
      { key: 'exterior', label: 'Exterior', src: '/assets/images/troopers-villa.webp', darkBg: false },
      { key: 'ground', label: 'Ground Floor', src: '/assets/images/fp-troopers-ground.webp', darkBg: true },
      { key: 'first', label: 'First Floor', src: '/assets/images/fp-troopers-first.webp', darkBg: true }
    ],
    floorNotes: [
      {
        level: 'Ground Floor Plan',
        detail: '7.2 sqm entrance porch, 13.1 sqm ante room, 32.9 sqm family lounge, 18.4 sqm dining, 18.1 sqm kitchen with 4.6 sqm store and rear terrace, and a 17.3 sqm guest suite.'
      },
      {
        level: 'First Floor Plan',
        detail: 'Three upper en-suite bedrooms (28.3 sqm primary, 24.9 sqm, and 24.6 sqm), 18.9 sqm upper lounge, 22.3 sqm stair hall, and front balcony.'
      }
    ]
  },
  {
    id: 'ruby-residence',
    num: '04',
    name: 'Ruby Residence',
    category: "3-Bedroom Semi-Detached Duplex with Boys' Quarters",
    filterGroup: 'terraces',
    floorsLabel: '2 Floors',
    plotSize: '350 SQM',
    bedrooms: '3 Bedrooms + BQ',
    bathrooms: '4.5 Bathrooms',
    lounges: '26.7 sqm Living + 20.7 sqm Family',
    parking: '2 Car Parks',
    kitchen: '1 Large Kitchen (10.0 sqm)',
    extras: '34.1 sqm Primary Suite, 13.1 sqm Balcony',
    shortDesc:
      "Three bedrooms on a 350 sqm plot, with Boys' Quarters.",
    inspiration:
      "A semi-detached home on a 350 square metre plot, with Boys' Quarters. Three bedrooms are upstairs and there is a suite on the ground floor.",
    image: '/assets/images/vulcans-field.webp',
    alt: 'Ruby Residence three-bedroom semi-detached duplex exterior',
    views: [
      { key: 'exterior', label: 'Exterior', src: '/assets/images/vulcans-field.webp', darkBg: false },
      { key: 'ground', label: 'Ground Floor', src: '/assets/images/fp-vulcans-ground.webp', darkBg: true },
      { key: 'first', label: 'First Floor', src: '/assets/images/fp-vulcans-first.webp', darkBg: true }
    ],
    floorNotes: [
      {
        level: 'Ground Floor Plan',
        detail: '4.1 sqm entrance, 9.4 sqm ante room, 26.7 sqm living room, dining zone, 10.0 sqm kitchen with 3.3 sqm store, and 18.8 sqm ground suite.'
      },
      {
        level: 'First Floor Plan',
        detail: '34.1 sqm master bedroom with walk-in closet, two upper bedrooms (19.4 sqm each), 20.7 sqm family room, and 13.1 sqm covered balcony.'
      }
    ]
  },
  {
    id: 'onyx-terrace',
    num: '05',
    name: 'Onyx Terrace',
    category: '4-Bedroom Terrace Homes (4 Units)',
    filterGroup: 'terraces',
    floorsLabel: '2 Floors',
    plotSize: '1,000 SQM Development',
    bedrooms: '4 Bedrooms',
    bathrooms: '3.5 Bathrooms',
    lounges: '1 Primary + 1 Secondary',
    parking: '2 Car Parks',
    kitchen: '1 Fitted Kitchen',
    extras: 'Covered Porch & Shaded Upper Balcony',
    shortDesc:
      'A terrace of four-bedroom homes, planned for daylight and privacy.',
    inspiration:
      'Four homes in a terrace on a 1,000 square metre plot. Each has its own lounge, dining area, kitchen and upper balcony.',
    image: '/assets/images/ubiquitous.webp',
    alt: 'Onyx Terrace four-bedroom terrace homes exterior',
    views: [
      { key: 'exterior', label: 'Exterior', src: '/assets/images/ubiquitous.webp', darkBg: false },
      { key: 'ground', label: 'Ground Floor', src: '/assets/images/fp-ubiquitous-ground.webp', darkBg: true },
      { key: 'first', label: 'First Floor', src: '/assets/images/fp-ubiquitous-first.webp', darkBg: true }
    ],
    floorNotes: [
      {
        level: 'Ground Floor Plan',
        detail: 'Entry porch and foyer, 14.6 sqm lounge, 10.6 sqm dining area, 8.9 sqm kitchen with rear terrace door, and ground-floor bedroom with bath and closet.'
      },
      {
        level: 'First Floor Plan',
        detail: 'Two upper bedrooms (13.8 sqm and 12.1 sqm) flanking a central 14.8 sqm family lounge and shaded upper balcony.'
      }
    ]
  },
  {
    id: 'opal-apartments',
    num: '06',
    name: 'Opal Apartments',
    category: '2-Bedroom Apartments (6 Units)',
    filterGroup: 'apartments',
    floorsLabel: 'Single Level',
    plotSize: '1,000 SQM Development',
    bedrooms: '2 Bedrooms',
    bathrooms: '2.5 Bathrooms',
    lounges: '1 Primary Lounge (24.4 sqm)',
    parking: '1 Car Park',
    kitchen: '1 Fitted Kitchen (8.3 sqm)',
    extras: '6 Exclusive Units in Landscaped Block',
    shortDesc:
      'Six two-bedroom apartments on a 1,000 sqm plot.',
    inspiration:
      'Six two-bedroom apartments on a 1,000 square metre plot. Each has its own bathrooms, a visitor toilet and a covered porch.',
    image: '/assets/images/two-bedroom-apartment.webp',
    alt: 'Opal Apartments two-bedroom residential block exterior',
    views: [
      { key: 'exterior', label: 'Exterior', src: '/assets/images/two-bedroom-apartment.webp', darkBg: false },
      { key: 'plan', label: 'Floor Plan', src: '/assets/images/fp-apartment-plan.webp', darkBg: false }
    ],
    floorNotes: [
      {
        level: 'Apartment Floor Plan',
        detail: 'Covered entrance porch, 24.4 sqm living and dining corridor, 8.3 sqm kitchen, visitor toilet (1.8 sqm), 12.0 sqm master bedroom, and 11.8 sqm second bedroom with full en-suite baths.'
      }
    ]
  }
];

export const PRICING_DATA = {
  service: {
    label: 'Service Personnel',
    servicedPlots: [
      { sn: 1, type: 'Ruby Residence (3 Bedroom Semi-Detached)', plot: '350 SQM', outright: '₦28,000,000', m3: '₦30,520,000', m6: '₦33,040,000', m12: '₦38,080,000' },
      { sn: 2, type: 'Emerald Residence (4 Bedroom Detached)', plot: '500 SQM', outright: '₦40,000,000', m3: '₦43,600,000', m6: '₦47,200,000', m12: '₦54,400,000' },
      { sn: 3, type: 'Sapphire Duplex (5 Bedroom Detached)', plot: '700 SQM', outright: '₦56,000,000', m3: '₦61,040,000', m6: '₦66,080,000', m12: '₦71,160,000' },
      { sn: 4, type: 'Diamond Villa (6 Bedroom Villa)', plot: '1,000 SQM', outright: '₦80,000,000', m3: '₦87,200,000', m6: '₦94,400,000', m12: '₦108,800,000' },
      { sn: 5, type: 'Onyx Terrace (4 Units of 4 Bedroom Terrace)', plot: '1,000 SQM', outright: '₦120,000,000', m3: '₦130,800,000', m6: '₦141,600,000', m12: '₦163,200,000' },
      { sn: 6, type: 'Opal Apartments (6 Units of 2 Bedroom Apartment)', plot: '1,000 SQM', outright: '₦120,000,000', m3: '₦130,800,000', m6: '₦141,600,000', m12: '₦163,200,000' }
    ],
    semiFinished: [
      { sn: 1, type: 'Ruby Residence (3 Bedroom Semi-Detached)', plot: '350 SQM', outright: '₦127,029,000', m3: '₦138,461,610', m6: '₦149,894,220', m12: '₦172,759,440' },
      { sn: 2, type: 'Emerald Residence (4 Bedroom Detached)', plot: '500 SQM', outright: '₦192,265,000', m3: '₦209,568,850', m6: '₦226,872,700', m12: '₦261,480,400' },
      { sn: 3, type: 'Sapphire Duplex (5 Bedroom Detached)', plot: '700 SQM', outright: '₦273,275,000', m3: '₦297,869,750', m6: '₦322,464,500', m12: '₦371,654,000' },
      { sn: 4, type: 'Diamond Villa (6 Bedroom Villa)', plot: '1,000 SQM', outright: '₦320,000,000', m3: '₦348,800,000', m6: '₦377,600,000', m12: '₦435,200,000' },
      { sn: 5, type: 'Onyx Terrace (Per 4 Bedroom Unit)', plot: '1,000 SQM Dev.', outright: '₦153,885,000', m3: '₦167,734,650', m6: '₦181,584,300', m12: '₦209,283,600' },
      { sn: 6, type: 'Opal Apartments (Per 2 Bedroom Unit)', plot: '1,000 SQM Dev.', outright: '₦74,626,250', m3: '₦81,342,612.50', m6: '₦88,058,975', m12: '₦101,491,700' }
    ]
  },
  public: {
    label: 'General Public',
    servicedPlots: [
      { sn: 1, type: 'Ruby Residence (3 Bedroom Semi-Detached)', plot: '350 SQM', outright: '₦33,600,000', m3: '₦36,624,000', m6: '₦39,648,000', m12: '₦45,696,000' },
      { sn: 2, type: 'Emerald Residence (4 Bedroom Detached)', plot: '500 SQM', outright: '₦48,000,000', m3: '₦52,320,000', m6: '₦56,640,000', m12: '₦65,280,000' },
      { sn: 3, type: 'Sapphire Duplex (5 Bedroom Detached)', plot: '700 SQM', outright: '₦67,200,000', m3: '₦73,248,000', m6: '₦79,296,000', m12: '₦85,392,000' },
      { sn: 4, type: 'Diamond Villa (6 Bedroom Villa)', plot: '1,000 SQM', outright: '₦96,000,000', m3: '₦104,640,000', m6: '₦113,280,000', m12: '₦130,560,000' },
      { sn: 5, type: 'Onyx Terrace (4 Units of 4 Bedroom Terrace)', plot: '1,000 SQM', outright: '₦144,000,000', m3: '₦156,960,000', m6: '₦169,920,000', m12: '₦195,840,000' },
      { sn: 6, type: 'Opal Apartments (6 Units of 2 Bedroom Apartment)', plot: '1,000 SQM', outright: '₦144,000,000', m3: '₦156,960,000', m6: '₦169,920,000', m12: '₦195,840,000' }
    ],
    semiFinished: [
      { sn: 1, type: 'Ruby Residence (3 Bedroom Semi-Detached)', plot: '350 SQM', outright: '₦152,434,800', m3: '₦166,153,932', m6: '₦179,873,064', m12: '₦207,311,328' },
      { sn: 2, type: 'Emerald Residence (4 Bedroom Detached)', plot: '500 SQM', outright: '₦230,718,000', m3: '₦251,482,620', m6: '₦272,247,240', m12: '₦313,776,480' },
      { sn: 3, type: 'Sapphire Duplex (5 Bedroom Detached)', plot: '700 SQM', outright: '₦327,930,000', m3: '₦357,443,700', m6: '₦386,957,400', m12: '₦445,984,800' },
      { sn: 4, type: 'Diamond Villa (6 Bedroom Villa)', plot: '1,000 SQM', outright: '₦384,000,000', m3: '₦418,560,000', m6: '₦453,120,000', m12: '₦522,240,000' },
      { sn: 5, type: 'Onyx Terrace (Per 4 Bedroom Unit)', plot: '1,000 SQM Dev.', outright: '₦184,662,000', m3: '₦201,281,580', m6: '₦217,901,160', m12: '₦251,140,320' },
      { sn: 6, type: 'Opal Apartments (Per 2 Bedroom Unit)', plot: '1,000 SQM Dev.', outright: '₦89,551,500', m3: '₦97,611,135', m6: '₦105,670,770', m12: '₦121,790,040' }
    ]
  }
};

export const PHASE1_PLOTS = [
  { code: 'A', size: '1,000 SQM', description: 'Onyx Terrace Plots', count: 32 },
  { code: 'B', size: '1,000 SQM', description: 'Opal Apartment Plots', count: 19 },
  { code: 'C', size: '700 SQM', description: 'Sapphire Duplex Plots', count: 23 },
  { code: 'SD', size: '350 SQM', description: 'Ruby Residence Plots', count: 42 },
  { code: 'E', size: '500 SQM', description: 'Emerald Residence Plots', count: 30 },
  { code: 'V', size: '1,000 SQM', description: 'Diamond Villa Plots', count: 13 }
];

export const ESTATE_SITE_LOCATION = {
  name: 'Estate Site Location',
  entity: 'Nigerian Army Hillcrest Estate',
  address: 'Asokoro II Highlands Corridor, bordering Navy Admiralty Highlands Estate, Abuja, FCT',
  coordsLabel: '9.1125° N, 7.5835° E',
  directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=9.1125,7.5835&travelmode=driving'
};

export const OFFICES = [
  {
    city: 'Abuja Office',
    entity: 'Sappers Engineering Nigerian Limited (SENL)',
    address: 'Nigerian Army Properties (NAPL) Complex, Plot 1911 Queen Idia Street, Asokoro, Abuja, Nigeria',
    landmark: 'Behind A.A. Rano Filling Station.',
    phones: ['+234 909 2777 711'],
    mapsUrl: 'https://www.google.com/maps/dir/?api=1&destination=Plot+1911+Queen+Idia+Street,+Asokoro,+Abuja,+Nigeria&travelmode=driving'
  },
  {
    city: 'Lagos Office',
    entity: 'Headquarters, Nigerian Army Engineers',
    address: 'Bonny Cantonment, Victoria Island, PMB 12731, Lagos, Nigeria',
    landmark: 'Victoria Island, Lagos.',
    phones: ['+234 909 2777 778', '+234 909 2777 717'],
    mapsUrl: 'https://www.google.com/maps/dir/?api=1&destination=Bonny+Camp,+Victoria+Island,+Lagos,+Nigeria&travelmode=driving'
  }
];

export const FAQS = [
  {
    q: 'What residence types are available at Nigerian Army Hillcrest Estate?',
    a: "The Signature Residences collection includes Diamond Villa (6-Bedroom Villa, 1,000 sqm), Sapphire Duplex (5-Bedroom Duplex, 700 sqm), Emerald Residence (4-Bedroom Duplex, 500 sqm), Ruby Residence (3-Bedroom Semi-Detached Duplex with Boys' Quarters, 350 sqm), Onyx Terrace (4-Bedroom Terrace Homes), and Opal Apartments (2-Bedroom Apartments)."
  },
  {
    q: 'Are both serviced plots and semi-finished homes available?',
    a: 'Yes. Prospective owners across both Service Personnel and General Public tracks can subscribe to either serviced residential plots or semi-finished homes, with outright, 3-month, 6-month, and 12-month payment schedules.'
  },
  {
    q: 'Where is Nigerian Army Hillcrest Estate located?',
    a: 'The 100-hectare master-planned development is located in the Asokoro II highlands of Abuja, Nigeria, adjacent to Abuja Central Business District, diplomatic missions, international schools, and healthcare facilities.'
  },
  {
    q: 'Which organizations are developing the estate?',
    a: 'Nigerian Army Hillcrest Estate is delivered by the Nigerian Army in partnership with Sappers Engineering Nigerian Limited (SENL) and City Birds Group.'
  },
  {
    q: 'How can I book a guided site inspection?',
    a: 'Call our Abuja office (+234 909 2777 711) or prepare an enquiry on the Contact page via WhatsApp or email to confirm inspection dates.'
  }
];
