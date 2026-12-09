import { LOCAL_MEDIA } from "@/lib/localMedia";
import themeRajasthaniImage from "@/assets/images/theme-rajasthani.jpg";
import gardenRomanceImage from "@/assets/images/ben-rosett-nYugmV-SY6s-unsplash.jpg";
import emeraldAwardsImage from "@/assets/images/al-elmes-ULHxWq8reao-unsplash.jpg";
import modernSummitImage from "@/assets/images/lalit-jakhar-h7nP2FOQIPY-unsplash.jpg";
import milestoneEleganceImage from "@/assets/images/sr-engineers-and-consultants-S3Qh6mNZbLc-unsplash.jpg";
import floralEngagementImage from "@/assets/images/theme-modern-floral.jpg";
import anniversaryGardenImage from "@/assets/images/images2.jpg";
import traditionalFamilyImage from "@/assets/images/theme-haldi.jpg";
import engagementPortfolioImage from "@/assets/images/theme-engagement.jpg";
import awardsPortfolioImage from "@/assets/images/portfolio-corporate.jpg";
import retreatPortfolioImage from "@/assets/images/lalit-jakhar-h7nP2FOQIPY-unsplash.jpg";
import babyShowerPortfolioImage from "@/assets/images/theme-haldi.jpg";
import brandActivationPortfolioImage from "@/assets/images/anubhav-event-productions-vA7c_aEqKnk-unsplash.jpg";
import anniversaryPortfolioImage from "@/assets/images/ben-rosett-nYugmV-SY6s-unsplash.jpg";
import collegePortfolioImage from "@/assets/images/anubhav-event-productions-yfhXPFnP14Y-unsplash.jpg";
import diwaliPortfolioImage from "@/assets/images/festive-rangoli-diya.jpg";
import corporateTechConferenceImage from "@/assets/images/323.jpg";
import traditionalMaharashtrianWeddingImage from "@/assets/images/roshan-pms-2XXQkrL0k-Q-unsplash.jpg";
import birthdayCelebrationImage from "@/assets/images/bg5.jpeg";
import productLaunchEventImage from "@/assets/images/al-elmes-ULHxWq8reao-unsplash.jpg";

export const REF_MEDIA = {
  hero: "1519167758481-83f550bb49b3",
  wedding: "1464366400600-7168b8af9bc3",
  wedding2: "1519225421980-715cb0215aed",
  flowers: "1469371670807-013ccf25f16a",
  conference: "1540575467063-178a50c2df87",
  stage: "1475721027785-f74eccf877e2",
  corporate: "1515187029135-18ee286d815b",
  party: "1511795409834-ef04bbd61622",
  party2: "1505236858219-8359eb29e329",
  birthday: "1530103862676-de8c9debad1d",
  dinner: "1478146896981-b80fe463b330",
  crowd: "1492684223066-81342ee5ff30",
  festival: "1501281668745-f7f57925c3b4",
  reunion: "1523580494863-6f3031224c94",
  team: "1600880292203-757bb62b4baf",
  meeting: "1556761175-5973dc0f32e7",
  desk: "1484480974693-6ca0a78fb36b",
  celebrate: "1527529482837-4698179dc6ce",
  maharashtrian: "theme-maharashtrian",
  personalFamily: "category-personal-family",
  weddingPreWedding: "category-wedding-pre-wedding",
  corporateBusiness: "category-corporate-business",
  specialCultural: "category-special-cultural",
} as const;

