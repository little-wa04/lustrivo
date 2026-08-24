const { useState, useEffect, useRef, useMemo } = React;

// --- Service Catalog Data ---
const SERVICES_DATA = [
  {
    id: "regular",
    title: "Regular Home Cleaning",
    icon: "Sparkles",
    duration: "2 - 3.5 hrs",
    priceStarting: "$49",
    basePrice: 49,
    badge: "Most Popular",
    category: "residential",
    shortDesc: "Ongoing maintenance cleaning to keep your living spaces fresh, sanitized, and dust-free every week or month.",
    bullets: [
      "Dusting all surfaces, furniture, and baseboard tops",
      "Vacuuming carpets, rugs, and mopping all hard floors",
      "Sanitizing kitchen counters, sinks, and appliance exteriors",
      "Scrubbing toilets, tubs, showers, and polishing mirrors"
    ],
    recommendedFor: "Weekly, bi-weekly, or monthly home upkeep"
  },
  {
    id: "deep",
    title: "Deep Cleaning",
    icon: "ShieldCheck",
    duration: "4 - 6 hrs",
    priceStarting: "$159",
    basePrice: 159,
    badge: "Top Rated",
    category: "deep",
    shortDesc: "Intensive top-to-bottom scrub targeting built-up grime, heavy soap scum, behind furniture, and detailed sanitation.",
    bullets: [
      "Detailed hand-wiping of baseboards, doors, and frames",
      "Deep scrub of tile grout, shower enclosures, and faucets",
      "Stove burner de-greasing and appliance exterior polishing",
      "Under and behind accessible furniture dusting"
    ],
    recommendedFor: "Seasonal resets, spring cleaning, or first-time visits"
  },
  {
    id: "movein",
    title: "Move-In / Move-Out Cleaning",
    icon: "Home",
    duration: "4.5 - 7 hrs",
    priceStarting: "$189",
    basePrice: 189,
    badge: "Deposit Guarantee",
    category: "turnover",
    shortDesc: "Comprehensive handover cleaning designed to pass strict landlord inspections or welcome you to a spotless new home.",
    bullets: [
      "Inside cabinet and drawer wiping throughout",
      "Full interior and exterior appliance sanitization",
      "Baseboard, crown molding, and door track cleaning",
      "Spot removal on interior walls and switches"
    ],
    recommendedFor: "Tenants aiming for full security deposits & new homeowners"
  },
  {
    id: "commercial",
    title: "Office & Commercial Cleaning",
    icon: "Building2",
    duration: "Flexible SLA",
    priceStarting: "$199",
    basePrice: 199,
    badge: "Business Grade",
    category: "commercial",
    shortDesc: "Professional janitorial solutions for offices, clinics, retail spaces, and corporate studios with scheduled night/day shifts.",
    bullets: [
      "Desk, monitor, and electronic surface disinfection",
      "Breakroom kitchen sanitization & trash recycling disposal",
      "High-traffic floor buffing, vacuuming, and mopping",
      "Restroom supply replenishment & continuous hygiene"
    ],
    recommendedFor: "Corporate offices, co-working hubs, clinics, and studios"
  },
  {
    id: "kitchen",
    title: "Kitchen Deep Clean",
    icon: "Utensils",
    duration: "2 - 3 hrs",
    priceStarting: "$79",
    basePrice: 79,
    badge: "Degreasing Pro",
    category: "deep",
    shortDesc: "Targeted attack on kitchen grease, carbon deposits on stovetops, microwave interiors, and sparkling sink restoration.",
    bullets: [
      "Range hood filter degreasing and stove top scrub",
      "Countertop sanitization & tile backsplash polish",
      "Microwave interior steam-clean & exterior stainless shine",
      "Sink descaling, faucet buffing, and cabinet face wiping"
    ],
    recommendedFor: "Busy home cooks and post-holiday resets"
  },
  {
    id: "bathroom",
    title: "Bathroom Sanitization",
    icon: "Droplets",
    duration: "1.5 - 2.5 hrs",
    priceStarting: "$69",
    basePrice: 69,
    badge: "99.9% Germ-Free",
    category: "deep",
    shortDesc: "Medical-grade hospital disinfectant application for glass shower doors, tile grout, toilets, and mineral scale removal.",
    bullets: [
      "Limescale & hard water stain removal on glass shower doors",
      "Grout antibacterial scrubbing and tile steaming",
      "360-degree toilet and bidet deep sanitization",
      "Chrome fixture polishing & mirror crystal clarity"
    ],
    recommendedFor: "Homes battling mildew, soap scum, or mineral build-up"
  },
  {
    id: "sofa",
    title: "Sofa & Upholstery Cleaning",
    icon: "Armchair",
    duration: "1.5 - 3 hrs",
    priceStarting: "$89",
    basePrice: 89,
    badge: "Fabric Safe",
    category: "specialty",
    shortDesc: "Hot water extraction and gentle enzyme treatments to remove pet odors, coffee stains, allergens, and restore fabric vibrancy.",
    bullets: [
      "Deep fiber vacuuming to lift trapped dust mites and pet hair",
      "Pre-treatment spray on stains, grease, and discoloration",
      "Low-moisture hot water injection & power extraction",
      "Fabric softening and deodorizing botanical mist"
    ],
    recommendedFor: "Pet owners, families, and fabric refresh"
  },
  {
    id: "carpet",
    title: "Carpet Cleaning",
    icon: "Layers",
    duration: "2 - 4 hrs",
    priceStarting: "$99",
    basePrice: 99,
    badge: "Deep Fiber",
    category: "specialty",
    shortDesc: "Industrial-grade steam cleaning for wall-to-wall carpets and premium area rugs, drying in just 2 to 4 hours.",
    bullets: [
      "High-pile pre-vacuuming and allergen lifting",
      "High-pressure 210°F steam rinse and suction",
      "Pet urine and stubborn pigment stain spot treatment",
      "Fast-dry airflow positioning"
    ],
    recommendedFor: "Heavy foot-traffic hallways, bedrooms, and pet homes"
  },
  {
    id: "window",
    title: "Window Cleaning",
    icon: "Sun",
    duration: "2 - 3 hrs",
    priceStarting: "$59",
    basePrice: 59,
    badge: "Streak-Free",
    category: "specialty",
    shortDesc: "Crystal clear, streak-free washing for interior glass, sills, tracks, and screen wash for maximum natural daylight.",
    bullets: [
      "Pure deionized water squeegee cleaning",
      "Window track vacuuming & grime wipe down",
      "Frame and sill detailing with lint-free microfiber",
      "Screen dust removal and glass seal inspection"
    ],
    recommendedFor: "Brightening living spaces and commercial shopfronts"
  },
  {
    id: "postconstruction",
    title: "Post-Construction Cleaning",
    icon: "HardHat",
    duration: "5 - 8 hrs",
    priceStarting: "$249",
    basePrice: 249,
    badge: "Heavy Duty",
    category: "commercial",
    shortDesc: "HEPA-filtered fine dust removal, paint splatter scraping, adhesive residue lifting, and total construction clean-up.",
    bullets: [
      "HEPA-filter multi-stage fine drywall dust extraction",
      "Paint mist, silicone, and sticker residue removal on windows",
      "Air vent, ceiling fan, and light fixture wiping",
      "Complete floor scrub, polish, and safety debris sweep"
    ],
    recommendedFor: "Renovated homes, newly built properties, and contractor handoffs"
  },
  {
    id: "airbnb",
    title: "Airbnb / Short-Stay Turnover",
    icon: "KeyRound",
    duration: "2 - 3 hrs",
    priceStarting: "$119",
    basePrice: 119,
    badge: "5-Star Host Ready",
    category: "turnover",
    shortDesc: "Rapid, seamless guest turnover cleaning with bed linen changes, amenity restocking, and photo-ready staging.",
    bullets: [
      "Complete bed linen stripping, washing, and crisp hotel make",
      "Full bathroom & kitchen sanitization for incoming guests",
      "Coffee, toiletries, and essentials checklist inspection",
      "Damage check & timestamped photo confirmation"
    ],
    recommendedFor: "Superhosts and vacation rental property managers"
  },
  {
    id: "eco",
    title: "Eco-Friendly Cleaning",
    icon: "Leaf",
    duration: "2 - 4 hrs",
    priceStarting: "$69",
    basePrice: 69,
    badge: "100% Non-Toxic",
    category: "residential",
    shortDesc: "Zero harsh fumes, 100% plant-based certified biodegradable solutions safe for newborn babies, sensitive pets, and allergies.",
    bullets: [
      "Plant-derived EPA Safer Choice certified cleaners",
      "Zero artificial fragrances, bleach, ammonia, or VOCs",
      "Color-coded microfiber cross-contamination prevention",
      "Steam sanitation for natural chemical-free germ kill"
    ],
    recommendedFor: "Eco-conscious households, nurseries, and asthmatic family members"
  }
];

// --- Pricing Packages Data ---
const PRICING_PACKAGES = [
  {
    id: "fresh-start",
    name: "Fresh Start",
    tagline: "Essential small-space refresh",
    oneTimePrice: 59,
    monthlyPrice: 49,
    recommendedFor: "Studios & 1-Bedroom Apartments",
    duration: "1.5 - 2 Hours",
    serviceCode: "regular",
    isPopular: false,
    checklist: [
      "Dusting all accessible tables & shelves",
      "Vacuuming & damp mopping all floors",
      "Kitchen counters & sink wipe down",
      "Bathroom toilet, sink & mirror polish",
      "Trash & recycling emptied & relined",
      "Eco-friendly all-purpose supplies included"
    ]
  },
  {
    id: "home-glow",
    name: "Home Glow",
    tagline: "Our signature whole-home deep upkeep",
    oneTimePrice: 105,
    monthlyPrice: 89,
    recommendedFor: "2 - 3 Bedroom Homes & Active Families",
    duration: "3 - 4 Hours",
    serviceCode: "regular",
    isPopular: true,
    checklist: [
      "Everything in Fresh Start package",
      "Detailed bedroom & living area cleaning",
      "Kitchen appliance exterior deep degreasing",
      "Shower walls & bathtub descaling",
      "Door handles & light switch disinfection",
      "Beds made with neat hospital corners",
      "Free 24hr Happiness Re-Clean Guarantee"
    ]
  },
  {
    id: "deep-renewal",
    name: "Deep Renewal",
    tagline: "Intensive surgical reset for demanding spaces",
    oneTimePrice: 189,
    monthlyPrice: 159,
    recommendedFor: "Seasonal Resets, Spring Cleans & Stains",
    duration: "5 - 6 Hours",
    serviceCode: "deep",
    isPopular: false,
    checklist: [
      "Everything in Home Glow package",
      "Inside microwave & oven door detailing",
      "Hand-wiping of baseboards & crown moldings",
      "Tile grout scrub with anti-mildew treatment",
      "Under couch & furniture vacuuming",
      "Interior glass & mirror streak-free wash",
      "Senior 2-person trained cleaning crew"
    ]
  },
  {
    id: "business-brilliance",
    name: "Business Brilliance",
    tagline: "Tailored janitorial & workplace hygiene",
    oneTimePrice: "Custom",
    monthlyPrice: "Custom",
    recommendedFor: "Corporate Offices, Clinics & Retail",
    duration: "Custom SLA",
    serviceCode: "commercial",
    isPopular: false,
    checklist: [
      "Workstation & conference room sanitization",
      "Commercial breakroom & kitchen care",
      "Restroom replenishment & touchpoint hygiene",
      "High-traffic carpet & hardwood maintenance",
      "Dedicated account manager & monthly invoicing",
      "Flexible night or weekend cleaning schedules",
      "COI insurance documentation provided"
    ]
  }
];

