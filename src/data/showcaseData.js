export function detectSeasonFromMonth(date = new Date()) {
  const month = date.getMonth(); // 0 = Jan ... 11 = Dec
  if (month === 10 || month === 11 || month === 0 || month === 1) {
    return 'winter';
  }
  if (month === 8 || month === 9) {
    return 'fall';
  }
  return 'clear';
}

const DAYLIGHT_SURFACES = {
  isNight: false,
  pageBg: 'bg-[#FAF7F2] text-[#1F1A17]',
  navBg: 'border-[#E5DDD0] bg-[#FAF7F2]/92 text-[#1F1A17]',
  navLink: 'text-[#574C43] hover:text-[#1F1A17]',
  bagBtn: 'border-[#D8CEBE] bg-white text-[#1F1A17] hover:border-[#B9AC99] hover:bg-[#F7F3EB]',
  sectionPrimary: 'border-[#E5DDD0] bg-[#FAF7F2]',
  sectionSecondary: 'border-[#E5DDD0] bg-[#F2ECE1]',
  cardBg: 'border-[#E5DDD0] bg-white shadow-xs',
  cardSubBg: 'border-[#EFE8DC] bg-[#FAF7F2]',
  cardMutedBg: 'border-[#DFD6C7] bg-[#F2ECE1]',
  inputBg: 'border-[#D8CEBE] bg-[#FAF7F2] text-[#1F1A17] placeholder-[#9C8E80] focus:bg-white',
  headingText: 'text-[#1F1A17]',
  bodyText: 'text-[#574C43]',
  subText: 'text-[#4A4038]',
  mutedText: 'text-[#76685C]',
  divider: 'border-[#EFE8DC]',
  pillContainer: 'border-[#DFD6C7] bg-[#F2ECE1]',
  pillInactive: 'border-transparent text-[#6B5E53] hover:text-[#1F1A17]',
  pillTabInactive: 'border-transparent text-[#6B5E53] hover:bg-white/60 hover:text-[#1F1A17]',
  pillSurfaceInactive: 'border-[#D8CEBE] bg-white text-[#574C43] hover:border-[#B9AC99] hover:text-[#1F1A17]',
  outlineBtn: 'border-[#D8CEBE] bg-[#FAF7F2] text-[#1F1A17] hover:bg-[#EFE8DC]',
  badgeSoft: 'border-[#E5DDD0] bg-[#FAF7F2] text-[#574C43]',
  drawerBg: 'border-[#E5DDD0] bg-[#FAF7F2]',
  drawerHeaderBg: 'border-[#E5DDD0] bg-white',
  mobileBarBg: 'border-[#E5DDD0] bg-[#FAF7F2]/95',
  mobileCallBtn: 'border-[#D8CEBE] bg-white text-[#1F1A17]',
  stepperWrap: 'border-[#DFD6C7] bg-[#FAF7F2]',
  stepperBtn: 'text-[#4A4038] hover:bg-[#E5DDD0]',
  footerBg: 'bg-[#1D1814] text-[#EAE2D6]',
};

