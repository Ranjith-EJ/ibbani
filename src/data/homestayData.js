// Centralized property content and real + curated imagery for Ibbani Heritage Homestay.
// Real property photography is served locally from /public/images/ and supplemented with curated placeholders for cuisine/nearby gems.

export const PROPERTY_INFO = {
  name: 'Ibbani Heritage',
  fullName: 'Ibbani Heritage Homestay',
  tagline: 'Bisagnimutt • Chikmagalur',
  meaningNote: '“Ibbani” means morning dew in Kannada',
  elevation: '4,600 ft',
  address: 'Ibbani Heritage Homestay, Bisagnimutt, Chikmagalur, Karnataka 577131',
  whatsappNumber: '919342408854',
  phones: [
    { label: '+91 93424 08854', href: 'tel:+919342408854' },
    { label: '+91 96320 09009', href: 'tel:+919632009009' },
  ],
  email: 'ibbaniheritage@gmail.com',
  instagram: {
    handle: '@ibbani.heritage',
    url: 'https://www.instagram.com/ibbani.heritage/',
  },
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Ibbani+Heritage+Homestay+Bisagnimutt+Chikmagalur+Karnataka+577131',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Bisagnimutt,Chikmagalur,Karnataka+577131&t=&z=13&ie=UTF8&iwloc=&output=embed',
}