// --- What We Clean A-Z Data ---
const WHAT_WE_CLEAN_ITEMS = [
  { name: "Appliances (Exterior & Interior)", category: "Kitchen", desc: "Microwaves, stovetops, toaster trays, fridge doors, and oven exteriors polished to a mirror shine." },
  { name: "Bathrooms & Powder Rooms", category: "Bathroom", desc: "Total sanitization of counters, sinks, fixtures, tile grout, and vanity cabinets." },
  { name: "Beds & Mattresses", category: "Bedroom", desc: "Crisp bed-making, linen changes, pillow fluffing, and mattress surface dusting." },
  { name: "Blinds & Window Shades", category: "Fixtures", desc: "Individual slat feather-dusting and micro-wipe to remove trapped dust." },
  { name: "Cabinets & Cupboards", category: "Kitchen", desc: "Exterior front degreasing, handle polishing, and interior shelf wipe on request." },
  { name: "Carpets & Area Rugs", category: "Living", desc: "High-power HEPA vacuuming, edge crevice detailing, and optional shampoo extraction." },
  { name: "Ceilings & Corner Vents", category: "Fixtures", desc: "High-reach cobweb removal, HVAC return vent dusting, and molding detailing." },
  { name: "Chairs & Dining Seating", category: "Living", desc: "Cushion vacuuming, wooden frame wiping, and leather condition buffing." },
  { name: "Counters & Backsplashes", category: "Kitchen", desc: "Granite, quartz, and marble safe disinfection with non-abrasive microfiber." },
  { name: "Desks & Workstations", category: "Office", desc: "Dust-free electronics wiping, monitor frames, and cable organization sweep." },
  { name: "Doors & Door Handles", category: "Fixtures", desc: "Disinfection of high-touch handle hardware, frame wiping, and fingerprint removal." },
  { name: "Drawers & Organizers", category: "Bedroom", desc: "Crumb and lint removal, vacuuming, and neat folding alignment." },
  { name: "Fans & Chandeliers", category: "Fixtures", desc: "Ceiling fan blade degreasing, light fixture globe dusting, and bulb buffing." },
  { name: "Floors (Wood, Tile, Vinyl)", category: "Living", desc: "Multi-surface vacuuming, edge sweeps, and neutral pH damp mopping." },
  { name: "Fridges & Freezers", category: "Kitchen", desc: "Gasket mold removal, exterior stainless streak-free buff, and interior shelf wash." },
  { name: "Glass Doors & Partitions", category: "Living", desc: "Smudge, dog nose print, and grease removal with deionized water finish." },
  { name: "Kitchens & Prep Islands", category: "Kitchen", desc: "Sink scrubbing, faucet lime descaling, splash guard cleaning, and prep block care." },
  { name: "Laundry Areas & Machines", category: "Bathroom", desc: "Washing machine rim wiping, dryer lint trap clearing, and detergent tray scrub." },
  { name: "Mirrors & Vanities", category: "Bathroom", desc: "Crystal streak-free glass polish with anti-fog microfiber technique." },
  { name: "Offices & Meeting Rooms", category: "Office", desc: "Conference table glass polish, whiteboard clearing, and presentation room tidying." },
  { name: "Ovens & Range Hoods", category: "Kitchen", desc: "Heavy grease breakdown, drip pan detailing, and burner cap restoration." },
  { name: "Shelves & Bookcases", category: "Living", desc: "Item-by-item lifting, ledge dusting, and decorative piece polish." },
  { name: "Showers & Bathtubs", category: "Bathroom", desc: "Glass scale removal, drain hair clearing, tile grout scrub, and chrome buff." },
  { name: "Sofas & Sectionals", category: "Living", desc: "Deep cushion crevice extraction, fabric deodorization, and throw pillow styling." },
  { name: "Stairs & Handrails", category: "Living", desc: "Tread vacuuming, wooden riser wipe down, and handrail germ sanitization." },
  { name: "Tables & Dining Consoles", category: "Living", desc: "Wood polish, glass clean, centerpiece reset, and leg dust wipe." },
  { name: "Toilets & Bidets", category: "Bathroom", desc: "360-degree antibacterial disinfection, base cleaning, and hinge sterilization." },
  { name: "Trash Bins & Recycling", category: "Fixtures", desc: "Emptying, antibacterial interior canister spray, and fresh liner installation." },
  { name: "Upholstery & Ottomans", category: "Living", desc: "Dust mite extraction, spot stain lift, and odor neutralization." },
  { name: "Walls & Baseboards", category: "Fixtures", desc: "Scuff mark erasure, baseboard dust run, and light switch plate wiping." },
  { name: "Windows & Window Sills", category: "Fixtures", desc: "Interior pane crystal clear squeegee, sill vacuuming, and track clearing." },
  { name: "Workspaces & Tech Hubs", category: "Office", desc: "Static-free microfiber dust removal across servers, peripherals, and screens." }
];

// --- Why Choose Us Features ---
const WHY_US_FEATURES = [
  {
    icon: "BadgeCheck",
    title: "Vetted, Trained Professionals",
    description: "Every Lustrivo specialist passes a thorough 7-point background check, identity verification, and 40+ hours of hospitality cleaning training."
  },
  {
    icon: "Clock",
    title: "Flexible Booking Times",
    description: "Book morning, afternoon, or weekend slots. Effortlessly reschedule or pause recurring visits with zero cancellation fees up to 24h prior."
  },
  {
    icon: "ReceiptText",
    title: "Clear Upfront Pricing",
    description: "No hidden fuel surcharges, mystery fees, or awkward surprises. What you see is what you pay, with honest transparent rates."
  },
  {
    icon: "Leaf",
    title: "Eco-Conscious Choices",
    description: "We use 100% plant-based, EPA Safer Choice certified solutions and high-filtration HEPA vacuums safe for babies, pets, and our planet."
  },
  {
    icon: "ShieldAlert",
    title: "Insured & Dependable",
    description: "Enjoy total tranquility with our $2,000,000 comprehensive liability insurance and bonded coverage protecting your home and valuables."
  },
  {
    icon: "HeartHandshake",
    title: "Happiness Guarantee",
    description: "If something isn’t 100% spotless, notify our care team within 24 hours. We’ll dispatch a senior cleaner to reclean the area complimentary."
  }
];

// --- Reviews Data ---
const CUSTOMER_REVIEWS = [
  {
    name: "Sarah Jenkins",
    role: "Tenant & Marketing Director",
    city: "Chicago, IL",
    rating: 5,
    service: "Move-In / Move-Out Cleaning",
    date: "August 18, 2026",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    review: "Lustrivo made our move-out clean completely stress-free. The landlord returned our full deposit without a single question. The place looked better than when we moved in three years ago!"
  },
  {
    name: "David Sterling",
    role: "Architect & Homeowner",
    city: "Austin, TX",
    rating: 5,
    service: "Deep Renewal Package",
    date: "August 12, 2026",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    review: "We had years of accumulated grease on our kitchen tile backsplash and stubborn grout in the master bath. Lustrivo came in like a surgical team. Remarkable attention to detail and zero chemical odors!"
  },
  {
    name: "Elena Rostova",
    role: "Software Executive & Mom",
    city: "Seattle, WA",
    rating: 5,
    service: "Bi-Weekly Home Glow",
    date: "August 04, 2026",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
    review: "Having our bi-weekly Lustrivo clean has given me back my entire Saturday. They are punctual, warm, trustworthy, and our home smells heavenly. Worth every single cent."
  },
  {
    name: "Marcus Vance",
    role: "Managing Director, Studio 48",
    city: "Denver, CO",
    rating: 5,
    service: "Office & Commercial Cleaning",
    date: "July 29, 2026",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
    review: "They clean our 4,500 sq ft creative agency three times a week. Spotless desks, pristine conference rooms, and our visiting clients consistently comment on how immaculate our space is."
  },
  {
    name: "Priya Patel",
    role: "Superhost (6 Properties)",
    city: "San Francisco, CA",
    rating: 5,
    service: "Airbnb / Short-Stay Turnover",
    date: "July 22, 2026",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80",
    review: "Our short-stay rentals maintain a flawless 5.0 cleanliness score thanks to Lustrivo's turnaround team. They stage pillows like a boutique hotel and report any minor damage with photos before guests arrive."
  },
  {
    name: "James & Clara Thornton",
    role: "New Parents",
    city: "Boston, MA",
    rating: 5,
    service: "Eco-Friendly Deep Clean",
    date: "July 15, 2026",
    avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80",
    review: "With a 3-month-old infant and two golden retrievers, non-toxic products were our top non-negotiable. Lustrivo brought pure plant-based supplies that left everything gleaming without harsh fumes."
  }
];