export const SEASON_THEMES = {
  winter: {
    id: 'winter',
    label: 'Winter',
    tag: 'Aurora Snowfall Night (Nov–Feb)',
    heroPhoto:
      'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1800&q=80',
    isNight: true,
    pageBg: 'bg-[#070A09] text-[#F5F1EA]',
    navBg: 'border-[#25322C] bg-[#090E0C]/95 text-[#F5F1EA]',
    navLink: 'text-[#C2CBC6] hover:text-white',
    bagBtn: 'border-[#2A3932] bg-[#121A17] text-[#F5F1EA] hover:border-[#3D5248] hover:bg-[#17221E]',
    sectionPrimary: 'border-[#212D27] bg-transparent',
    sectionSecondary: 'border-[#212D27] bg-[#0B110E]/70',
    cardBg: 'border-[#26342E] bg-[#111815]/92 shadow-lg shadow-black/30',
    cardSubBg: 'border-[#24312B] bg-[#0C1210]/90',
    cardMutedBg: 'border-[#25332D] bg-[#141D19]/92',
    inputBg: 'border-[#2B3B34] bg-[#0A0F0D] text-[#F5F1EA] placeholder-[#7B8B83] focus:bg-[#101714]',
    headingText: 'text-[#F7F4EE]',
    bodyText: 'text-[#C2CBC6]',
    subText: 'text-[#D6DDD9]',
    mutedText: 'text-[#8D9C95]',
    divider: 'border-[#222E28]',
    pillContainer: 'border-[#26342E] bg-[#111815]/90',
    pillInactive: 'border-transparent text-[#96A59D] hover:text-white',
    pillTabInactive: 'border-transparent text-[#96A59D] hover:bg-white/5 hover:text-white',
    pillSurfaceInactive: 'border-[#283630] bg-[#121916]/85 text-[#C2CBC6] hover:border-[#3D5248] hover:text-white',
    outlineBtn: 'border-[#2D3D36] bg-[#151F1B] text-[#F5F1EA] hover:bg-[#1D2A25]',
    badgeSoft: 'border-[#2B3A33] bg-[#0E1512] text-[#C2CBC6]',
    drawerBg: 'border-[#25322C] bg-[#0B100E]',
    drawerHeaderBg: 'border-[#25322C] bg-[#111815]',
    mobileBarBg: 'border-[#25322C] bg-[#0A0F0D]/92',
    mobileCallBtn: 'border-[#2A3932] bg-[#141D19] text-[#F5F1EA]',
    stepperWrap: 'border-[#2B3A34] bg-[#0C1210]',
    stepperBtn: 'text-[#D6DDD9] hover:bg-[#1E2A25]',
    footerBg: 'bg-[#070B09]/85 text-[#EAE2D6] border-t border-[#212D27]',
    accentText: 'text-[#7ED4AD]',
    accentTextLight: 'text-[#8FE3BC]',
    accentBg: 'bg-[#B85A3A]',
    accentBgHover: 'hover:bg-[#A04B2E]',
    accentBgSoft: 'bg-[#7ED4AD]/12',
    accentBorder: 'border-[#7ED4AD]/35',
    accentRing: 'focus:ring-[#7ED4AD]/25 focus:border-[#7ED4AD]',
    accentBadge: 'bg-[#7ED4AD]/12 text-[#9FE6C5] border-[#7ED4AD]/28',
    accentButton: 'bg-[#B85A3A] text-white hover:bg-[#A04B2E] shadow-lg shadow-black/35',
    pillActive: 'bg-[#B85A3A] text-white border-[#B85A3A] shadow-sm',
    heroPillActive: 'bg-[#F5F1EA] text-[#16120F] border-[#F5F1EA]',
    dotColor: 'bg-[#7ED4AD]',
  },
  fall: {
    ...DAYLIGHT_SURFACES,
    id: 'fall',
    label: 'Fall',
    tag: 'Autumn Orchard Season (Sep–Oct)',
    heroPhoto:
      'https://images.unsplash.com/photo-1507041957456-9c397ce39c97?auto=format&fit=crop&w=1800&q=80',
    accentText: 'text-[#B35428]',
    accentTextLight: 'text-[#F3B38A]',
    accentBg: 'bg-[#B35428]',
    accentBgHover: 'hover:bg-[#96441E]',
    accentBgSoft: 'bg-[#B35428]/10',
    accentBorder: 'border-[#B35428]/35',
    accentRing: 'focus:ring-[#B35428]/25 focus:border-[#B35428]',
    accentBadge: 'bg-[#B35428]/10 text-[#96441E] border-[#B35428]/25',
    accentButton: 'bg-[#B35428] text-white hover:bg-[#96441E] shadow-md shadow-[#B35428]/20',
    pillActive: 'bg-[#B35428] text-white border-[#B35428] shadow-sm',
    heroPillActive: 'bg-[#FAF7F2] text-[#1F1A17] border-[#FAF7F2]',
    dotColor: 'bg-[#D97A4A]',
  },
  clear: {
    ...DAYLIGHT_SURFACES,
    id: 'clear',
    label: 'Clear',
    tag: 'Mountain Summer (Mar–Aug)',
    heroPhoto:
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1800&q=80',
    accentText: 'text-[#3F5E45]',
    accentTextLight: 'text-[#B5D1B9]',
    accentBg: 'bg-[#3F5E45]',
    accentBgHover: 'hover:bg-[#314B36]',
    accentBgSoft: 'bg-[#3F5E45]/10',
    accentBorder: 'border-[#3F5E45]/35',
    accentRing: 'focus:ring-[#3F5E45]/25 focus:border-[#3F5E45]',
    accentBadge: 'bg-[#3F5E45]/10 text-[#314B36] border-[#3F5E45]/25',
    accentButton: 'bg-[#3F5E45] text-white hover:bg-[#314B36] shadow-md shadow-[#3F5E45]/20',
    pillActive: 'bg-[#3F5E45] text-white border-[#3F5E45] shadow-sm',
    heroPillActive: 'bg-[#FAF7F2] text-[#1F1A17] border-[#FAF7F2]',
    dotColor: 'bg-[#5A8062]',
  },
};

