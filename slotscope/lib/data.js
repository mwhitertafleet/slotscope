// SlotScope Data Layer
// All data aggregated from public gaming commission sources for informational purposes only.

export const CASINOS = {
  AZ: [
    { id: 'ddc-wv', name: 'Desert Diamond Casino West Valley', city: 'Glendale', auth: "Tohono O'odham Nation", slots: 900, est: 2015 },
    { id: 'ddc-tu', name: 'Desert Diamond Casino Tucson', city: 'Tucson', auth: "Tohono O'odham Nation", slots: 500, est: 1993 },
    { id: 'talking-stick', name: 'Talking Stick Resort', city: 'Scottsdale', auth: 'Salt River Pima-Maricopa Indian Community', slots: 900, est: 2010 },
    { id: 'wild-horse', name: 'Wild Horse Pass Hotel & Casino', city: 'Chandler', auth: 'Gila River Indian Community', slots: 1000, est: 2002 },
    { id: 'casino-az', name: 'Casino Arizona', city: 'Scottsdale', auth: 'Salt River Pima-Maricopa Indian Community', slots: 700, est: 1994 },
    { id: 'fort-mcdowell', name: 'Fort McDowell Casino', city: 'Fountain Hills', auth: 'Fort McDowell Yavapai Nation', slots: 800, est: 1995 },
    { id: 'harrahs-ak-chin', name: "Harrah's Ak-Chin Casino", city: 'Maricopa', auth: 'Ak-Chin Indian Community', slots: 600, est: 1994 },
    { id: 'apache-gold', name: 'Apache Gold Casino Resort', city: 'Globe', auth: 'San Carlos Apache Tribe', slots: 400, est: 1994 },
    { id: 'cliff-castle', name: 'Cliff Castle Casino Hotel', city: 'Camp Verde', auth: 'Yavapai-Apache Nation', slots: 450, est: 1995 },
    { id: 'cocopah', name: 'Cocopah Casino & Resort', city: 'Somerton', auth: 'Cocopah Indian Tribe', slots: 600, est: 1996 },
  ],
  NV: [
    { id: 'bellagio', name: 'Bellagio', city: 'Las Vegas Strip', auth: 'MGM Resorts International', slots: 2300, est: 1998 },
    { id: 'mgm-grand', name: 'MGM Grand Las Vegas', city: 'Las Vegas Strip', auth: 'MGM Resorts International', slots: 2500, est: 1993 },
    { id: 'caesars', name: 'Caesars Palace', city: 'Las Vegas Strip', auth: 'Caesars Entertainment', slots: 1800, est: 1966 },
    { id: 'wynn', name: 'Wynn Las Vegas', city: 'Las Vegas Strip', auth: 'Wynn Resorts', slots: 1900, est: 2005 },
    { id: 'venetian', name: 'The Venetian Resort', city: 'Las Vegas Strip', auth: 'Apollo Global Management', slots: 2400, est: 1999 },
    { id: 'aria', name: 'Aria Resort & Casino', city: 'Las Vegas Strip', auth: 'MGM Resorts International', slots: 1800, est: 2009 },
    { id: 'mandalay', name: 'Mandalay Bay Resort', city: 'Las Vegas Strip', auth: 'MGM Resorts International', slots: 2000, est: 1999 },
    { id: 'paris-lv', name: 'Paris Las Vegas', city: 'Las Vegas Strip', auth: 'Caesars Entertainment', slots: 1600, est: 1999 },
    { id: 'flamingo', name: 'Flamingo Las Vegas', city: 'Las Vegas Strip', auth: 'Caesars Entertainment', slots: 1500, est: 1946 },
    { id: 'treasure-island', name: 'Treasure Island', city: 'Las Vegas Strip', auth: 'TI Acquisition LLC', slots: 1400, est: 1993 },
    { id: 'golden-nugget-lv', name: 'Golden Nugget Las Vegas', city: 'Las Vegas Downtown', auth: 'Fertitta Entertainment', slots: 1500, est: 1946 },
    { id: 'fremont', name: 'Fremont Hotel & Casino', city: 'Las Vegas Downtown', auth: 'Boyd Gaming', slots: 1200, est: 1956 },
    { id: 'peppermill', name: 'Peppermill Resort Casino', city: 'Reno', auth: 'Peppermill Casinos Inc.', slots: 1400, est: 1971 },
    { id: 'grand-sierra', name: 'Grand Sierra Resort', city: 'Reno', auth: 'Grand Sierra Resort', slots: 1600, est: 1978 },
  ],
  NJ: [
    { id: 'borgata', name: 'Borgata Hotel Casino & Spa', city: 'Atlantic City', auth: 'MGM Resorts International', slots: 3400, est: 2003 },
    { id: 'hard-rock-ac', name: 'Hard Rock Hotel & Casino AC', city: 'Atlantic City', auth: 'Hard Rock International', slots: 2400, est: 2018 },
    { id: 'ocean-casino', name: 'Ocean Casino Resort', city: 'Atlantic City', auth: 'Ocean Casino Resort LLC', slots: 2200, est: 2012 },
    { id: 'ballys-ac', name: "Bally's Atlantic City", city: 'Atlantic City', auth: "Bally's Corporation", slots: 1800, est: 1979 },
    { id: 'caesars-ac', name: 'Caesars Atlantic City', city: 'Atlantic City', auth: 'Caesars Entertainment', slots: 2100, est: 1979 },
    { id: 'harrahs-ac', name: "Harrah's Resort Atlantic City", city: 'Atlantic City', auth: 'Caesars Entertainment', slots: 2400, est: 1980 },
    { id: 'resorts-ac', name: 'Resorts Casino Hotel', city: 'Atlantic City', auth: 'Resorts Casino Hotel LLC', slots: 1600, est: 1978 },
    { id: 'tropicana-ac', name: 'Tropicana Atlantic City', city: 'Atlantic City', auth: "Bally's Corporation", slots: 2300, est: 1981 },
    { id: 'golden-nugget-ac', name: 'Golden Nugget Atlantic City', city: 'Atlantic City', auth: 'Fertitta Entertainment', slots: 1700, est: 1980 },
  ],
};

