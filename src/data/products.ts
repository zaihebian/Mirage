export type Category =
  | "yachts"
  | "aircraft"
  | "property"
  | "cars"
  | "jewelry"
  | "watches"
  | "fashion";

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: Category;
  price: number; // USD
  description: string;
  specs: { label: string; value: string }[];
  image: string;
}

export const CATEGORIES: { id: Category; label: string }[] = [
  { id: "yachts", label: "Yachts" },
  { id: "aircraft", label: "Private Aircraft" },
  { id: "property", label: "Property" },
  { id: "cars", label: "Cars" },
  { id: "jewelry", label: "Jewelry" },
  { id: "watches", label: "Watches" },
  { id: "fashion", label: "Fashion" },
];

export const CATEGORY_LABELS = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c.label])
) as Record<Category, string>;

export const PRODUCTS: Product[] = [
  // ── Yachts ──────────────────────────────────────────────
  {
    id: "lurssen-aurora",
    name: "141m Custom Superyacht \u201CAurora\u201D",
    brand: "L\u00FCrssen",
    category: "yachts",
    price: 480_000_000,
    description:
      "A 141-metre flagship built to a single client's brief: two helipads, an underwater observation lounge, and a private hospital deck. Delivered with a full crew of 54.",
    specs: [
      { label: "Length", value: "141 m" },
      { label: "Guests", value: "24 in 12 staterooms" },
      { label: "Crew", value: "54" },
      { label: "Range", value: "8,000 nm" },
      { label: "Extras", value: "Two helipads, submarine bay" },
    ],
    image: "/products/lurssen-aurora.png",
  },
  {
    id: "feadship-solace",
    name: "110m Custom \u201CSolace\u201D",
    brand: "Feadship",
    category: "yachts",
    price: 275_000_000,
    description:
      "Hand-built in the Netherlands over four years. A glass-walled owner's deck, a 12-metre pool that converts to a dance floor, and a wine cellar certified for 3,000 bottles.",
    specs: [
      { label: "Length", value: "110 m" },
      { label: "Guests", value: "18" },
      { label: "Top speed", value: "19 kn" },
      { label: "Pool", value: "12 m, convertible" },
      { label: "Build time", value: "4 years" },
    ],
    image: "/products/feadship-solace.png",
  },
  {
    id: "oceanco-dawnbreak",
    name: "90m \u201CDawnbreak\u201D",
    brand: "Oceanco",
    category: "yachts",
    price: 195_000_000,
    description:
      "A 90-metre hybrid-propulsion yacht with a full-beam beach club and fold-out sea terraces. Silent running mode for anchoring in protected coves.",
    specs: [
      { label: "Length", value: "90 m" },
      { label: "Propulsion", value: "Diesel-electric hybrid" },
      { label: "Guests", value: "16" },
      { label: "Beach club", value: "Full beam, 3 terraces" },
      { label: "Range", value: "6,500 nm" },
    ],
    image: "/products/oceanco-dawnbreak.png",
  },
  {
    id: "benetti-oasis",
    name: "Oasis 40M",
    brand: "Benetti",
    category: "yachts",
    price: 28_500_000,
    description:
      "The yacht that redefined the aft deck: an infinity pool flanked by fold-down wings that put you at the waterline. Five cabins, Italian joinery throughout.",
    specs: [
      { label: "Length", value: "40.8 m" },
      { label: "Cabins", value: "5" },
      { label: "Pool", value: "Infinity, aft deck" },
      { label: "Hull", value: "Displacement, steel" },
      { label: "Crew", value: "7" },
    ],
    image: "/products/benetti-oasis.png",
  },
  {
    id: "riva-bellissima",
    name: "130 Bellissima",
    brand: "Riva",
    category: "yachts",
    price: 19_800_000,
    description:
      "Riva's largest flybridge, finished in the house's signature lacquered mahogany tones. A 30-knot cruiser that looks correct in Portofino and Monaco alike.",
    specs: [
      { label: "Length", value: "39.6 m" },
      { label: "Top speed", value: "30 kn" },
      { label: "Cabins", value: "5" },
      { label: "Engines", value: "Twin MTU 16V" },
      { label: "Finish", value: "Lacquered mahogany detailing" },
    ],
    image: "/products/riva-bellissima.png",
  },

  // ── Private Aircraft ────────────────────────────────────
  {
    id: "airbus-acj350",
    name: "ACJ350 XWB VIP",
    brand: "Airbus",
    category: "aircraft",
    price: 366_000_000,
    description:
      "A widebody airliner converted into a flying residence: master suite with rain shower, boardroom for sixteen, and range to connect any two cities on Earth nonstop.",
    specs: [
      { label: "Range", value: "11,100 nm" },
      { label: "Cabin area", value: "270 m\u00B2" },
      { label: "Passengers", value: "25 VIP" },
      { label: "Crew rest", value: "Dedicated quarters" },
      { label: "Completion", value: "Custom VIP interior" },
    ],
    image: "/products/airbus-acj350.png",
  },
  {
    id: "boeing-bbj787",
    name: "BBJ 787-9 Dreamliner",
    brand: "Boeing Business Jets",
    category: "aircraft",
    price: 325_000_000,
    description:
      "The Dreamliner as a private home: lower cabin altitude, a full dining room, and a completion interior measured in years, not months.",
    specs: [
      { label: "Range", value: "9,485 nm" },
      { label: "Cabin altitude", value: "6,000 ft equivalent" },
      { label: "Cabin area", value: "222 m\u00B2" },
      { label: "Passengers", value: "25 VIP" },
      { label: "Cruise", value: "Mach 0.85" },
    ],
    image: "/products/boeing-bbj787.png",
  },
  {
    id: "gulfstream-g800",
    name: "G800",
    brand: "Gulfstream",
    category: "aircraft",
    price: 81_500_000,
    description:
      "The longest-range purpose-built business jet in the world. Four living areas, 100% fresh air replenished every two minutes, and New York to Sydney in one leg.",
    specs: [
      { label: "Range", value: "8,200 nm" },
      { label: "Top speed", value: "Mach 0.935" },
      { label: "Passengers", value: "19" },
      { label: "Living areas", value: "4" },
      { label: "Ceiling", value: "51,000 ft" },
    ],
    image: "/products/gulfstream-g800.png",
  },
  {
    id: "bombardier-global8000",
    name: "Global 8000",
    brand: "Bombardier",
    category: "aircraft",
    price: 78_000_000,
    description:
      "The fastest civil aircraft since Concorde, with a principal suite, en-suite shower, and Bombardier's Smooth Fl\u00EBx wing for the calmest ride in the sky.",
    specs: [
      { label: "Range", value: "8,000 nm" },
      { label: "Top speed", value: "Mach 0.94" },
      { label: "Passengers", value: "19" },
      { label: "Suites", value: "Principal suite with shower" },
      { label: "Cabin zones", value: "4" },
    ],
    image: "/products/bombardier-global8000.png",
  },
  {
    id: "dassault-falcon10x",
    name: "Falcon 10X",
    brand: "Dassault",
    category: "aircraft",
    price: 75_000_000,
    description:
      "Fighter-jet DNA in the largest cabin cross-section of any purpose-built business jet. Fly-by-wire from the company that builds the Rafale.",
    specs: [
      { label: "Range", value: "7,500 nm" },
      { label: "Cabin width", value: "2.77 m, widest in class" },
      { label: "Top speed", value: "Mach 0.925" },
      { label: "Flight deck", value: "Digital fly-by-wire" },
      { label: "Passengers", value: "19" },
    ],
    image: "/products/dassault-falcon10x.png",
  },

  // ── Property ────────────────────────────────────────────
  {
    id: "central-park-penthouse",
    name: "Penthouse, Central Park Tower",
    brand: "Extell Development",
    category: "property",
    price: 250_000_000,
    description:
      "Seven floors at the top of the tallest residential building on Earth. A private ballroom at 1,400 feet and Central Park laid out beneath every window.",
    specs: [
      { label: "Interior", value: "1,600 m\u00B2 over 7 floors" },
      { label: "Elevation", value: "Up to 447 m" },
      { label: "Bedrooms", value: "7" },
      { label: "Ballroom", value: "Private, 112th floor" },
      { label: "Views", value: "360\u00B0, Central Park" },
    ],
    image: "/products/central-park-penthouse.png",
  },
  {
    id: "cap-ferrat-estate",
    name: "Belle \u00C9poque Estate, Cap Ferrat",
    brand: "Savills Private Office",
    category: "property",
    price: 210_000_000,
    description:
      "Fourteen hectares of gardens on the C\u00F4te d'Azur's most guarded peninsula. A landmark villa held by the same family for three generations, now offered discreetly.",
    specs: [
      { label: "Grounds", value: "14 ha of gardens" },
      { label: "Villa", value: "1,800 m\u00B2, Belle \u00C9poque" },
      { label: "Bedrooms", value: "14" },
      { label: "Waterfront", value: "Private sea access" },
      { label: "Staff", value: "Separate staff residences" },
    ],
    image: "/products/cap-ferrat-estate.png",
  },
  {
    id: "belgravia-townhouse",
    name: "Grand Townhouse, Belgravia",
    brand: "Knight Frank Private Office",
    category: "property",
    price: 95_000_000,
    description:
      "A white stucco terrace on one of London's finest garden squares, rebuilt behind its listed fa\u00E7ade with a pool, cinema, and mews house across the cobbles.",
    specs: [
      { label: "Interior", value: "1,200 m\u00B2" },
      { label: "Bedrooms", value: "8" },
      { label: "Leisure", value: "Pool, spa, cinema" },
      { label: "Mews", value: "Separate 3-bed mews house" },
      { label: "Tenure", value: "Freehold" },
    ],
    image: "/products/belgravia-townhouse.png",
  },
  {
    id: "malibu-cliffside",
    name: "Cliffside Estate, Malibu",
    brand: "Sotheby's International Realty",
    category: "property",
    price: 68_000_000,
    description:
      "Steel, glass, and 60 metres of private bluff above the Pacific. An infinity edge that reads as one line with the horizon, and a funicular down to the sand.",
    specs: [
      { label: "Interior", value: "1,050 m\u00B2" },
      { label: "Ocean frontage", value: "60 m of bluff" },
      { label: "Bedrooms", value: "6" },
      { label: "Pool", value: "30 m infinity edge" },
      { label: "Beach access", value: "Private funicular" },
    ],
    image: "/products/malibu-cliffside.png",
  },
  {
    id: "exuma-island",
    name: "Private Island, Exuma Cays",
    brand: "Christie's International Real Estate",
    category: "property",
    price: 45_000_000,
    description:
      "280 acres of your own Bahamas: three beaches, a deep-water dock, an airstrip, and a main residence positioned for sunset. Sold with all permits in place.",
    specs: [
      { label: "Area", value: "280 acres" },
      { label: "Beaches", value: "3 private" },
      { label: "Airstrip", value: "760 m, private" },
      { label: "Dock", value: "Deep-water, 50 m yachts" },
      { label: "Residences", value: "Main house + 4 villas" },
    ],
    image: "/products/exuma-island.png",
  },

  // ── Cars ────────────────────────────────────────────────
  {
    id: "rr-boattail",
    name: "Boat Tail",
    brand: "Rolls-Royce",
    category: "cars",
    price: 28_000_000,
    description:
      "A coachbuilt commission of which three exist. The rear deck opens like a butterfly to reveal a hosting suite with champagne fridges set to the client's preferred vintage.",
    specs: [
      { label: "Production", value: "3 commissions worldwide" },
      { label: "Engine", value: "6.75L V12" },
      { label: "Coachwork", value: "Hand-formed aluminium" },
      { label: "Hosting suite", value: "Butterfly rear deck" },
      { label: "Build time", value: "4 years" },
    ],
    image: "/products/rr-boattail.png",
  },
  {
    id: "bugatti-lvn",
    name: "La Voiture Noire",
    brand: "Bugatti",
    category: "cars",
    price: 18_700_000,
    description:
      "One car, one owner. A carbon-bodied tribute to the lost Type 57 SC Atlantic, with the 1,500 hp quad-turbo W16 beneath six exhaust tips.",
    specs: [
      { label: "Production", value: "1 of 1" },
      { label: "Engine", value: "8.0L quad-turbo W16" },
      { label: "Power", value: "1,500 hp" },
      { label: "Body", value: "Exposed carbon fibre" },
      { label: "0-100 km/h", value: "2.4 s" },
    ],
    image: "/products/bugatti-lvn.png",
  },
  {
    id: "pagani-codalunga",
    name: "Huayra Codalunga",
    brand: "Pagani",
    category: "cars",
    price: 7_400_000,
    description:
      "Five long-tail Huayras drawn in the spirit of 1960s Le Mans prototypes. Eight hundred forty horsepower and bodywork that ends like a held breath.",
    specs: [
      { label: "Production", value: "5 units" },
      { label: "Engine", value: "6.0L twin-turbo V12 AMG" },
      { label: "Power", value: "840 hp" },
      { label: "Weight", value: "1,280 kg dry" },
      { label: "Gearbox", value: "7-speed sequential" },
    ],
    image: "/products/pagani-codalunga.png",
  },
  {
    id: "ferrari-daytona-sp3",
    name: "Daytona SP3",
    brand: "Ferrari",
    category: "cars",
    price: 2_300_000,
    description:
      "The Icona series at its peak: a targa-topped homage to the 1967 Daytona sweep, carrying Ferrari's most powerful pure combustion V12 ever fitted to a road car.",
    specs: [
      { label: "Engine", value: "6.5L V12, mid-mounted" },
      { label: "Power", value: "840 cv at 9,250 rpm" },
      { label: "Production", value: "599 units" },
      { label: "0-100 km/h", value: "2.85 s" },
      { label: "Body", value: "Full carbon fibre, targa" },
    ],
    image: "/products/ferrari-daytona-sp3.png",
  },
  {
    id: "rr-phantom-ewb",
    name: "Phantom Extended",
    brand: "Rolls-Royce",
    category: "cars",
    price: 780_000,
    description:
      "The definitive rear seat in motoring, with a starlight headliner mapped to the night sky of a date of your choosing and a gallery fascia commissioned to order.",
    specs: [
      { label: "Engine", value: "6.75L twin-turbo V12" },
      { label: "Wheelbase", value: "Extended, 3,772 mm" },
      { label: "Starlight", value: "Bespoke constellation" },
      { label: "Gallery", value: "Commissioned artwork fascia" },
      { label: "Doors", value: "Rear-hinged coach doors" },
    ],
    image: "/products/rr-phantom-ewb.png",
  },

  // ── Jewelry ─────────────────────────────────────────────
  {
    id: "graff-pink-ring",
    name: "24.78ct Fancy Intense Pink Diamond Ring",
    brand: "Graff",
    category: "jewelry",
    price: 71_000_000,
    description:
      "A type IIa pink diamond of a size and saturation seen a handful of times in a century, recut by Graff to raise its grade and set between tapered white shoulders.",
    specs: [
      { label: "Centre stone", value: "24.78 ct fancy intense pink" },
      { label: "Type", value: "IIa, emerald cut" },
      { label: "Setting", value: "Platinum, tapered shoulders" },
      { label: "Certification", value: "GIA" },
      { label: "Provenance", value: "Single private owner, 60 years" },
    ],
    image: "/products/graff-pink-ring.png",
  },
  {
    id: "hw-sapphire-necklace",
    name: "Kashmir Sapphire and Diamond Necklace",
    brand: "Harry Winston",
    category: "jewelry",
    price: 18_500_000,
    description:
      "Seventeen unheated Kashmir sapphires graduated across a river of pear-cut diamonds, in the house's signature invisible platinum setting.",
    specs: [
      { label: "Sapphires", value: "17 Kashmir, unheated, 88 ct total" },
      { label: "Diamonds", value: "64 ct, pear and marquise" },
      { label: "Setting", value: "Platinum, near-invisible" },
      { label: "Certification", value: "SSEF, Gübelin" },
      { label: "Length", value: "42 cm" },
    ],
    image: "/products/hw-sapphire-necklace.png",
  },
  {
    id: "cartier-panthere-necklace",
    name: "Panth\u00E8re High Jewelry Necklace",
    brand: "Cartier",
    category: "jewelry",
    price: 8_900_000,
    description:
      "The maison's emblem rendered in 2,800 pav\u00E9 diamonds, emerald eyes, and onyx spots, coiled around a 15-carat Zambian emerald drop.",
    specs: [
      { label: "Diamonds", value: "2,800 stones, 61 ct pav\u00E9" },
      { label: "Centre stone", value: "15.2 ct Zambian emerald" },
      { label: "Eyes", value: "Pear-cut emeralds" },
      { label: "Craftsmanship", value: "1,900 atelier hours" },
      { label: "Metal", value: "18k white gold" },
    ],
    image: "/products/cartier-panthere-necklace.png",
  },
  {
    id: "vca-zip-necklace",
    name: "Zip Antique High Jewelry Necklace",
    brand: "Van Cleef & Arpels",
    category: "jewelry",
    price: 2_700_000,
    description:
      "The functioning zip necklace first imagined for the Duchess of Windsor: fully closed it becomes a bracelet, opened it cascades in diamonds and guilloch\u00E9 gold.",
    specs: [
      { label: "Mechanism", value: "Functional zip, converts to bracelet" },
      { label: "Diamonds", value: "38 ct, round brilliant" },
      { label: "Metal", value: "Platinum and yellow gold" },
      { label: "Atelier hours", value: "1,200" },
      { label: "Heritage", value: "Design first sketched 1938" },
    ],
    image: "/products/vca-zip-necklace.png",
  },
  {
    id: "tiffany-aquamarine-earrings",
    name: "Blue Book Aquamarine Earrings",
    brand: "Tiffany & Co.",
    category: "jewelry",
    price: 480_000,
    description:
      "Two matched Santa Maria aquamarines of 19 carats each, suspended from diamond ribbons articulated to move with the wearer.",
    specs: [
      { label: "Aquamarines", value: "2 \u00D7 19 ct, Santa Maria" },
      { label: "Diamonds", value: "9 ct total" },
      { label: "Articulation", value: "Fully flexible ribbon drop" },
      { label: "Metal", value: "Platinum" },
      { label: "Collection", value: "Blue Book, one of one" },
    ],
    image: "/products/tiffany-aquamarine-earrings.png",
  },

  // ── Watches ─────────────────────────────────────────────
  {
    id: "graff-hallucination",
    name: "Hallucination",
    brand: "Graff",
    category: "watches",
    price: 55_000_000,
    description:
      "The most valuable watch ever created: 110 carats of fancy coloured diamonds, each cut chosen for its rarity, concealing a quartz movement almost as an afterthought.",
    specs: [
      { label: "Diamonds", value: "110 ct fancy coloured" },
      { label: "Cuts", value: "Emerald, pear, marquise, radiant" },
      { label: "Bracelet", value: "Platinum" },
      { label: "Assembly", value: "Thousands of atelier hours" },
      { label: "Status", value: "One of one" },
    ],
    image: "/products/graff-hallucination.png",
  },
  {
    id: "patek-grandmaster",
    name: "Grandmaster Chime Ref. 6300G",
    brand: "Patek Philippe",
    category: "watches",
    price: 3_100_000,
    description:
      "Twenty complications, five chiming modes, and a reversible case, hand-finished over two years. The most complicated wristwatch Patek Philippe makes.",
    specs: [
      { label: "Complications", value: "20" },
      { label: "Chiming modes", value: "5, incl. grande sonnerie" },
      { label: "Case", value: "White gold, reversible, 47.7 mm" },
      { label: "Parts", value: "1,366 movement components" },
      { label: "Finishing", value: "2 years, by hand" },
    ],
    image: "/products/patek-grandmaster.png",
  },
  {
    id: "rm-sapphire",
    name: "RM 56-02 Sapphire",
    brand: "Richard Mille",
    category: "watches",
    price: 2_100_000,
    description:
      "A case machined from three blocks of solid sapphire crystal over 960 hours, with the tourbillon movement suspended inside on a single braided cable.",
    specs: [
      { label: "Case", value: "Solid sapphire crystal" },
      { label: "Machining", value: "960 hours per case" },
      { label: "Movement", value: "Cable-suspended tourbillon" },
      { label: "Weight", value: "Movement 12 g" },
      { label: "Production", value: "10 pieces" },
    ],
    image: "/products/rm-sapphire.png",
  },
  {
    id: "vc-cabinotiers",
    name: "Les Cabinotiers Minute Repeater Tourbillon",
    brand: "Vacheron Constantin",
    category: "watches",
    price: 1_250_000,
    description:
      "A single-piece commission from the oldest continuously operating watchmaker in the world, chiming the time on demand through hand-tuned cathedral gongs.",
    specs: [
      { label: "Complications", value: "Minute repeater, tourbillon" },
      { label: "Gongs", value: "Cathedral, hand-tuned" },
      { label: "Case", value: "Pink gold, 44 mm" },
      { label: "Status", value: "Pi\u00E8ce unique" },
      { label: "Heritage", value: "Maison founded 1755" },
    ],
    image: "/products/vc-cabinotiers.png",
  },
  {
    id: "rolex-daytona-platinum",
    name: "Cosmograph Daytona Platinum",
    brand: "Rolex",
    category: "watches",
    price: 86_000,
    description:
      "The ice-blue dial reserved exclusively for platinum. A chronograph with a waiting list measured in years, offered here without one.",
    specs: [
      { label: "Case", value: "950 platinum, 40 mm" },
      { label: "Dial", value: "Ice blue, chestnut subdials" },
      { label: "Movement", value: "Calibre 4131" },
      { label: "Bezel", value: "Cerachrom, monobloc" },
      { label: "Power reserve", value: "72 hours" },
    ],
    image: "/products/rolex-daytona-platinum.png",
  },

  // ── Fashion ─────────────────────────────────────────────
  {
    id: "hermes-himalaya-birkin",
    name: "Himalaya Birkin 30, Diamond Hardware",
    brand: "Herm\u00E8s",
    category: "fashion",
    price: 450_000,
    description:
      "Niloticus crocodile dyed in a gradient meant to evoke the Himalayas, with 18k white gold hardware set with 240 diamonds. The rarest handbag in the world.",
    specs: [
      { label: "Leather", value: "Niloticus crocodile, Himalaya" },
      { label: "Hardware", value: "18k white gold, 240 diamonds" },
      { label: "Size", value: "30 cm" },
      { label: "Craftsmanship", value: "Single artisan, 48 hours" },
      { label: "Availability", value: "By allocation only" },
    ],
    image: "/products/hermes-himalaya-birkin.png",
  },
  {
    id: "chanel-couture-gown",
    name: "Haute Couture Embroidered Gown",
    brand: "Chanel",
    category: "fashion",
    price: 320_000,
    description:
      "A single-client commission from Rue Cambon: 3,000 hours of Lesage embroidery, three fittings in Paris, and a silhouette that exists in exactly one wardrobe.",
    specs: [
      { label: "Embroidery", value: "Maison Lesage, 3,000 hours" },
      { label: "Fittings", value: "3, at Rue Cambon" },
      { label: "Fabric", value: "Silk tulle, hand-beaded" },
      { label: "Status", value: "One client, one gown" },
      { label: "Atelier", value: "Haute couture flou" },
    ],
    image: "/products/chanel-couture-gown.png",
  },
  {
    id: "dg-alta-moda-cape",
    name: "Alta Moda Embellished Cape",
    brand: "Dolce & Gabbana",
    category: "fashion",
    price: 195_000,
    description:
      "Presented once, in Venice, to an audience of clients only. Gold bullion thread, Murano glass beading, and a lining of hand-painted silk.",
    specs: [
      { label: "Embellishment", value: "Gold bullion, Murano glass" },
      { label: "Lining", value: "Hand-painted silk" },
      { label: "Presentation", value: "Alta Moda, Venice" },
      { label: "Production", value: "One of one" },
      { label: "Atelier hours", value: "1,400" },
    ],
    image: "/products/dg-alta-moda-cape.png",
  },
  {
    id: "kiton-k50-suit",
    name: "K-50 Bespoke Suit",
    brand: "Kiton",
    category: "fashion",
    price: 88_000,
    description:
      "Fifty suits a year, each cut by Kiton's most senior tailor from vicu\u00F1a and 14-micron wool. Fifty hours of handwork; machine stitching appears nowhere.",
    specs: [
      { label: "Production", value: "50 suits per year" },
      { label: "Cloth", value: "Vicu\u00F1a and 14-micron wool" },
      { label: "Handwork", value: "50 hours, fully hand-sewn" },
      { label: "Tailor", value: "Single master cutter" },
      { label: "Fittings", value: "Naples or by visit" },
    ],
    image: "/products/kiton-k50-suit.png",
  },
  {
    id: "loro-piana-vicuna-coat",
    name: "Vicu\u00F1a Overcoat",
    brand: "Loro Piana",
    category: "fashion",
    price: 58_000,
    description:
      "Woven from the fibre of the Andes' wild vicu\u00F1a, shorn once every two years under licence. The softest cloth that exists, in an unstructured double-breasted cut.",
    specs: [
      { label: "Fibre", value: "100% vicu\u00F1a, 12.5 micron" },
      { label: "Sourcing", value: "Licensed Andean reserves" },
      { label: "Construction", value: "Unstructured, hand-finished" },
      { label: "Cut", value: "Double-breasted" },
      { label: "Yield", value: "One animal, 250 g per shearing" },
    ],
    image: "/products/loro-piana-vicuna-coat.png",
  },
];

export const PRODUCTS_BY_PRICE = [...PRODUCTS].sort((a, b) => b.price - a.price);

export function getProduct(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export const ALL_BRANDS = [...new Set(PRODUCTS.map((p) => p.brand))].sort();