export const EXPERIENCE_TABS = {
  all: {
    id: 'all',
    label: 'All Experiences',
    eyebrow: 'Manali • Shimla • Dharamshala',
    headline: 'Slow mornings, wood-fired dinners, and cedar-scented stays in the Himalayas.',
    subheadline:
      'Welcome to Cedar & Hearth — a neighborhood mountain kitchen, heritage boutique stay, and cedar sauna studio built for travelers and locals across Himachal.',
    primaryCta: { label: 'Book a Table or Stay', target: '#booking', bookingTab: 'table' },
    secondaryCta: { label: 'Order Fresh Food', target: '#ordering' },
    hours: 'Open Daily • 7:00 AM – 10:30 PM',
    highlights: [
      { title: 'Fireside Kitchen', detail: 'Wood-fired sourdough, Siddu platters & estate espresso' },
      { title: 'Deodar Cottages', detail: 'Warm attic suites with orchard & valley balconies' },
      { title: 'Strength & Sauna', detail: 'Altitude gym, morning yoga & hot cedar dry sauna' },
    ],
  },
  restaurant: {
    id: 'restaurant',
    label: 'Cafe & Kitchen',
    eyebrow: 'Cedar Hearth Kitchen • Old Manali',
    headline: 'Hand-stretched Pahadi pizzas, warm Siddu, and spiced Kinnaur apple lattes.',
    subheadline:
      'Our courtyard kitchen bakes from scratch every morning using local walnut, wild lingri, Tirthan trout, and freshly roasted single-estate coffee.',
    primaryCta: { label: 'Reserve a Courtyard Table', target: '#booking', bookingTab: 'table' },
    secondaryCta: { label: 'Browse Delivery Menu', target: '#ordering' },
    hours: 'Kitchen Open • 7:30 AM – 10:30 PM',
    highlights: [
      { title: '48-Hour Sourdough', detail: 'Blistered in our oak-fired stone oven' },
      { title: '15–20 Min Pickup', detail: 'Order online and pick up piping hot at the bar' },
      { title: '150 Mbps Fiber Patio', detail: 'Sunlit cedar booths for remote workdays' },
    ],
  },
  hotel: {
    id: 'hotel',
    label: 'Boutique Stays',
    eyebrow: 'Deodar Ridge Cottages • Manali & Shimla',
    headline: 'Wake up to mist rolling over apple orchards from handcrafted pine suites.',
    subheadline:
      'Intimate timber-and-stone cottages with heated floors, copper soaking tubs, fireplace lounges, and homemade Himachali breakfast served on your balcony.',
    primaryCta: { label: 'Check Room Availability', target: '#booking', bookingTab: 'room' },
    secondaryCta: { label: 'Join Explorer Stay Club', target: '#memberships' },
    hours: 'Check-in 2:00 PM • Checkout 11:00 AM',
    highlights: [
      { title: 'Direct Guest Perks', detail: 'Complimentary morning coffee & late checkout' },
      { title: 'Heated Timber Suites', detail: 'Feather duvets, bukhari stoves & valley views' },
      { title: 'Curated Day Trails', detail: 'Guided cedar forest walks & river picnics' },
    ],
  },
  gym: {
    id: 'gym',
    label: 'Gym & Sauna',
    eyebrow: 'Altitude Wellness Studio • Dharamshala & Manali',
    headline: 'Train with mountain views, then unwind in our hot cedar sauna and cold plunge.',
    subheadline:
      'Thoughtfully equipped strength floor, sunlit yoga shala, recovery lounge, and protein kitchen—open to drop-in travelers and monthly club members.',
    primaryCta: { label: 'Book a Trial Session', target: '#booking', bookingTab: 'gym' },
    secondaryCta: { label: 'View Monthly Passes', target: '#memberships' },
    hours: 'Studio Open • 6:00 AM – 9:30 PM',
    highlights: [
      { title: 'Cedar Sauna & Plunge', detail: 'Contrast recovery sessions open all day' },
      { title: 'Small-Group Classes', detail: 'Sunrise Hatha, mobility & strength coaching' },
      { title: 'Post-Workout Cafe', detail: 'High-protein oats & buckwheat bowls on site' },
    ],
  },
};