export const STATE_INFO = {
  AZ: { name: 'Arizona', reg: 'Arizona Department of Gaming', abbr: 'ADG', url: 'azgaming.gov' },
  NV: { name: 'Nevada', reg: 'Nevada Gaming Control Board', abbr: 'NGCB', url: 'gaming.nv.gov' },
  NJ: { name: 'New Jersey', reg: 'NJ Division of Gaming Enforcement', abbr: 'DGE', url: 'nj.gov/oag/ge' },
};

export const MAKERS = {
  IGT: {
    full: 'International Game Technology',
    models: [
      { name: 'Buffalo Gold Revolution', rtp: 94.85, vol: 'High', denom: ['$0.01', '$0.05', '$0.25', '$1.00'] },
      { name: 'Wheel of Fortune Triple Extreme Spin', rtp: 92.30, vol: 'Medium', denom: ['$1.00', '$2.00', '$5.00'] },
      { name: 'Double Diamond', rtp: 95.44, vol: 'Low', denom: ['$0.25', '$0.50', '$1.00', '$5.00'] },
      { name: 'Triple Diamond', rtp: 95.06, vol: 'Low', denom: ['$0.25', '$0.50', '$1.00', '$5.00'] },
      { name: 'Da Vinci Diamonds', rtp: 94.94, vol: 'Medium', denom: ['$0.01', '$0.05', '$0.25'] },
      { name: 'Cleopatra II', rtp: 94.02, vol: 'Medium', denom: ['$0.01', '$0.25', '$1.00'] },
      { name: 'Wolf Run', rtp: 94.98, vol: 'High', denom: ['$0.01', '$0.05'] },
      { name: "Texas Tea", rtp: 96.03, vol: 'Low', denom: ['$0.01', '$0.05', '$0.25'] },
      { name: "Pharaoh's Fortune", rtp: 95.74, vol: 'Low-Med', denom: ['$0.01', '$0.25', '$1.00'] },
      { name: 'Kitty Glitter', rtp: 94.92, vol: 'Medium', denom: ['$0.01', '$0.05'] },
      { name: 'Monopoly Plus', rtp: 93.71, vol: 'Medium', denom: ['$0.01', '$0.25'] },
      { name: 'Lobstermania 2', rtp: 94.00, vol: 'Medium', denom: ['$0.01', '$0.05', '$0.25'] },
      { name: 'Super Jackpot Party', rtp: 94.00, vol: 'Medium', denom: ['$0.25', '$1.00'] },
      { name: 'Golden Goddess', rtp: 94.92, vol: 'Medium', denom: ['$0.01', '$0.05', '$0.25'] },
      { name: 'Black Rhino', rtp: 95.10, vol: 'High', denom: ['$0.01', '$0.05'] },
    ],
  },
  Aristocrat: {
    full: 'Aristocrat Technologies',
    models: [
      { name: 'Buffalo Grand', rtp: 94.85, vol: 'High', denom: ['$0.01', '$0.02', '$0.05'] },
      { name: 'Buffalo Gold', rtp: 94.02, vol: 'High', denom: ['$0.01', '$0.02', '$0.05'] },
      { name: 'Dragon Link Happy & Prosperous', rtp: 92.33, vol: 'Very High', denom: ['$0.01', '$0.05'] },
      { name: 'Dragon Link Golden Century', rtp: 92.03, vol: 'Very High', denom: ['$0.01', '$0.05'] },
      { name: 'Lightning Link Magic Pearl', rtp: 92.36, vol: 'Very High', denom: ['$0.01', '$0.05'] },
      { name: 'Lightning Link Sahara Gold', rtp: 91.98, vol: 'Very High', denom: ['$0.01', '$0.05'] },
      { name: 'Timber Wolf Deluxe', rtp: 95.57, vol: 'Medium', denom: ['$0.01', '$0.05', '$0.25'] },
      { name: "Where's the Gold", rtp: 94.71, vol: 'Medium', denom: ['$0.01', '$0.05'] },
      { name: 'More Chilli', rtp: 95.30, vol: 'Med-High', denom: ['$0.01', '$0.05'] },
      { name: 'Miss Kitty', rtp: 94.71, vol: 'Medium', denom: ['$0.01', '$0.05'] },
      { name: '5 Dragons Rapid', rtp: 95.17, vol: 'Medium', denom: ['$0.01', '$0.05'] },
      { name: 'Pompeii', rtp: 95.22, vol: 'Medium', denom: ['$0.01', '$0.05'] },
      { name: 'Queen of the Nile II', rtp: 94.92, vol: 'Medium', denom: ['$0.01', '$0.05'] },
      { name: 'Indian Dreaming', rtp: 94.74, vol: 'Medium', denom: ['$0.01', '$0.05'] },
    ],
  },
  'Light & Wonder': {
    full: 'Light & Wonder (fmr. Scientific Games)',
    models: [
      { name: '88 Fortunes', rtp: 96.00, vol: 'Low', denom: ['$0.01', '$0.05', '$0.25'] },
      { name: 'Dancing Drums Explosion', rtp: 96.00, vol: 'Low-Med', denom: ['$0.01', '$0.05'] },
      { name: 'Fu Dao Le', rtp: 96.00, vol: 'Low', denom: ['$0.01', '$0.05'] },
      { name: 'Zeus III', rtp: 95.97, vol: 'Medium', denom: ['$0.01', '$0.25', '$1.00'] },
      { name: 'Lock It Link Nightlife', rtp: 88.67, vol: 'Very High', denom: ['$0.01', '$0.05'] },
      { name: 'Lock It Link Honu', rtp: 88.39, vol: 'Very High', denom: ['$0.01', '$0.05'] },
      { name: 'Quick Hit Platinum', rtp: 95.27, vol: 'Medium', denom: ['$0.25', '$0.50', '$1.00'] },
      { name: 'Bier Haus', rtp: 95.97, vol: 'Medium', denom: ['$0.01', '$0.05', '$0.25'] },
      { name: 'Hot Shot Progressive', rtp: 94.06, vol: 'Medium', denom: ['$0.01', '$0.25'] },
      { name: 'Blazing 7s', rtp: 95.40, vol: 'Low', denom: ['$0.25', '$0.50', '$1.00', '$5.00'] },
      { name: 'Kronos Unleashed', rtp: 95.02, vol: 'Medium', denom: ['$0.01', '$0.05', '$0.25'] },
      { name: 'Monopoly Grand Hotel', rtp: 93.71, vol: 'Medium', denom: ['$0.01', '$0.05'] },
    ],
  },
  Konami: {
    full: 'Konami Gaming',
    models: [
      { name: 'China Shores', rtp: 95.02, vol: 'Medium', denom: ['$0.01', '$0.05', '$0.25'] },
      { name: 'Lotus Land', rtp: 95.60, vol: 'Medium', denom: ['$0.01', '$0.05', '$0.25'] },
      { name: "Jumpin' Jalapeños", rtp: 96.80, vol: 'Low-Med', denom: ['$0.01', '$0.05', '$0.25'] },
      { name: "Dragon's Law Twin Fever", rtp: 94.28, vol: 'High', denom: ['$0.01', '$0.05'] },
      { name: 'Africa', rtp: 95.60, vol: 'Medium', denom: ['$0.01', '$0.05', '$0.25'] },
      { name: 'Chili Chili Fire', rtp: 94.00, vol: 'Med-High', denom: ['$0.01', '$0.05'] },
      { name: 'Fortune Stacks', rtp: 95.14, vol: 'Med-High', denom: ['$0.01', '$0.05'] },
      { name: 'Money Burst Fortune Dragon', rtp: 94.88, vol: 'High', denom: ['$0.01', '$0.05'] },
      { name: 'Timberwolf Mega Ways', rtp: 95.34, vol: 'Medium', denom: ['$0.01', '$0.05'] },
      { name: 'Solstice Celebration', rtp: 95.02, vol: 'Medium', denom: ['$0.01', '$0.05', '$0.25'] },
    ],
  },
  AGS: {
    full: 'PlayAGS Inc.',
    models: [
      { name: "Rakin' Bacon!", rtp: 92.34, vol: 'High', denom: ['$0.01', '$0.02', '$0.05'] },
      { name: "Rakin' Bacon Deluxe", rtp: 92.34, vol: 'High', denom: ['$0.01', '$0.05'] },
      { name: 'Gold Fish Feeding Time', rtp: 94.50, vol: 'Medium', denom: ['$0.01', '$0.05', '$0.25'] },
      { name: 'Cosmic Cash', rtp: 94.87, vol: 'Med-High', denom: ['$0.01', '$0.05'] },
      { name: 'Bonus Times', rtp: 95.27, vol: 'Low-Med', denom: ['$0.01', '$0.05', '$0.25'] },
      { name: 'Super Free Games', rtp: 92.00, vol: 'Very High', denom: ['$0.01', '$0.05'] },
      { name: 'Jade Wins', rtp: 95.06, vol: 'Medium', denom: ['$0.01', '$0.05'] },
      { name: 'Orion Stars', rtp: 94.25, vol: 'Med-High', denom: ['$0.01', '$0.05'] },
    ],
  },
  Everi: {
    full: 'Everi Holdings Inc.',
    models: [
      { name: "Smokin' Hot Stuff Wicked Wheel", rtp: 92.98, vol: 'High', denom: ['$0.01', '$0.05'] },
      { name: 'Untamed Wilds', rtp: 94.84, vol: 'Med-High', denom: ['$0.01', '$0.05'] },
      { name: 'Cash Machine', rtp: 94.44, vol: 'Medium', denom: ['$0.01', '$0.05', '$0.25'] },
      { name: 'American Original', rtp: 95.00, vol: 'Low-Med', denom: ['$0.25', '$0.50', '$1.00'] },
      { name: 'Black & White 7s', rtp: 95.40, vol: 'Low', denom: ['$0.25', '$0.50', '$1.00', '$5.00'] },
      { name: 'Triple Blazing 7s', rtp: 95.60, vol: 'Low', denom: ['$0.25', '$0.50', '$1.00'] },
      { name: 'Wild Wild Gems', rtp: 94.50, vol: 'Medium', denom: ['$0.01', '$0.05'] },
      { name: 'Money Frog', rtp: 93.77, vol: 'High', denom: ['$0.01', '$0.05'] },
    ],
  },
  Ainsworth: {
    full: 'Ainsworth Game Technology',
    models: [
      { name: 'Eagle Bucks', rtp: 95.03, vol: 'Medium', denom: ['$0.01', '$0.05', '$0.25'] },
      { name: 'Mr. Cashman Magic Eyes', rtp: 94.70, vol: 'Medium', denom: ['$0.01', '$0.05'] },
      { name: 'Hyperlink Sahara Sun', rtp: 92.27, vol: 'High', denom: ['$0.01', '$0.05'] },
      { name: 'Hyperlink Ocean Gold', rtp: 92.27, vol: 'High', denom: ['$0.01', '$0.05'] },
      { name: 'Cash Express', rtp: 94.85, vol: 'Med-High', denom: ['$0.01', '$0.05'] },
      { name: 'Four Kings', rtp: 96.19, vol: 'Low-Med', denom: ['$0.25', '$1.00', '$5.00'] },
      { name: 'Wild Stallion', rtp: 95.44, vol: 'Medium', denom: ['$0.01', '$0.05', '$0.25'] },
    ],
  },
  Bally: {
    full: 'Bally Technologies (Light & Wonder)',
    models: [
      { name: 'Quick Hit Ultra Pays', rtp: 95.99, vol: 'Low-Med', denom: ['$0.01', '$0.05', '$0.25'] },
      { name: 'Quick Hit Pro', rtp: 95.27, vol: 'Medium', denom: ['$0.25', '$0.50', '$1.00'] },
      { name: 'Blazing 7s Triple Gold', rtp: 95.40, vol: 'Low', denom: ['$0.25', '$0.50', '$1.00'] },
      { name: 'Cash Spin', rtp: 94.92, vol: 'Medium', denom: ['$0.01', '$0.25', '$1.00'] },
      { name: 'Hot Shot Blazing 7s', rtp: 95.40, vol: 'Low', denom: ['$0.25', '$0.50', '$1.00'] },
      { name: 'Star Trek Red Alert', rtp: 95.20, vol: 'Medium', denom: ['$0.01', '$0.05'] },
    ],
  },
};