// --- FAQ Accordion Data ---
const FAQ_DATA = [
  {
    q: "What is included in a standard cleaning?",
    a: "Our standard cleaning covers essential regular upkeep across your entire home. It includes dusting all accessible surfaces, shelves, and furniture; vacuuming carpets and rugs; damp mopping hard floors; sanitizing bathroom sinks, toilets, mirrors, and counters; and wiping kitchen counter tops, exterior appliance faces, and the sink."
  },
  {
    q: "What is included in a deep cleaning?",
    a: "A deep clean is a rigorous, surgical refresh. In addition to all standard items, we hand-wipe baseboards, door frames, and crown molding; scrub built-up tile grout and limescale from shower glass; deep-degrease range hoods and stovetops; vacuum underneath accessible furniture; and disinfect high-touch contact points like light switches and door handles."
  },
  {
    q: "Do I need to provide cleaning supplies or equipment?",
    a: "No! Lustrivo arrives 100% self-sufficient. Our cleaning specialists bring professional-grade HEPA micro-filtration vacuums, color-coded microfiber cloths, telescopic high-dusters, and our certified eco-friendly cleaning detergents. If you have specific specialty floor care liquids you prefer us to use, just let us know in your booking notes."
  },
  {
    q: "Are your cleaners background-checked and insured?",
    a: "Yes, without exception. Every Lustrivo team member undergoes rigorous nationwide criminal background checks, identity screening, and in-person hospitality vetting. Furthermore, all our appointments are backed by our $2,000,000 comprehensive liability and property damage insurance policy for your absolute peace of mind."
  },
  {
    q: "Can I book recurring cleaning and do I get a discount?",
    a: "Absolutely! Most of our clients prefer recurring visits to maintain an effortless pristine standard. We offer 20% OFF for weekly visits, 15% OFF for bi-weekly visits, and 10% OFF for monthly visits. You can pause, skip, or modify your recurring frequency at any time with no lock-in contracts."
  },
  {
    q: "Can I customize my cleaning checklist?",
    a: "Yes! While we bring a proven 50-point hospitality checklist, you can easily add custom focus areas, such as interior oven degreasing, inside the refrigerator, interior windows, balcony washes, or specific priority rooms, right in our online booking form."
  },
  {
    q: "What happens if I am not satisfied with the cleaning?",
    a: "We stand firmly behind our 100% Happiness Guarantee. If you notice any area that was missed or not cleaned to your expectations, simply notify our care team within 24 hours of your appointment. We will dispatch a senior cleaning specialist to reclean those specific areas completely free of charge."
  },
  {
    q: "How do I reschedule or cancel a booking?",
    a: "We believe in complete schedule flexibility. You can reschedule or cancel any appointment directly from your confirmation email or by calling/texting our support team. Cancellations or time shifts made with at least 24 hours advance notice incur zero fees."
  },
  {
    q: "Do you bring eco-friendly and pet-safe products?",
    a: "Yes! Health and sustainability are core to the Lustrivo promise. All our standard products are EPA Safer Choice certified, plant-derived, biodegradable, and free of harsh bleach or synthetic fragrances. They are 100% safe around curious puppies, cats, and crawling babies."
  },
  {
    q: "How is the final price calculated?",
    a: "Our pricing is transparently based on your property size (number of bedrooms and bathrooms), the level of service selected (Regular, Deep Clean, Move-Out, etc.), booking frequency discounts, and any requested add-ons. What you calculate in our instant quote estimator is your honest, upfront price without surprise fees."
  }
];

// --- Before / After Showcase Data ---
const BEFORE_AFTER_PROJECTS = [
  {
    id: "kitchen",
    title: "Gourmet Kitchen Deep Degrease",
    room: "Kitchen",
    beforeImg: "images/kitchen-before.jpg",
    afterImg: "images/kitchen-after.jpg",
    details: "Burned grease on stainless stove removed, marble island sanitized, and chrome faucets descaled to showroom condition."
  },
  {
    id: "bathroom",
    title: "Master Ensuite Glass & Tile Reset",
    room: "Bathroom",
    beforeImg: "images/bathroom-before.jpg",
    afterImg: "images/bathroom-after.jpg",
    details: "Heavy soap scum dissolved from glass shower enclosure, grout mold eliminated, and soaking tub sanitized."
  },
  {
    id: "living",
    title: "Luxury Living Room Revitalization",
    room: "Living Room",
    beforeImg: "images/living-before.jpg",
    afterImg: "images/living-after.jpg",
    details: "Hardwood floors buffed, upholstery vacuumed and de-shedded, window sills dusted, and crystal clean natural daylight."
  },
  {
    id: "office",
    title: "Executive Office Space Sanitization",
    room: "Commercial Office",
    beforeImg: "images/office-before.jpg",
    afterImg: "images/office-after.jpg",
    details: "Desks organized and disinfected, conference table glass polished, monitors dusted, and air freshened."
  }
];

// --- Helper Icon Renderer ---
function Icon({ name, className = "w-5 h-5", ...props }) {
  const iconMap = {
    Sparkles: (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>
        <path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/>
      </svg>
    ),
    ShieldCheck: (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>
        <path d="m9 12 2 2 4-4"/>
      </svg>
    ),
    Home: (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
      </svg>
    ),
    Building2: (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>
      </svg>
    ),
    Utensils: (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M18 2v6a3 3 0 0 1-3 3 3 3 0 0 1-3-3V2"/><path d="M15 2v19"/><path d="M5 2v19"/><path d="M5 6a3 3 0 0 0 6 0V2"/>
      </svg>
    ),
    Droplets: (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"/>
        <path d="M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"/>
      </svg>
    ),
    Armchair: (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"/><path d="M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v2H7v-2a2 2 0 0 0-4 0Z"/><path d="M5 18v2"/><path d="M19 18v2"/>
      </svg>
    ),
    Layers: (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>
      </svg>
    ),
    Sun: (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>
      </svg>
    ),
    HardHat: (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M2 18a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v2z"/><path d="M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5"/><path d="M4 15v-3a8 8 0 0 1 16 0v3"/>
      </svg>
    ),
    KeyRound: (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M2 18v3c0 .6.4 1 1 1h4v-3h3v-3h2l1.4-1.4a6.5 6.5 0 1 0-4-4Z"/><circle cx="16.5" cy="7.5" r=".5"/>
      </svg>
    ),
    Leaf: (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>
      </svg>
    ),
    BadgeCheck: (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><path d="m9 12 2 2 4-4"/>
      </svg>
    ),
    Clock: (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
      </svg>
    ),
    ReceiptText: (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1-2-1Z"/><path d="M14 8H8"/><path d="M16 12H8"/><path d="M13 16H8"/>
      </svg>
    ),
    ShieldAlert: (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="M12 8v4"/><path d="M12 16h.01"/>
      </svg>
    ),
    HeartHandshake: (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M12 5 9.04 7.96a2.17 2.17 0 0 0 0 3.08c.82.82 2.13.85 3 .07l2.07-1.9a2.82 2.82 0 0 1 3.18 0l2.59 1.9"/>
      </svg>
    ),
    Star: (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1" {...props}>
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
      </svg>
    ),
    Check: (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <polyline points="20 6 9 17 4 12"/>
      </svg>
    ),
    ChevronRight: (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <polyline points="9 18 15 12 9 6"/>
      </svg>
    ),
    ChevronDown: (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <polyline points="6 9 12 15 18 9"/>
      </svg>
    ),
    Phone: (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
      </svg>
    ),
    Mail: (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
      </svg>
    ),
    MapPin: (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>
      </svg>
    ),
    Search: (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <circle cx="11" cy="11" r="8"/><line x1="21" x2="16.65" y1="21" y2="16.65"/>
      </svg>
    ),
    X: (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <line x1="18" x2="6" y1="6" y2="18"/><line x1="6" x2="18" y1="6" y2="18"/>
      </svg>
    ),
    Menu: (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>
      </svg>
    ),
    Calendar: (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/>
      </svg>
    ),
    User: (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
      </svg>
    ),
    ArrowRight: (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <line x1="5" x2="19" y1="12" y2="12"/><polyline points="12 5 19 12 12 19"/>
      </svg>
    )
  };

  return iconMap[name] || iconMap.Sparkles;
}