export const BOOKING_MODES = {
  table: {
    id: 'table',
    label: 'Table Reservation',
    venue: 'Cedar & Hearth Courtyard — Old Manali',
    countLabel: 'Party Size',
    countOptions: ['2 Guests', '4 Guests', '6 Guests', '8+ Courtyard Table'],
    slots: ['12:30 PM (Lunch)', '02:00 PM (Sun Terrace)', '07:00 PM (Fireside)', '08:30 PM (Acoustic Evening)'],
    placeholderNote: 'e.g. Corner table near the fireplace or birthday dessert',
    whatsappHeader: 'TABLE RESERVATION — CEDAR & HEARTH',
  },
  room: {
    id: 'room',
    label: 'Boutique Room Stay',
    venue: 'Deodar Ridge Cottages — Manali & Mashobra',
    countLabel: 'Suite & Guests',
    countOptions: ['1 Attic Pine Suite (2 Guests)', '1 Orchard Balcony Room (2 Guests)', '2 Connecting Cottages (4 Guests)', 'Private Family Chalet (6–8 Guests)'],
    slots: ['12:00 PM (Early Check-in)', '02:00 PM (Standard Check-in)', '05:00 PM (Evening Arrival)'],
    placeholderNote: 'e.g. Valley-facing balcony, heated room or Volvo pickup',
    whatsappHeader: 'ROOM STAY REQUEST — CEDAR & HEARTH',
  },
  gym: {
    id: 'gym',
    label: 'Gym & Sauna Trial',
    venue: 'Altitude Studio & Sauna — McLeodganj & Manali',
    countLabel: 'Session Choice',
    countOptions: ['Open Gym + Cedar Sauna', 'Hot Sauna & Cold Plunge (60 min)', 'Sunrise Hatha Yoga Class', 'Partner Day Pass (2 Guests)'],
    slots: ['07:00 AM (Morning Flow)', '10:30 AM (Strength Floor)', '05:00 PM (Mobility + Strength)', '07:00 PM (Evening Sauna)'],
    placeholderNote: 'e.g. First time visiting, need towel & locker service',
    whatsappHeader: 'GYM & SAUNA BOOKING — CEDAR & HEARTH',
  },
};

export const MENU_CATEGORIES = ['All', 'Himachali Classics', 'Wood-Fired & Cafe', 'Wellness Bowls'];

