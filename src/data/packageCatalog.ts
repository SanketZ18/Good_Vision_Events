export interface PackageTier {
  name: string;
  price: string;
  includes: readonly string[];
  note?: string;
}

export interface PackageEvent {
  name: string;
  category: string;
  categoryId: "personalFamily" | "weddingPreWedding" | "corporateBusiness" | "specialCultural";
  description: string;
  tiers: readonly PackageTier[];
  note?: string;
}

export interface PackageCategory {
  name: string;
  id: PackageEvent["categoryId"];
  intro: string;
}

export function packageEventSlug(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export const PACKAGE_CATEGORIES: readonly PackageCategory[] = [
  {
    name: "Personal & Family Celebrations",
    id: "personalFamily",
    intro: "Warm, thoughtfully planned celebrations for milestones, family traditions and the moments that bring everyone together.",
  },
  {
    name: "Wedding & Pre-Wedding Celebrations",
    id: "weddingPreWedding",
    intro: "From the first ceremony to the final send-off, with every guest, vendor and beautiful detail considered.",
  },
  {
    name: "Corporate & Business Events",
    id: "corporateBusiness",
    intro: "Professional events with clear objectives, polished production and a dependable on-ground team.",
  },
  {
    name: "Special & Cultural Celebrations",
    id: "specialCultural",
    intro: "Meaningful cultural and community gatherings shaped with tradition, atmosphere and careful coordination.",
  },
] as const;

export const PACKAGE_EVENTS: readonly PackageEvent[] = [
  {
    name: "Birthday Parties - Kids & Adults",
    category: "Personal & Family Celebrations",
    categoryId: "personalFamily",
    description: "Joyful birthday celebrations for children, adults and milestone moments, styled around the guest of honour.",
    tiers: [
      { name: "Basic Package", price: "₹6,999–₹15,000", includes: ["Balloon theme decoration", "Decorative backdrop", "Cake table setup", "Welcome board", "Setup and teardown", "Suitable for up to 30 guests"] },
      { name: "Standard Package", price: "₹20,000–₹40,000", includes: ["All Basic package services", "Custom theme styling", "On-day event coordinator", "Games or magician for kids", "Basic sound system", "Suitable for 30–60 guests"] },
      { name: "Premium Package", price: "₹60,000–₹1,20,000", includes: ["All Standard package services", "Photographer", "DJ with sound and lights", "Custom cake", "Entertainer", "Venue coordination", "Suitable for 60–120 guests"] },
      { name: "Royal Package", price: "₹2,00,000+", includes: ["All Premium package services", "Floral entrance decoration", "Professional emcee", "360° photo booth", "Live entertainment", "Catering management", "Suitable for 200+ guests"], note: "Starting from" },
    ],
  },
  {
    name: "Baby Showers & Dohale Jevan",
    category: "Personal & Family Celebrations",
    categoryId: "personalFamily",
    description: "A beautiful baby shower blending traditional rituals, family moments and playful details.",
    tiers: [
      { name: "Basic Package", price: "₹2,500–₹5,000", includes: ["Balloon arch or traditional Dohale backdrop", "Welcome board", "Decorative seating setup"] },
      { name: "Standard Package", price: "₹6,000–₹12,000", includes: ["All Basic package services", "Decorative stage or floral jhula", "Flower jewellery", "Dessert table", "Photo corner"] },
      { name: "Premium Package", price: "₹12,000–₹17,000+", includes: ["Customized backdrop or decorated swing", "Fresh floral decoration", "Customized cake", "Fun games and activities", "Photographer"], note: "Starting from" },
    ],
  },
  {
    name: "Private Dinners & Surprise Celebrations",
    category: "Personal & Family Celebrations",
    categoryId: "personalFamily",
    description: "Intimate dinners, proposals, surprise parties and family gatherings designed around the moment.",
    tiers: [
      { name: "Basic Package", price: "₹2,500–₹5,000", includes: ["Balloon, rose-petal and fairy-light decoration", "Room, terrace or car-boot setup", "Candle table for two", "Welcome board", "Photo hanging or neon sign"] },
      { name: "Standard Package", price: "₹6,000–₹15,000", includes: ["Private rooftop, terrace or indoor cabana setup", "Decorative drapes, flowers and candles", "Three-course meal for two with welcome drinks", "Background music", "Cake"] },
      { name: "Premium Package", price: "₹20,000–₹50,000", includes: ["Poolside, lawn or villa venue coordination", "Live singer or violinist", "Photographer or videographer", "Fresh flower styling", "Customized cake", "Proposal or surprise-reveal choreography"] },
    ],
  },
  {
    name: "Anniversary Celebrations",
    category: "Personal & Family Celebrations",
    categoryId: "personalFamily",
    description: "A memorable anniversary experience shaped around your story, style and guest list, with arrangements tailored to the milestone.",
    tiers: [
      { name: "Basic Package", price: "₹5,000–₹15,000", includes: ["Home or small-hall decoration", "Decorative backdrop", "Entrance styling"] },
      { name: "Standard Package", price: "₹25,000–₹50,000", includes: ["All Basic package services", "Stage decoration", "Couple seating", "Floral decoration", "Photo backdrop", "On-day coordinator"] },
      { name: "Premium Package", price: "₹50,000–₹1,00,000", includes: ["All Standard package services", "Sound and lighting", "Host or anchor", "Performance scheduling"] },
      { name: "Royal Package", price: "₹1,50,000+", includes: ["Multi-function celebration arrangements", "DJ and live entertainment", "LED wall", "Choreography coordination", "Guest management"], note: "Starting from" },
    ],
  },
  {
    name: "Naming Ceremonies & Traditional Functions",
    category: "Personal & Family Celebrations",
    categoryId: "personalFamily",
    description: "Culturally attentive planning for Barse, cradle ceremonies, Annaprashan, Mundan and similar traditional family functions.",
    tiers: [
      { name: "Basic Package", price: "₹1,500–₹3,500", includes: ["Balloon backdrop", "Baby's name board", "Simple cradle decoration", "Welcome board"] },
      { name: "Standard Package", price: "₹4,000–₹6,000", includes: ["Floral cradle or jhula", "Flower arch or backdrop", "Marigold and jasmine decoration", "Name-reveal board"] },
      { name: "Premium Package", price: "₹6,000–₹10,000", includes: ["Customized backdrop", "Floral cradle", "Wall or ceiling drapes", "Balloon and floral decoration", "Name-reveal setup"] },
      { name: "Grand Package", price: "₹25,000–₹60,000", includes: ["Hall function arrangements for 60–150 guests", "Stage and cradle decoration", "Sound system", "Photographer", "Dessert table", "Pandit and ritual coordination", "Return gifts", "Catering management"] },
    ],
  },
  {
    name: "Retirement & Farewell Parties",
    category: "Personal & Family Celebrations",
    categoryId: "personalFamily",
    description: "Warm farewells with memory displays, speeches and a celebration worthy of the journey.",
    tiers: [
      { name: "Basic Package", price: "₹1,500–₹5,000", includes: ["Retirement or farewell banner", "Rosette or balloon backdrop", "180-balloon arch", "Photo wall"] },
      { name: "Standard Package", price: "₹15,000–₹35,000", includes: ["Stage and backdrop", "Host", "Cake", "Sound system", "Tribute photo or video screen", "Event coordinator"] },
      { name: "Premium Package", price: "₹60,000–₹1,50,000", includes: ["Banquet hall arrangements for 60–120 guests", "Complete decoration", "Photographer", "DJ or live ghazal/classical music", "Tribute video", "Customized cake", "On-day coordinator"] },
      { name: "Corporate Office Farewell Package", price: "₹15,000–₹30,000", includes: ["Branded backdrop", "Host", "Sound system", "Cake and gifting arrangements", "Workplace setup"] },
    ],
  },
  {
    name: "Gender Reveal Celebrations",
    category: "Personal & Family Celebrations",
    categoryId: "personalFamily",
    description: "A personalised gender reveal with a creative setup, family activities and a memorable reveal moment.",
    tiers: [
      { name: "Basic Package", price: "₹4,000–₹8,000", includes: ["Pink-and-blue themed backdrop", "Reveal box or balloon pop", "He or She signage"] },
      { name: "Standard Package", price: "₹8,500–₹15,000", includes: ["All Basic package services", "Reveal corner with confetti cannon", "Styled dessert table", "Reveal cake", "Photo corner"] },
      { name: "Premium Package", price: "₹25,000–₹50,000", includes: ["Clubhouse or hall setup", "Host and games", "Photographer", "Floral decoration", "Reveal cake", "Guest favours"] },
    ],
  },
  {
    name: "Engagement & Roka Ceremonies",
    category: "Wedding & Pre-Wedding Celebrations",
    categoryId: "weddingPreWedding",
    description: "Elegant engagement and Roka celebrations with a polished ring ceremony setup and welcoming guest experience.",
    tiers: [
      { name: "Basic Package", price: "₹5,000–₹15,000", includes: ["Home or small-hall decoration", "Floral entrance", "Decorative backdrop", "Ring-exchange table"] },
      { name: "Standard Package", price: "₹25,000–₹50,000", includes: ["Stage decoration", "Couple seating", "Floral decoration", "Photo backdrop", "On-day coordinator"] },
      { name: "Premium Package", price: "₹50,000–₹1,00,000", includes: ["All Standard package services", "Sound and lighting", "Host", "Ring-exchange sequence coordination", "Photographer coordination", "Small cocktail or dinner setup"] },
      { name: "Royal Package", price: "₹1,50,000+", includes: ["Hotel or banquet venue coordination", "Complete stage production", "LED screen", "Professional anchor", "Live entertainment", "Guest management"], note: "Starting from" },
    ],
  },
  {
    name: "Haldi, Mehendi & Sangeet",
    category: "Wedding & Pre-Wedding Celebrations",
    categoryId: "weddingPreWedding",
    description: "Colourful pre-wedding functions with coordinated decor, music, dance and themed photography moments.",
    tiers: [
      { name: "Basic Package", price: "₹5,000–₹15,000", includes: ["Haldi or Mehendi decoration for home or hall", "Decorative backdrop", "Seating arrangements", "Props", "Flower petals"] },
      { name: "Standard Package", price: "₹25,000–₹60,000", includes: ["Themed decoration and entrance", "Mehendi seating and artist coordination", "Photo corner", "Daytime DJ or sound setup", "Alternatively, a complete Sangeet evening of 1–3 hours with family choreography coordination"] },
      { name: "Premium Package", price: "₹1,60,000–₹4,00,000", includes: ["Sangeet arrangements for approximately 300 guests", "Stage and themed decoration", "Line-array sound system", "Moving-head lights", "DJ", "Anchor", "Choreography coordination"] },
    ],
  },
  {
    name: "Complete Wedding Planning",
    category: "Wedding & Pre-Wedding Celebrations",
    categoryId: "weddingPreWedding",
    description: "End-to-end wedding planning, from venue and mandap styling to vendor coordination, guest hospitality and the final send-off.",
    note: "All prices exclude venue and catering.",
    tiers: [
      { name: "Day-of Coordination Package", price: "₹30,000–₹80,000", includes: ["Vendor check-ins", "Event timeline and run-of-show", "On-ground event team", "Event-day troubleshooting"] },
      { name: "Standard Package", price: "₹1,30,000–₹2,00,000", includes: ["Complete wedding planning", "Mandap and stage decoration", "Vendor negotiation and coordination", "Event timeline and run-of-show", "Team of 4–8 members", "Suitable for 200–300 guests"] },
      { name: "Premium Package", price: "₹2,50,000–₹4,00,000", includes: ["All Standard package services", "Multi-function decoration", "Entertainment booking", "Guest hospitality", "Hotel room-block coordination", "RSVP tracking", "Photographer and videographer coordination"] },
      { name: "Royal Package", price: "₹5,00,000+", includes: ["Multi-day end-to-end wedding planning", "Customized event production and LED", "Themed entries", "Outstation guest management", "Dedicated team of 10–15 members"], note: "Starting from" },
    ],
  },
  {
    name: "Destination Weddings",
    category: "Wedding & Pre-Wedding Celebrations",
    categoryId: "weddingPreWedding",
    description: "Seamless multi-day wedding experiences at resorts and destination venues, with every guest journey carefully coordinated.",
    note: "These are planning fees, not the total wedding budget. Venue, accommodation, travel, catering and other event expenses are quoted separately.",
    tiers: [
      { name: "Essential Package", price: "₹1,50,000–₹3,00,000", includes: ["50–100 guests", "Two-day event at a nearby resort", "Venue scouting", "Decoration coordination", "Vendor coordination", "Guest transfers"], note: "Suggested destinations: Lonavala, Mulshi and Alibaug." },
      { name: "Standard Package", price: "₹3,00,000–₹6,00,000", includes: ["100–250 guests", "Two-to-three-day event", "All Essential package services", "Hotel room-block coordination", "Welcome kits", "Multi-function decoration", "Entertainment", "Audio-visual arrangements", "Outstation logistics"] },
      { name: "Royal Package", price: "₹6,00,000–₹10,00,000+", includes: ["250+ guests", "Three-day event at a fort, palace or resort", "Full event production", "Guest travel desk", "Weather backup planning", "On-ground team of 10–15 members"], note: "Starting from" },
    ],
  },
  {
    name: "Corporate Events",
    category: "Corporate & Business Events",
    categoryId: "corporateBusiness",
    description: "Professional conferences, seminars, annual gatherings, meetings, award nights and dealer meets delivered with precision.",
    tiers: [
      { name: "Basic Package", price: "₹15,000–₹30,000", includes: ["Venue styling", "Host", "Sound system", "Basic AV", "Event coordination"], note: "Suitable for team events, award nights and dealer meets." },
      { name: "Standard Package", price: "Approximately ₹1,00,000", includes: ["Event planning", "Stage and branding", "Audio-visual arrangements", "Registration desk", "Vendor management", "Photographer"] },
      { name: "Premium Package", price: "₹2,00,000+", includes: ["Complete event production", "LED wall", "Professional anchors", "Speaker management", "Guest hospitality", "Photography and videography"], note: "Suitable for conferences and corporate galas. Starting from." },
    ],
  },
  {
    name: "Brand Promotion & Product Launches",
    category: "Corporate & Business Events",
    categoryId: "corporateBusiness",
    description: "Promotional campaigns, product launches, exhibitions and brand activations built for audience engagement.",
    tiers: [
      { name: "Activation Starter", price: "₹15,000–₹60,000 per month", includes: ["Trained promoters", "Branded counter or stall", "Product sampling", "Lead capture", "Promotions at tech parks, societies or malls"] },
      { name: "Launch Standard", price: "Approximately ₹1,00,000 per event", includes: ["Event concept", "Stage setup", "Branding", "Audio-visual arrangements", "Host", "Venue coordination", "Photography and videography"] },
      { name: "Launch Premium", price: "₹2,50,000+ per event", includes: ["Customized stage fabrication", "LED display", "Media and PR outreach", "Launch film", "VIP hospitality"], note: "Starting from" },
      { name: "Campaign Retainer", price: "Approximately ₹1,50,000 per month", includes: ["Ongoing experiential marketing across locations", "Campaign coordination", "Monthly reporting"] },
    ],
  },
  {
    name: "College & Institutional Events",
    category: "Corporate & Business Events",
    categoryId: "corporateBusiness",
    description: "Safe, energetic and well-scheduled school, college and institutional celebrations, from annual days to cultural fests.",
    tiers: [
      { name: "Basic Package", price: "₹15,000–₹30,000", includes: ["Event coordinator", "Basic decoration", "Sound system"], note: "Suitable for small functions under 100 attendees." },
      { name: "Standard Package", price: "₹60,000–₹1,50,000", includes: ["Stage fabrication", "Emcee", "Lighting design", "Backdrop printing", "Basic photography"], note: "Suitable for Annual Day events with 400–800 guests." },
      { name: "Premium Package", price: "₹1,50,000–₹3,50,000+", includes: ["Advanced AV setup", "Videography", "Live streaming", "Complete vendor management"], note: "Suitable for large school or college events at external auditoriums. Starting from." },
      { name: "Large Cultural Fest - Custom Quote", price: "Custom Quote", includes: ["Cultural night: ₹2–8 lakh indicative event budget", "Two-day festival: ₹10–25 lakh indicative event budget", "National-level event: ₹20–50 lakh indicative event budget", "Artist booking", "Sponsorship deck", "Permissions and NOCs", "Security arrangements", "Event stalls", "Post-event report"], note: "These are indicative total event budgets, not fixed package fees." },
    ],
  },
  {
    name: "Festivals & Cultural Events",
    category: "Special & Cultural Celebrations",
    categoryId: "specialCultural",
    description: "Meaningful festival and community celebrations with traditional styling, programming and crowd-aware coordination.",
    tiers: [
      { name: "Basic Package", price: "₹2,200–₹8,000", includes: ["Ganpati floral or balloon backdrop", "Decorative lights", "Puja table styling"], note: "Suitable for home or society festival decoration." },
      { name: "Standard Package", price: "₹20,000–₹50,000", includes: ["Stage setup", "Sound system", "Lighting", "Floral decoration", "Host"], note: "Suitable for community mandaps or one-day cultural programmes." },
      { name: "Premium Package", price: "₹5,00,000–₹15,00,000", includes: ["Artist coordination", "Catering coordination", "Permits and permissions", "Crowd management", "Complete event production"], note: "Suitable for large corporate or public festivals such as Ganesh Utsav, Navratri and Diwali." },
    ],
  },
] as const;

export const PACKAGE_ADD_ONS = [
  ["360° Photo Booth", "₹10,000–₹20,000"],
  ["Caricature Artist", "₹5,000–₹12,000"],
  ["Live Acoustic Singer", "₹15,000–₹40,000"],
  ["Anchor / Emcee", "₹30,000–₹80,000"],
  ["DJ with Basic Sound & Lights", "₹15,000–₹25,000"],
  ["LED Wall (10×6 ft, per day)", "₹25,000–₹60,000"],
  ["Generator Backup (per day)", "₹5,000–₹15,000"],
  ["Live Streaming", "₹5,000–₹20,000"],
  ["Outstation Logistics", "₹10,000–₹30,000"],
] as const;

export const PACKAGE_TERMS = [
  "Booking advance: 30–50% at the time of booking.",
  "Remaining balance: Payable on or before the event date.",
  "GST: 18% extra on all fees.",
  "Vendor coordination fee: 10–15% when Good Vision manages external vendors.",
  "Seasonal pricing: Weekend evenings from October to February may cost 15–25% more.",
  "Weekday bookings may be 20–30% cheaper.",
  "Keep 10–15% of the total event budget as a contingency reserve.",
] as const;

export const PACKAGE_LEAD_TIMES = [
  ["Small events", "2–4 weeks"],
  ["Medium events", "4–6 weeks"],
  ["Milestone or destination events", "2–3 months"],
  ["Media-covered product launches", "6–10 weeks"],
  ["Large peak-season weddings", "9–12 months"],
] as const;