const LOCAL_REFERENCE_MEDIA: Record<string, string> = {
  [REF_MEDIA.hero]: LOCAL_MEDIA.heroSlides[0],
  [REF_MEDIA.wedding]: LOCAL_MEDIA.pageHeroes.about,
  [REF_MEDIA.wedding2]: LOCAL_MEDIA.themeImages[2],
  [REF_MEDIA.flowers]: LOCAL_MEDIA.pageHeroes.themes,
  [REF_MEDIA.conference]: LOCAL_MEDIA.pageHeroes.services,
  [REF_MEDIA.stage]: LOCAL_MEDIA.serviceImages[0],
  [REF_MEDIA.corporate]: LOCAL_MEDIA.pageHeroes.packages,
  [REF_MEDIA.party]: LOCAL_MEDIA.pageHeroes.portfolio,
  [REF_MEDIA.party2]: LOCAL_MEDIA.homePortfolio[2],
  [REF_MEDIA.birthday]: LOCAL_MEDIA.homePortfolio[2],
  [REF_MEDIA.dinner]: LOCAL_MEDIA.homePortfolio[5],
  [REF_MEDIA.crowd]: LOCAL_MEDIA.homePortfolio[3],
  [REF_MEDIA.festival]: LOCAL_MEDIA.pageHeroes.services,
  [REF_MEDIA.reunion]: LOCAL_MEDIA.homePortfolio[1],
  [REF_MEDIA.team]: LOCAL_MEDIA.pageHeroes.about,
  [REF_MEDIA.meeting]: LOCAL_MEDIA.serviceImages[3],
  [REF_MEDIA.desk]: LOCAL_MEDIA.pageHeroes.blog,
  [REF_MEDIA.celebrate]: LOCAL_MEDIA.pageHeroes.testimonials,
  [REF_MEDIA.maharashtrian]: LOCAL_MEDIA.themeImages[2],
  [REF_MEDIA.personalFamily]: LOCAL_MEDIA.serviceImages[3],
  [REF_MEDIA.weddingPreWedding]: LOCAL_MEDIA.themeImages[4],
  [REF_MEDIA.corporateBusiness]: LOCAL_MEDIA.homePortfolio[1],
  [REF_MEDIA.specialCultural]: LOCAL_MEDIA.themeImages[2],
  "1494790108377-be9c29b29330": LOCAL_MEDIA.testimonialAvatars[0],
  "1438761681033-6461ffad8d80": LOCAL_MEDIA.testimonialAvatars[1],
  "1507003211169-0a1dd7228f2a": LOCAL_MEDIA.testimonialAvatars[2],
  "1544005313-94ddf0286df2": LOCAL_MEDIA.testimonialAvatars[3],
  "1500648767791-00dcc994a43e": LOCAL_MEDIA.testimonialAvatars[4],
  "1506794778202-cad84cf45f1d": LOCAL_MEDIA.testimonialAvatars[0],
};

export function refImage(id: string, width = 1200) {
  void width;
  return LOCAL_REFERENCE_MEDIA[id] ?? (id.startsWith("/") ? id : LOCAL_MEDIA.pageHeroes.blog);
}

export const REF_SERVICES = [
  {
    title: "Personal & Family Celebrations",
    packageEvent: "Birthday Parties - Kids & Adults",
    packageCta: "View birthday packages",
    image: REF_MEDIA.personalFamily,
    description: "Warm, personalised celebrations for milestones, family traditions and the moments that bring everyone together.",
    includes: ["Birthday Celebrations", "Baby Showers & Dohale Jevan", "Anniversary Celebrations", "Private Dinners & Surprise Celebrations", "Naming Ceremonies & Traditional Functions", "Retirement & Farewell Parties"],
    cta: "Plan your family celebration",
  },
  {
    title: "Wedding & Pre-Wedding Celebrations",
    packageEvent: "Complete Wedding Planning",
    packageCta: "View wedding packages",
    image: REF_MEDIA.weddingPreWedding,
    description: "Complete wedding and pre-wedding coordination, from the first ceremony plan through guest hospitality and the final send-off.",
    includes: ["Wedding Planning", "Engagement & Roka Ceremonies", "Haldi, Mehendi & Sangeet", "Destination Weddings"],
    cta: "Plan your wedding",
  },
  {
    title: "Corporate & Business Events",
    packageEvent: "Corporate Events",
    packageCta: "View corporate packages",
    image: REF_MEDIA.corporateBusiness,
    description: "Birthdays, anniversaries, engagements, reunions – we make your special occasions truly special.",
    includes: ["Corporate Events", "Brand Promotion & Product Launches", "College & Institutional Events"],
    cta: "Plan your business event",
  },
  {
    title: "Special & Cultural Celebrations",
    packageEvent: "Festivals & Cultural Events",
    packageCta: "View cultural packages",
    image: REF_MEDIA.specialCultural,
    description: "Meaningful cultural and community gatherings, including festivals, traditional programmes and creative family celebrations.",
    includes: ["Festivals & Cultural Events", "Gender Reveal Celebrations"],
    cta: "Plan your special celebration",
  },
] as const;

Object.defineProperty(REF_SERVICES[2], "description", {
  value: "Professional events that balance clear business objectives with polished production, guest experience and reliable coordination.",
  enumerable: true,
});