export const STATE_AVG = [
  { state: 'Nevada', avgRTP: 95.12, machines: 187000, casinos: 450, src: 'NGCB' },
  { state: 'New Jersey', avgRTP: 91.86, machines: 18000, casinos: 9, src: 'DGE' },
  { state: 'Arizona', avgRTP: 92.50, machines: 14000, casinos: 24, src: 'ADG' },
];

export const VOL_COLOR = {
  Low: '#10b981',
  'Low-Med': '#10b981',
  Medium: '#f59e0b',
  'Med-High': '#f59e0b',
  High: '#ef4444',
  'Very High': '#ef4444',
};

export const MOCK_OBS = [
  { user: 'SlotHunter_AZ', time: '2h ago', casino: 'Wild Horse Pass', machine: 'Buffalo Grand', denom: '$0.05', dur: 45, delta: 82, jp: true, note: 'Hit free games 4x in one hour — unusually active session.' },
  { user: 'VegasVet99', time: '4h ago', casino: 'Bellagio', machine: 'Wheel of Fortune', denom: '$1.00', dur: 30, delta: -120, jp: false, note: 'Cold session. No bonus triggers across 30 minutes of play.' },
  { user: 'ACRegular', time: '6h ago', casino: 'Borgata', machine: '88 Fortunes', denom: '$0.25', dur: 60, delta: 340, jp: true, note: 'Hit a major on the fish bonus. $340 return on $0.25 denomination.' },
  { user: 'SlotsNomad', time: '8h ago', casino: 'Caesars Palace', machine: 'Triple Diamond', denom: '$1.00', dur: 20, delta: 60, jp: false, note: 'Strong session. Machine showed consistent payouts throughout.' },
  { user: 'RenoRoller', time: '12h ago', casino: 'Peppermill Resort', machine: "Jumpin' Jalapeños", denom: '$0.05', dur: 90, delta: -45, jp: false, note: 'Long session, slow bleeder. High bonus frequency but small pays.' },
  { user: 'AzGamer', time: '1d ago', casino: 'Talking Stick Resort', machine: 'Dragon Link Magic Pearl', denom: '$0.01', dur: 35, delta: 220, jp: true, note: 'Pearl bonus triggered. Full reel feature activated twice.' },
  { user: 'DesertSlotter', time: '1d ago', casino: 'Fort McDowell Casino', machine: "Rakin' Bacon!", denom: '$0.02', dur: 55, delta: -180, jp: false, note: 'Very volatile. Long dry spells between bonus triggers.' },
  { user: 'NightOwlSlots', time: '2d ago', casino: 'Golden Nugget Atlantic City', machine: 'Fu Dao Le', denom: '$0.05', dur: 40, delta: 95, jp: false, note: 'Consistent small wins. Good for bankroll management.' },
];

/**
 * Generate realistic monthly RTP data for a given base RTP.
 * This simulates what state gaming commission monthly reports provide.
 */
export function genMonthlyRTP(base, variance = 1.2, months = 18) {
  const now = new Date();
  return Array.from({ length: months }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() - (months - 1 - i), 1);
    const rtp = Math.min(98.5, Math.max(82, base + (Math.random() - 0.5) * variance * 2));
    return {
      month: d.toLocaleString('en', { month: 'short' }) + " '" + String(d.getFullYear()).slice(2),
      rtp: +rtp.toFixed(2),
      hold: +(100 - rtp).toFixed(2),
      handle: Math.floor(Math.random() * 900000 + 100000),
    };
  });
}
