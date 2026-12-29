import {
  ServiceItem,
  ProjectItem,
  PricingTier,
  FlatRateItem,
  TestimonialItem,
  TeamMember,
  FaqItem,
} from '../types';

export const ASSETS = {
  heroHandyman: '/src/assets/images/hero_handyman_portrait_1798553554237.jpg',
  plumbing: '/src/assets/images/service_plumbing_repair_1798553555546.jpg',
  electrical: '/src/assets/images/service_electrical_work_1798553555827.jpg',
  carpentry: '/src/assets/images/service_carpentry_woodwork_1798553556053.jpg',
  team: '/src/assets/images/about_team_craftsmen_1798553557611.jpg',
  kitchenRemodel: '/src/assets/images/project_kitchen_remodel_1798553556158.jpg',
} as const;

export const BUSINESS_INFO = {
  brand: 'Handy Buddy',
  phone: '(512) 555-0194',
  email: 'dispatch@handybuddyhome.com',
  address: '1420 South Congress Ave, Suite 210, Austin, TX 78704',
  hours: 'Mon–Sat: 7:00 AM – 7:00 PM · Sun: Emergency Only',
  serviceRadius: 'Greater Austin & Surrounding Suburbs (25-Mile Radius)',
};

export const TRUST_METRICS = [
  { value: '12+ yrs', label: 'Residential Trade Experience' },
  { value: '4,820', label: 'Completed Repair & Remodel Jobs' },
  { value: '4.9 / 5', label: 'Average Homeowner Rating' },
  { value: 'Same-Day', label: 'Priority Dispatch Available' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'plumbing-repair',
    number: '01.',
    title: 'Plumbing Repair & Fixtures',
    category: 'Plumbing',
    shortDescription:
      'Leak detection, faucet replacements, under-sink repiping, toilet rebuilds, and garbage disposal installations with clean pressure testing.',
    fullDescription:
      'From persistent under-sink drips to complete bathroom fixture upgrades, our licensed technicians diagnose root causes rather than applying temporary patches. We arrive stocked with brass fittings, supply lines, and seals to finish most plumbing visits in one appointment.',
    startingPrice: '$95',
    duration: '1–2 hrs',
    image: ASSETS.plumbing,
    imageAlt: 'Licensed plumber tightening brass sink piping under a modern bathroom vanity',
    featured: true,
    includes: [
      'Kitchen & bathroom faucet installation',
      'Under-sink trap & braided supply line replacement',
      'Running toilet internal valve & flapper rebuild',
      'Garbage disposal swap & leak verification',
      'Shut-off valve replacement & water pressure check',
      'Full cleanup with dry-paper leak test sign-off',
    ],
    process: [
      { step: 'Shut-off & Diagnosis', detail: 'Isolate the fixture zone and inspect supply lines, traps, and gaskets.' },
      { step: 'Upfront Quote Approval', detail: 'Confirm flat-rate labor and parts before turning a single wrench.' },
      { step: 'Precision Repair & Test', detail: 'Install commercial-grade parts and run a 10-minute pressurized leak check.' },
    ],
    warrantyNote: '12-month workmanship guarantee on all installed fixtures, seals, and supply lines.',
  },
  {
    id: 'electrical-work',
    number: '02.',
    title: 'Electrical & Lighting Upgrades',
    category: 'Electrical',
    shortDescription:
      'Panel diagnostics, GFCI outlet swaps, smart dimmer installations, ceiling fans, and recessed lighting wired cleanly to current code.',
    fullDescription:
      'Safe, tidy residential electrical work performed by experienced technicians who respect your home and panel labeling. Whether you are updating kitchen pendant fixtures, adding GFCI protection in a bath, or troubleshooting a tripping breaker, every circuit is tested with calibrated meters.',
    startingPrice: '$110',
    duration: '1–3 hrs',
    image: ASSETS.electrical,
    imageAlt: 'Electrician testing a modern residential breaker panel with insulated orange tools',
    featured: true,
    includes: [
      'GFCI & AFCI safety outlet upgrades',
      'Smart dimmer switches & multi-way switch wiring',
      'Ceiling fan mounting, balancing & wiring',
      'Pendant, chandelier & recessed LED retrofits',
      'Circuit breaker inspection & panel labeling',
      'Voltage drop & ground continuity verification',
    ],
    process: [
      { step: 'Circuit Verification', detail: 'Confirm breaker isolation and verify zero voltage before opening boxes.' },
      { step: 'Code-Compliant Wiring', detail: 'Secure proper gauge connections, ground lugs, and box fill clearances.' },
      { step: 'Load Testing & Labeling', detail: 'Test every outlet and switch under load and update your panel directory.' },
    ],
    warrantyNote: '12-month labor warranty and full adherence to residential NEC safety standards.',
  },
  {
    id: 'custom-carpentry',
    number: '03.',
    title: 'Custom Carpentry & Trim',
    category: 'Carpentry',
    shortDescription:
      'Floating shelves, door hanging, crown molding, baseboard repairs, cabinet alignment, and built-in storage tailored to your walls.',
    fullDescription:
      'Crisp miters, flush reveals, and level installs make the difference between a DIY attempt and lasting finish carpentry. Our carpenters bring portable track saws, laser levels, and dust-extraction sanders so your living space stays clean throughout the build.',
    startingPrice: '$125',
    duration: '2–4 hrs',
    image: ASSETS.carpentry,
    imageAlt: 'Carpenter leveling and measuring custom light oak floating shelves on a white wall',
    featured: true,
    includes: [
      'Solid-wood floating shelves & heavy stud anchoring',
      'Interior & exterior door planing, hanging & locksets',
      'Baseboard, casing & crown molding replacement',
      'Kitchen cabinet hinge adjustment & soft-close upgrades',
      'Custom closet shelving & entryway mudroom benches',
      'HEPA vacuum dust containment during cutting',
    ],
    process: [
      { step: 'Laser Layout & Stud Mapping', detail: 'Mark plumb lines and locate solid framing for load-bearing anchors.' },
      { step: 'Precision Cutting & Fit', detail: 'Scribe and cut trim to tight wall contours for seamless miter joints.' },
      { step: 'Fastening & Finish Prep', detail: 'Set brad nails, fill holes flush, and caulk seams ready for paint.' },
    ],
    warrantyNote: '12-month structural mounting guarantee on shelving, doors, and trim work.',
  },
  {
    id: 'drywall-painting',
    number: '04.',
    title: 'Drywall Repair & Interior Painting',
    category: 'General',
    shortDescription:
      'Seamless hole patching, texture matching, water-stain priming, accent walls, and crisp trim painting with zero splatter.',
    fullDescription:
      'From post-plumbing drywall cutouts to refreshing high-traffic hallways, we mask floors carefully, feather joint compound invisibly, and apply two even coats of low-VOC architectural paint.',
    startingPrice: '$90',
    duration: '2–5 hrs',
    featured: false,
    includes: [
      'Plumbing cutout & doorknob hole drywall patching',
      'Orange-peel, knockdown & smooth skim-coat matching',
      'Stain-blocking primer application',
      'Interior room, ceiling & baseboard painting',
      'Cabinet touch-ups & caulking refresh',
      'Drop-cloth protection & paint edge masking',
    ],
    process: [
      { step: 'Masking & Prep', detail: 'Cover floors and furniture, remove switch plates, and clean wall surfaces.' },
      { step: 'Patch & Feather Sand', detail: 'Apply fiberglass mesh and multi-stage compound for flat seams.' },
      { step: 'Prime & Two-Coat Finish', detail: 'Roll uniform low-VOC finish coats and inspect edges under bright light.' },
    ],
    warrantyNote: 'Color-match verification and 12-month anti-peel workmanship warranty.',
  },
  {
    id: 'fixture-mounting',
    number: '05.',
    title: 'TV Mounting & Appliance Hookup',
    category: 'General',
    shortDescription:
      'Secure wall-mounted TVs with concealed cords, heavy mirrors, curtain hardware, dishwashers, and washer/dryer hookups.',
    fullDescription:
      'Skip the guesswork of hollow-wall anchors and uneven brackets. We verify stud spacing, mount heavy electronics and decor securely, conceal low-voltage cabling, and level appliances cleanly.',
    startingPrice: '$85',
    duration: '1–2 hrs',
    featured: false,
    includes: [
      'Fixed, tilting & full-motion TV wall mounts',
      'In-wall cable management & soundbar mounting',
      'Heavy gallery art, mirrors & window blinds',
      'Dishwasher & over-the-range microwave installs',
      'Washer/dryer venting & braided hose hookups',
      'Smart doorbell, lock & thermostat installation',
    ],
    process: [
      { step: 'Placement Review', detail: 'Confirm ideal eye-level height and stud locations before drilling.' },
      { step: 'Anchored Mounting', detail: 'Install rated lag bolts or toggle systems tested to exceed load rating.' },
      { step: 'Clean Cable Finish', detail: 'Route cords neatly, test operation, and vacuum all drywall dust.' },
    ],
    warrantyNote: '12-month mounting stability and appliance hookup guarantee.',
  },
  {
    id: 'preventive-maintenance',
    number: '06.',
    title: 'Seasonal Home Maintenance',
    category: 'General',
    shortDescription:
      'Comprehensive biannual punch-list inspections covering weatherstripping, caulking, deck sealing, gutter clearing, and smoke detectors.',
    fullDescription:
      'Prevent expensive emergency repairs with a structured half-day home checkup. We knock out your accumulating honey-do list in one organized visit while inspecting roof lines, plumbing stops, exterior caulk, and safety devices.',
    startingPrice: '$195',
    duration: 'Half-day',
    featured: false,
    includes: [
      'Smoke & carbon monoxide detector battery replacement',
      'Exterior door weatherstripping & threshold tuning',
      'Bathroom & kitchen silicone caulk renewal',
      'HVAC filter swap & dryer vent lint inspection',
      'Loose hinge, handle & drawer slide tightening',
      'Written priority checklist of future wear items',
    ],
    process: [
      { step: 'Room-by-Room Walkthrough', detail: 'Document every item on your list plus visible moisture or air leaks.' },
      { step: 'Punch-List Execution', detail: 'Complete prioritized repairs systematically from exterior to interior.' },
      { step: 'Home Health Summary', detail: 'Deliver a concise summary of completed work and recommended follow-ups.' },
    ],
    warrantyNote: 'Includes priority scheduling discount for returning maintenance clients.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'south-congress-kitchen',
    title: 'Kitchen Fixture & Lighting Refresh',
    category: 'Kitchen & Bath',
    neighborhood: 'South Congress',
    duration: '3 days',
    completedDate: 'Nov 2026',
    investment: '$3,450',
    summary:
      'Upgraded a dated builder-grade kitchen with brass pendant lighting, deep apron sink plumbing, brushed cabinet hardware, and full island trim alignment.',
    challenge:
      'Uneven ceiling junction boxes, corroded under-sink shut-off valves, and mismatched cabinet drawer reveals caused functional frustrations and visual clutter.',
    solution:
      'Repositioned three pendant drops with smart dimmers, replaced both angle stops and trap assembly with quarter-turn brass valves, re-aligned 22 soft-close hinges, and installed custom oak island trim.',
    image: ASSETS.kitchenRemodel,
    imageAlt: 'Completed modern white kitchen renovation with warm oak island and brass pendant lights',
    leadTech: 'Marcus Bennett',
    deliverables: [
      '3 pendant lights wired on smart dimmer circuit',
      'Farmhouse sink faucet & brass supply assembly',
      '22 cabinet doors aligned with soft-close dampers',
      'Full island toe-kick & silicone perimeter sealing',
    ],
  },
  {
    id: 'hyde-park-shelving',
    title: 'Living Room Floating Oak Shelving',
    category: 'Carpentry',
    neighborhood: 'Hyde Park',
    duration: '1 day',
    completedDate: 'Oct 2026',
    investment: '$1,180',
    summary:
      'Custom fabricated and blind-mounted four solid white oak floating shelves spanning 8 feet with concealed steel brackets anchored across five studs.',
    challenge:
      'A 1950s plaster-over-lath wall sat slightly out of plumb by 3/8 inch, making standard store-bought brackets gap noticeably.',
    solution:
      'Scribed rear shelf edges to match wall contours cleanly, anchored heavy-duty steel cleats directly into framing studs, and finished edges flush with existing window casing.',
    image: ASSETS.carpentry,
    imageAlt: 'Carpenter installing custom white oak floating shelves with precision level',
    leadTech: 'Daniel Reyes',
    deliverables: [
      '4 solid white oak shelves (96 in × 10 in)',
      'Concealed welded steel stud brackets rated to 90 lbs',
      'Custom scribed rear edge against plaster wall',
      'Zero-dust installation & wall touch-up',
    ],
  },
  {
    id: 'barton-creek-panel',
    title: 'Breaker Panel Audit & GFCI Upgrade',
    category: 'Electrical',
    neighborhood: 'Barton Creek',
    duration: '4 hrs',
    completedDate: 'Sep 2026',
    investment: '$780',
    summary:
      'Resolved nuisance tripping in a home workshop and brought kitchen and garage outlets up to current GFCI protection standards.',
    challenge:
      'Unlabeled breakers and two backstabbed outlets created intermittent power drops whenever high-draw appliances ran simultaneously.',
    solution:
      'Re-terminated loose bus lugs, replaced faulty outlets with commercial-grade screw-terminal GFCI units, balanced loads across breakers, and applied a crisp laminated panel directory.',
    image: ASSETS.electrical,
    imageAlt: 'Licensed electrician inspecting and labeling a clean residential electrical breaker panel',
    leadTech: 'Hannah Okafor',
    deliverables: [
      'Full 200A panel thermal & torque inspection',
      '6 commercial-grade GFCI outlets installed',
      'Load balancing across 3 kitchen/garage circuits',
      'Printed laminated breaker directory card',
    ],
  },
  {
    id: 'mueller-vanity-plumbing',
    title: 'Double Vanity Brass Trap Conversion',
    category: 'Plumbing',
    neighborhood: 'Mueller',
    duration: '3 hrs',
    completedDate: 'Aug 2026',
    investment: '$540',
    summary:
      'Eliminated chronic slow draining and odors in a primary bathroom by rebuilding both under-sink traps and replacing aging flexible drain lines.',
    challenge:
      'Previous accordion-style plastic drain pipes trapped debris and leaked slowly onto the oak vanity shelf.',
    solution:
      'Installed rigid chrome and brushed brass P-trap assemblies, new pop-up drains, and braided steel supply lines with clean escutcheon plates and 15-minute flood testing.',
    image: ASSETS.plumbing,
    imageAlt: 'Plumber tightening clean chrome and brass sink piping beneath a white marble vanity',
    leadTech: 'Marcus Bennett',
    deliverables: [
      'Dual rigid chrome/brass P-trap assemblies',
      '4 braided stainless steel supply lines',
      '2 quarter-turn shut-off angle valves',
      'Silicone deck seal & leak-test verification',
    ],
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'standard-visit',
    name: 'Standard Repair',
    subtitle: 'Ideal for 1–2 quick fixes, leaks, outlets, or hardware mounting.',
    flatPrice: '$129',
    flatUnit: 'first hour · $85/hr after',
    annualPrice: '$99',
    annualUnit: 'first hour (Member rate)',
    features: [
      'One licensed multi-trade technician',
      'Standard fasteners & sealants included',
      'Upfront estimate before work begins',
      '12-month workmanship guarantee',
      'Full jobsite sweep & debris removal',
    ],
    ctaLabel: 'Book Standard Visit',
  },
  {
    id: 'half-day-pro',
    name: 'Half-Day Pro',
    subtitle: 'Best value for knocking out a 4-hour home repair punch list.',
    flatPrice: '$349',
    flatUnit: '4 hours flat labor',
    annualPrice: '$289',
    annualUnit: '4 hours (2 visits included/yr)',
    recommended: true,
    features: [
      'Up to 4 full hours with lead craftsman',
      'Combine plumbing, electrical & carpentry',
      'Free hardware pickup from local supply',
      'Priority same-week booking window',
      '12-month workmanship guarantee',
    ],
    ctaLabel: 'Book Half-Day Pro',
  },
  {
    id: 'full-day-crew',
    name: 'Full-Day Project',
    subtitle: 'Dedicated full-day capacity for room refreshes and installs.',
    flatPrice: '$640',
    flatUnit: '8 hours flat labor',
    annualPrice: '$540',
    annualUnit: '8 hours (Member rate)',
    features: [
      '8 dedicated hours on your property',
      'Ideal for shelving, doors, trim & fixtures',
      'Detailed materials receipt transparency',
      'Same-day emergency slot priority',
      'Post-project quality walkthrough',
    ],
    ctaLabel: 'Book Full-Day Project',
  },
];