export const REF_THEMES = [
  ["Royal Marigold", "Weddings", themeRajasthaniImage, "A traditional celebration in marigold, crimson and brass.", ["Floral mandap", "Traditional entrance", "Brass accents"]],
  ["Garden Romance", "Weddings", gardenRomanceImage, "An open-air wedding with pastel florals and intimate garden tables.", ["Floral aisle", "Pastel tablescapes", "Garden lighting"]],
  ["Emerald Awards Gala", "Corporate", emeraldAwardsImage, "A polished awards evening with emerald accents and a statement stage.", ["Awards stage", "Formal dining", "Ambient lighting"]],
  ["Modern Summit", "Corporate", modernSummitImage, "Clean geometry and a coordinated brand palette for conferences.", ["Branded stage", "Registration styling", "Breakout zones"]],
  ["Pastel Party", "Birthdays", REF_MEDIA.celebrate, "Playful balloons, a sweet dessert table and fresh pastel colours.", ["Balloon installation", "Cake backdrop", "Party tables"]],
  ["Milestone Elegance", "Birthdays", milestoneEleganceImage, "A sophisticated dinner party for a landmark birthday.", ["Personalised backdrop", "Dinner styling", "Memory display"]],
  ["Floral Engagement", "Social Celebrations", floralEngagementImage, "Warm florals and a ceremonial focal point for an engagement.", ["Ring ceremony stage", "Floral entrance", "Photo corner"]],
  ["Anniversary Garden", "Social Celebrations", anniversaryGardenImage, "A relaxed garden gathering celebrating a shared story.", ["Memory corner", "Garden tables", "Floral centrepieces"]],
  ["Little Blossom", "Private Functions", REF_MEDIA.birthday, "Soft pastels and delicate flowers for a baby shower or naming ceremony.", ["Welcome backdrop", "Family seating", "Dessert styling"]],
  ["Traditional Family Gathering", "Private Functions", traditionalFamilyImage, "Marigold garlands and warm brass details for family rituals.", ["Ceremony space", "Ritual coordination", "Traditional florals"]],
  ["Signature Launch", "Brand Activations", REF_MEDIA.stage, "A bold reveal stage designed around your product and brand colours.", ["Product display", "Reveal lighting", "Media backdrop"]],
  ["Garden Pop-Up", "Brand Activations", REF_MEDIA.crowd, "An inviting outdoor experience for lifestyle and community brands.", ["Styled display", "Sampling station", "Photo moment"]],
] as const;

export const REF_PORTFOLIO = [
  ["Corporate Tech Conference", "Corporate", "500 guests", "Pune Convention Center", REF_MEDIA.conference, "A two-day summit with keynote stage, breakout halls and live-streamed sessions for a leading SaaS firm."],
  ["Traditional Maharashtrian Wedding", "Weddings", "800 guests", "Lavasa", REF_MEDIA.wedding, "A lakeside celebration rooted in tradition — paithani-inspired decor, marigold mandap and a live lavani evening."],
  ["50th Birthday Celebration", "Social", "150 guests", "Private Farmhouse", REF_MEDIA.birthday, "A golden-jubilee garden soirée with retro Bollywood band and a curated tasting menu."],
  ["Product Launch Event", "Brand Activations", "200 guests", "Hyatt, Pune", REF_MEDIA.stage, "A reveal moment built around projection mapping and a choreographed light sequence."],
  ["Engagement Ceremony", "Weddings", "300 guests", "Baner, Pune", REF_MEDIA.flowers, "Blush florals, a mirrored ring stage and a sunset sangeet for a modern couple."],
  ["Annual Awards Night", "Corporate", "400 guests", "JW Marriott, Pune", REF_MEDIA.dinner, "A black-tie gala with cinematic award walk-ups and a five-course dinner."],
  ["Team Building Retreat", "Corporate", "80 guests", "Lonavala", REF_MEDIA.meeting, "Two days of workshops, adventure trails and a bonfire storytelling night."],
  ["Baby Shower", "Private", "50 guests", "Kalyani Nagar, Pune", REF_MEDIA.celebrate, "A soft pastel godh bharai blending ritual and playful games for family."],
  ["Brand Pop-Up Experience", "Brand Activations", "1000+ visitors", "Phoenix Mall, Pune", REF_MEDIA.crowd, "A weekend immersive pop-up with gamified sampling and influencer meetups."],
  ["Anniversary Celebration", "Private", "200 guests", "The O Hotel, Pune", REF_MEDIA.party2, "A 25th anniversary evening recreating the couple's wedding year, 1999."],
  ["College Reunion", "Social", "250 guests", "Pune Club", REF_MEDIA.reunion, "A 20-year batch reunion with a campus-themed photo trail and alumni awards."],
  ["Diwali Corporate Party", "Corporate", "350 guests", "The Westin, Pune", REF_MEDIA.party, "Diyas, rangoli artists and a festive bazaar for an IT company's Diwali night."],
] as const;

