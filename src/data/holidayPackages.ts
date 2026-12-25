export interface ItineraryDay {
  day: number;
  title?: string;
  route?: string;
  summary?: string;
  activities: string[];
  sections?: {
    label: string;
    items: string[];
  }[];
  overnight?: string;
  note?: string;
}

/**
 * Reserved for future pricing integration without redesigning package components.
 * Do not populate or render until official pricing is approved.
 */
export interface FuturePackagePricing {
  amount?: number;
  label?: string;
  unit?: string;
}

export interface HolidayPackage {
  id: string;
  code: string;
  name: string;
  duration: string;
  image?: string;
  destinationsCovered: string;
  highlights: string[];
  restrictions?: string[];
  itinerary: ItineraryDay[];
  pricing?: FuturePackagePricing;
}

export const holidayPackages: HolidayPackage[] = [
  {
    id: 'sikkim-highlights',
    code: '01',
    name: 'Sikkim Highlights',
    duration: '4 Nights / 5 Days',
    image: '/sikkim-highlights.webp',
    destinationsCovered: 'Gangtok • Tsomgo Lake • Baba Mandir',
    highlights: [
      'Teesta River scenic drive',
      'MG Marg leisure walk',
      'Tsomgo Lake & Baba Mandir',
      'Optional Nathula Pass (permit)',
      'Rumtek & Enchey Monasteries',
      'Tashi View Point & Ganesh Tok'
    ],
    restrictions: [
      'Nathula Pass is optional and subject to permit and opening.'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Bagdogra Airport / NJP → Gangtok',
        activities: [
          'Pickup from Bagdogra Airport/NJP Railway Station',
          'Drive towards Gangtok',
          'Scenic Teesta River journey',
          'Check-in at hotel',
          'Evening free for leisure',
          'Explore MG Marg at your own pace'
        ],
        overnight: 'Gangtok'
      },
      {
        day: 2,
        title: 'Tsomgo Lake + Baba Mandir',
        activities: [
          'Breakfast',
          'Excursion to Tsomgo Lake',
          'Visit Baba Harbhajan Singh Mandir',
          'Nathula Pass optional, subject to permit/opening',
          'Return to Gangtok',
          'Evening free'
        ],
        overnight: 'Gangtok'
      },
      {
        day: 3,
        title: 'Gangtok Local Sightseeing',
        activities: [],
        sections: [
          {
            label: 'Cover',
            items: [
              'Rumtek Monastery',
              'Banjhakri Falls',
              'Tashi View Point',
              'Ganesh Tok',
              'Hanuman Tok',
              'Enchey Monastery',
              'Namgyal Institute of Tibetology',
              'Do Drul Chorten',
              'Flower Exhibition Centre'
            ]
          }
        ],
        overnight: 'Gangtok'
      },
      {
        day: 4,
        title: 'Gangtok Leisure / Optional Sightseeing',
        activities: [
          'Breakfast',
          'Free day for shopping and leisure',
          'Optional local activities'
        ],
        overnight: 'Gangtok'
      },
      {
        day: 5,
        title: 'Gangtok → Bagdogra/NJP',
        activities: [
          'Breakfast',
          'Check-out',
          'Transfer to airport/railway station',
          'Tour ends'
        ]
      }
    ]
  },
  {
    id: 'gangtok-darjeeling-escape',
    code: '02',
    name: 'Gangtok & Darjeeling Escape',
    duration: '4 Nights / 5 Days',
    image: '/gangtok-darjeeling-escape.webp',
    destinationsCovered: 'Gangtok 2N • Darjeeling 2N',
    highlights: [
      'Tsomgo Lake & Baba Mandir',
      'Optional Nathula Pass (permit)',
      'Mall Road & Chowrasta',
      'Tiger Hill sunrise',
      'Ghoom Monastery & Batasia Loop',
      'HMI, Zoo & Tea Garden'
    ],
    restrictions: [
      'Optional Nathula Pass is subject to permit.',
      'Tibetan Refugee Self-Help Centre visit is subject to operating schedule.'
    ],
    itinerary: [
      {
        day: 1,
        route: 'Bagdogra/NJP → Gangtok',
        activities: [],
        overnight: 'Gangtok'
      },
      {
        day: 2,
        activities: [
          'Tsomgo Lake + Baba Mandir',
          'Optional Nathula Pass subject to permit.'
        ],
        overnight: 'Gangtok'
      },
      {
        day: 3,
        title: 'Gangtok → Darjeeling',
        activities: [
          'Scenic transfer',
          'Check-in',
          'Evening at Mall Road/Chowrasta',
          'Local shopping'
        ],
        overnight: 'Darjeeling'
      },
      {
        day: 4,
        title: 'Darjeeling Sightseeing',
        activities: [],
        sections: [
          {
            label: 'Early morning',
            items: [
              'Tiger Hill sunrise',
              'Ghoom Monastery',
              'Batasia Loop'
            ]
          },
          {
            label: 'Later',
            items: [
              'Himalayan Mountaineering Institute',
              'Padmaja Naidu Himalayan Zoological Park',
              'Tenzing Rock',
              'Tea Garden',
              'Japanese Peace Pagoda',
              'Tibetan Refugee Self-Help Centre, subject to operating schedule'
            ]
          }
        ],
        overnight: 'Darjeeling'
      },
      {
        day: 5,
        route: 'Darjeeling → Bagdogra/NJP departure.',
        activities: []
      }
    ]
  },
  {
    id: 'classic-sikkim',
    code: '03',
    name: 'Classic Sikkim',
    duration: '5 Nights / 6 Days',
    image: '/classic-sikkim.webp',
    destinationsCovered: 'Gangtok 3N • Pelling 2N',
    highlights: [
      'Tsomgo Lake & Baba Mandir',
      'Gangtok local sightseeing',
      'Temi Tea Garden & Buddha Park',
      'Pemayangtse & Rabdentse Ruins',
      'Sky Walk & Chenrezig Statue',
      'Singshore Bridge & Khecheopalri Lake'
    ],
    restrictions: [
      'Nathula Pass is optional and requires a permit.',
      'Temi Tea Garden and Ravangla/Buddha Park en-route depend on route and time.',
      'Singshore Bridge is subject to route/time, and Khecheopalri Lake depends on the selected circuit.'
    ],
    itinerary: [
      {
        day: 1,
        route: 'Bagdogra/NJP → Gangtok',
        activities: []
      },
      {
        day: 2,
        activities: [
          'Tsomgo Lake + Baba Mandir',
          'Nathula optional with permit.'
        ]
      },
      {
        day: 3,
        title: 'Gangtok Local',
        activities: [
          'Rumtek',
          'Banjhakri',
          'Tashi View Point',
          'Ganesh Tok',
          'Hanuman Tok',
          'Enchey',
          'Tibetology',
          'Do Drul Chorten'
        ]
      },
      {
        day: 4,
        title: 'Gangtok → Pelling',
        summary: 'En-route sightseeing depending on route:',
        activities: [
          'Temi Tea Garden',
          'Ravangla/Buddha Park, where routing and time permit',
          'Scenic mountain villages'
        ],
        overnight: 'Pelling'
      },
      {
        day: 5,
        title: 'Pelling Sightseeing',
        activities: [
          'Pemayangtse Monastery',
          'Rabdentse Ruins',
          'Sky Walk',
          'Chenrezig Statue',
          'Singshore Bridge, subject to route/time',
          'Khecheopalri Lake, if included in the selected circuit'
        ]
      },
      {
        day: 6,
        route: 'Pelling → Bagdogra/NJP.',
        activities: []
      }
    ]
  },
  {
    id: 'sikkim-darjeeling-explorer',
    code: '04',
    name: 'Sikkim & Darjeeling Explorer',
    duration: '5 Nights / 6 Days',
    image: '/sikkim-darjeeling-explorer.webp',
    destinationsCovered: 'Gangtok 2N • Pelling 1N • Darjeeling 2N',
    highlights: [
      'Tsomgo Lake & Baba Mandir',
      'Temi Tea Garden & Buddha Park',
      'Pelling Sky Walk & Rabdentse',
      'Tiger Hill & Batasia Loop',
      'HMI, Zoo & Tea Garden',
      'Japanese Peace Pagoda'
    ],
    restrictions: [
      'Nathula Pass is optional.',
      'Ravangla/Buddha Park depends on routing.',
      'Pelling local attractions are subject to road conditions.'
    ],
    itinerary: [
      {
        day: 1,
        route: 'Bagdogra/NJP → Gangtok',
        activities: []
      },
      {
        day: 2,
        activities: [
          'Tsomgo Lake + Baba Mandir',
          'Nathula optional.'
        ]
      },
      {
        day: 3,
        title: 'Gangtok → Pelling',
        activities: [
          'Temi Tea Garden',
          'Ravangla/Buddha Park depending on route',
          'Check-in Pelling'
        ]
      },
      {
        day: 4,
        summary: 'Pelling sightseeing:',
        activities: [
          'Sky Walk',
          'Pemayangtse',
          'Rabdentse',
          'Chenrezig Statue',
          'Other local attractions as road conditions permit'
        ],
        note: 'Then transfer towards Darjeeling.'
      },
      {
        day: 5,
        summary: 'Full Darjeeling sightseeing:',
        activities: [
          'Tiger Hill',
          'Ghoom',
          'Batasia',
          'HMI',
          'Zoo',
          'Tea Garden',
          'Peace Pagoda'
        ]
      },
      {
        day: 6,
        route: 'Darjeeling → Bagdogra/NJP.',
        activities: []
      }
    ]
  },
  {
    id: 'north-sikkim-special',
    code: '05',
    name: 'North Sikkim Special',
    duration: '6 Nights / 7 Days',
    image: '/north-sikkim-special.webp',
    destinationsCovered: 'Gangtok 3N • Lachen 1N • Lachung 2N',
    highlights: [
      'Tsomgo Lake & Baba Mandir',
      'Seven Sister Waterfalls & Singhik',
      'Gurudongmar Lake & Thangu Valley',
      'Kala Patthar (if accessible)',
      'Yumthang Valley & Hot Spring',
      'Zero Point (subject to conditions)'
    ],
    restrictions: [
      'North Sikkim routes are highly dependent on weather, road conditions and permissions; all sightseeing is subject to local authority clearance and road conditions.',
      'Nathula Pass is optional and subject to permit.',
      'Kala Patthar is subject to accessibility.',
      'Zero Point is subject to road conditions, weather and permit.'
    ],
    itinerary: [
      {
        day: 1,
        route: 'Bagdogra/NJP → Gangtok',
        activities: []
      },
      {
        day: 2,
        activities: ['Gangtok local sightseeing']
      },
      {
        day: 3,
        activities: [
          'Tsomgo Lake + Baba Mandir',
          'Nathula optional subject to permit.'
        ]
      },
      {
        day: 4,
        title: 'Gangtok → Lachen',
        summary: 'En-route:',
        activities: [
          'Seven Sister Waterfalls',
          'Singhik View Point',
          'Teesta/Chungthang region',
          'Scenic Himalayan villages'
        ],
        overnight: 'Lachen'
      },
      {
        day: 5,
        title: 'Gurudongmar Lake',
        summary: 'Early morning departure:',
        activities: [
          'Gurudongmar Lake',
          'Thangu Valley',
          'Kala Patthar, if accessible',
          'Return towards Lachung'
        ],
        overnight: 'Lachung'
      },
      {
        day: 6,
        title: 'Yumthang Valley',
        activities: [
          'Yumthang Valley',
          'Zero Point, subject to road/weather/permit',
          'Hot Spring',
          'Return Lachung'
        ],
        overnight: 'Lachung/Gangtok depending on routing'
      },
      {
        day: 7,
        activities: ['Transfer to Bagdogra/NJP.']
      }
    ]
  },
  {
    id: 'north-sikkim-darjeeling',
    code: '06',
    name: 'North Sikkim & Darjeeling',
    duration: '7 Nights / 8 Days',
    image: '/north-sikkim-darjeeling.webp',
    destinationsCovered: 'Gangtok 2N • Lachen 1N • Lachung 1N • Darjeeling 3N',
    highlights: [
      'Gangtok local sightseeing',
      'Seven Sister Waterfalls & Singhik',
      'Gurudongmar Lake & Thangu',
      'Yumthang Valley & Zero Point',
      'Tiger Hill, Ghoom & Batasia Loop',
      'HMI, Zoo, Tea Garden & Peace Pagoda'
    ],
    restrictions: [
      'North Sikkim routes (Lachen, Gurudongmar Lake, Lachung, Yumthang Valley and Zero Point) are subject to weather, road conditions and local authority permits.'
    ],
    itinerary: [
      {
        day: 1,
        route: 'Bagdogra/NJP → Gangtok',
        activities: []
      },
      {
        day: 2,
        activities: ['Gangtok local sightseeing']
      },
      {
        day: 3,
        route: 'Gangtok → Lachen',
        activities: ['Seven Sister Waterfalls + Singhik + North Sikkim landscapes.']
      },
      {
        day: 4,
        route: 'Gurudongmar Lake → Lachung',
        activities: ['Visit Thangu/Gurudongmar and continue to Lachung.']
      },
      {
        day: 5,
        route: 'Yumthang Valley + Zero Point → Gangtok.',
        activities: []
      },
      {
        day: 6,
        route: 'Gangtok → Darjeeling.',
        activities: []
      },
      {
        day: 7,
        summary: 'Darjeeling full-day sightseeing:',
        activities: [
          'Tiger Hill',
          'Ghoom',
          'Batasia',
          'HMI',
          'Zoo',
          'Tea Garden',
          'Peace Pagoda'
        ]
      },
      {
        day: 8,
        route: 'Darjeeling → Bagdogra/NJP.',
        activities: []
      }
    ]
  },
  {
    id: 'sikkim-grand-tour',
    code: '07',
    name: 'Sikkim Grand Tour',
    duration: '7 Nights / 8 Days',
    image: '/sikkim-grand-tour.webp',
    destinationsCovered: 'Gangtok 3N • Lachung 1N • Pelling 2N • Gangtok/transfer 1N',
    highlights: [
      'Gangtok local sightseeing',
      'Tsomgo, Baba Mandir & Nathula',
      'Seven Sister Waterfalls & Singhik',
      'Yumthang Valley & Zero Point',
      'Pemayangtse & Rabdentse Ruins',
      'Sky Walk, Chenrezig & Khecheopalri'
    ],
    restrictions: [
      'Nathula Pass is subject to permit.',
      'Khecheopalri Lake and Singshore Bridge depend on the selected route.'
    ],
    itinerary: [
      {
        day: 1,
        route: 'Bagdogra/NJP → Gangtok',
        activities: []
      },
      {
        day: 2,
        activities: ['Gangtok local sightseeing']
      },
      {
        day: 3,
        activities: ['Tsomgo + Baba Mandir + Nathula, if permitted.']
      },
      {
        day: 4,
        route: 'Gangtok → Lachung',
        activities: ['Seven Sister Waterfalls • Singhik • Chungthang.']
      },
      {
        day: 5,
        route: 'Yumthang + Zero Point → Gangtok.',
        activities: []
      },
      {
        day: 6,
        route: 'Gangtok → Pelling',
        activities: ['Scenic West Sikkim route.']
      },
      {
        day: 7,
        summary: 'Pelling:',
        activities: [
          'Pemayangtse',
          'Rabdentse',
          'Sky Walk',
          'Chenrezig',
          'Khecheopalri/Singshore depending on selected route.'
        ]
      },
      {
        day: 8,
        route: 'Pelling → Bagdogra/NJP.',
        activities: []
      }
    ]
  },
  {
    id: 'sikkim-darjeeling-grand-tour',
    code: '08',
    name: 'Sikkim & Darjeeling Grand Tour',
    duration: '7 Nights / 8 Days',
    destinationsCovered: 'Gangtok 2N • North Sikkim 2N • Pelling 1N • Darjeeling 2N',
    highlights: [
      'Tsomgo, Baba Mandir & Nathula',
      'Seven Sister Waterfalls & Singhik',
      'Gurudongmar Lake & Lachung',
      'Yumthang Valley excursion',
      'Pelling sightseeing',
      'Darjeeling full-day sightseeing'
    ],
    restrictions: [
      'Nathula Pass is subject to permit.',
      'Day 4 Yumthang/return circuit runs as operationally feasible.'
    ],
    itinerary: [
      {
        day: 1,
        route: 'Bagdogra → Gangtok',
        activities: []
      },
      {
        day: 2,
        activities: ['Tsomgo + Baba Mandir + Nathula subject to permit.']
      },
      {
        day: 3,
        route: 'Gangtok → Lachen',
        activities: ['Seven Sister Waterfalls + Singhik.']
      },
      {
        day: 4,
        route: 'Gurudongmar → Lachung → Yumthang/return as operationally feasible.',
        activities: []
      },
      {
        day: 5,
        route: 'North Sikkim → Pelling.',
        activities: []
      },
      {
        day: 6,
        route: 'Pelling sightseeing → Darjeeling.',
        activities: []
      },
      {
        day: 7,
        activities: ['Darjeeling full-day sightseeing.']
      },
      {
        day: 8,
        route: 'Darjeeling → Bagdogra/NJP.',
        activities: []
      }
    ]
  },
  {
    id: 'south-west-sikkim-escape',
    code: '09',
    name: 'South & West Sikkim Escape',
    duration: '6 Nights / 7 Days',
    destinationsCovered: 'Gangtok 2N • Ravangla 2N • Pelling 2N',
    highlights: [
      'Gangtok sightseeing',
      'Temi Tea Garden & Buddha Park',
      'Ralong Monastery',
      'Namchi, Char Dham & Samdruptse',
      'Pemayangtse & Rabdentse Ruins',
      'Sky Walk, Chenrezig & Singshore'
    ],
    restrictions: [
      'Ralong Monastery is subject to access.',
      'Singshore Bridge and Khecheopalri Lake depend on routing.'
    ],
    itinerary: [
      {
        day: 1,
        route: 'Bagdogra/NJP → Gangtok',
        activities: []
      },
      {
        day: 2,
        activities: ['Gangtok sightseeing']
      },
      {
        day: 3,
        title: 'Gangtok → Ravangla',
        activities: [
          'Temi Tea Garden',
          'Ravangla',
          'Buddha Park',
          'Ralong Monastery, subject to access'
        ]
      },
      {
        day: 4,
        summary: 'South Sikkim sightseeing:',
        activities: [
          'Buddha Park',
          'Namchi',
          'Char Dham',
          'Samdruptse',
          'Local attractions'
        ]
      },
      {
        day: 5,
        route: 'Ravangla → Pelling',
        activities: []
      },
      {
        day: 6,
        summary: 'Pelling:',
        activities: [
          'Pemayangtse',
          'Rabdentse',
          'Sky Walk',
          'Chenrezig',
          'Singshore/Khecheopalri depending on routing'
        ]
      },
      {
        day: 7,
        route: 'Pelling → Bagdogra/NJP.',
        activities: []
      }
    ]
  },
  {
    id: 'sikkim-darjeeling-kalimpong',
    code: '10',
    name: 'Sikkim + Darjeeling + Kalimpong',
    duration: '6 Nights / 7 Days',
    destinationsCovered: 'Gangtok 2N • Pelling 1N • Darjeeling 2N • Kalimpong 1N',
    highlights: [
      'Tsomgo, Baba Mandir & Nathula',
      'Pelling & Darjeeling circuit',
      'Tiger Hill, Ghoom & Batasia',
      'HMI, Zoo & Tea Garden',
      'Deolo Hill & Durpin Dara',
      'Zang Dhok Palri & Pine View Nursery'
    ],
    restrictions: [
      'Nathula Pass is optional.'
    ],
    itinerary: [
      {
        day: 1,
        route: 'Bagdogra → Gangtok',
        activities: []
      },
      {
        day: 2,
        activities: ['Tsomgo + Baba Mandir + Nathula optional.']
      },
      {
        day: 3,
        route: 'Gangtok → Pelling',
        activities: []
      },
      {
        day: 4,
        route: 'Pelling → Darjeeling',
        activities: []
      },
      {
        day: 5,
        summary: 'Darjeeling sightseeing:',
        activities: [
          'Tiger Hill',
          'Ghoom',
          'Batasia',
          'HMI',
          'Zoo',
          'Tea Garden'
        ]
      },
      {
        day: 6,
        title: 'Darjeeling → Kalimpong',
        activities: [
          'Deolo Hill',
          'Durpin Dara',
          'Zang Dhok Palri Phodang',
          'Pine View Nursery',
          'Local market'
        ]
      },
      {
        day: 7,
        route: 'Kalimpong → Bagdogra/NJP.',
        activities: []
      }
    ]
  },
  {
    id: 'sikkim-complete-experience',
    code: '11',
    name: 'Sikkim Complete Experience',
    duration: '8 Nights / 9 Days',
    destinationsCovered: 'Gangtok 3N • Lachen 1N • Lachung 1N • Ravangla 1N • Pelling 2N',
    highlights: [
      'Gangtok local sightseeing',
      'Tsomgo, Baba Mandir & Nathula',
      'Lachen & Gurudongmar Lake',
      'Lachung, Yumthang & Zero Point',
      'Ravangla & Buddha Park',
      'Temi Tea Garden & Pelling'
    ],
    itinerary: [
      {
        day: 1,
        route: 'Bagdogra → Gangtok',
        activities: []
      },
      {
        day: 2,
        activities: ['Gangtok local']
      },
      {
        day: 3,
        activities: ['Tsomgo + Baba Mandir + Nathula']
      },
      {
        day: 4,
        route: 'Gangtok → Lachen',
        activities: []
      },
      {
        day: 5,
        route: 'Gurudongmar → Lachung',
        activities: []
      },
      {
        day: 6,
        route: 'Yumthang + Zero Point → Gangtok/connecting route',
        activities: []
      },
      {
        day: 7,
        route: 'Gangtok → Ravangla',
        activities: []
      },
      {
        day: 8,
        title: 'Ravangla → Pelling',
        activities: [
          'Buddha Park',
          'Temi/route sightseeing'
        ]
      },
      {
        day: 9,
        route: 'Pelling → Bagdogra/NJP.',
        activities: []
      }
    ]
  },
  {
    id: 'sikkim-darjeeling-kalimpong-extended',
    code: '12',
    name: 'Sikkim, Darjeeling & Kalimpong',
    duration: '8 Nights / 9 Days',
    destinationsCovered: 'Gangtok 2N • North Sikkim 2N • Pelling 1N • Darjeeling 2N • Kalimpong 1N',
    highlights: [
      'Tsomgo, Baba Mandir & Nathula',
      'Lachen & Gurudongmar Lake',
      'Lachung / Yumthang circuit',
      'Pelling sightseeing',
      'Darjeeling sightseeing',
      'Kalimpong sightseeing'
    ],
    itinerary: [
      {
        day: 1,
        route: 'Bagdogra → Gangtok',
        activities: []
      },
      {
        day: 2,
        activities: ['Tsomgo + Baba Mandir + Nathula']
      },
      {
        day: 3,
        route: 'Gangtok → Lachen',
        activities: []
      },
      {
        day: 4,
        route: 'Gurudongmar → Lachung/Yumthang circuit',
        activities: []
      },
      {
        day: 5,
        route: 'North Sikkim → Pelling',
        activities: []
      },
      {
        day: 6,
        route: 'Pelling sightseeing → Darjeeling',
        activities: []
      },
      {
        day: 7,
        activities: ['Darjeeling sightseeing']
      },
      {
        day: 8,
        route: 'Darjeeling → Kalimpong sightseeing',
        activities: []
      },
      {
        day: 9,
        route: 'Kalimpong → Bagdogra/NJP.',
        activities: []
      }
    ]
  },
  {
    id: 'complete-sikkim-darjeeling',
    code: '13',
    name: 'Complete Sikkim & Darjeeling',
    duration: '9 Nights / 10 Days',
    destinationsCovered: 'Gangtok 2N • Lachen 1N • Lachung 1N • Pelling 2N • Darjeeling 3N',
    highlights: [
      'Gangtok sightseeing',
      'Lachen & Gurudongmar Lake',
      'Lachung, Yumthang & Zero Point',
      'Pelling sightseeing',
      'Darjeeling full-day sightseeing'
    ],
    itinerary: [
      {
        day: 1,
        route: 'Bagdogra → Gangtok',
        activities: []
      },
      {
        day: 2,
        activities: ['Gangtok sightseeing']
      },
      {
        day: 3,
        route: 'Gangtok → Lachen',
        activities: []
      },
      {
        day: 4,
        route: 'Gurudongmar → Lachung',
        activities: []
      },
      {
        day: 5,
        route: 'Yumthang + Zero Point → Gangtok',
        activities: []
      },
      {
        day: 6,
        route: 'Gangtok → Pelling',
        activities: []
      },
      {
        day: 7,
        activities: ['Pelling sightseeing']
      },
      {
        day: 8,
        route: 'Pelling → Darjeeling',
        activities: []
      },
      {
        day: 9,
        activities: ['Darjeeling full-day sightseeing']
      },
      {
        day: 10,
        route: 'Darjeeling → Bagdogra/NJP.',
        activities: []
      }
    ]
  },
  {
    id: 'ultimate-sikkim-darjeeling',
    code: '14',
    name: 'Ultimate Sikkim & Darjeeling',
    duration: '10 Nights / 11 Days',
    destinationsCovered: 'Gangtok 3N • Lachen 1N • Lachung 1N • Pelling 2N • Darjeeling 3N',
    highlights: [
      'Tsomgo, Baba Mandir & Nathula',
      'Seven Sister Waterfalls & Singhik',
      'Gurudongmar Lake & Yumthang',
      'Zero Point excursion',
      'Pemayangtse, Sky Walk & Khecheopalri',
      'Tiger Hill, HMI, Zoo & Peace Pagoda'
    ],
    restrictions: [
      'Singshore Bridge depends on route and time.'
    ],
    itinerary: [
      {
        day: 1,
        route: 'Bagdogra/NJP → Gangtok',
        activities: []
      },
      {
        day: 2,
        activities: ['Gangtok local sightseeing']
      },
      {
        day: 3,
        activities: ['Tsomgo + Baba Mandir + Nathula']
      },
      {
        day: 4,
        route: 'Gangtok → Lachen',
        activities: ['Seven Sister Waterfalls + Singhik.']
      },
      {
        day: 5,
        route: 'Gurudongmar → Lachung',
        activities: []
      },
      {
        day: 6,
        route: 'Yumthang + Zero Point → Gangtok',
        activities: []
      },
      {
        day: 7,
        route: 'Gangtok → Pelling',
        activities: []
      },
      {
        day: 8,
        summary: 'Pelling full-day:',
        activities: [
          'Pemayangtse',
          'Rabdentse',
          'Sky Walk',
          'Chenrezig',
          'Khecheopalri',
          'Singshore Bridge depending on route/time'
        ]
      },
      {
        day: 9,
        route: 'Pelling → Darjeeling',
        activities: []
      },
      {
        day: 10,
        summary: 'Darjeeling:',
        activities: [
          'Tiger Hill',
          'Ghoom',
          'Batasia',
          'HMI',
          'Zoo',
          'Tea Garden',
          'Peace Pagoda'
        ]
      },
      {
        day: 11,
        route: 'Darjeeling → Bagdogra/NJP.',
        activities: []
      }
    ]
  },
  {
    id: 'grand-himalayan-circuit',
    code: '15',
    name: 'Grand Himalayan Circuit',
    duration: '12 Nights / 13 Days',
    destinationsCovered: 'Gangtok • Nathula • Tsomgo • Lachen • Gurudongmar • Lachung • Yumthang • Ravangla • Pelling • Darjeeling • Kalimpong',
    highlights: [
      'Complete Gangtok, Tsomgo & Nathula',
      'Lachen, Gurudongmar & Kala Patthar',
      'Lachung, Yumthang & Zero Point',
      'Ravangla, Namchi & Char Dham',
      'Pelling, Khecheopalri & Singshore',
      'Darjeeling & Kalimpong circuit'
    ],
    restrictions: [
      'Nathula Pass is at high altitude and accessed through the permit system; subject to permit, operating conditions and current official guidance.',
      'Kala Patthar is subject to accessibility.',
      'Zero Point is subject to permission, weather and road conditions.',
      'Day 6 return to Gangtok runs where operationally feasible.',
      'Ralong Monastery is subject to access.',
      'Namchi/Char Dham and Singshore Bridge depend on route and road conditions.'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Bagdogra/NJP → Gangtok',
        activities: ['Transfer to Gangtok.'],
        overnight: 'Gangtok'
      },
      {
        day: 2,
        title: 'Gangtok Local',
        activities: [
          'Rumtek',
          'Banjhakri Falls',
          'Tashi View Point',
          'Ganesh Tok',
          'Hanuman Tok',
          'Enchey',
          'Tibetology',
          'Do Drul Chorten'
        ],
        overnight: 'Gangtok'
      },
      {
        day: 3,
        title: 'Tsomgo + Nathula',
        activities: [
          'Tsomgo Lake',
          'Baba Mandir',
          'Nathula Pass, subject to permit and operating conditions'
        ],
        note: 'Nathula is at high altitude and is accessed through the permit system; current official guidance should always be checked before promising the visit.',
        overnight: 'Gangtok'
      },
      {
        day: 4,
        title: 'Gangtok → Lachen',
        activities: [
          'Seven Sister Waterfalls',
          'Scenic North Sikkim route',
          'Singhik',
          'Chungthang'
        ],
        overnight: 'Lachen'
      },
      {
        day: 5,
        title: 'Gurudongmar Lake → Lachung',
        summary: 'Early morning:',
        activities: [
          'Thangu',
          'Gurudongmar Lake',
          'Kala Patthar, where accessible',
          'Transfer towards Lachung'
        ],
        overnight: 'Lachung'
      },
      {
        day: 6,
        title: 'Yumthang Valley + Zero Point',
        activities: [
          'Yumthang Valley',
          'Zero Point, subject to permission/weather/road conditions',
          'Hot Spring',
          'Return Lachung',
          'Continue towards Gangtok where operationally feasible'
        ],
        overnight: 'Gangtok'
      },
      {
        day: 7,
        title: 'Gangtok → Ravangla',
        activities: [
          'Temi Tea Garden',
          'Buddha Park',
          'Ralong Monastery, subject to access'
        ],
        overnight: 'Ravangla'
      },
      {
        day: 8,
        title: 'Ravangla → Pelling',
        activities: [
          'Namchi/Char Dham depending on route',
          'Scenic West Sikkim journey'
        ],
        overnight: 'Pelling'
      },
      {
        day: 9,
        title: 'Pelling Sightseeing',
        activities: [
          'Pemayangtse Monastery',
          'Rabdentse Ruins',
          'Sky Walk',
          'Chenrezig Statue',
          'Khecheopalri Lake',
          'Singshore Bridge, depending on route and road conditions'
        ],
        overnight: 'Pelling'
      },
      {
        day: 10,
        title: 'Pelling → Darjeeling',
        summary: 'Transfer to Darjeeling. Evening:',
        activities: [
          'Chowrasta',
          'Mall Road',
          'Local shopping'
        ],
        overnight: 'Darjeeling'
      },
      {
        day: 11,
        title: 'Complete Darjeeling',
        activities: [],
        sections: [
          {
            label: 'Early morning',
            items: [
              'Tiger Hill',
              'Ghoom',
              'Batasia Loop'
            ]
          },
          {
            label: 'Later',
            items: [
              'HMI',
              'Padmaja Naidu Zoo',
              'Tenzing Rock',
              'Tea Garden',
              'Peace Pagoda'
            ]
          }
        ]
      },
      {
        day: 12,
        title: 'Darjeeling → Kalimpong',
        activities: [
          'Lamahatta/route attraction if selected',
          'Deolo Hill',
          'Durpin Dara',
          'Zang Dhok Palri Phodang',
          'Pine View Nursery',
          'Kalimpong market'
        ],
        overnight: 'Kalimpong'
      },
      {
        day: 13,
        title: 'Kalimpong → Bagdogra/NJP',
        activities: [
          'Breakfast',
          'Check-out',
          'Transfer',
          'Tour ends.'
        ]
      }
    ]
  }
];