export const FLAT_RATE_MENU: FlatRateItem[] = [
  { service: 'Kitchen or Bathroom Faucet Swap', category: 'Plumbing', estimate: '$135 – $185', typicalTime: '1 hr' },
  { service: 'Running Toilet Internal Rebuild', category: 'Plumbing', estimate: '$95 – $140', typicalTime: '45 min' },
  { service: 'Garbage Disposal Replacement', category: 'Plumbing', estimate: '$165 – $225', typicalTime: '1.5 hrs' },
  { service: 'Ceiling Fan Installation (Existing Box)', category: 'Electrical', estimate: '$145 – $210', typicalTime: '1.5 hrs' },
  { service: 'GFCI Outlet or Smart Dimmer Upgrade', category: 'Electrical', estimate: '$95 – $135', typicalTime: '45 min' },
  { service: 'Recessed LED Light Retrofit (Per Pair)', category: 'Electrical', estimate: '$180 – $260', typicalTime: '2 hrs' },
  { service: 'Interior Door Alignment & Lockset Swap', category: 'Carpentry', estimate: '$110 – $165', typicalTime: '1 hr' },
  { service: 'Floating Shelf Mounting (Up to 3 Shelves)', category: 'Carpentry', estimate: '$155 – $240', typicalTime: '2 hrs' },
  { service: 'TV Wall Mounting & Cord Concealment', category: 'General', estimate: '$115 – $195', typicalTime: '1 hr' },
  { service: 'Drywall Hole Patch & Texture Match', category: 'General', estimate: '$120 – $220', typicalTime: '2 hrs' },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    name: 'Rachel Lindholm',
    role: 'Homeowner',
    neighborhood: 'South Congress',
    serviceUsed: 'Half-Day Pro',
    rating: 5,
    quote:
      'We had been putting off five separate repairs across plumbing and carpentry for six months. Marcus knocked out every single item in four hours flat, including fixing a sticking back door two other contractors ignored.',
    outcome: '5 repairs completed in 1 visit · $349 flat labor',
  },
  {
    id: 't2',
    name: 'David & Priya Patel',
    role: 'Homeowners',
    neighborhood: 'Mueller',
    serviceUsed: 'Electrical & Lighting',
    rating: 5,
    quote:
      'Hannah labeled our entire breaker panel and swapped three dining fixtures to smart dimmers without leaving a speck of dust on the table. Having the quote locked before work started took all the stress out of hiring help.',
    outcome: 'Zero surprise fees · 100% pass on inspection',
  },
  {
    id: 't3',
    name: 'Tomás Herrera',
    role: 'Property Manager',
    neighborhood: 'Hyde Park',
    serviceUsed: 'Ongoing Maintenance',
    rating: 5,
    quote:
      'Handy Buddy handles turnover repairs across eight of our rental duplexes. They show up inside the window they promise, send photo proof on completion, and keep tenants happy with respectful communication.',
    outcome: '8 properties maintained · Avg 24-hr turnaround',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'marcus',
    name: 'Marcus Bennett',
    role: 'Founder & Lead Craftsman',
    experience: '14 yrs experience',
    specialty: 'Finish Carpentry & Plumbing',
    license: 'TX Master Multi-Trade',
    bio: 'Built Handy Buddy to bring punctual scheduling, upfront rates, and clean jobsite habits to everyday homeowners.',
  },
  {
    id: 'hannah',
    name: 'Hannah Okafor',
    role: 'Senior Electrical Technician',
    experience: '10 yrs experience',
    specialty: 'Residential Wiring & Lighting',
    license: 'Licensed Journeyman',
    bio: 'Specializes in smart lighting retrofits, panel troubleshooting, and clean code-compliant outlet upgrades.',
  },
  {
    id: 'daniel',
    name: 'Daniel Reyes',
    role: 'Carpentry & Maintenance Pro',
    experience: '16 yrs experience',
    specialty: 'Custom Cabinetry & Doors',
    license: 'OSHA-30 Certified',
    bio: 'Known for razor-sharp miter joints, solid wall anchoring, and solving tricky structural quirks in older homes.',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'f1',
    category: 'Pricing',
    question: 'Do you charge a hidden trip or diagnostic fee?',
    answer:
      'Never. Standard visits start with a transparent first-hour rate that covers arrival, diagnosis, and repair time. You always approve the written estimate before we start any work.',
  },
  {
    id: 'f2',
    category: 'Booking',
    question: 'How soon can a technician come to my home?',
    answer:
      'Most standard appointments are scheduled within 24 to 48 hours. For urgent leaks, tripping breakers, or broken exterior locks, we reserve dedicated same-day priority slots Monday through Saturday.',
  },
  {
    id: 'f3',
    category: 'Warranty',
    question: 'What does your 12-month workmanship guarantee cover?',
    answer:
      'Every repair, fixture installation, and mounting project we perform is backed for a full 12 months. If a seal drips, a shelf shifts, or a connection loosens due to our labor, we return and fix it at zero charge.',
  },
  {
    id: 'f4',
    category: 'Pricing',
    question: 'Should I buy fixtures and parts ahead of time?',
    answer:
      'You are welcome to supply your own faucets, light fixtures, or TV mounts. If you prefer, we can source commercial-grade parts locally and bill them at exact receipt cost with no markup.',
  },
  {
    id: 'f5',
    category: 'Emergency',
    question: 'Are your technicians background-checked and insured?',
    answer:
      'Yes. Every Handy Buddy technician is a full-time, background-checked employee—never an unvetted subcontractor—covered by $2M in general liability insurance.',
  },
  {
    id: 'f6',
    category: 'Booking',
    question: 'Can I combine plumbing, electrical, and carpentry in one visit?',
    answer:
      'Absolutely. Our Half-Day Pro and Full-Day Project packages are designed specifically for multi-trade punch lists so you pay one booking fee instead of coordinating three separate contractors.',
  },
];

export const SERVICE_AREAS = [
  'South Congress',
  'Hyde Park',
  'Mueller',
  'Barton Creek',
  'Zilker',
  'East Austin',
  'Westlake Hills',
  'Tarrytown',
  'Allandale',
  'Round Rock',
  'Cedar Park',
  'Sunset Valley',
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Request Your Slot',
    description:
      'Share your repair list, preferred day, and optional notes online or by phone in under two minutes.',
  },
  {
    number: '02',
    title: 'Approve Upfront Price',
    description:
      'Your technician arrives on time, inspects the job, and confirms a clear flat-rate quote before starting.',
  },
  {
    number: '03',
    title: 'Done Right & Guaranteed',
    description:
      'Work is completed cleanly, tested thoroughly, and backed by our 12-month written workmanship warranty.',
  },
];