export const MENU_ITEMS = [
  {
    id: 'siddu-platter',
    name: 'Himachali Siddu Platter',
    category: 'Himachali Classics',
    price: 380,
    tag: 'House Favorite',
    diet: 'Veg',
    prepTime: '18 mins',
    calories: '540 kcal',
    description:
      'Warm steamed sourdough buns stuffed with crushed walnuts and poppy seeds, served with pure mountain ghee and roasted tomato-mint chutney.',
    image:
      'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'pahadi-pizza',
    name: 'Wood-Fired Pahadi Pizza',
    category: 'Wood-Fired & Cafe',
    price: 540,
    tag: 'Oak Oven',
    diet: 'Veg',
    prepTime: '20 mins',
    calories: '720 kcal',
    description:
      '48-hour fermented crust blistered in oak fire, topped with artisanal mozzarella, wild mountain greens, charred shallots, and confit garlic.',
    image:
      'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'kinnaur-latte',
    name: 'Spiced Kinnaur Apple Latte',
    category: 'Wood-Fired & Cafe',
    price: 260,
    tag: 'Seasonal Brew',
    diet: 'Veg',
    prepTime: '6 mins',
    calories: '210 kcal',
    description:
      'Double-shot estate espresso poured over slow-simmered Kinnaur apple butter, warm cinnamon, star anise, and steamed oat milk.',
    image:
      'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'mountain-oats',
    name: 'High-Protein Mountain Oats Bowl',
    category: 'Wellness Bowls',
    price: 340,
    tag: '32g Protein',
    diet: 'Veg',
    prepTime: '10 mins',
    calories: '460 kcal',
    description:
      'Toasted rolled oats and almond protein whipped with roasted Kullu walnuts, caramelized figs, chia seeds, and raw forest honey.',
    image:
      'https://images.unsplash.com/photo-1517673132405-a56a62b18caf?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'trout-skillet',
    name: 'Tirthan River Herb Trout',
    category: 'Himachali Classics',
    price: 680,
    tag: 'Local Catch',
    diet: 'High-Protein',
    prepTime: '22 mins',
    calories: '490 kcal',
    description:
      'Pan-seared rainbow trout from Tirthan valley finished with lemon-thyme brown butter, smashed baby potatoes, and crisp snow peas.',
    image:
      'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'matcha-granola',
    name: 'Himalayan Buckwheat Recovery Bowl',
    category: 'Wellness Bowls',
    price: 390,
    tag: 'Post-Sauna',
    diet: 'Vegan',
    prepTime: '12 mins',
    calories: '430 kcal',
    description:
      'Toasted kuttu (buckwheat) crunch, cultured coconut yogurt, fresh pomegranate, pumpkin seeds, and cold-pressed seabuckthorn drizzle.',
    image:
      'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=80',
  },
];

export const MEMBERSHIP_PLANS = [
  {
    id: 'coffee-cowork',
    name: 'Daily Coffee & Co-Work Pass',
    category: 'Cafe & Study Lounge',
    monthlyPrice: 2499,
    annualMonthlyPrice: 1874,
    popular: false,
    badge: 'Remote Worker Favorite',
    passCode: 'CH-BREW-409',
    perks: [
      'One handcrafted espresso or Kinnaur Apple Latte every day',
      'Reserved 150 Mbps fiber desk with power & fireplace seating',
      '15% member privilege on all kitchen & bakery dishes',
      'Two complimentary friend day-passes every month',
    ],
    note: 'Pause anytime when you travel • Works across Manali & Dharamshala',
  },
  {
    id: 'fitness-sauna',
    name: 'All-Access Fitness & Sauna',
    category: 'Gym & Recovery Club',
    monthlyPrice: 3499,
    annualMonthlyPrice: 2624,
    popular: true,
    badge: 'Most Popular',
    passCode: 'CH-SAUNA-812',
    perks: [
      'Unlimited access to strength floor, turf & daily yoga classes',
      'Unlimited hot cedar dry sauna & cold-plunge recovery',
      'Monthly body-composition check-in with our head coach',
      '10% off High-Protein Bowls & shakes at the cafe bar',
    ],
    note: 'Instant QR check-in at reception • Flexible monthly UPI AutoPay',
  },
  {
    id: 'explorer-stay',
    name: 'Himachal Explorer Stay Club',
    category: 'Boutique Stays & Retreats',
    monthlyPrice: 5999,
    annualMonthlyPrice: 4499,
    popular: false,
    badge: 'All-3-Towns VIP',
    passCode: 'CH-STAY-991',
    perks: [
      'Two complimentary boutique cottage nights every quarter',
      'Priority suite upgrades in Manali, Shimla & Dharamshala',
      'Guaranteed 11 AM early check-in & 2 PM late checkout',
      'Complimentary fireside dinner for two on every stay',
    ],
    note: 'Unused nights roll over 90 days • Shareable with family & friends',
  },
];