const REF_PORTFOLIO_IMAGE_OVERRIDES: Record<string, string> = {
  "Corporate Tech Conference": corporateTechConferenceImage,
  "Traditional Maharashtrian Wedding": traditionalMaharashtrianWeddingImage,
  "50th Birthday Celebration": birthdayCelebrationImage,
  "Product Launch Event": productLaunchEventImage,
  "Engagement Ceremony": engagementPortfolioImage,
  "Annual Awards Night": awardsPortfolioImage,
  "Team Building Retreat": retreatPortfolioImage,
  "Baby Shower": babyShowerPortfolioImage,
  "Brand Pop-Up Experience": brandActivationPortfolioImage,
  "Anniversary Celebration": anniversaryPortfolioImage,
  "College Reunion": collegePortfolioImage,
  "Diwali Corporate Party": diwaliPortfolioImage,
};

export function portfolioImage(title: string, fallbackId: string) {
  return REF_PORTFOLIO_IMAGE_OVERRIDES[title] ?? refImage(fallbackId);
}

export const REF_TESTIMONIALS = [
  ["Working with this team was absolutely seamless. They took our vague ideas and turned them into a stunning corporate gala that impressed all our stakeholders. Professional, creative, and flawless on every detail.", "Priya Sharma", "Corporate Gala 2025", "1494790108377-be9c29b29330"],
  ["Our wedding was everything we dreamed of and more. The team understood our vision perfectly and executed it with such precision. Every guest commented on how beautiful and well-organised everything was.", "Anjali & Rohit Deshmukh", "Wedding, December 2024", "1438761681033-6461ffad8d80"],
  ["The best event planners in Pune! They handled our 500-person conference with ease. From registration to the final keynote, everything ran on time. The stage design was breathtaking. Worth every rupee!", "Vikram Patel", "Annual Conference 2025", "1507003211169-0a1dd7228f2a"],
  ["I was planning my parents' 50th anniversary from another city, and this team made it so easy. Regular updates, remote coordination, and the final event was perfect. My parents were thrilled!", "Sneha Kulkarni", "Anniversary Celebration, 2025", "1544005313-94ddf0286df2"],
  ["Professional, creative, and incredibly organised. They managed our brand activation across 3 cities, each executed perfectly. They went above and beyond to land our brand message.", "Arjun Mehta", "Pan-India Roadshow, 2025", "1500648767791-00dcc994a43e"],
  ["Our team offsite in Lonavala was the most talked-about event of the year. They balanced workshops and fun beautifully, and handled every travel hiccup before we even noticed.", "Rahul Joshi", "Team Retreat, 2025", "1506794778202-cad84cf45f1d"],
] as const;

export const REF_BLOG = [
  ["10 Must-Know Tips for Planning a Stress-Free Wedding in Pune", "Weddings", REF_MEDIA.wedding, "6 min read", "Planning a wedding can be overwhelming, but with the right approach, it can be the most joyful project of your life."],
  ["10 Tips for Planning a Stress-Free Corporate Event", "Corporate", REF_MEDIA.conference, "6 min read", "From agenda pacing to backup AV, the small decisions that keep corporate days calm."],
  ["How to Choose the Perfect Wedding Venue in Pune", "Weddings", REF_MEDIA.wedding2, "7 min read", "Lawns, banquets or heritage wadas — how to match the venue to your guest list and mood."],
  ["Budget Breakdown: What to Expect for a 100-Guest Event", "Budgeting", REF_MEDIA.dinner, "5 min read", "An honest, line-by-line look at where the money goes and where you can save."],
  ["Trends in Event Design for 2026", "Design", REF_MEDIA.flowers, "4 min read", "Sustainable florals, immersive lighting and the return of the long banquet table."],
  ["Checklist: 3 Months Before Your Event", "Planning", REF_MEDIA.desk, "3 min read", "A printable countdown so nothing slips through the cracks."],
  ["How to Create a Memorable Brand Activation", "Brand", REF_MEDIA.crowd, "6 min read", "Why the best activations feel like a gift, not an advert."],
  ["Top 5 Wedding Venues in Pune for 2026", "Weddings", themeRajasthaniImage, "5 min read", "Our planners' shortlist, with capacities, seasons and insider notes."],
  ["DIY vs. Professional Event Planning", "Planning", REF_MEDIA.party2, "4 min read", "When doing it yourself works — and when it quietly costs more."],
  ["How to Manage Event Vendors Effectively", "Operations", REF_MEDIA.team, "5 min read", "Contracts, call sheets and the one WhatsApp group rule we swear by."],
] as const;
