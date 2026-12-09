import type { HotelConfig } from '@/types/hotel.types';

/**
 * SINGLE SOURCE OF TRUTH FOR REBRANDING
 * -------------------------------------
 * Edit this file (and swap images in /public/images/) to rebrand this entire
 * website for any Sri Lankan hotel in under an hour.
 */
export const hotelConfig: HotelConfig = {
  demoMode: {
    enabled: true,
    studioName: 'Ceylon Craft Digital',
    studioUrl: '#contact',
    ribbonMessage: 'Demo website by Ceylon Craft Digital — this could be YOUR hotel.',
  },

  identity: {
    name: 'Serendib Palm Residency',
    shortName: 'Serendib Palm',
    stars: 3,
    categoryLabel: 'Boutique Hotel',
    city: 'Kandy',
    country: 'Sri Lanka',
    tagline: 'Your calm in the hill country.',
    foundedYear: 2009,
    priceRangeLkr: 'LKR 14,500 – LKR 34,000',
  },

  contact: {
    phoneDisplay: '+94 81 223 4810',
    phoneHref: 'tel:+94812234810',
    whatsappNumber: '94771234810',
    email: 'reservations@serendibpalm.lk',
    frontDeskHours: 'Open 24 Hours · 7 Days a Week',
    addressLines: ['No. 42, Rajapihilla Mawatha', 'Kandy 20000, Central Province', 'Sri Lanka'],
    fullAddress: 'No. 42, Rajapihilla Mawatha, Kandy 20000, Sri Lanka',
    tukTukLandmark:
      'Tell your driver: "Rajapihilla Mawatha, 300m past the Upper Lake Viewpoint, opposite the white Bodhi wall."',
    coordinates: {
      lat: 7.2896,
      lng: 80.6413,
    },
    mapEmbedUrl: 'https://maps.google.com/maps?q=7.2896,80.6413&z=15&output=embed',
    googleMapsDirectionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=7.2896,80.6413',
  },

  social: {
    facebook: 'https://facebook.com',
    instagram: 'https://instagram.com',
    tripadvisor: 'https://tripadvisor.com',
    booking: 'https://booking.com',
  },

  seo: {
    siteUrl: 'https://serendib-palm-kandy.netlify.app',
    title: 'Serendib Palm Residency | Boutique 3-Star Hotel in Kandy, Sri Lanka',
    description:
      'Wake up to misty Kandy hills at Serendib Palm Residency. Family-run 3-star boutique hotel 7 minutes from the Temple of the Tooth with complimentary Sri Lankan breakfast, rooftop terrace, and warm Ceylon hospitality.',
    ogImage: '/images/og-image.jpg',
    ratingValue: 4.8,
    reviewCount: 412,
  },

  hero: {
    eyebrow: '★★★ BOUTIQUE HOTEL · KANDY, SRI LANKA',
    slides: [
      {
        id: 'hero-1',
        image: '/images/hero/hero-1.webp',
        alt: 'Serendib Palm Residency exterior framed by tropical palms and misty Kandy hills at golden hour',
        caption: 'Golden Hour over Rajapihilla Ridge',
        gradientTone: 'golden',
      },
      {
        id: 'hero-2',
        image: '/images/hero/hero-2.webp',
        alt: 'Sunlit timber and brass hotel lobby with a fresh Ceylon tea welcome table',
        caption: 'Warm Timber Lobby & Ceylon Tea Welcome',
        gradientTone: 'emerald',
      },
      {
        id: 'hero-3',
        image: '/images/hero/hero-3.webp',
        alt: 'Rooftop terrace overlooking sunrise mist rolling through the Knuckles valley',
        caption: 'Sunrise Mist from the Rooftop Terrace',
        gradientTone: 'mist',
      },
      {
        id: 'hero-4',
        image: '/images/hero/hero-4.webp',
        alt: 'Private wooden balcony looking out across lush green Kandy hills',
        caption: 'Morning Views from the Superior Balcony',
        gradientTone: 'amber',
      },
      {
        id: 'hero-5',
        image: '/images/hero/hero-5.webp',
        alt: 'Sun-drenched dining verandah laid out with traditional Sri Lankan breakfast',
        caption: 'Freshly Prepared Sri Lankan Breakfast',
        gradientTone: 'terracotta',
      },
      {
        id: 'hero-6',
        image: '/images/hero/hero-6.webp',
        alt: 'Serendib Palm Residency glowing warmly under the Kandy night sky',
        caption: 'Quiet Evenings in the Hill Capital',
        gradientTone: 'twilight',
      },
    ],
    badges: [
      { icon: 'wifi', label: 'Free Wi-Fi' },
      { icon: 'car', label: 'Free Parking' },
      { icon: 'flame', label: 'Hot Water' },
      { icon: 'coffee', label: 'Free Breakfast' },
      { icon: 'clock', label: '24h Reception' },
    ],
  },

  quickInfo: [
    { id: 'checkin', icon: 'clock', label: 'Check-In', value: '2:00 PM' },
    { id: 'checkout', icon: 'clock', label: 'Check-Out', value: '11:00 AM' },
    { id: 'desk', icon: 'bell', label: 'Front Desk', value: '24 Hours' },
    { id: 'wifi', icon: 'wifi', label: 'High-Speed Wi-Fi', value: 'Complimentary' },
    { id: 'parking', icon: 'car', label: 'Private Parking', value: 'Free On-Site' },
    {
      id: 'temple',
      icon: 'map-pin',
      label: 'Temple of the Tooth',
      value: '7 min drive',
      numericValue: 7,
      suffix: ' min',
    },
  ],

  about: {
    eyebrow: 'OUR STORY · SINCE 2009',
    headline: 'A hill-country home crafted with quiet Kandyan grace.',
    scrubParagraph:
      'Perched above Kandy Lake on a tranquil ridge of palms and jak trees, Serendib Palm Residency blends warm family hospitality with crisp modern comfort — close enough to hear the evening temple drums, yet peacefully removed from the city rush.',
    storyParagraphs: [
      'Founded in 2009 by the Wijesinghe family as an eight-room hill guesthouse, our residency has grown thoughtfully into a 24-room boutique retreat without ever losing the personal touch of a Sri Lankan home. Every guest is still welcomed with a chilled king coconut or a pot of single-estate Hanthana tea.',
      'Whether you are arriving by scenic train from Ella, visiting Sri Dalada Maligawa with family, or pausing on your journey through the Cultural Triangle, our team remembers how you take your morning tea and knows every quiet scenic road around Kandy.',
    ],
    familyQuote:
      '“Hospitality in Kandy is not a checklist — it is the warmth of sharing our table, our stories, and the calm of these hills.”',
    familyAttribution: 'Nimal & Dilani Wijesinghe, Founders',
    images: {
      primary: '/images/about/story-1.webp',
      primaryAlt: 'Arched verandah of Serendib Palm Residency overlooking misty Kandy treetops',
      secondary: '/images/about/story-2.webp',
      secondaryAlt: 'Handcrafted brass tea service with freshly brewed Ceylon tea',
    },
    stats: [
      { id: 'rooms', value: 24, suffix: '', label: 'Thoughtful Rooms' },
      { id: 'guests', value: 18500, suffix: '+', label: 'Happy Guests' },
      { id: 'years', value: 17, suffix: '+', label: 'Years of Care' },
      { id: 'rating', value: 4.8, suffix: '★', decimals: 1, label: 'Guest Rating' },
    ],
  },

  rooms: [
    {
      id: 'standard',
      slug: 'standard-garden-room',
      name: 'Standard Garden Room',
      category: 'couple',
      tagline: 'Crisp cotton linen and calm courtyard greenery.',
      description:
        'Ideal for solo travellers and couples seeking restful value in Kandy. Features handcrafted teak accents, quiet garden views, reliable air conditioning, and a spotless rain-shower bathroom.',
      priceLkr: 14500,
      sizeSqm: 24,
      bedType: '1 Queen Bed',
      maxGuests: 2,
      view: 'Tropical Garden View',
      images: [
        '/images/rooms/standard-1.webp',
        '/images/rooms/standard-2.webp',
        '/images/rooms/standard-3.webp',
      ],
      highlights: ['Free Breakfast', 'A/C & Ceiling Fan', 'Hot Water', 'Free Wi-Fi'],
      features: [
        '24 sqm well-ventilated interior',
        'Orthopaedic Queen mattress with 300-thread linen',
        'Silent inverter A/C + overhead fan',
        '24/7 solar-heated rain shower & toiletries',
        '43" Smart TV with local & international channels',
        'Ceylon tea & coffee tray with electric kettle',
        'In-room digital safe & work desk',
      ],
      inclusions: [
        'Complimentary Sri Lankan or Continental breakfast for 2',
        'Welcome Ceylon tea or king coconut on arrival',
        'Daily housekeeping & bottled mineral water',
        'Free on-site parking & high-speed Wi-Fi',
      ],
    },
    {
      id: 'deluxe',
      slug: 'deluxe-hill-room',
      name: 'Deluxe Hill Room',
      category: 'couple',
      tagline: 'Elevated timber warmth with wide hill-country windows.',
      description:
        'Our most popular room for couples and business guests. Set on the upper floors with generous daylight, a cozy reading nook, mini fridge, and sweeping views across Kandy’s green canopy.',
      priceLkr: 19500,
      sizeSqm: 30,
      bedType: '1 King Bed or Twin Beds',
      maxGuests: 2,
      view: 'Kandy Hills View',
      badge: 'Most Popular',
      images: [
        '/images/rooms/deluxe-1.webp',
        '/images/rooms/deluxe-2.webp',
        '/images/rooms/deluxe-3.webp',
      ],
      highlights: ['King / Twin Choice', 'Hill View', 'Mini Fridge', 'Free Breakfast'],
      features: [
        '30 sqm sunlit room on upper floors',
        'Choice of King bed or two Twin beds',
        'Mini fridge & complimentary bottled water daily',
        'Walk-in glass rain shower with herbal amenities',
        '43" Smart TV & high-speed fibre Wi-Fi',
        'Blackout curtains & acoustic window seals',
        'In-room laptop safe & luggage rack',
      ],
      inclusions: [
        'Complimentary Sri Lankan or Continental breakfast for 2',
        'Evening Ceylon tea service on request',
        'Late check-out until 1:00 PM (subject to availability)',
        '10% discount on direct bookings',
      ],
    },
    {
      id: 'superior',
      slug: 'superior-balcony-room',
      name: 'Superior Balcony Room',
      category: 'couple',
      tagline: 'Private teak verandah for misty Kandy sunrises.',
      description:
        'Step straight onto your private furnished balcony each morning as mist drifts over the hills. Designed for slow mornings with a pot of Hanthana tea, warm lighting, and extra space to unwind.',
      priceLkr: 23500,
      sizeSqm: 35,
      bedType: '1 King Bed',
      maxGuests: 3,
      view: 'Private Mountain Balcony',
      badge: 'Best Views',
      images: [
        '/images/rooms/superior-1.webp',
        '/images/rooms/superior-2.webp',
        '/images/rooms/superior-3.webp',
      ],
      highlights: ['Private Balcony', 'Mountain Sunrise', 'Extra Bed Option', 'Free Breakfast'],
      features: [
        '35 sqm room including private furnished teak balcony',
        'Plush King bed with optional rollaway bed for 3rd guest',
        'Armchair seating corner & brass bedside reading lamps',
        'Spacious bathroom with rain shower & hairdryer',
        'Mini fridge, electric kettle & single-estate tea selection',
        '50" Smart TV & fast fibre Wi-Fi',
        'Iron & ironing board on request',
      ],
      inclusions: [
        'Complimentary breakfast served in restaurant or on your balcony',
        'Welcome fruit basket & Ceylon tea on arrival',
        'Complimentary pressing of 2 garments per stay',
        'Priority booking for rooftop sunset table',
      ],
    },
    {
      id: 'family',
      slug: 'family-palm-suite',
      name: 'Family Palm Suite',
      category: 'family',
      tagline: 'Two restful sleeping zones with space for everyone.',
      description:
        'Crafted for Sri Lankan and international families travelling together. Enjoy a King master bed plus two full single beds, a generous balcony, dining table, and thoughtful child-friendly touches.',
      priceLkr: 29500,
      sizeSqm: 48,
      bedType: '1 King + 2 Single Beds',
      maxGuests: 4,
      view: 'Panoramic Valley & Garden',
      badge: 'Family Favourite',
      images: [
        '/images/rooms/family-1.webp',
        '/images/rooms/family-2.webp',
        '/images/rooms/family-3.webp',
      ],
      highlights: ['Sleeps 4 Guests', '48 sqm Space', 'Large Balcony', 'Free Breakfast'],
      features: [
        '48 sqm open-plan suite with semi-private sleeping zones',
        '1 King bed + 2 full single beds (baby cot free on request)',
        'Family seating & 4-seater dining table',
        'Large bathroom with double vanity & 24/7 hot water',
        'Mini fridge, microwave on request & kettle',
        '50" Smart TV & reliable fibre Wi-Fi for multiple devices',
        'Ground-floor accessible family option available',
      ],
      inclusions: [
        'Complimentary Sri Lankan & Continental breakfast for up to 4 guests',
        'Kids under 6 stay and dine on breakfast free',
        'Welcome platter of local tropical fruits',
        'Complimentary tuk-tuk drop to Kandy Lake once per stay',
      ],
    },
    {
      id: 'executive',
      slug: 'executive-kandyan-suite',
      name: 'Executive Kandyan Suite',
      category: 'executive',
      tagline: 'Top-floor serenity, lounge area, and signature service.',
      description:
        'Our finest sanctuary on the top floor, pairing Kandyan brass craftsmanship with contemporary calm. Includes a separate lounge, corner wrap-around balcony, bathtub & rain shower, and VIP care.',
      priceLkr: 34000,
      sizeSqm: 56,
      bedType: '1 Super King Bed',
      maxGuests: 3,
      view: '180° Ridge & Mist View',
      badge: 'Top Floor Suite',
      images: [
        '/images/rooms/executive-1.webp',
        '/images/rooms/executive-2.webp',
        '/images/rooms/executive-3.webp',
      ],
      highlights: ['Separate Lounge', 'Bathtub & Shower', '180° Balcony', 'VIP Check-In'],
      features: [
        '56 sqm corner suite with dedicated living lounge',
        'Wrap-around teak balcony overlooking Hanthana range',
        'Super King bed with pillow menu & luxury linen',
        'Deep soaking bathtub + separate glass rain shower',
        'Espresso machine, Ceylon tea chest & stocked minibar',
        '55" Smart TV, executive work desk & high-speed fibre',
        'Complimentary plush robes & slippers',
      ],
      inclusions: [
        'Complimentary breakfast in-suite or at Taste of Ceylon',
        'Complimentary Kandy railway station pickup or drop',
        'Evening turndown with artisanal Ceylon spiced biscuits',
        'Guaranteed 1:00 PM late check-out',
      ],
    },
  ],

  amenities: [
    // Essentials
    {
      id: 'wifi',
      name: 'Free High-Speed Wi-Fi',
      description: 'Dedicated fibre internet across every room, balcony, and rooftop work corner.',
      icon: 'wifi',
      group: 'essentials',
    },
    {
      id: 'parking',
      name: 'Free Private Parking',
      description: 'Gated on-site parking for cars, vans, and tour coaches with night security.',
      icon: 'car',
      group: 'essentials',
    },
    {
      id: 'ac',
      name: 'Air Conditioning',
      description: 'Quiet inverter A/C plus ceiling fans in every room for cool hill-country rest.',
      icon: 'wind',
      group: 'essentials',
    },
    {
      id: 'hot-water',
      name: '24/7 Hot Water',
      description: 'Pressurised solar and electric backup hot water in every rain shower.',
      icon: 'flame',
      group: 'essentials',
    },
    {
      id: 'breakfast',
      name: 'Complimentary Breakfast',
      description: 'Freshly cooked Sri Lankan hoppers, string hoppers, fruits, and eggs daily.',
      icon: 'coffee',
      group: 'essentials',
    },
    {
      id: 'reception',
      name: '24h Front Desk',
      description: 'Friendly local staff available day and night for late arrivals and early trains.',
      icon: 'clock',
      group: 'essentials',
    },
    {
      id: 'power',
      name: 'Power Backup Generator',
      description: 'Automatic full-load generator ensuring uninterrupted A/C, lifts, and Wi-Fi.',
      icon: 'zap',
      group: 'essentials',
    },
    {
      id: 'security',
      name: '24/7 CCTV & Security',
      description: 'Monitored entry, well-lit grounds, and night guard for complete peace of mind.',
      icon: 'shield',
      group: 'essentials',
    },

    // Comfort
    {
      id: 'restaurant',
      name: 'Restaurant & Lounge Bar',
      description: 'Authentic Kandyan rice & curry, kottu, fresh juices, and evening refreshments.',
      icon: 'utensils',
      group: 'comfort',
    },
    {
      id: 'terrace',
      name: 'Rooftop Mist Terrace',
      description: 'Open-air hill-view deck for sunrise tea, photography, and starlit evenings.',
      icon: 'sun',
      group: 'comfort',
    },
    {
      id: 'tv',
      name: 'Smart TV',
      description: '43" to 55" Smart TVs with streaming apps and local/international channels.',
      icon: 'tv',
      group: 'comfort',
    },
    {
      id: 'safe',
      name: 'In-Room Digital Safe',
      description: 'Laptop-sized electronic safe in every guest room for passports and valuables.',
      icon: 'lock',
      group: 'comfort',
    },
    {
      id: 'fridge',
      name: 'Mini Fridge',
      description: 'Chilled in-room mini fridge in Deluxe, Superior, Family, and Executive rooms.',
      icon: 'snowflake',
      group: 'comfort',
    },
    {
      id: 'tea-maker',
      name: 'Ceylon Tea & Coffee Maker',
      description: 'Electric kettle stocked daily with pure Kandy hill-grown tea and coffee.',
      icon: 'cup',
      group: 'comfort',
    },

    // Services
    {
      id: 'pickup',
      name: 'Airport & Station Pickup',
      description: 'Fixed-rate A/C sedans and vans from BIA Airport and Kandy Railway Station.',
      icon: 'plane',
      group: 'services',
    },
    {
      id: 'room-service',
      name: 'In-Room Dining',
      description: 'Freshly prepared meals, snacks, and hot tea delivered directly to your room.',
      icon: 'bell',
      group: 'services',
    },
    {
      id: 'laundry',
      name: 'Same-Day Laundry',
      description: 'Gentle wash, fold, and pressing service returned the same evening.',
      icon: 'shirt',
      group: 'services',
    },
    {
      id: 'tour-desk',
      name: 'Private Tour Desk',
      description: 'Curated local drivers, Ella train tips, tea factory visits, and cultural tickets.',
      icon: 'compass',
      group: 'services',
    },
    {
      id: 'currency',
      name: 'Currency Exchange Help',
      description: 'Guidance to licensed Kandy exchange counters and transparent card billing.',
      icon: 'banknote',
      group: 'services',
    },
    {
      id: 'luggage',
      name: 'Free Luggage Storage',
      description: 'Secure storage before check-in or after check-out while you explore Kandy.',
      icon: 'briefcase',
      group: 'services',
    },
  ],

  dining: {
    eyebrow: 'TASTE OF CEYLON',
    headline: 'Clay-pot curries, warm hoppers, and hill-grown tea.',
    description:
      'Our open-verandah kitchen celebrates honest Kandyan home cooking. Spices are roasted fresh each morning, vegetables arrive from the Kandy Central Market at dawn, and every cup of tea is brewed from neighbouring Hanthana estates.',
    breakfastHours: '7:00 AM – 10:00 AM (Complimentary for in-house guests)',
    restaurantHours: '12:00 PM – 10:00 PM (Lunch, High Tea & Dinner)',
    roomServiceHours: '7:30 AM – 9:30 PM',
    dietaryOptions: ['Vegetarian', 'Vegan', 'Halal-Friendly', 'Jain on Request'],
    heroImage: '/images/dining/restaurant.webp',
    breakfastImage: '/images/dining/breakfast.webp',
    signatureDishes: [
      {
        id: 'rice-curry',
        name: 'Kandyan Clay-Pot Rice & Curry',
        localName: 'බත් සහ ව්‍යංජන',
        description:
          'Heirloom red or white rice with five seasonal curries — dhal, jackfruit, okra, pol sambol, papadam, and your choice of chicken, fish, or pure vegetarian.',
        priceLkr: 2450,
        image: '/images/dining/rice-curry.webp',
        dietary: ['Vegetarian', 'Vegan', 'Halal', 'Gluten-Free'],
      },
      {
        id: 'kottu',
        name: 'Sizzling Kandy Chicken or Veg Kottu',
        localName: 'කොත්තු රොටි',
        description:
          'Flaky godamba roti chopped rhythmically on a cast-iron griddle with aromatic curry leaves, leeks, carrots, egg, and slow-simmered spicy gravy.',
        priceLkr: 2100,
        image: '/images/dining/kottu.webp',
        dietary: ['Vegetarian', 'Halal'],
      },
      {
        id: 'hoppers',
        name: 'Crispy Egg & Plain Hoppers',
        localName: 'ආප්ප සහ ලුණු මිරිස්',
        description:
          'Lace-edged fermented rice flour bowls cooked to order, served hot with spicy lunu miris, creamy seeni sambol, and coconut milk curry.',
        priceLkr: 1650,
        image: '/images/dining/hoppers.webp',
        dietary: ['Vegetarian', 'Vegan', 'Halal', 'Gluten-Free'],
      },
      {
        id: 'breakfast-platter',
        name: 'Hill-Country Morning Platter & Ceylon Tea',
        localName: 'උදෑසන ආහාරය',
        description:
          'Freshly steamed string hoppers, kiri hodi, tropical fruit plate (papaya, mango, passionfruit), eggs your way, and a pot of single-estate BOPF tea.',
        priceLkr: 1950,
        image: '/images/dining/breakfast.webp',
        dietary: ['Vegetarian', 'Vegan', 'Halal', 'Jain Option'],
      },
    ],
    sampleMenu: [
      {
        id: 'breakfast-menu',
        title: 'Sri Lankan & Continental Breakfast',
        timing: '7:00 AM – 10:00 AM (Included with stay)',
        items: [
          {
            name: 'Traditional String Hoppers (10 pcs) with Kiri Hodi & Pol Sambol',
            description: 'Delicate steamed red or white rice noodles with mild coconut gravy.',
            priceLkr: 1450,
            tag: 'Guest Favourite',
          },
          {
            name: 'Kiribath (Milk Rice) with Lunu Miris & Jaggery',
            description: 'Creamy coconut milk rice served on traditional weekends & on request.',
            priceLkr: 1350,
            tag: 'Vegan',
          },
          {
            name: 'Western Breakfast Plate',
            description: 'Two free-range eggs any style, sourdough toast, butter, marmalade & grilled tomato.',
            priceLkr: 1750,
          },
          {
            name: 'Fresh Tropical Fruit & Curd Bowl',
            description: 'Kandy buffalo curd drizzled with pure kithul treacle and seasonal fruits.',
            priceLkr: 1250,
            tag: 'Vegetarian',
          },
        ],
      },
      {
        id: 'mains-menu',
        title: 'All-Day Sri Lankan Classics',
        timing: '12:00 PM – 10:00 PM',
        items: [
          {
            name: 'Signature Kandyan Rice & Curry (Vegetarian / Chicken / Fish)',
            description: 'Five freshly cooked curries in clay pots with crisp papadam.',
            priceLkr: 2450,
            tag: 'Signature',
          },
          {
            name: 'Cheese & Roasted Chicken Kottu Roti',
            description: 'Rich, comforting hill-country evening favourite served with curry sauce.',
            priceLkr: 2350,
          },
          {
            name: 'Negombo-Style Prawn Curry with Roast Paan',
            description: 'Fresh lagoon prawns simmered in tamarind, roasted curry powder & coconut milk.',
            priceLkr: 3200,
          },
          {
            name: 'Jain / Pure Satvik Thali (No Onion, No Garlic)',
            description: 'Prepared in separate cookware with fresh vegetables, dhal, and steamed rice.',
            priceLkr: 2200,
            tag: 'Jain Friendly',
          },
        ],
      },
      {
        id: 'tea-drinks',
        title: 'Ceylon Tea & Fresh Refreshments',
        timing: 'All Day',
        items: [
          {
            name: 'Pot of Single-Estate Hanthana Loose-Leaf Tea',
            description: 'Served black or with warm milk and pure kithul jaggery on the side.',
            priceLkr: 750,
            tag: 'Local Estate',
          },
          {
            name: 'Chilled Thambili (King Coconut)',
            description: 'Freshly plucked golden king coconut served straight from the husk.',
            priceLkr: 450,
          },
          {
            name: 'Fresh Woodapple or Passionfruit Juice',
            description: 'Pressed to order with zero artificial syrup.',
            priceLkr: 850,
          },
          {
            name: 'Ceylon Cinnamon & Ginger Iced Tea',
            description: 'Infused with true Alba cinnamon bark and hill lime.',
            priceLkr: 900,
          },
        ],
      },
    ],
  },

  gallery: [
    {
      id: 'g-01',
      src: '/images/gallery/g-01.webp',
      alt: 'Hotel exterior nestled among coconut palms at dusk',
      caption: 'Golden hour at Serendib Palm Residency',
      category: 'views',
      aspect: 'landscape',
    },
    {
      id: 'g-02',
      src: '/images/gallery/g-02.webp',
      alt: 'Superior Balcony Room with crisp white linen and teak headboard',
      caption: 'Superior Balcony Room interior',
      category: 'rooms',
      aspect: 'portrait',
    },
    {
      id: 'g-03',
      src: '/images/gallery/g-03.webp',
      alt: 'Traditional clay-pot Sri Lankan rice and curry spread',
      caption: 'Kandyan clay-pot lunch spread',
      category: 'dining',
      aspect: 'square',
    },
    {
      id: 'g-04',
      src: '/images/gallery/g-04.webp',
      alt: 'Rooftop terrace overlooking misty Kandy hills at dawn',
      caption: 'Morning mist over the rooftop terrace',
      category: 'views',
      aspect: 'portrait',
    },
    {
      id: 'g-05',
      src: '/images/gallery/g-05.webp',
      alt: 'Executive Kandyan Suite private lounge area',
      caption: 'Executive Suite living corner',
      category: 'rooms',
      aspect: 'landscape',
    },
    {
      id: 'g-06',
      src: '/images/gallery/g-06.webp',
      alt: 'Warm lobby reception with brass lanterns and timber ceiling',
      caption: 'Welcome lobby & Ceylon tea lounge',
      category: 'facilities',
      aspect: 'square',
    },
    {
      id: 'g-07',
      src: '/images/gallery/g-07.webp',
      alt: 'Fresh egg hoppers and lunu miris served hot',
      caption: 'Breakfast hoppers cooked to order',
      category: 'dining',
      aspect: 'portrait',
    },
    {
      id: 'g-08',
      src: '/images/gallery/g-08.webp',
      alt: 'Family Palm Suite spacious double-zone bedroom',
      caption: 'Family Palm Suite',
      category: 'rooms',
      aspect: 'landscape',
    },
    {
      id: 'g-09',
      src: '/images/gallery/g-09.webp',
      alt: 'Sunset colours across the Knuckles mountain horizon',
      caption: 'Evening sky from Rajapihilla Ridge',
      category: 'views',
      aspect: 'landscape',
    },
    {
      id: 'g-10',
      src: '/images/gallery/g-10.webp',
      alt: 'Modern rain shower bathroom with warm stone tiles',
      caption: 'Pressurised hot-water rain shower',
      category: 'rooms',
      aspect: 'portrait',
    },
    {
      id: 'g-11',
      src: '/images/gallery/g-11.webp',
      alt: 'Single-estate Ceylon tea poured into ceramic cup',
      caption: 'Afternoon Hanthana tea service',
      category: 'dining',
      aspect: 'square',
    },
    {
      id: 'g-12',
      src: '/images/gallery/g-12.webp',
      alt: 'Verandah dining terrace set with warm candles',
      caption: 'Candlelit verandah dining',
      category: 'facilities',
      aspect: 'landscape',
    },
    {
      id: 'g-13',
      src: '/images/gallery/g-13.webp',
      alt: 'Shaded garden courtyard with tropical frangipani trees',
      caption: 'Quiet frangipani garden path',
      category: 'facilities',
      aspect: 'square',
    },
    {
      id: 'g-14',
      src: '/images/gallery/g-14.webp',
      alt: 'Private balcony coffee table overlooking lush green valley',
      caption: 'Morning coffee with a ridge view',
      category: 'views',
      aspect: 'portrait',
    },
    {
      id: 'g-15',
      src: '/images/gallery/g-15.webp',
      alt: 'Sizzling kottu roti with fresh herbs and curry gravy',
      caption: 'Evening kottu from the griddle',
      category: 'dining',
      aspect: 'landscape',
    },
    {
      id: 'g-16',
      src: '/images/gallery/g-16.webp',
      alt: 'Gated private parking and illuminated hotel entrance at night',
      caption: 'Safe gated arrival court',
      category: 'facilities',
      aspect: 'square',
    },
  ],

  experiences: [
    {
      id: 'temple',
      title: 'Temple of the Sacred Tooth Relic',
      subtitle: 'Evening Thevava Ceremony & Guided Heritage Walk',
      description:
        'Experience the rhythmic Kandyan drumming and jasmine-scented evening blessing at Sri Dalada Maligawa with our trusted local guide and return tuk-tuk.',
      duration: '2.5 Hours',
      priceFromLkr: 4500,
      image: '/images/experiences/temple.webp',
      bestTime: '5:30 PM – 8:00 PM',
    },
    {
      id: 'gardens',
      title: 'Royal Botanic Gardens, Peradeniya',
      subtitle: 'Giant Bamboo, Orchid House & Royal Palm Avenue',
      description:
        'Stroll 147 acres of historic botanical beauty along the Mahaweli River. We arrange private transport and pack a fresh chilled fruit basket for your walk.',
      duration: '3 Hours',
      priceFromLkr: 6000,
      image: '/images/experiences/gardens.webp',
      bestTime: '8:30 AM – 11:30 AM',
    },
    {
      id: 'tea',
      title: 'Ceylon Tea Estate & Factory Tasting',
      subtitle: 'Hanthana Tea Museum & Working Hill Plantation',
      description:
        'Walk emerald tea slopes, learn orthodox leaf-rolling traditions, and taste rare silver-tip white tea overlooking the Central Highlands.',
      duration: '3.5 Hours',
      priceFromLkr: 7500,
      image: '/images/experiences/tea.webp',
      bestTime: '9:00 AM – 12:30 PM',
    },
    {
      id: 'train',
      title: 'Kandy to Ella Scenic Train Assist',
      subtitle: 'Station Drop, Packed Breakfast & Seat Tips',
      description:
        'Taking the world-famous blue hill-country train? We drop you at Kandy Station early, pack warm hoppers and sandwiches, and brief you on the best scenic side.',
      duration: 'Full Day Journey',
      priceFromLkr: 3500,
      image: '/images/experiences/train.webp',
      bestTime: '7:45 AM Departure',
    },
    {
      id: 'trek',
      title: 'Knuckles Mountain Range Guided Trek',
      subtitle: 'Cloud Forest Trails, Waterfalls & Village Lunch',
      description:
        'Venture into UNESCO-listed mist forests with a licensed naturalist. Includes 4x4 transfer, leech socks, picnic refreshments, and home-cooked village rice & curry.',
      duration: 'Full Day (7 hrs)',
      priceFromLkr: 16500,
      image: '/images/experiences/trek.webp',
      bestTime: '7:00 AM Start',
    },
    {
      id: 'dance',
      title: 'Kandyan Cultural Dance & Fire-Walking',
      subtitle: 'Front-Row Tickets & Lakefront Return',
      description:
        'Watch traditional Ves dancers, peacock choreography, and dramatic fire-walking at the Kandy Lake Club, followed by a leisurely evening walk by the lake.',
      duration: '2 Hours',
      priceFromLkr: 4000,
      image: '/images/experiences/dance.webp',
      bestTime: '5:00 PM Show',
    },
  ],

  nearbyAttractions: [
    {
      id: 'attr-lake',
      name: 'Kandy Lake & Upper Lake Viewpoint',
      distance: '1.1 km',
      travelTime: '4 min by tuk-tuk / 12 min walk',
      note: 'Iconic sunrise and sunset promenade encircling the historic royal lake.',
      image: '/images/hero/hero-1.webp',
    },
    {
      id: 'attr-temple',
      name: 'Sri Dalada Maligawa (Temple of the Tooth)',
      distance: '2.1 km',
      travelTime: '7 min drive',
      note: 'UNESCO World Heritage shrine and spiritual heart of Sri Lanka.',
      image: '/images/experiences/temple.webp',
    },
    {
      id: 'attr-station',
      name: 'Kandy Railway Station',
      distance: '2.4 km',
      travelTime: '6 min drive',
      note: 'Departure point for the scenic blue train to Nanu Oya & Ella.',
      image: '/images/experiences/train.webp',
    },
    {
      id: 'attr-udawattakele',
      name: 'Udawattakele Forest Reserve',
      distance: '2.8 km',
      travelTime: '10 min drive',
      note: 'Lush royal forest sanctuary ideal for morning birdwatching.',
      image: '/images/experiences/trek.webp',
    },
    {
      id: 'attr-peradeniya',
      name: 'Royal Botanic Gardens, Peradeniya',
      distance: '6.8 km',
      travelTime: '18 min drive',
      note: 'Sri Lanka’s grandest botanical gardens with over 4,000 plant species.',
      image: '/images/experiences/gardens.webp',
    },
    {
      id: 'attr-bahirawakanda',
      name: 'Bahirawakanda Vihara Buddha Statue',
      distance: '3.2 km',
      travelTime: '11 min drive',
      note: 'Panoramic hill-top temple overlooking the entire Kandy valley.',
      image: '/images/hero/hero-3.webp',
    },
  ],

  offers: {
    directBannerTitle: 'Book Direct on WhatsApp & Save 10%',
    directBannerSubtitle:
      'Skip booking-portal commissions. Direct guests enjoy guaranteed 10% lower rates, free early check-in when available, and complimentary welcome Ceylon tea.',
    seasonalNote: 'Hill-Country Season Offer · Valid for stays through December',
    packages: [
      {
        id: 'honeymoon',
        title: 'Kandy Mist Honeymoon Escape',
        badge: 'Couples Special',
        savingsText: 'Save LKR 8,500',
        validUntil: 'Valid all season',
        description:
          'Two romantic nights in our Superior Balcony Room with floral bed decor, candlelit Sri Lankan dinner for two on the terrace, and complimentary late check-out.',
        inclusions: [
          '2 Nights in Superior Balcony Room',
          'Candlelit 3-course rooftop dinner for 2',
          'Breakfast served on your private balcony',
          'Complimentary fresh flowers & fruit basket',
        ],
        priceFromLkr: 44000,
        ctaText: 'Enquire Honeymoon Package',
      },
      {
        id: 'family-weekend',
        title: 'Family Hill-Country Weekend',
        badge: 'Best for Families',
        savingsText: 'Kids Under 6 Free',
        validUntil: 'Fri – Sun Stays',
        description:
          'A relaxed two-night getaway in the Family Palm Suite for up to 4 guests, including daily Sri Lankan breakfast and a complimentary tuk-tuk drop to the Temple of the Tooth.',
        inclusions: [
          '2 Nights in Family Palm Suite (up to 4 guests)',
          'Daily breakfast for the whole family',
          '15% off lunch & dinner at Taste of Ceylon',
          'Complimentary temple tuk-tuk drop-off',
        ],
        priceFromLkr: 54000,
        ctaText: 'Enquire Family Weekend',
      },
      {
        id: 'long-stay',
        title: 'Slow Travel 4+ Night Retreat',
        badge: '15% Long-Stay Saving',
        savingsText: '15% Off Room Rate',
        validUntil: 'Year-round Direct Offer',
        description:
          'Stay four nights or longer to explore Kandy, Peradeniya, and Knuckles unhurriedly. Includes complimentary Kandy station transfer and free laundry basket.',
        inclusions: [
          '15% off best available room rate',
          'Free Kandy Railway Station pickup or drop',
          'Complimentary 10-piece laundry service',
          'High-speed fibre Wi-Fi for remote work',
        ],
        priceFromLkr: 12325,
        ctaText: 'Claim Long-Stay Rate',
      },
    ],
  },

  testimonials: {
    overallRating: 4.8,
    totalReviews: 412,
    items: [
      {
        id: 'rev-1',
        guestName: 'Hannah & Thomas Becker',
        country: 'Germany',
        flag: '🇩🇪',
        rating: 5,
        source: 'Booking.com',
        stayType: 'Superior Balcony Room · 3 Nights',
        date: 'October 2026',
        quote:
          'Waking up to the mist rolling across Kandy hills from our balcony was unforgettable. The staff packed us warm egg hoppers at 7 AM before our Ella train — genuinely the kindest hotel team in Sri Lanka.',
      },
      {
        id: 'rev-2',
        guestName: 'Kavinda & Ruwini Perera',
        country: 'Sri Lanka',
        flag: '🇱🇰',
        rating: 5,
        source: 'Google',
        stayType: 'Family Palm Suite · Weekend',
        date: 'November 2026',
        quote:
          'Spotlessly clean rooms, real hot water, safe parking for our van, and only 7 minutes to Dalada Maligawa. Our parents loved the quiet garden and the rice & curry tasted just like home.',
      },
      {
        id: 'rev-3',
        guestName: 'Priya Nair',
        country: 'India',
        flag: '🇮🇳',
        rating: 5,
        source: 'TripAdvisor',
        stayType: 'Deluxe Hill Room · 2 Nights',
        date: 'September 2026',
        quote:
          'They gladly prepared pure vegetarian Jain meals without onion and garlic for my mother! The hotel feels like a 4-star boutique property at a very fair 3-star price.',
      },
      {
        id: 'rev-4',
        guestName: 'James & Claire Thornton',
        country: 'United Kingdom',
        flag: '🇬🇧',
        rating: 5,
        source: 'Google',
        stayType: 'Executive Kandyan Suite · 4 Nights',
        date: 'August 2026',
        quote:
          'Peaceful, tasteful, and zero tourist-trap pushiness. The rooftop sunset tea was our favourite hour of the day, and the direct WhatsApp booking process was effortless.',
      },
    ],
  },

  trustBadges: [
    { id: 'sltda', title: 'SLTDA Approved', subtitle: 'Registered Sri Lanka Tourism Property' },
    { id: 'clean', title: 'Clean & Safe Certified', subtitle: 'Daily Sanitized Linen & Kitchen' },
    { id: 'cancel', title: 'Free Cancellation (48h)', subtitle: 'Flexible Direct Booking Policy' },
    { id: 'direct', title: 'Secure Direct Booking', subtitle: 'No Hidden Fees · Pay at Hotel Option' },
  ],

  guestInfo: {
    checkInOut: {
      checkIn: '2:00 PM onwards (24-hour reception for late flights or trains)',
      checkOut: '11:00 AM',
      earlyCheckIn:
        'Complimentary from 11:00 AM subject to room availability. Free luggage storage & lobby shower available anytime.',
      lateCheckOut:
        'Complimentary until 1:00 PM for direct bookings (subject to availability). Half-day rate applies until 6:00 PM.',
      idRequirement:
        'Valid Passport (foreign guests) or National Identity Card / Driving Licence (Sri Lankan residents) required at check-in.',
    },
    policies: {
      cancellation:
        'Free cancellation up to 48 hours before check-in date. Cancellations within 48 hours incur a 1-night charge (excluding Esala Perahera peak dates).',
      childrenAndBeds:
        'Children under 6 stay free using existing bedding. Extra rollaway bed with breakfast is LKR 4,500 per night. Baby cots are complimentary.',
      pets: 'To keep our rooms allergen-free for all guests, pets are not permitted on the property.',
      smoking:
        'All indoor rooms and dining areas are 100% smoke-free. Designated smoking areas are provided on open balconies and the garden terrace.',
      payments:
        'We accept LKR Cash, Visa, Mastercard, Lankapay QR, and local Sri Lankan bank transfers (Commercial Bank / Sampath Bank).',
      taxesAndService:
        'All displayed LKR room rates are inclusive of local government taxes and 10% service charge — no surprise fees at check-out.',
    },
    accessibility: {
      parking:
        'Complimentary gated parking on-site for 10 vehicles plus dedicated space for tour vans and drivers’ rest quarters.',
      lift: 'Modern passenger lift serving all guest floors plus the rooftop mist terrace.',
      groundFloor:
        'Two Standard Garden Rooms and one Family Suite are located on the ground floor with step-free access.',
      wheelchair:
        'Ramped main entrance, wide doorways (90 cm), and an accessible lobby restroom. Please notify us in advance so we can reserve a ground-floor room.',
    },
    gettingHere: {
      fromAirport:
        'Bandaranaike International Airport (CMB) is approximately 105 km away (3 to 3.5 hours via the Central Expressway). We arrange reliable A/C airport pickups with name-board meet & greet.',
      fromRailway:
        'Just 2.4 km (6 minutes) from Kandy Railway Station. A metered tuk-tuk costs ~LKR 400–500, or message us for a hotel pickup.',
      fromBusStand:
        '8 minutes from Goods Shed Central Bus Stand and Kandy Clock Tower.',
      localTransportTips:
        'PickMe and Uber work smoothly in Kandy town. Always ask tuk-tuk drivers to use the meter, or let our 24h desk arrange vetted fixed-rate drivers.',
      transferRates: [
        { route: 'Bandaranaike Airport (CMB) ↔ Hotel', duration: '3 – 3.5 hrs', carLkr: 24500, vanLkr: 32000 },
        { route: 'Colombo City ↔ Hotel', duration: '3.5 hrs', carLkr: 26000, vanLkr: 34000 },
        { route: 'Kandy Railway Station ↔ Hotel', duration: '6 min', carLkr: 1200, vanLkr: 1800 },
        { route: 'Sigiriya / Dambulla ↔ Hotel', duration: '2.5 hrs', carLkr: 18500, vanLkr: 24000 },
        { route: 'Nuwara Eliya / Nanu Oya ↔ Hotel', duration: '2.5 hrs', carLkr: 19500, vanLkr: 25500 },
      ],
    },
    travelTips: {
      bestTime:
        'December to April brings crisp, dry sunshine. July–August hosts the magnificent Kandy Esala Perahera pageant (book early!). May–November offers lush misty hills and peaceful rates.',
      localCustoms:
        'When visiting the Temple of the Tooth, please wear modest clothing covering shoulders and knees (light shawls are available to borrow at our reception).',
      simAndCurrency:
        'Dialog and Mobitel tourist SIMs are best purchased at CMB Airport. ATMs (Commercial, Sampath, HNB) and licensed money changers are 5 minutes away in Kandy town.',
      weatherAndPacking:
        'Kandy enjoys pleasant 20°C–28°C days and cool 18°C evenings. Pack breathable cottons, a light cardigan for evenings, comfortable walking shoes, and a compact umbrella.',
    },
    faqs: [
      {
        id: 'faq-1',
        question: 'Is breakfast included in the room rate?',
        answer:
          'Yes! Every room reservation includes a freshly cooked complimentary Sri Lankan or Continental breakfast served daily from 7:00 AM to 10:00 AM.',
      },
      {
        id: 'faq-2',
        question: 'Is the neighbourhood safe for walking at night?',
        answer:
          'Yes. Rajapihilla Mawatha is one of Kandy’s quietest, most respected residential hills. Our entrance is lit and guarded 24/7 with CCTV, and tuk-tuks reach the gate in minutes.',
      },
      {
        id: 'faq-3',
        question: 'How far is the hotel from the Temple of the Tooth and Kandy Lake?',
        answer:
          'Kandy Lake is 1.1 km away (a 4-minute tuk-tuk ride or scenic 12-minute downhill walk), and the Temple of the Sacred Tooth Relic is just 7 minutes by car or tuk-tuk.',
      },
      {
        id: 'faq-4',
        question: 'Can you arrange airport pickup from Colombo (BIA) or Kandy Station?',
        answer:
          'Absolutely. Send us your flight or train number via WhatsApp and our English-speaking driver will meet you at arrivals with a name board at fixed, transparent LKR rates.',
      },
      {
        id: 'faq-5',
        question: 'Do you offer vegetarian, vegan, halal, or Jain food?',
        answer:
          'Yes. Our kitchen prepares authentic vegetarian and vegan Sri Lankan curries daily, uses halal-certified meats, and can cook pure Jain meals (no onion, garlic, or root vegetables) with advance notice.',
      },
      {
        id: 'faq-6',
        question: 'Can I book without a credit card and pay at the hotel?',
        answer:
          'Yes! For standard direct WhatsApp bookings (outside Esala Perahera peak week), we confirm your room with no prepayment required — pay comfortably at check-in by cash, card, or bank transfer.',
      },
      {
        id: 'faq-7',
        question: 'Do you have driver accommodation if we hire a private tour driver?',
        answer:
          'Yes, we provide clean on-site driver quarters with bathroom facilities at a nominal fee (or complimentary for stays of 2+ nights booked direct).',
      },
      {
        id: 'faq-8',
        question: 'Is there reliable Wi-Fi for remote work or video calls?',
        answer:
          'Yes. We run a high-speed fibre line with enterprise mesh access points on every floor plus full backup generator power, making Zoom calls smooth even during hill-country rain.',
      },
      {
        id: 'faq-9',
        question: 'Can you pack an early breakfast if we take the morning train to Ella?',
        answer:
          'Gladly! Just let reception know the evening before and we will prepare warm sandwiches, boiled eggs, fresh fruit, and tea/coffee to go by 6:45 AM.',
      },
      {
        id: 'faq-10',
        question: 'Do all rooms have air conditioning and hot water?',
        answer:
          'Yes. Every single room category is equipped with quiet inverter air conditioning, ceiling fans, and 24/7 pressurised hot water.',
      },
    ],
    emergencyContacts: [
      {
        label: 'Hotel Duty Manager (24h Direct)',
        number: '+94 77 123 4810',
        note: 'WhatsApp & direct voice for immediate guest assistance',
      },
      {
        label: 'Sri Lanka Tourist Police (Kandy)',
        number: '+94 81 222 2222',
        note: '24/7 multilingual tourist assistance near Kandy Lake',
      },
      {
        label: 'Suwa Seriya Free Ambulance',
        number: '1990',
        note: 'Islandwide rapid emergency medical response',
      },
      {
        label: 'Kandy National Hospital / Suwasevana Private Hospital',
        number: '+94 81 222 2404',
        note: '10 minutes from the hotel (24h emergency care)',
      },
      {
        label: 'Sri Lanka Police Emergency',
        number: '119',
        note: 'National emergency hotline',
      },
    ],
  },

  footer: {
    creditStudioName: 'Ceylon Craft Digital',
    creditStudioUrl: '#contact',
    copyrightOwner: 'Serendib Palm Residency, Kandy',
  },
};