export const BRANCH_LOCATIONS = {
  manali: {
    id: 'manali',
    name: 'Old Manali',
    fullTitle: 'Cedar & Hearth Flagship — Old Manali',
    address: 'Apple Orchard Lane, Near Manu Temple Road, Old Manali, HP 175131',
    hours: '7:00 AM – 10:30 PM Daily',
    facilities: 'Courtyard Kitchen • 8 Timber Cottages • Fiber Co-Work Lounge',
    rating: '4.9',
    reviewCount: '218 reviews',
    nearby: ['4 min walk from Manu Temple', 'Free bike & car parking on site'],
  },
  shimla: {
    id: 'shimla',
    name: 'Mashobra, Shimla',
    fullTitle: 'Deodar Ridge House — Mashobra, Shimla',
    address: 'Purani Koti Trail, Craignano Road, Mashobra, Shimla, HP 171007',
    hours: '7:30 AM – 10:00 PM Daily',
    facilities: 'Heritage Tea Room • 6 Pine Suites • Orchard Fireplace Lawn',
    rating: '4.9',
    reviewCount: '112 reviews',
    nearby: ['12 min from Lakkar Bazaar', 'Overlooks Reserve Deodar Forest'],
  },
  dharamshala: {
    id: 'dharamshala',
    name: 'Dharamkot, Dharamshala',
    fullTitle: 'Altitude Studio & Kitchen — Upper Dharamkot',
    address: 'Gallu Devi Road, Upper Dharamkot, McLeodganj, HP 176219',
    hours: '6:00 AM – 9:30 PM Daily',
    facilities: 'Strength Gym • Cedar Dry Sauna & Plunge • Recovery Cafe',
    rating: '4.8',
    reviewCount: '82 reviews',
    nearby: ['5 min walk from Dharamkot Chowk', 'Panoramic Dhauladhar views'],
  },
};

export const GOOGLE_REVIEWS = [
  {
    id: 'r1',
    author: 'Rohan Malhotra',
    origin: 'Visited Old Manali • Dining',
    rating: 5,
    date: '2 days ago',
    text: 'Stumbled across their courtyard after trekking to Jogini Falls. The wood-fired Pahadi pizza and warm Siddu platter hit the spot, and booking a bonfire table took seconds.',
  },
  {
    id: 'r2',
    author: 'Dr. Kavita Thakur',
    origin: 'Shimla Local • Coffee Pass Member',
    rating: 5,
    date: '1 week ago',
    text: 'I work from their sunlit cedar desk three mornings a week. Fast Wi-Fi, genuinely quiet warmth, and the Kinnaur apple latte is my winter ritual now.',
  },
  {
    id: 'r3',
    author: 'Vikramaditya & Meera',
    origin: 'Bengaluru Guests • Cottage Stay',
    rating: 5,
    date: '2 weeks ago',
    text: 'Booked the attic pine suite directly for three nights. Loved waking up to mist over the orchards, hot ginger tea on the balcony, and zero hassle at check-in.',
  },
];

export const INSTAGRAM_POSTS = [
  {
    id: 'ig1',
    caption: 'First snowfall coffee service on the Old Manali terrace',
    likes: '1,248',
    image:
      'https://images.unsplash.com/photo-1482192505345-5655af888cc4?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'ig2',
    caption: 'Stone-baked Pahadi sourdough straight from the oak fire',
    likes: '984',
    image:
      'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'ig3',
    caption: '7 AM cedar sauna warmth while mist drifts through the pines',
    likes: '1,412',
    image:
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'ig4',
    caption: 'Sunlit timber suites ready for weekend travelers',
    likes: '1,105',
    image:
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'ig5',
    caption: 'House-spiced Kinnaur apple butter & morning espresso',
    likes: '876',
    image:
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'ig6',
    caption: 'Late afternoon light over the Dhauladhar ridge',
    likes: '1,690',
    image:
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80',
  },
];