// --- Main Application Root ---
function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [pricingCycle, setPricingCycle] = useState("monthly");
  const [azSearch, setAzSearch] = useState("");
  const [azCategory, setAzCategory] = useState("All");

  const [activeBeforeAfter, setActiveBeforeAfter] = useState("kitchen");
  const [sliderPos, setSliderPos] = useState(50);
  const sliderRef = useRef(null);
  const isDragging = useRef(false);

  const [openFaq, setOpenFaq] = useState(0);

  const [bookingData, setBookingData] = useState({
    name: "",
    email: "",
    phone: "",
    propertyType: "apartment",
    bedrooms: 2,
    bathrooms: 2,
    serviceType: "regular",
    frequency: "biweekly",
    preferredDate: "2026-08-28",
    preferredTime: "morning",
    notes: "",
    addOns: {
      oven: false,
      fridge: false,
      windows: false,
      balcony: false,
      carpetShampoo: false
    }
  });

  const [bookingSuccessModal, setBookingSuccessModal] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  useEffect(() => {
    const sampleNotifications = [
      "✨ Emily B. just booked a Deep Clean in Austin, TX",
      "🌿 Marcus K. scheduled a Recurring Eco-Clean in Chicago",
      "⭐ 5-star review received: 'House looks brand new!'",
      "🔑 Airbnb turnover booked for tomorrow morning in Miami"
    ];
    let idx = 0;
    const interval = setInterval(() => {
      setToastMessage(sampleNotifications[idx % sampleNotifications.length]);
      idx++;
      setTimeout(() => setToastMessage(null), 4500);
    }, 18000);
    return () => clearInterval(interval);
  }, []);

  const handleSliderMove = (clientX) => {
    if (!sliderRef.current) return;
    const rect = sliderRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let percentage = (x / rect.width) * 100;
    if (percentage < 5) percentage = 5;
    if (percentage > 95) percentage = 95;
    setSliderPos(percentage);
  };

  const handleTouchMove = (e) => {
    if (e.touches && e.touches[0]) {
      handleSliderMove(e.touches[0].clientX);
    }
  };

  const handleMouseDown = () => {
    isDragging.current = true;
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  const handleMouseMove = (e) => {
    if (isDragging.current) {
      handleSliderMove(e.clientX);
    }
  };

  const calculatedEstimate = useMemo(() => {
    let base = 69;
    if (bookingData.serviceType === "regular") base = 69;
    else if (bookingData.serviceType === "deep") base = 149;
    else if (bookingData.serviceType === "movein") base = 189;
    else if (bookingData.serviceType === "commercial") base = 199;
    else if (bookingData.serviceType === "kitchen") base = 79;
    else if (bookingData.serviceType === "bathroom") base = 69;
    else if (bookingData.serviceType === "sofa") base = 89;
    else if (bookingData.serviceType === "carpet") base = 99;
    else if (bookingData.serviceType === "window") base = 59;
    else if (bookingData.serviceType === "postconstruction") base = 249;
    else if (bookingData.serviceType === "airbnb") base = 119;
    else if (bookingData.serviceType === "eco") base = 79;

    const roomCost = (bookingData.bedrooms - 1) * 25 + (bookingData.bathrooms - 1) * 20;
    let total = base + Math.max(0, roomCost);

    if (bookingData.propertyType === "house") total *= 1.15;
    if (bookingData.propertyType === "office") total *= 1.25;

    if (bookingData.addOns.oven) total += 35;
    if (bookingData.addOns.fridge) total += 35;
    if (bookingData.addOns.windows) total += 45;
    if (bookingData.addOns.balcony) total += 30;
    if (bookingData.addOns.carpetShampoo) total += 60;

    let discount = 0;
    if (bookingData.frequency === "weekly") discount = 0.20;
    else if (bookingData.frequency === "biweekly") discount = 0.15;
    else if (bookingData.frequency === "monthly") discount = 0.10;

    const discountAmount = total * discount;
    const finalTotal = Math.round(total - discountAmount);

    return {
      subtotal: Math.round(total),
      discountPercent: discount * 100,
      discountSavings: Math.round(discountAmount),
      total: finalTotal
    };
  }, [bookingData]);

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    if (!bookingData.name || !bookingData.email || !bookingData.phone) {
      alert("Please fill in your name, email, and phone number.");
      return;
    }
    const bookingRef = `LST-${Math.floor(10000 + Math.random() * 90000)}`;
    setBookingSuccessModal({
      refNumber: bookingRef,
      ...bookingData,
      estimate: calculatedEstimate
    });
  };

  const filteredAzItems = useMemo(() => {
    return WHAT_WE_CLEAN_ITEMS.filter(item => {
      const matchesCat = azCategory === "All" || item.category === azCategory;
      const matchesSearch = item.name.toLowerCase().includes(azSearch.toLowerCase()) || item.desc.toLowerCase().includes(azSearch.toLowerCase());
      return matchesCat && matchesSearch;
    });
  }, [azCategory, azSearch]);

  const currentBeforeAfterObj = BEFORE_AFTER_PROJECTS.find(p => p.id === activeBeforeAfter) || BEFORE_AFTER_PROJECTS[0];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800 antialiased selection:bg-teal-500 selection:text-white"
         onMouseUp={handleMouseUp}>
      
      {/* Top Banner Alert */}
      <div className="bg-gradient-to-r from-slate-900 via-teal-950 to-slate-900 text-white text-xs sm:text-sm py-2 px-4 text-center border-b border-teal-800/40">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 font-medium">
          <span className="bg-amber-400/20 text-amber-300 border border-amber-400/30 px-2 py-0.5 rounded-full text-xs font-semibold uppercase tracking-wider flex items-center gap-1">
            <Icon name="Sparkles" className="w-3 h-3 text-amber-400" /> New Client Special
          </span>
          <span className="text-slate-200">
            Book your first clean today & save <strong className="text-teal-300">15% automatically</strong> with code <code className="bg-slate-800 px-1.5 py-0.5 rounded text-amber-300 font-mono">FRESH15</code>
          </span>
          <a href="#quote" className="hidden md:inline-flex items-center gap-1 text-teal-400 hover:text-teal-200 underline font-semibold ml-2">
            Claim Offer <Icon name="ChevronRight" className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* 1. STICKY NAVIGATION */}
      <header className="sticky top-0 z-40 glass-nav transition-all duration-300 shadow-sm shadow-slate-900/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            
            {/* Brand Logo */}
            <a href="#" className="flex items-center gap-2.5 group">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-teal-500 via-teal-600 to-slate-900 flex items-center justify-center text-white shadow-lg shadow-teal-500/25 group-hover:scale-105 transition-transform">
                <Icon name="Sparkles" className="w-6 h-6 text-amber-300 animate-sparkle" />
              </div>
              <div className="flex flex-col">
                <span className="font-heading text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 flex items-center gap-1">
                  Lustrivo<span className="w-2 h-2 rounded-full bg-teal-500 inline-block"></span>
                </span>
                <span className="text-[10px] tracking-widest uppercase font-semibold text-teal-700 -mt-1">
                  Pristine Living & Work
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1 font-medium text-slate-600 text-[15px]">
              <a href="#home" className="px-3.5 py-2 rounded-lg hover:text-teal-700 hover:bg-teal-50/80 transition-colors">Home</a>
              <a href="#services" className="px-3.5 py-2 rounded-lg hover:text-teal-700 hover:bg-teal-50/80 transition-colors">Services</a>
              <a href="#pricing" className="px-3.5 py-2 rounded-lg hover:text-teal-700 hover:bg-teal-50/80 transition-colors">Pricing</a>
              <a href="#what-we-clean" className="px-3.5 py-2 rounded-lg hover:text-teal-700 hover:bg-teal-50/80 transition-colors">What We Clean</a>
              <a href="#why-us" className="px-3.5 py-2 rounded-lg hover:text-teal-700 hover:bg-teal-50/80 transition-colors">Why Us</a>
              <a href="#transformations" className="px-3.5 py-2 rounded-lg hover:text-teal-700 hover:bg-teal-50/80 transition-colors">Before & After</a>
              <a href="#reviews" className="px-3.5 py-2 rounded-lg hover:text-teal-700 hover:bg-teal-50/80 transition-colors">Reviews</a>
              <a href="#faq" className="px-3.5 py-2 rounded-lg hover:text-teal-700 hover:bg-teal-50/80 transition-colors">FAQ</a>
            </nav>

            {/* Header Right CTAs */}
            <div className="hidden sm:flex items-center gap-3">
              <a href="tel:18005878748" className="hidden xl:flex items-center gap-2 text-slate-700 hover:text-teal-700 text-sm font-semibold px-3 py-2">
                <div className="w-8 h-8 rounded-full bg-teal-50 text-teal-600 flex items-center justify-center">
                  <Icon name="Phone" className="w-4 h-4" />
                </div>
                <span>(800) LUSTRIVO</span>
              </a>
              <a href="#quote" className="inline-flex items-center gap-2 bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-500 hover:to-teal-600 text-white px-5 py-2.5 rounded-xl font-semibold shadow-md shadow-teal-600/25 hover:shadow-lg hover:shadow-teal-600/35 transition-all transform hover:-translate-y-0.5 text-sm sm:text-base">
                <span>Book a Cleaning</span>
                <Icon name="ArrowRight" className="w-4 h-4" />
              </a>
            </div>

            {/* Mobile Menu Toggle */}
            <div className="flex lg:hidden items-center gap-2">
              <a href="#quote" className="sm:hidden text-xs bg-teal-600 text-white px-3 py-2 rounded-lg font-bold shadow-sm">
                Book Now
              </a>
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle navigation menu"
                className="p-2.5 rounded-xl text-slate-700 hover:bg-slate-100 hover:text-teal-700 focus:outline-none">
                <Icon name={mobileMenuOpen ? "X" : "Menu"} className="w-6 h-6" />
              </button>
            </div>

          </div>
        </div>

        {/* Mobile Slide-down Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-2 shadow-2xl animate-fade-in">
            <div className="grid grid-cols-2 gap-2 pt-2 pb-4">
              <a href="#home" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2 p-2.5 rounded-xl text-slate-700 hover:bg-teal-50 hover:text-teal-700 font-medium text-sm">
                <Icon name="Home" className="w-4 h-4 text-teal-600" /> Home
              </a>
              <a href="#services" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2 p-2.5 rounded-xl text-slate-700 hover:bg-teal-50 hover:text-teal-700 font-medium text-sm">
                <Icon name="Sparkles" className="w-4 h-4 text-teal-600" /> Services
              </a>
              <a href="#pricing" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2 p-2.5 rounded-xl text-slate-700 hover:bg-teal-50 hover:text-teal-700 font-medium text-sm">
                <Icon name="ReceiptText" className="w-4 h-4 text-teal-600" /> Pricing
              </a>
              <a href="#what-we-clean" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2 p-2.5 rounded-xl text-slate-700 hover:bg-teal-50 hover:text-teal-700 font-medium text-sm">
                <Icon name="Search" className="w-4 h-4 text-teal-600" /> What We Clean
              </a>
              <a href="#why-us" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2 p-2.5 rounded-xl text-slate-700 hover:bg-teal-50 hover:text-teal-700 font-medium text-sm">
                <Icon name="BadgeCheck" className="w-4 h-4 text-teal-600" /> Why Us
              </a>
              <a href="#transformations" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2 p-2.5 rounded-xl text-slate-700 hover:bg-teal-50 hover:text-teal-700 font-medium text-sm">
                <Icon name="Layers" className="w-4 h-4 text-teal-600" /> Before & After
              </a>
              <a href="#reviews" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2 p-2.5 rounded-xl text-slate-700 hover:bg-teal-50 hover:text-teal-700 font-medium text-sm">
                <Icon name="Star" className="w-4 h-4 text-amber-500" /> Reviews
              </a>
              <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2 p-2.5 rounded-xl text-slate-700 hover:bg-teal-50 hover:text-teal-700 font-medium text-sm">
                <Icon name="Clock" className="w-4 h-4 text-teal-600" /> FAQ
              </a>
            </div>
            <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
              <a href="#quote" onClick={() => setMobileMenuOpen(false)} className="w-full text-center bg-teal-600 hover:bg-teal-700 text-white py-3 rounded-xl font-bold shadow-md shadow-teal-600/30">
                Book a Cleaning
              </a>
              <a href="tel:18005878748" className="w-full text-center py-2 text-slate-600 font-medium text-sm flex items-center justify-center gap-2">
                <Icon name="Phone" className="w-4 h-4 text-teal-600" /> Call (800) LUSTRIVO
              </a>
            </div>
          </div>
        )}
      </header>

      {/* 2. HERO SECTION */}
      <section id="home" className="relative overflow-hidden pt-8 pb-16 md:pt-14 md:pb-24 bg-gradient-to-b from-slate-100/90 via-white to-slate-50">
        <div className="absolute top-10 left-1/4 w-96 h-96 bg-teal-400/10 rounded-full blur-3xl pointer-events-none -z-10 animate-pulse-glow"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl pointer-events-none -z-10 animate-pulse-glow" style={{ animationDelay: '2s' }}></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-left">
              
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-teal-50 border border-teal-200/80 text-teal-900 shadow-sm text-xs sm:text-sm font-semibold">
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-600"></span>
                </span>
                <span>Top-Rated Hospitality Cleaning Service</span>
                <div className="flex items-center text-amber-500 ml-1">
                  <Icon name="Star" className="w-3.5 h-3.5 fill-amber-400" />
                  <span className="text-slate-800 font-bold ml-1">4.9/5</span>
                  <span className="text-slate-500 font-normal ml-1">(500+ Reviews)</span>
                </div>
              </div>

              <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.12]">
                A Brighter Space, <br className="hidden sm:block" />
                <span className="bg-gradient-to-r from-teal-600 via-teal-500 to-slate-900 bg-clip-text text-transparent">
                  Beautifully Handled.
                </span>
              </h1>

              <p className="text-lg sm:text-xl text-slate-600 font-normal leading-relaxed max-w-2xl">
                Reliable home and office cleaning, tailored to your schedule and finished to a standard you’ll love. Experience the calming luxury of a truly spotless environment.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <a href="#quote" className="inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-teal-600 via-teal-600 to-teal-700 hover:from-teal-500 hover:to-teal-600 text-white text-base sm:text-lg font-bold px-8 py-4 rounded-2xl shadow-xl shadow-teal-600/30 hover:shadow-2xl hover:shadow-teal-600/40 transition-all transform hover:-translate-y-1">
                  <Icon name="Sparkles" className="w-5 h-5 text-amber-300" />
                  <span>Get Instant Quote</span>
                </a>
                <a href="#services" className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-slate-800 hover:text-teal-700 text-base sm:text-lg font-semibold px-7 py-4 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all">
                  <span>Explore Services</span>
                  <Icon name="ChevronRight" className="w-5 h-5 text-slate-400" />
                </a>
              </div>

              {/* Trust Indicators Trio */}
              <div className="pt-4 border-t border-slate-200/80 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-teal-100/80 text-teal-700 flex items-center justify-center flex-shrink-0">
                    <Icon name="BadgeCheck" className="w-5 h-5" />
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-bold text-slate-900 leading-tight">Background-Checked</p>
                    <p className="text-xs text-slate-500">100% Vetted & Bonded Team</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-teal-100/80 text-teal-700 flex items-center justify-center flex-shrink-0">
                    <Icon name="Leaf" className="w-5 h-5" />
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-bold text-slate-900 leading-tight">Eco-Friendly Products</p>
                    <p className="text-xs text-slate-500">Baby & Pet Safe Formulas</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-100/80 text-amber-700 flex items-center justify-center flex-shrink-0">
                    <Icon name="ShieldCheck" className="w-5 h-5" />
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-bold text-slate-900 leading-tight">Satisfaction Guarantee</p>
                    <p className="text-xs text-slate-500">24hr Free Reclean Policy</p>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Column: 3D Professional Cleaner Visual */}
            <div className="lg:col-span-5 relative flex items-center justify-center">
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-72 sm:w-96 h-72 sm:h-96 rounded-full border-2 border-dashed border-teal-300/40 animate-spin" style={{ animationDuration: '35s' }}></div>
                <div className="w-80 sm:w-[28rem] h-80 sm:h-[28rem] rounded-full border border-teal-500/10"></div>
              </div>

              <div className="relative w-full max-w-md mx-auto">
                <div className="relative rounded-3xl p-3 bg-gradient-to-b from-white/90 via-teal-50/50 to-white/90 backdrop-blur-xl border border-white shadow-2xl shadow-teal-900/15 overflow-hidden group">
                  <div className="relative rounded-2xl overflow-hidden bg-gradient-to-b from-teal-50 to-slate-100 aspect-square flex items-center justify-center">
                    <img 
                      src="images/hero-cleaner-3d.jpg" 
                      alt="Lustrivo Professional 3D Cleaner in Navy and Teal Uniform" 
                      className="w-full h-full object-cover object-top transform group-hover:scale-105 transition-transform duration-700"
                    />

                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full shadow-lg border border-teal-100 flex items-center gap-1.5 text-xs font-bold text-teal-800 animate-float">
                      <Icon name="Sparkles" className="w-4 h-4 text-amber-400" />
                      <span>Hospital-Grade Clean</span>
                    </div>

                    <div className="absolute bottom-4 left-4 bg-slate-900/90 backdrop-blur-md text-white px-3.5 py-2 rounded-2xl shadow-xl border border-white/20 flex items-center gap-3 text-left">
                      <div className="w-9 h-9 rounded-xl bg-teal-500 flex items-center justify-center text-white font-bold text-sm">
                        ✨
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-teal-300 leading-none">Lustrivo Standard</p>
                        <p className="text-sm font-bold text-white">50-Point Sanitization</p>
                      </div>
                    </div>

                  </div>
                </div>

                <div className="absolute -bottom-5 -right-3 sm:-right-5 bg-gradient-to-r from-emerald-600 to-teal-700 text-white px-4 py-2.5 rounded-2xl shadow-xl border border-white/30 flex items-center gap-2.5 text-xs sm:text-sm font-bold animate-float" style={{ animationDelay: '1.5s' }}>
                  <Icon name="Leaf" className="w-4 h-4 text-emerald-200" />
                  <span>100% Non-Toxic & Pet Safe</span>
                </div>

              </div>

            </div>

          </div>
        </div>
      </section>

      {/* 3. SERVICES SECTION */}
      <section id="services" className="py-20 bg-white border-t border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-50 text-teal-700 border border-teal-200/70 text-xs font-bold uppercase tracking-wider">
              <Icon name="Sparkles" className="w-3.5 h-3.5" /> Comprehensive Solutions
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
              Tailored Cleaning for Every Need
            </h2>
            <p className="text-base sm:text-lg text-slate-600">
              From routine maintenance to intensive surgical cleans, explore our 12 specialized services executed with uncompromising care.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {SERVICES_DATA.map((service) => (
              <div 
                key={service.id}
                className="bg-slate-50/70 hover:bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 hover:border-teal-300 hover:shadow-xl hover:shadow-teal-900/5 transition-all duration-300 flex flex-col justify-between group relative">
                
                <div>
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-teal-100 text-teal-700 flex items-center justify-center group-hover:bg-teal-600 group-hover:text-white transition-colors shadow-sm">
                      <Icon name={service.icon} className="w-6 h-6" />
                    </div>
                    {service.badge && (
                      <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-teal-50 text-teal-800 border border-teal-200/60">
                        {service.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="font-heading text-xl font-bold text-slate-900 group-hover:text-teal-700 transition-colors mb-2">
                    {service.title}
                  </h3>

                  <p className="text-sm text-slate-600 mb-5 leading-relaxed">
                    {service.shortDesc}
                  </p>

                  <ul className="space-y-2 mb-6 text-xs sm:text-sm text-slate-700">
                    {service.bullets.map((b, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Icon name="Check" className="w-4 h-4 text-teal-600 flex-shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-slate-200/70 flex items-center justify-between gap-3">
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold block">Starting from</span>
                    <div className="flex items-baseline gap-1">
                      <span className="text-xl font-extrabold text-slate-900">{service.priceStarting}</span>
                      <span className="text-xs text-slate-500">· {service.duration}</span>
                    </div>
                  </div>

                  <button 
                    onClick={() => {
                      setBookingData(prev => ({ ...prev, serviceType: service.id }));
                      const quoteEl = document.getElementById("quote");
                      if (quoteEl) quoteEl.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-1.5 bg-slate-900 group-hover:bg-teal-600 text-white px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all shadow-sm">
                    <span>Book This</span>
                    <Icon name="ChevronRight" className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>
            ))}
          </div>

          <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-teal-900 to-slate-900 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
            <div className="space-y-2 text-center md:text-left">
              <h3 className="font-heading text-2xl font-bold flex items-center justify-center md:justify-start gap-2">
                <Icon name="Sparkles" className="w-5 h-5 text-amber-400" /> Have a custom requirement or estate?
              </h3>
              <p className="text-teal-100 text-sm max-w-xl">
                We handle specialty penthouses, commercial studios, post-event cleanups, and multi-property host portfolios with custom checklists.
              </p>
            </div>
            <a href="#quote" className="flex-shrink-0 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold px-6 py-3.5 rounded-xl text-sm transition-all shadow-lg hover:shadow-amber-400/30">
              Request Custom Estimate
            </a>
          </div>

        </div>
      </section>

      {/* 4. TRANSPARENT PRICING SECTION */}
      <section id="pricing" className="py-20 bg-slate-100/70 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-50 text-teal-800 border border-teal-200/80 text-xs font-bold uppercase tracking-wider">
              <Icon name="ReceiptText" className="w-3.5 h-3.5" /> Honest & Transparent
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
              Simple, Upfront Pricing Plans
            </h2>
            <p className="text-base sm:text-lg text-slate-600">
              Clear rates tailored to property size and frequency. No hidden fees or unexpected surcharges.
            </p>

            <div className="pt-4 flex items-center justify-center">
              <div className="bg-white p-1.5 rounded-2xl border border-slate-300/80 shadow-sm inline-flex items-center gap-1">
                <button
                  onClick={() => setPricingCycle("monthly")}
                  className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center gap-2 ${
                    pricingCycle === "monthly"
                      ? "bg-slate-900 text-white shadow-md"
                      : "text-slate-600 hover:text-slate-900"
                  }`}>
                  <span>Recurring Plan</span>
                  <span className="bg-teal-500 text-white text-[10px] uppercase font-extrabold px-2 py-0.5 rounded-md">Save 15%</span>
                </button>
                <button
                  onClick={() => setPricingCycle("onetime")}
                  className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${
                    pricingCycle === "onetime"
                      ? "bg-slate-900 text-white shadow-md"
                      : "text-slate-600 hover:text-slate-900"
                  }`}>
                  One-Time Cleaning
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {PRICING_PACKAGES.map((pkg) => {
              const displayPrice = pricingCycle === "monthly" ? pkg.monthlyPrice : pkg.oneTimePrice;
              return (
                <div 
                  key={pkg.id}
                  className={`rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 relative ${
                    pkg.isPopular 
                      ? "bg-white border-2 border-teal-500 shadow-2xl shadow-teal-900/10 scale-100 lg:-translate-y-2" 
                      : "bg-white/90 border border-slate-200/90 shadow-lg hover:border-slate-300"
                  }`}>
                  
                  {pkg.isPopular && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-teal-600 to-teal-500 text-white text-xs font-extrabold uppercase tracking-widest px-4 py-1 rounded-full shadow-md">
                      Most Popular Choice
                    </div>
                  )}

                  <div>
                    <div className="mb-4">
                      <h3 className="font-heading text-2xl font-bold text-slate-900">{pkg.name}</h3>
                      <p className="text-xs text-slate-500 mt-1">{pkg.tagline}</p>
                    </div>

                    <div className="my-5 pb-5 border-b border-slate-100">
                      {typeof displayPrice === 'number' ? (
                        <div className="flex items-baseline gap-1">
                          <span className="text-xs font-bold text-slate-400 uppercase">from</span>
                          <span className="text-4xl font-extrabold text-slate-900">${displayPrice}</span>
                          <span className="text-xs text-slate-500 font-medium">/{pricingCycle === "monthly" ? "visit" : "clean"}</span>
                        </div>
                      ) : (
                        <div className="text-3xl font-extrabold text-slate-900 py-1">Custom Quote</div>
                      )}
                      
                      <div className="mt-2 text-xs text-teal-800 font-medium bg-teal-50 px-2.5 py-1 rounded-lg inline-block">
                        ⏱ Est. {pkg.duration}
                      </div>
                    </div>

                    <div className="mb-5 text-xs text-slate-600 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                      <strong className="text-slate-800 block mb-0.5">Recommended for:</strong>
                      {pkg.recommendedFor}
                    </div>

                    <div className="space-y-2.5 text-xs sm:text-sm text-slate-700 mb-8">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">What is included:</span>
                      {pkg.checklist.map((item, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <Icon name="Check" className="w-4 h-4 text-teal-600 flex-shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setBookingData(prev => ({ ...prev, serviceType: pkg.serviceCode }));
                      const quoteEl = document.getElementById("quote");
                      if (quoteEl) quoteEl.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className={`w-full py-3.5 rounded-xl font-bold text-sm transition-all shadow-sm ${
                      pkg.isPopular
                        ? "bg-teal-600 hover:bg-teal-700 text-white shadow-teal-600/30 hover:shadow-md"
                        : "bg-slate-900 hover:bg-slate-800 text-white"
                    }`}>
                    Choose {pkg.name}
                  </button>

                </div>
              );
            })}
          </div>

          <div className="mt-8 text-center text-xs text-slate-500 max-w-2xl mx-auto">
            * Note: Final exact pricing is confirmed upon property size selection (bedrooms/bathrooms) and add-on preferences. Commercial spaces receive bespoke SLA site surveys.
          </div>

        </div>
      </section>

      {/* 5. "WHAT WE CLEAN" A-Z SECTION */}
      <section id="what-we-clean" className="py-20 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-50 text-teal-800 border border-teal-200/80 text-xs font-bold uppercase tracking-wider">
              <Icon name="Search" className="w-3.5 h-3.5" /> Detailed Checklist
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
              What We Clean: A to Z
            </h2>
            <p className="text-base sm:text-lg text-slate-600">
              Explore the exact fixtures, appliances, and surfaces our specialists meticulously clean and sanitize.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4 mb-10">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                <Icon name="Search" className="w-5 h-5" />
              </div>
              <input 
                type="text"
                placeholder="Search items e.g., Oven, Fridge, Blinds, Grout, Sofas..."
                value={azSearch}
                onChange={(e) => setAzSearch(e.target.value)}
                className="w-full pl-12 pr-10 py-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 text-sm sm:text-base focus:bg-white focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10 transition-all outline-none"
              />
              {azSearch && (
                <button 
                  onClick={() => setAzSearch("")}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-slate-600">
                  <Icon name="X" className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2">
              {["All", "Kitchen", "Bathroom", "Living", "Bedroom", "Office", "Fixtures"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setAzCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                    azCategory === cat
                      ? "bg-teal-600 text-white shadow-sm"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}>
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredAzItems.map((item, index) => (
              <div 
                key={index}
                className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-teal-300 hover:bg-teal-50/40 transition-all group">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-white border border-slate-200 text-teal-600 flex items-center justify-center flex-shrink-0 group-hover:bg-teal-600 group-hover:text-white transition-colors shadow-xs">
                    <Icon name="Check" className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-heading text-sm font-bold text-slate-900 group-hover:text-teal-700 transition-colors">
                      {item.name}
                    </h4>
                    <span className="text-[10px] uppercase font-bold text-teal-700 block mb-1">
                      {item.category}
                    </span>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredAzItems.length === 0 && (
            <div className="text-center py-12 bg-slate-50 rounded-3xl border border-dashed border-slate-200">
              <p className="text-slate-500 text-sm">No items matching "{azSearch}".</p>
              <button 
                onClick={() => { setAzSearch(""); setAzCategory("All"); }}
                className="mt-2 text-teal-600 text-xs font-bold underline">
                Clear search and filters
              </button>
            </div>
          )}

          <div className="mt-8 text-center p-4 rounded-2xl bg-amber-50 border border-amber-200/70 text-amber-900 text-sm max-w-xl mx-auto font-medium">
            💡 <strong>Special requests are welcome!</strong> Have specific antique furniture or sensitive marble? Tell us in your booking notes and we’ll customize the procedure.
          </div>

        </div>
      </section>

      {/* 6. WHY CHOOSE LUSTRIVO */}
      <section id="why-us" className="py-20 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-900/60 text-teal-300 border border-teal-700/60 text-xs font-bold uppercase tracking-wider">
              <Icon name="BadgeCheck" className="w-3.5 h-3.5" /> The Lustrivo Difference
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
              Why Discerning Clients Choose Us
            </h2>
            <p className="text-base sm:text-lg text-slate-300">
              We combine boutique hotel hospitality standards with rigorous background screening and eco-certified technology.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {WHY_US_FEATURES.map((item, index) => (
              <div 
                key={index}
                className="bg-slate-800/80 hover:bg-slate-800 rounded-3xl p-7 border border-slate-700/70 hover:border-teal-500/60 transition-all duration-300 group shadow-lg">
                <div className="w-12 h-12 rounded-2xl bg-teal-500/20 text-teal-300 flex items-center justify-center mb-5 group-hover:bg-teal-500 group-hover:text-white transition-colors">
                  <Icon name={item.icon} className="w-6 h-6" />
                </div>
                <h3 className="font-heading text-xl font-bold text-white mb-2 group-hover:text-teal-300 transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 7. HOW IT WORKS */}
      <section className="py-20 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-50 text-teal-800 border border-teal-200/80 text-xs font-bold uppercase tracking-wider">
              <Icon name="Clock" className="w-3.5 h-3.5" /> Fast & Seamless
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
              Spotless in 3 Simple Steps
            </h2>
            <p className="text-base sm:text-lg text-slate-600">
              Book in under 2 minutes. No lengthy phone calls, no confusing forms.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            <div className="bg-slate-50 rounded-3xl p-8 border border-slate-200 text-center relative flex flex-col items-center group hover:shadow-xl hover:border-teal-300 transition-all">
              <div className="w-14 h-14 rounded-2xl bg-teal-600 text-white flex items-center justify-center font-heading text-xl font-black mb-6 shadow-md shadow-teal-600/30">
                1
              </div>
              <h3 className="font-heading text-xl font-bold text-slate-900 mb-2">
                Choose Your Service
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Select your package (Regular, Deep, Move-Out) and input your bedroom & bathroom count for an honest instant price.
              </p>
            </div>

            <div className="bg-slate-50 rounded-3xl p-8 border border-slate-200 text-center relative flex flex-col items-center group hover:shadow-xl hover:border-teal-300 transition-all">
              <div className="w-14 h-14 rounded-2xl bg-teal-600 text-white flex items-center justify-center font-heading text-xl font-black mb-6 shadow-md shadow-teal-600/30">
                2
              </div>
              <h3 className="font-heading text-xl font-bold text-slate-900 mb-2">
                Pick a Date & Time
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Select your preferred morning or afternoon slot. We send calendar reminders and cleaner arrival updates.
              </p>
            </div>

            <div className="bg-slate-50 rounded-3xl p-8 border border-slate-200 text-center relative flex flex-col items-center group hover:shadow-xl hover:border-teal-300 transition-all">
              <div className="w-14 h-14 rounded-2xl bg-teal-600 text-white flex items-center justify-center font-heading text-xl font-black mb-6 shadow-md shadow-teal-600/30">
                3
              </div>
              <h3 className="font-heading text-xl font-bold text-slate-900 mb-2">
                Enjoy Your Refreshed Space
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Come home to radiant shine, fresh air, and hotel-crisp beds backed by our 24h Free Reclean Guarantee.
              </p>
            </div>
          </div>

          <div className="mt-12 text-center">
            <a href="#quote" className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white px-8 py-3.5 rounded-2xl font-bold text-base shadow-lg shadow-teal-600/25 transition-all">
              <span>Book in Under 2 Minutes</span>
              <Icon name="ArrowRight" className="w-4 h-4" />
            </a>
          </div>

        </div>
      </section>

      {/* 8. BEFORE-AND-AFTER SHOWCASE */}
      <section id="transformations" className="py-20 bg-slate-100 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-50 text-teal-800 border border-teal-200/80 text-xs font-bold uppercase tracking-wider">
              <Icon name="Layers" className="w-3.5 h-3.5" /> Visual Proof
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
              See the Lustrivo Difference
            </h2>
            <p className="text-base sm:text-lg text-slate-600">
              Drag the interactive slider below to reveal real transformations achieved by our professional team.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
              {BEFORE_AFTER_PROJECTS.map((proj) => (
                <button
                  key={proj.id}
                  onClick={() => {
                    setActiveBeforeAfter(proj.id);
                    setSliderPos(50);
                  }}
                  className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                    activeBeforeAfter === proj.id
                      ? "bg-slate-900 text-white shadow-md"
                      : "bg-white text-slate-700 hover:bg-slate-200 border border-slate-200"
                  }`}>
                  {proj.room}
                </button>
              ))}
            </div>
          </div>

          <div className="max-w-4xl mx-auto">
            <div 
              ref={sliderRef}
              onMouseMove={handleMouseMove}
              onTouchMove={handleTouchMove}
              onMouseDown={handleMouseDown}
              className="comparison-slider relative w-full aspect-[4/3] sm:aspect-[16/10] rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-900 select-none cursor-ew-resize">
              
              <img 
                src={currentBeforeAfterObj.beforeImg} 
                alt={`${currentBeforeAfterObj.room} Before Cleaning`}
                className="slider-image-before"
              />
              <div className="absolute top-4 left-4 bg-slate-900/80 backdrop-blur-md text-white text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-xl border border-white/20 z-10">
                Before
              </div>

              <div 
                className="slider-image-after-wrapper"
                style={{ width: `${sliderPos}%` }}>
                <img 
                  src={currentBeforeAfterObj.afterImg} 
                  alt={`${currentBeforeAfterObj.room} After Cleaning`}
                  className="slider-image-after"
                  style={{
                    width: sliderRef.current ? `${sliderRef.current.clientWidth}px` : '100%',
                    height: '100%'
                  }}
                />
                <div className="absolute top-4 left-4 bg-teal-600/90 backdrop-blur-md text-white text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-xl border border-white/20 z-10 flex items-center gap-1">
                  <Icon name="Sparkles" className="w-3 h-3 text-amber-300" /> After Lustrivo
                </div>
              </div>

              <div 
                className="slider-handle"
                style={{ left: `${sliderPos}%` }}>
                <div className="slider-handle-button">
                  <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <polyline points="15 18 9 12 15 6"/>
                    <polyline points="9 18 3 12 9 6" transform="translate(12, 0) scale(-1, 1) translate(-12, 0)"/>
                  </svg>
                </div>
              </div>

            </div>

            <div className="mt-4 p-4 bg-white rounded-2xl border border-slate-200 text-center text-sm text-slate-700 shadow-sm flex items-center justify-between gap-4">
              <span className="font-bold text-slate-900">{currentBeforeAfterObj.title}:</span>
              <span className="text-slate-600 text-xs sm:text-sm text-right">{currentBeforeAfterObj.details}</span>
            </div>

          </div>

        </div>
      </section>

      {/* 9. CUSTOMER REVIEWS */}
      <section id="reviews" className="py-20 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16">
            
            <div className="lg:col-span-7 space-y-4 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-50 text-teal-800 border border-teal-200/80 text-xs font-bold uppercase tracking-wider">
                <Icon name="Star" className="w-3.5 h-3.5 text-amber-500" /> Verified Customer Stories
              </div>
              <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
                Loved by Over 500+ Homes & Businesses
              </h2>
              <p className="text-base sm:text-lg text-slate-600">
                Read real uncensored reviews from verified homeowners, tenants, and company managers.
              </p>
            </div>

            <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 to-teal-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-teal-800/50 flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="text-center sm:text-left">
                <div className="text-5xl font-extrabold font-heading text-white flex items-baseline gap-2">
                  4.9 <span className="text-lg text-slate-400 font-normal">/ 5.0</span>
                </div>
                <div className="flex items-center justify-center sm:justify-start gap-1 text-amber-400 my-2">
                  {[...Array(5)].map((_, i) => (
                    <Icon key={i} name="Star" className="w-5 h-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-xs text-teal-200">Based on 542 verified bookings</p>
              </div>

              <div className="space-y-1.5 text-xs text-slate-300 w-full sm:w-44">
                <div className="flex items-center justify-between">
                  <span>Cleanliness</span>
                  <span className="font-bold text-white">5.0</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-1.5">
                  <div className="bg-teal-400 h-1.5 rounded-full w-[99%]"></div>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <span>Punctuality</span>
                  <span className="font-bold text-white">4.9</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-1.5">
                  <div className="bg-teal-400 h-1.5 rounded-full w-[98%]"></div>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <span>Trust & Care</span>
                  <span className="font-bold text-white">5.0</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-1.5">
                  <div className="bg-teal-400 h-1.5 rounded-full w-[100%]"></div>
                </div>
              </div>

            </div>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {CUSTOMER_REVIEWS.map((rev, index) => (
              <div 
                key={index}
                className="bg-slate-50 hover:bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 hover:border-teal-300 hover:shadow-xl hover:shadow-teal-900/5 transition-all duration-300 flex flex-col justify-between">
                
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-0.5 text-amber-400">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Icon key={i} name="Star" className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <span className="text-[11px] font-bold text-teal-800 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-100">
                      {rev.service}
                    </span>
                  </div>

                  <p className="text-slate-700 text-sm leading-relaxed mb-6 italic">
                    "{rev.review}"
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-slate-200/60">
                  <img 
                    src={rev.avatar} 
                    alt={rev.name}
                    className="w-11 h-11 rounded-full object-cover border-2 border-white shadow-xs"
                  />
                  <div>
                    <h4 className="font-heading text-sm font-bold text-slate-900 flex items-center gap-1.5">
                      {rev.name}
                      <span className="text-teal-600" title="Verified Customer">
                        <Icon name="BadgeCheck" className="w-3.5 h-3.5" />
                      </span>
                    </h4>
                    <p className="text-xs text-slate-500">{rev.role} · {rev.city}</p>
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 10. FAQ ACCORDION SECTION */}
      <section id="faq" className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center space-y-4 mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-50 text-teal-800 border border-teal-200/80 text-xs font-bold uppercase tracking-wider">
              <Icon name="Clock" className="w-3.5 h-3.5" /> Common Questions
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-base sm:text-lg text-slate-600">
              Everything you need to know about our standards, booking, insurance, and products.
            </p>
          </div>

          <div className="space-y-4">
            {FAQ_DATA.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div 
                  key={idx}
                  className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                    isOpen 
                      ? "bg-white border-teal-400 shadow-md" 
                      : "bg-white/80 border-slate-200 hover:border-slate-300"
                  }`}>
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full py-4.5 px-6 text-left flex items-center justify-between gap-4 focus:outline-none">
                    <span className="font-heading text-base sm:text-lg font-bold text-slate-900">
                      {faq.q}
                    </span>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-transform duration-200 ${
                      isOpen ? "bg-teal-600 text-white rotate-180" : "bg-slate-100 text-slate-500"
                    }`}>
                      <Icon name="ChevronDown" className="w-4 h-4" />
                    </div>
                  </button>
                  
                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 text-sm sm:text-base text-slate-600 leading-relaxed border-t border-slate-100">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-12 text-center text-sm text-slate-600">
            Still have questions? Our support team is available 7 days a week.{" "}
            <a href="tel:18005878748" className="text-teal-700 font-bold underline hover:text-teal-800">
              Call (800) LUSTRIVO
            </a>
          </div>

        </div>
      </section>

      {/* 11. INTERACTIVE BOOKING & QUOTE FORM */}
      <section id="quote" className="py-20 bg-gradient-to-b from-white to-slate-100 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-50 text-teal-800 border border-teal-200/80 text-xs font-bold uppercase tracking-wider">
              <Icon name="ReceiptText" className="w-3.5 h-3.5" /> Instant Calculator
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
              Get Your Free Instant Quote
            </h2>
            <p className="text-base sm:text-lg text-slate-600">
              Customize your space specs below to view live calculated pricing and secure your preferred date.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Form Fields */}
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-xl">
              <form onSubmit={handleBookingSubmit} className="space-y-6">
                
                {/* Property Type & Service Selection */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-500 mb-1.5">Property Type</label>
                    <select
                      value={bookingData.propertyType}
                      onChange={(e) => setBookingData({ ...bookingData, propertyType: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 text-sm font-semibold focus:bg-white focus:border-teal-500 outline-none">
                      <option value="apartment">Apartment / Condo</option>
                      <option value="house">Single Family Home</option>
                      <option value="office">Commercial / Office</option>
                      <option value="airbnb">Airbnb / Vacation Rental</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-500 mb-1.5">Service Package</label>
                    <select
                      value={bookingData.serviceType}
                      onChange={(e) => setBookingData({ ...bookingData, serviceType: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 text-sm font-semibold focus:bg-white focus:border-teal-500 outline-none">
                      {SERVICES_DATA.map(s => (
                        <option key={s.id} value={s.id}>{s.title} ({s.priceStarting})</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Bedrooms & Bathrooms Counters */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-xs font-bold uppercase text-slate-500 block">Bedrooms</span>
                        <span className="text-lg font-bold text-slate-900">{bookingData.bedrooms} {bookingData.bedrooms === 1 ? 'Bedroom' : 'Bedrooms'}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setBookingData(prev => ({ ...prev, bedrooms: Math.max(1, prev.bedrooms - 1) }))}
                          className="w-9 h-9 rounded-xl bg-white border border-slate-300 text-slate-700 font-bold hover:bg-teal-50 hover:text-teal-700">
                          -
                        </button>
                        <button
                          type="button"
                          onClick={() => setBookingData(prev => ({ ...prev, bedrooms: Math.min(8, prev.bedrooms + 1) }))}
                          className="w-9 h-9 rounded-xl bg-white border border-slate-300 text-slate-700 font-bold hover:bg-teal-50 hover:text-teal-700">
                          +
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-xs font-bold uppercase text-slate-500 block">Bathrooms</span>
                        <span className="text-lg font-bold text-slate-900">{bookingData.bathrooms} {bookingData.bathrooms === 1 ? 'Bathroom' : 'Bathrooms'}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setBookingData(prev => ({ ...prev, bathrooms: Math.max(1, prev.bathrooms - 1) }))}
                          className="w-9 h-9 rounded-xl bg-white border border-slate-300 text-slate-700 font-bold hover:bg-teal-50 hover:text-teal-700">
                          -
                        </button>
                        <button
                          type="button"
                          onClick={() => setBookingData(prev => ({ ...prev, bathrooms: Math.min(6, prev.bathrooms + 1) }))}
                          className="w-9 h-9 rounded-xl bg-white border border-slate-300 text-slate-700 font-bold hover:bg-teal-50 hover:text-teal-700">
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Frequency Choice */}
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-2">Cleaning Frequency</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {[
                      { id: "weekly", label: "Weekly", badge: "20% OFF" },
                      { id: "biweekly", label: "Bi-Weekly", badge: "15% OFF" },
                      { id: "monthly", label: "Monthly", badge: "10% OFF" },
                      { id: "onetime", label: "One-Time", badge: "Standard" }
                    ].map(f => (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setBookingData({ ...bookingData, frequency: f.id })}
                        className={`p-3 rounded-xl border text-center transition-all ${
                          bookingData.frequency === f.id
                            ? "bg-slate-900 text-white border-slate-900 shadow-sm"
                            : "bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300"
                        }`}>
                        <div className="text-xs font-bold block">{f.label}</div>
                        <span className={`text-[10px] font-semibold mt-0.5 inline-block ${
                          bookingData.frequency === f.id ? "text-teal-300" : "text-teal-700"
                        }`}>{f.badge}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Optional Add-ons */}
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-2">Optional Add-ons</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {[
                      { key: "fridge", label: "Inside Refrigerator", price: "+$35" },
                      { key: "oven", label: "Inside Oven Degrease", price: "+$35" },
                      { key: "windows", label: "Interior Window Panes", price: "+$45" },
                      { key: "balcony", label: "Balcony / Patio Sweep", price: "+$30" },
                      { key: "carpetShampoo", label: "Carpet Deep Shampoo", price: "+$60" }
                    ].map(addon => (
                      <label 
                        key={addon.key} 
                        className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer select-none transition-all ${
                          bookingData.addOns[addon.key] 
                            ? "bg-teal-50/80 border-teal-400 text-teal-900 font-bold" 
                            : "bg-slate-50 border-slate-200 text-slate-700"
                        }`}>
                        <div className="flex items-center gap-2">
                          <input 
                            type="checkbox"
                            checked={bookingData.addOns[addon.key]}
                            onChange={(e) => setBookingData({
                              ...bookingData,
                              addOns: { ...bookingData.addOns, [addon.key]: e.target.checked }
                            })}
                            className="rounded text-teal-600 focus:ring-teal-500 w-4 h-4"
                          />
                          <span>{addon.label}</span>
                        </div>
                        <span className="text-teal-700 font-semibold">{addon.price}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Date & Time Slot */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-500 mb-1.5">Preferred Date</label>
                    <input 
                      type="date" 
                      value={bookingData.preferredDate}
                      onChange={(e) => setBookingData({ ...bookingData, preferredDate: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 text-sm font-semibold focus:bg-white focus:border-teal-500 outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-500 mb-1.5">Preferred Time Window</label>
                    <select
                      value={bookingData.preferredTime}
                      onChange={(e) => setBookingData({ ...bookingData, preferredTime: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 text-sm font-semibold focus:bg-white focus:border-teal-500 outline-none">
                      <option value="morning">Morning (8:00 AM - 11:00 AM)</option>
                      <option value="midday">Midday (11:00 AM - 2:00 PM)</option>
                      <option value="afternoon">Afternoon (2:00 PM - 5:00 PM)</option>
                      <option value="evening">Evening (5:00 PM - 8:00 PM)</option>
                    </select>
                  </div>
                </div>

                {/* Customer Details */}
                <div className="space-y-4 pt-2 border-t border-slate-100">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Your Name *</label>
                      <input 
                        type="text" 
                        required
                        placeholder="Sarah Jenkins"
                        value={bookingData.name}
                        onChange={(e) => setBookingData({ ...bookingData, name: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-teal-500 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Email Address *</label>
                      <input 
                        type="email" 
                        required
                        placeholder="sarah@example.com"
                        value={bookingData.email}
                        onChange={(e) => setBookingData({ ...bookingData, email: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-teal-500 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Phone Number *</label>
                      <input 
                        type="tel" 
                        required
                        placeholder="(555) 234-5678"
                        value={bookingData.phone}
                        onChange={(e) => setBookingData({ ...bookingData, phone: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-teal-500 outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Special Notes / Access Instructions</label>
                    <textarea 
                      rows="2"
                      placeholder="e.g., Gate code #4829, friendly golden retriever in yard, please prioritize master bathroom."
                      value={bookingData.notes}
                      onChange={(e) => setBookingData({ ...bookingData, notes: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-teal-500 outline-none resize-none"
                    ></textarea>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-500 hover:to-teal-600 text-white font-heading text-lg font-bold shadow-xl shadow-teal-600/30 hover:shadow-2xl transition-all">
                  Get My Free Quote & Reserve
                </button>

              </form>
            </div>

            {/* Live Pricing Summary Sticky Box */}
            <div className="lg:col-span-5 sticky top-28 space-y-6">
              
              <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-teal-950 text-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-teal-800/40">
                <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
                  <div>
                    <span className="text-xs uppercase font-bold text-teal-400 tracking-wider">Live Quote Summary</span>
                    <h3 className="font-heading text-xl font-bold text-white">Estimated Investment</h3>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-teal-500/20 text-teal-300 flex items-center justify-center">
                    <Icon name="Sparkles" className="w-5 h-5" />
                  </div>
                </div>

                <div className="space-y-3 text-sm text-slate-300 pb-4 border-b border-white/10">
                  <div className="flex justify-between">
                    <span>Base Service</span>
                    <span className="font-semibold text-white capitalize">{bookingData.serviceType} Package</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Property Size</span>
                    <span className="font-semibold text-white">{bookingData.bedrooms} Bed / {bookingData.bathrooms} Bath</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Frequency</span>
                    <span className="font-semibold text-teal-300 capitalize">{bookingData.frequency}</span>
                  </div>
                  
                  {calculatedEstimate.discountSavings > 0 && (
                    <div className="flex justify-between text-amber-400 font-semibold">
                      <span>Frequency Savings ({calculatedEstimate.discountPercent}%)</span>
                      <span>-${calculatedEstimate.discountSavings}</span>
                    </div>
                  )}
                </div>

                <div className="pt-4 flex items-baseline justify-between">
                  <div>
                    <span className="text-xs text-slate-400 block uppercase font-bold">Estimated Total</span>
                    <span className="text-xs text-teal-300">All supplies & insurance included</span>
                  </div>
                  <div className="text-right">
                    <div className="text-4xl font-extrabold font-heading text-white">
                      ${calculatedEstimate.total}
                    </div>
                    {calculatedEstimate.discountSavings > 0 && (
                      <span className="text-xs text-slate-400 line-through">${calculatedEstimate.subtotal}</span>
                    )}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 space-y-2 text-xs text-slate-300">
                  <div className="flex items-center gap-2">
                    <Icon name="Check" className="w-4 h-4 text-teal-400" />
                    <span>Zero upfront deposit required</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Icon name="Check" className="w-4 h-4 text-teal-400" />
                    <span>24h Free Re-Clean Happiness Guarantee</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Icon name="Check" className="w-4 h-4 text-teal-400" />
                    <span>$2,000,000 Liability Insured</span>
                  </div>
                </div>

              </div>

              <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center flex-shrink-0 font-bold">
                  <Icon name="Phone" className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-heading text-base font-bold text-slate-900">Prefer to book over the phone?</h4>
                  <p className="text-xs text-slate-500">Speak with our concierge in under 60 seconds.</p>
                  <a href="tel:18005878748" className="text-teal-700 font-bold text-sm hover:underline block mt-1">
                    (800) LUSTRIVO · (800) 587-8748
                  </a>
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* 12. FOOTER */}
      <footer className="bg-slate-950 text-white border-t border-slate-800 pt-16 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="bg-gradient-to-r from-teal-900/60 via-slate-900 to-teal-950 rounded-3xl p-8 sm:p-10 border border-teal-800/40 mb-16 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-white">
                Your clean space starts here.
              </h3>
              <p className="text-teal-200 text-sm max-w-lg">
                Join hundreds of delighted clients enjoying a sparkling fresh home and office every week.
              </p>
            </div>
            <a href="#quote" className="bg-white hover:bg-teal-50 text-slate-950 font-bold px-8 py-4 rounded-2xl text-base shadow-xl transition-all">
              Book Your Cleaning Now
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
            
            <div className="lg:col-span-2 space-y-4">
              <a href="#" className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-2xl bg-teal-500 flex items-center justify-center text-white">
                  <Icon name="Sparkles" className="w-5 h-5 text-amber-300" />
                </div>
                <span className="font-heading text-2xl font-extrabold tracking-tight text-white">
                  Lustrivo
                </span>
              </a>
              <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
                Lustrivo is a modern cleaning company dedicated to bringing shine, meticulous hygiene, and effortless care to premier residences and commercial spaces.
              </p>
              <div className="pt-2 flex items-center gap-3 text-slate-400">
                <span className="w-8 h-8 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center hover:text-teal-400 cursor-pointer">IG</span>
                <span className="w-8 h-8 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center hover:text-teal-400 cursor-pointer">FB</span>
                <span className="w-8 h-8 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center hover:text-teal-400 cursor-pointer">LI</span>
                <span className="w-8 h-8 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center hover:text-teal-400 cursor-pointer">YT</span>
              </div>
            </div>

            <div>
              <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-teal-400 mb-4">
                Services
              </h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><a href="#services" className="hover:text-white transition-colors">Regular Home Clean</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">Deep Cleaning Reset</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">Move-In / Move-Out</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">Office & Commercial</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">Airbnb Turnover</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">Eco-Friendly Cleaning</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-teal-400 mb-4">
                Explore
              </h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><a href="#pricing" className="hover:text-white transition-colors">Pricing Packages</a></li>
                <li><a href="#what-we-clean" className="hover:text-white transition-colors">What We Clean (A-Z)</a></li>
                <li><a href="#why-us" className="hover:text-white transition-colors">Why Choose Lustrivo</a></li>
                <li><a href="#transformations" className="hover:text-white transition-colors">Before & After Showcase</a></li>
                <li><a href="#reviews" className="hover:text-white transition-colors">Customer Reviews</a></li>
                <li><a href="#faq" className="hover:text-white transition-colors">FAQ & Support</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-teal-400 mb-4">
                Contact & Hours
              </h4>
              <div className="space-y-2.5 text-xs text-slate-400">
                <p className="flex items-center gap-2 text-slate-300">
                  <Icon name="Phone" className="w-4 h-4 text-teal-400" /> (800) LUSTRIVO
                </p>
                <p className="flex items-center gap-2">
                  <Icon name="Mail" className="w-4 h-4 text-teal-400" /> hello@lustrivo.com
                </p>
                <p className="flex items-center gap-2">
                  <Icon name="MapPin" className="w-4 h-4 text-teal-400" /> Nationwide Metro Areas
                </p>
                <p className="pt-2 text-slate-500">
                  Mon – Sun: 7:00 AM – 8:00 PM EST
                </p>
              </div>
            </div>

          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <p>© {new Date().getFullYear()} Lustrivo Inc. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <a href="#" className="hover:text-slate-400">Privacy Policy</a>
              <a href="#" className="hover:text-slate-400">Terms of Service</a>
              <a href="#" className="hover:text-slate-400">Insurance & Bonding Policy</a>
            </div>
          </div>

        </div>
      </footer>

      {/* 13. STICKY MOBILE BOTTOM BOOKING BAR */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-lg border-t border-slate-200 p-3 shadow-2xl flex items-center gap-3">
        <a href="tel:18005878748" className="w-12 h-12 rounded-xl bg-slate-100 text-slate-800 flex items-center justify-center flex-shrink-0">
          <Icon name="Phone" className="w-5 h-5" />
        </a>
        <a 
          href="#quote"
          className="flex-1 bg-gradient-to-r from-teal-600 to-teal-700 text-white font-bold py-3 rounded-xl text-center shadow-lg shadow-teal-600/30 flex items-center justify-center gap-2 text-sm">
          <Icon name="Sparkles" className="w-4 h-4 text-amber-300" />
          <span>Book Now (from $49)</span>
        </a>
      </div>

      {/* 14. LIVE TOAST NOTIFICATION */}
      {toastMessage && (
        <div className="fixed bottom-20 sm:bottom-6 left-4 sm:left-6 z-50 bg-slate-900/95 backdrop-blur-md text-white text-xs font-semibold px-4 py-3 rounded-2xl shadow-2xl border border-teal-500/40 flex items-center gap-3 animate-fade-in">
          <span className="w-2.5 h-2.5 rounded-full bg-teal-400 animate-ping"></span>
          <span>{toastMessage}</span>
          <button onClick={() => setToastMessage(null)} className="text-slate-400 hover:text-white ml-2">
            <Icon name="X" className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* 15. BOOKING SUCCESS CONFIRMATION MODAL */}
      {bookingSuccessModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 animate-scale-up text-left">
            
            <div className="w-16 h-16 rounded-3xl bg-teal-100 text-teal-600 flex items-center justify-center mx-auto mb-4">
              <Icon name="BadgeCheck" className="w-8 h-8" />
            </div>

            <div className="text-center space-y-1 mb-6">
              <span className="text-xs font-bold uppercase tracking-widest text-teal-700">Booking Confirmed</span>
              <h3 className="font-heading text-2xl font-extrabold text-slate-900">
                You're All Set, {bookingSuccessModal.name}!
              </h3>
              <p className="text-xs text-slate-500">
                Reference ID: <strong className="text-slate-900 font-mono">{bookingSuccessModal.refNumber}</strong>
              </p>
            </div>

            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 space-y-2 text-xs text-slate-700 mb-6">
              <div className="flex justify-between">
                <span className="text-slate-500">Package:</span>
                <span className="font-bold text-slate-900 capitalize">{bookingSuccessModal.serviceType} Package</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Specs:</span>
                <span className="font-bold text-slate-900">{bookingSuccessModal.bedrooms} Bed / {bookingSuccessModal.bathrooms} Bath</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Date & Window:</span>
                <span className="font-bold text-slate-900">{bookingSuccessModal.preferredDate} ({bookingSuccessModal.preferredTime})</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-slate-200">
                <span className="text-slate-500">Estimated Total:</span>
                <span className="font-extrabold text-teal-700 text-sm">${bookingSuccessModal.estimate.total}</span>
              </div>
            </div>

            <p className="text-xs text-slate-500 text-center mb-6">
              A detailed confirmation email has been sent to <strong>{bookingSuccessModal.email}</strong>. Our concierge will contact you 24 hours prior to confirm arrival access.
            </p>

            <button
              onClick={() => setBookingSuccessModal(null)}
              className="w-full py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm shadow-md transition-all">
              Done & Return Home
            </button>

          </div>
        </div>
      )}

    </div>
  );
}

// Mount the React Application
const rootElement = document.getElementById("root");
if (rootElement) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(<App />);
}