export const NAV_LINKS = [
  { label: 'Heritage', href: '#heritage' },
  { label: 'Stays & Tariff', href: '#stays' },
  { label: 'Pure-Veg Dining', href: '#dining' },
  { label: 'Experiences', href: '#experiences' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Location', href: '#location' },
]

export const HERO_CONTENT = {
  eyebrow: '4,600 ft • Bisagnimutt, Chikmagalur',
  headline: 'Wake Up to Morning Dew at 4,600 ft in Chikmagalur',
  subheadline:
    'Experience authentic Malnad courtyard living, lush coffee trails, and 100% pure-vegetarian hospitality nestled near Bababudan Giri.',
  // High-resolution misty Western Ghats hills backdrop for crisp full-bleed desktop rendering
  scenicBackdrop:
    'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1920&q=85',
  scenicBackdropAlt: 'Misty green Western Ghats mountain ridges at sunrise near Bisagnimutt, Chikmagalur',
  backdropImage: '/images/ibbani-courtyard-twilight.jpg',
  backdropAlt: 'Twilight view of Ibbani Heritage Homestay Thotti Mane courtyard and misty estate trees in Bisagnimutt, Chikmagalur',
}

export const TRUST_BADGES = [
  {
    id: 'rating',
    value: '4.9★',
    label: 'Guest Rating',
    detail: '650+ Verified Reviews',
    icon: 'Star',
  },
  {
    id: 'elevation',
    value: '4,600 ft',
    label: 'Elevation',
    detail: 'Crisp Western Ghats Mist',
    icon: 'Mountain',
  },
  {
    id: 'veg',
    value: '100% Pure Veg',
    label: 'Malnad Kitchen',
    detail: 'Fresh Home-Cooked Meals',
    icon: 'Leaf',
  },
  {
    id: 'detox',
    value: 'Digital Detox',
    label: 'No TVs, Pure Calm',
    detail: 'Unplugged Estate Living',
    icon: 'WifiOff',
  },
]

export const HERITAGE_STORY = {
  eyebrow: 'The Heritage Story',
  title: 'Rooted in Traditional Malnad Courtyard Architecture',
  lead:
    'Named after the Kannada word for morning dew, Ibbani Heritage preserves the timeless warmth of a traditional Malnad Thotti Mane—where hand-carved wooden pillars frame an open sky courtyard and mist drifts across shaded Arabica coffee slopes.',
  paragraphs: [
    'Built in harmony with the slopes of Bisagnimutt near Bababudan Giri, our ancestral-style home replaces hurried city noise with birdsong, red-oxide floors cool underfoot, and the aroma of freshly roasted estate coffee drifting from the kitchen.',
    'Designed intentionally as an unplugged digital detox retreat, rooms have no television screens—inviting families, couples, and mindful travellers to linger over filter coffee on the veranda, read by the courtyard, and reconnect with unhurried Malnad hospitality.',
  ],
  highlights: [
    'Hand-crafted timber pillars & open-to-sky Thotti Mane courtyard',
    'Surrounded by shade-grown coffee, pepper vines, and silver oaks',
    'Cool misty mornings year-round at 4,600 ft above sea level',
    'Warm, attentive host family preserving heritage Malnad recipes',
  ],
  images: [
    {
      src: '/images/ibbani-lawn-fountain.jpg',
      alt: 'Ibbani Heritage Homestay Mangalore-tiled verandah, stone fountain, and misty estate trees',
      caption: 'Traditional Malnad verandah overlooking the misty estate lawn',
    },
    {
      src: '/images/ibbani-coffee-walkway.jpg',
      alt: 'Brick garden pathway lined with lush coffee bushes at Ibbani Heritage Homestay',
      caption: 'Shaded coffee and silver-oak trail leading to the main courtyard',
    },
  ],
}

export const ROOM_CATEGORIES = [
  {
    id: 'courtyard-room',
    name: 'Heritage Courtyard Rooms',
    subtitle: 'Intimate Thotti Mane Wing • Ideal for Couples & Solo Retreats',
    capacity: 'Up to 3 Guests',
    view: 'Courtyard & Estate Garden View',
    description:
      'Step out directly onto the serene wooden-pillared courtyard. Warm teak finishes, breathable heritage walls, crisp linen bedding, and mist-kissed mornings without the distraction of a TV.',
    features: [
      'Handcrafted teak & timber furnishings',
      'Direct access to the open courtyard & veranda',
      '24-hour hot water & fresh estate toiletries',
      'Complimentary morning bed coffee on request',
    ],
    image: '/images/ibbani-heritage-room.jpg',
    imageAlt: 'Antique carved four-poster wooden bed inside a Heritage Courtyard Room at Ibbani Heritage Homestay',
  },
  {
    id: 'family-suite',
    name: 'Estate Family Suites',
    subtitle: 'Spacious Hill-Side Wing • Ideal for Families & Small Groups',
    capacity: 'Up to 5 Guests',
    view: 'Panoramic Coffee Canopy & Mist View',
    description:
      'Generously proportioned rooms designed for multi-generational family stays. Wake up to rolling fog over the coffee bushes, with cozy lounge seating and peaceful garden access.',
    features: [
      'Spacious layout with extra bedding options',
      'Large windows framing misty coffee slopes',
      'Attached modern bath with hot water',
      'Quiet ground-level friendly access available',
    ],
    image: '/images/ibbani-estate-cottage.jpg',
    imageAlt: 'Standalone Mangalore-tiled estate cottage surrounded by mossy trees at Ibbani Heritage Homestay',
  },
]

export const TARIFF_DETAILS = {
  perPersonRate: 2500,
  childRate: 1500,
  couplePackageNightRate: 5800,
  standardLabel: '₹2,500',
  standardUnit: 'per person / night',
  coupleLabel: '~₹5,800',
  coupleUnit: 'per night for couples (customizable upon inquiry)',
  inclusions: [
    'Wholesome Malnad Breakfast',
    'Home-Style Pure-Veg Lunch',
    'Evening Estate Filter Coffee & Hot Snacks',
    'Traditional Comforting Dinner',
    'Guided Coffee & Pepper Plantation Walk',
    'Evening Campfire (weather permitting)',
  ],
  houseGuidelines: [
    'Strictly 100% Pure Vegetarian Kitchen',
    'Family-Friendly Environment',
    'No Alcohol & No Smoking on Premises',
    'Check-in: 12:00 PM | Check-out: 11:00 AM',
  ],
}

export const MALNAD_DINING = {
  eyebrow: '100% Pure-Vegetarian Kitchen',
  title: 'Authentic Malnad Home-Cooked Dining',
  description:
    'Every meal at Ibbani Heritage is prepared fresh in our dedicated pure-vegetarian kitchen using heirloom Malnad recipes, local spices, farm vegetables, and single-estate Chikmagalur coffee.',
  coffeeCallout: {
    title: 'Single-Estate Chikmagalur Filter Coffee',
    description:
      'Slow-dripped in traditional brass filters from shade-grown beans harvested right around Bisagnimutt—served frothy and piping hot in steel davara-tumblers.',
    // TODO: Replace with actual Ibbani Heritage photo
    image:
      'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=1000&q=80',
    imageAlt: 'Steaming freshly brewed estate coffee on rustic wood table',
  },
  dishes: [
    {
      name: 'Akki Rotti',
      tag: 'Morning Classic',
      description:
        'Crisp, hand-patted rice flour flatbreads spiced with fresh coconut, green chillies, and coriander—served warm with home-churned butter and spicy chutney.',
    },
    {
      name: 'Malnad Kadubu',
      tag: 'Heritage Delicacy',
      description:
        'Soft, aromatic steamed rice dumplings wrapped in fragrant leaves, paired with tangy spiced vegetable sambar or sweet jaggery-coconut filling.',
    },
    {
      name: 'Feather-Light Neer Dosa',
      tag: 'Estate Favourite',
      description:
        'Lacy, delicate rice crepes folded hot off the iron tawa, paired with freshly ground Malnad coconut chutney and slow-simmered sagu.',
    },
    {
      name: 'Malnad Majjige Huli',
      tag: 'Comfort Lunch',
      description:
        'Cooling spiced buttermilk and coconut gravy simmered with ash gourd or cucumber and tempered with curry leaves, served over steaming red or white rice.',
    },
    {
      name: 'Jackfruit & Seasonal Specials',
      tag: 'Harvest Table',
      description:
        'Depending on the Malnad season—crispy jackfruit fritters, tender bamboo shoot curries, wild greens palya, and traditional jaggery payasa.',
    },
    {
      name: 'Jain & Custom Dietary Care',
      tag: 'On Request',
      description:
        'Travelling with elders or following Jain dietary preferences? Simply mention it in your inquiry and our kitchen prepares custom satvik meals with care.',
    },
  ],
  galleryStrip: [
    {
      // TODO: Replace with actual Ibbani Heritage photo
      src: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=1000&q=80',
      alt: 'Traditional steamed rice cakes served on a fresh green banana leaf with coconut chutney',
      label: 'Banana-Leaf Breakfasts',
    },
    {
      // TODO: Replace with actual Ibbani Heritage photo
      src: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=1000&q=80',
      alt: 'Golden crispy South Indian dosa served with chutneys and sambar',
      label: 'Crisp Tiffin Classics',
    },
    {
      // TODO: Replace with actual Ibbani Heritage photo
      src: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1000&q=80',
      alt: 'Homestyle pure-vegetarian Indian curries and steamed rice',
      label: 'Wholesome Malnad Feasts',
    },
  ],
}

export const EXPERIENCES = {
  estate: [
    {
      id: 'plantation-walk',
      title: 'Guided Coffee & Pepper Plantation Walk',
      timing: 'Morning • ~60–90 mins',
      description:
        'Stroll beneath silver oak shade trees with our estate host to learn how Arabica & Robusta coffee, black pepper vines, and cardamom thrive at 4,600 ft.',
      image: '/images/ibbani-coffee-walkway.jpg',
      imageAlt: 'Shaded Arabica coffee bushes lining the walkway at Ibbani Heritage Homestay',
    },
    {
      id: 'campfire',
      title: 'Evening Campfire Under the Stars',
      timing: 'Dusk • Weather Permitting',
      description:
        'As the mountain air turns crisp after sunset, gather around a crackling wood fire with hot snacks, estate stories, and unpolluted Western Ghats night skies.',
      // TODO: Replace with actual Ibbani Heritage evening campfire photo
      image:
        'https://images.unsplash.com/photo-1475483768296-6163e08872a1?auto=format&fit=crop&w=1000&q=80',
      imageAlt: 'Warm evening campfire beneath tall estate forest trees',
    },
    {
      id: 'birdwatching',
      title: 'Birdwatching & Morning Mist Walks',
      timing: '6:30 AM – 8:00 AM',
      description:
        'Follow quiet estate trails at dawn when dew clings to coffee blossoms and Malabar whistling thrushes, sunbirds, and bulbuls fill the canopy with song.',
      image: '/images/ibbani-misty-morning.jpg',
      imageAlt: 'Misty morning treetops and fog drifting above Ibbani Heritage Homestay',
    },
  ],
  nearby: [
    {
      id: 'bababudan',
      title: 'Bababudan Giri',
      distance: '~10 km',
      driveTime: '~25 min drive',
      description:
        'Sacred mountain range in the Chandra Drona hills famed for sweeping shola grasslands, misty ridgelines, and ancient caves just up the hill from Bisagnimutt.',
      // TODO: Replace with actual Ibbani Heritage photo
      image:
        'https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1000&q=80',
      imageAlt: 'Misty mountain peaks resembling Bababudan Giri at sunrise',
    },
    {
      id: 'mullayanagiri',
      title: 'Mullayanagiri Peak',
      distance: '~18 km',
      driveTime: '~45 min drive',
      description:
        'Karnataka’s highest peak at 6,330 ft—offering dramatic cloud-level panoramas, cool ridge winds, and a memorable sunrise climb.',
      // TODO: Replace with actual Ibbani Heritage photo
      image:
        'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1000&q=80',
      imageAlt: 'Cloud-draped high mountain ridges at Mullayanagiri',
    },
    {
      id: 'jhari-falls',
      title: 'Jhari (Buttermilk) Falls',
      distance: '~12 km',
      driveTime: '~30 min + jeep trail',
      description:
        'Tucked inside lush coffee plantations, this glistening multi-tiered cascade forms a cool natural pool surrounded by thick evergreen forest.',
      // TODO: Replace with actual Ibbani Heritage photo
      image:
        'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1000&q=80',
      imageAlt: 'Scenic forest waterfall resembling Jhari Falls in Chikmagalur',
    },
    {
      id: 'hirekolale',
      title: 'Hirekolale Lake',
      distance: '~16 km',
      driveTime: '~35 min drive',
      description:
        'A tranquil highland reservoir framed by the Mullayanagiri hills—an idyllic golden-hour sunset spot on your way back from town.',
      // TODO: Replace with actual Ibbani Heritage photo
      image:
        'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1000&q=80',
      imageAlt: 'Calm mountain lake reflecting twilight hills',
    },
    {
      id: 'honnammana-halla',
      title: 'Honnammana Halla Falls',
      distance: '~14 km',
      driveTime: '~35 min drive',
      description:
        'A serene roadside mountain cascade nestled along the scenic hill route toward Attigundi and Bababudan Giri.',
      // TODO: Replace with actual Ibbani Heritage photo
      image:
        'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=1000&q=80',
      imageAlt: 'Rich Chikmagalur hillside coffee harvest along the waterfall route',
    },
  ],
}

export const GALLERY_CATEGORIES = [
  'All',
  'Architecture',
  'Coffee Estate',
  'Malnad Cuisine',
  'Misty Views',
]

export const GALLERY_IMAGES = [
  {
    id: 'g1',
    category: 'Architecture',
    title: 'Twilight Thotti Mane Courtyard',
    caption: 'Hand-carved wooden pillars, warm brass lamps, and Mangalore-tiled eaves under evening mist.',
    src: '/images/ibbani-courtyard-twilight.jpg',
    span: 'md:col-span-2 md:row-span-2',
  },
  {
    id: 'g2',
    category: 'Architecture',
    title: 'Heritage Verandah & Stone Fountain',
    caption: 'Red-oxide verandah overlooking manicured estate lawns and tall silver oaks.',
    src: '/images/ibbani-lawn-fountain.jpg',
    span: '',
  },
  {
    id: 'g3',
    category: 'Architecture',
    title: 'Antique Four-Poster Heritage Room',
    caption: 'Heirloom carved teakwood four-poster bed in a serene unplugged room.',
    src: '/images/ibbani-heritage-room.jpg',
    span: '',
  },
  {
    id: 'g4',
    category: 'Coffee Estate',
    title: 'Coffee Canopy Estate Walkway',
    caption: 'Shade-grown Arabica coffee plants flanking the stone path to the villa.',
    src: '/images/ibbani-coffee-walkway.jpg',
    span: '',
  },
  {
    id: 'g5',
    category: 'Malnad Cuisine',
    title: 'Steamed Banana-Leaf Breakfast',
    caption: 'Authentic pure-veg Malnad morning spreads served hot.',
    // TODO: Replace with actual Ibbani Heritage dining photo
    src: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=1200&q=80',
    span: '',
  },
  {
    id: 'g6',
    category: 'Architecture',
    title: 'Garden Cottage & Stone Pathway',
    caption: 'Quiet terracotta-roofed estate cottage framed by mossy trees and earthen planters.',
    src: '/images/ibbani-estate-cottage.jpg',
    span: 'md:col-span-2',
  },
  {
    id: 'g7',
    category: 'Malnad Cuisine',
    title: 'Single-Estate Filter Coffee',
    caption: 'Aromatic morning brew poured fresh for every guest.',
    // TODO: Replace with actual Ibbani Heritage filter coffee photo
    src: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=1200&q=80',
    span: '',
  },
  {
    id: 'g8',
    category: 'Misty Views',
    title: 'Morning Fog Over the Treetops',
    caption: 'Cool Bisagnimutt mist drifting across the estate roof at 4,600 ft.',
    src: '/images/ibbani-misty-morning.jpg',
    span: '',
  },
  {
    id: 'g9',
    category: 'Coffee Estate',
    title: 'Two-Storey Villa Under Silver Oaks',
    caption: 'Nestled seamlessly beneath century-old mossy Western Ghats canopy trees.',
    src: '/images/ibbani-villa-canopy.jpg',
    span: '',
  },
  {
    id: 'g10',
    category: 'Misty Views',
    title: 'Lantern-Lit Estate Entrance',
    caption: 'Warm hospitality welcoming guests arriving at dusk in Bisagnimutt.',
    src: '/images/ibbani-evening-entrance.jpg',
    span: '',
  },
  {
    id: 'g11',
    category: 'Architecture',
    title: 'Serene Courtyard Garden Path',
    caption: 'Sun-dappled stone walk connecting the main courtyard and garden wing.',
    src: '/images/ibbani-garden-path.jpg',
    span: '',
  },
  {
    id: 'g12',
    category: 'Malnad Cuisine',
    title: 'Crispy Dosa & Homemade Chutneys',
    caption: 'Crafted in our 100% pure-vegetarian homestay kitchen.',
    // TODO: Replace with actual Ibbani Heritage dining photo
    src: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=1200&q=80',
    span: '',
  },
]

export const TRAVEL_TIPS = [
  {
    id: 'approach',
    title: 'Approach Road',
    icon: 'Navigation',
    description:
      'Scenic mountain climb from Chikmagalur with a narrow last-mile estate stretch. Drive carefully and plan for a daytime arrival before dusk.',
  },
  {
    id: 'connectivity',
    title: 'Connectivity & Digital Detox',
    icon: 'Signal',
    description:
      'Mobile network is limited in the high hills (Airtel & BSNL work best)—making it ideal for a peaceful, unplugged digital detox.',
  },
  {
    id: 'distances',
    title: 'Key Road Distances',
    icon: 'MapPin',
    description:
      '~18 km from Chikmagalur Town • ~260 km from Bengaluru (~5–5.5 hrs) • ~170 km from Mangaluru (~4 hrs).',
  },
]
