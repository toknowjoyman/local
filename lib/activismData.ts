import { ActivismAction } from "@/types";

export const activismActions: ActivismAction[] = [
  // === DONATION ACTIONS ===
  {
    id: "d1",
    title: "Donate to City Food Bank",
    description: "Permanent food bank accepting non-perishable items, fresh produce, and monetary donations. Serves 5,000+ families monthly.",
    category: "donation",
    subcategory: "Food Bank (Permanent)",
    timeCommitment: "quick",
    impact: "local",
    location: {
      name: "San Francisco-Marin Food Bank",
      address: "900 Pennsylvania Ave",
      city: "San Francisco",
      state: "CA",
      zipCode: "94107",
      coordinates: { lat: 37.7599, lng: -122.3939 }
    },
    organization: "SF-Marin Food Bank",
    website: "https://www.sfmfoodbank.org",
    phone: "(415) 282-1900",
    hoursAvailable: "Mon-Fri 8am-5pm, Sat 9am-3pm",
    isRecurring: true,
    whatToBring: "Non-perishable food, canned goods, or cash/check donations",
    tags: ["food security", "hunger relief", "immediate impact", "drop-off"],
    isQuickAction: false
  },
  {
    id: "d2",
    title: "Holiday Food Drive",
    description: "Seasonal food collection for Thanksgiving and winter holidays. Help stock pantries for families in need during the holiday season.",
    category: "donation",
    subcategory: "Food Bank (Seasonal)",
    timeCommitment: "quick",
    impact: "local",
    location: {
      name: "Community Harvest Center",
      city: "Oakland",
      state: "CA",
      zipCode: "94601",
      coordinates: { lat: 37.8044, lng: -122.2712 }
    },
    organization: "Oakland Food Pantry Coalition",
    hoursAvailable: "November-December, Mon-Sat 10am-6pm",
    isRecurring: false,
    nextAvailability: new Date(2025, 10, 1), // November 1
    whatToBring: "Turkey, stuffing, canned vegetables, holiday meal items",
    tags: ["seasonal", "holidays", "food security", "thanksgiving", "winter"],
    isQuickAction: false
  },
  {
    id: "d3",
    title: "Clothing Donation Bins",
    description: "Drop off gently used clothing, shoes, and accessories. Items support job training programs and provide free clothing to those in need.",
    category: "donation",
    subcategory: "Clothing",
    timeCommitment: "quick",
    impact: "local",
    location: {
      name: "Goodwill Donation Center",
      address: "2279 Mission St",
      city: "San Francisco",
      state: "CA",
      zipCode: "94110",
      coordinates: { lat: 37.7599, lng: -122.4183 }
    },
    organization: "Goodwill SF",
    website: "https://www.sfgoodwill.org",
    hoursAvailable: "Daily 9am-7pm",
    isRecurring: true,
    whatToBring: "Clean, gently used clothing, shoes, accessories, small household items",
    tags: ["clothing", "recycling", "job training", "sustainability", "drop-off"],
    isQuickAction: false
  },
  {
    id: "d4",
    title: "Donate Blood",
    description: "One donation can save up to 3 lives. All blood types needed, especially O-negative. Takes about 1 hour including screening.",
    category: "donation",
    subcategory: "Blood Donation",
    timeCommitment: "short",
    impact: "regional",
    location: {
      name: "Red Cross Blood Donation Center",
      address: "270 Masonic Ave",
      city: "San Francisco",
      state: "CA",
      zipCode: "94118",
      coordinates: { lat: 37.7706, lng: -122.4453 }
    },
    organization: "American Red Cross",
    website: "https://www.redcrossblood.org",
    phone: "1-800-RED-CROSS",
    hoursAvailable: "Mon-Fri 8am-4pm, appointment required",
    isRecurring: true,
    whatToExpect: "Health screening, blood draw (10-15 min), refreshments",
    requirements: ["Be 16+ years old", "Weigh 110+ lbs", "Be in good health", "Bring ID"],
    tags: ["health", "emergency", "life-saving", "medical", "appointment"],
    isQuickAction: false
  },
  {
    id: "d5",
    title: "School Supply Drive",
    description: "Donate backpacks, notebooks, pencils, and supplies for underserved students. August back-to-school drive.",
    category: "donation",
    subcategory: "School Supplies",
    timeCommitment: "quick",
    impact: "local",
    location: {
      city: "Los Angeles",
      state: "CA",
      coordinates: { lat: 34.0522, lng: -118.2437 }
    },
    organization: "LA Education Foundation",
    website: "https://www.laef.org",
    hoursAvailable: "August 1-31",
    isRecurring: false,
    nextAvailability: new Date(2025, 7, 1), // August 1
    whatToBring: "Backpacks, notebooks, pens, pencils, calculators, art supplies",
    tags: ["education", "youth", "back-to-school", "seasonal", "supplies"],
    isQuickAction: false
  },

  // === VOLUNTEER OPPORTUNITIES ===
  {
    id: "v1",
    title: "Soup Kitchen Volunteer",
    description: "Serve meals to unhoused community members. Help with food prep, serving, and cleanup. Warm, welcoming environment.",
    category: "volunteer",
    subcategory: "Food Service",
    timeCommitment: "short",
    impact: "local",
    location: {
      name: "St. Anthony's Dining Room",
      address: "121 Golden Gate Ave",
      city: "San Francisco",
      state: "CA",
      zipCode: "94102",
      coordinates: { lat: 37.7820, lng: -122.4128 }
    },
    organization: "St. Anthony Foundation",
    website: "https://www.stanthonysf.org",
    phone: "(415) 592-2700",
    hoursAvailable: "Daily shifts: 6-9am, 11am-2pm, 4-7pm",
    isRecurring: true,
    whatToExpect: "3-hour shift, food prep and serving, team environment",
    requirements: ["Register online", "Attend orientation", "Closed-toe shoes", "Hair tie for long hair"],
    tags: ["food", "homelessness", "community", "direct service", "recurring"],
    isQuickAction: false
  },
  {
    id: "v2",
    title: "Animal Shelter Care",
    description: "Walk dogs, socialize cats, clean kennels, and help with adoption events. Great for animal lovers!",
    category: "volunteer",
    subcategory: "Animal Welfare",
    timeCommitment: "short",
    impact: "local",
    location: {
      name: "SF Animal Care & Control",
      address: "1419 Bryant St",
      city: "San Francisco",
      state: "CA",
      zipCode: "94103",
      coordinates: { lat: 37.7649, lng: -122.4120 }
    },
    organization: "San Francisco ACC",
    website: "https://www.sfacc.org/volunteers",
    hoursAvailable: "Daily 10am-6pm, flexible shifts",
    isRecurring: true,
    whatToExpect: "Training provided, flexible scheduling, work with dogs and cats",
    requirements: ["18+ years old", "Complete volunteer orientation", "Commit to 4 hours/month"],
    tags: ["animals", "pets", "shelter", "dog walking", "cat care"],
    isQuickAction: false
  },
  {
    id: "v3",
    title: "Habitat for Humanity Build",
    description: "Help build affordable housing for families. No construction experience needed - training provided on site.",
    category: "volunteer",
    subcategory: "Housing",
    timeCommitment: "medium",
    impact: "local",
    location: {
      name: "Build Site - East Palo Alto",
      city: "East Palo Alto",
      state: "CA",
      zipCode: "94303",
      coordinates: { lat: 37.4689, lng: -122.1411 }
    },
    organization: "Habitat for Humanity Greater SF",
    website: "https://www.habitatgsf.org",
    phone: "(650) 366-6824",
    hoursAvailable: "Saturdays 8am-3:30pm",
    isRecurring: true,
    whatToExpect: "Outdoor physical work, team building, see tangible results",
    whatToBring: "Work boots, work gloves, water bottle, sunscreen",
    requirements: ["16+ years old", "Sign waiver", "Able to do physical labor"],
    tags: ["housing", "construction", "physical", "weekends", "teamwork"],
    isQuickAction: false
  },
  {
    id: "v4",
    title: "Literacy Tutoring",
    description: "Tutor adults learning to read or improving English skills. One-on-one sessions, 2 hours per week.",
    category: "volunteer",
    subcategory: "Education",
    timeCommitment: "ongoing",
    impact: "individual",
    location: {
      name: "San Francisco Public Library Main Branch",
      address: "100 Larkin St",
      city: "San Francisco",
      state: "CA",
      zipCode: "94102",
      coordinates: { lat: 37.7791, lng: -122.4156 }
    },
    organization: "SF Public Library Literacy Program",
    website: "https://sfpl.org/literacy",
    hoursAvailable: "Flexible, coordinate with learner",
    isRecurring: true,
    whatToExpect: "Weekly 1-on-1 sessions, training provided, long-term relationships",
    requirements: ["18+ years old", "6-month commitment", "Attend tutor training (6 hours)"],
    tags: ["education", "literacy", "ESL", "mentorship", "long-term"],
    isQuickAction: false
  },
  {
    id: "v5",
    title: "Senior Center Visits",
    description: "Spend time with seniors - play games, do crafts, or just chat. Combat isolation and bring joy to elders.",
    category: "volunteer",
    subcategory: "Elderly Care",
    timeCommitment: "short",
    impact: "individual",
    location: {
      name: "Little Brothers Friends of the Elderly",
      city: "San Francisco",
      state: "CA",
      coordinates: { lat: 37.7749, lng: -122.4194 }
    },
    organization: "Little Brothers SF",
    website: "https://www.littlebrothers.org",
    hoursAvailable: "Flexible, weekdays and weekends",
    isRecurring: true,
    whatToExpect: "Social visits, games, conversation, possible outings",
    tags: ["seniors", "companionship", "elderly", "social", "intergenerational"],
    isQuickAction: false
  },

  // === ENVIRONMENTAL ACTIONS ===
  {
    id: "e1",
    title: "Beach Cleanup Day",
    description: "Join monthly beach cleanup to remove plastic and debris. Help protect marine life and keep our coastline beautiful.",
    category: "environmental",
    subcategory: "Cleanup",
    timeCommitment: "short",
    impact: "local",
    location: {
      name: "Ocean Beach",
      address: "Great Highway at Fulton St",
      city: "San Francisco",
      state: "CA",
      zipCode: "94121",
      coordinates: { lat: 37.7694, lng: -122.5106 }
    },
    organization: "Surfrider Foundation SF",
    website: "https://sf.surfrider.org",
    hoursAvailable: "First Saturday of month, 10am-12pm",
    isRecurring: true,
    nextAvailability: new Date(2025, 11, 7), // First Saturday of next month
    whatToExpect: "Outdoor work, meet other volunteers, immediate visible impact",
    whatToBring: "Reusable gloves, water bottle, sunscreen (supplies provided)",
    tags: ["ocean", "environment", "cleanup", "outdoors", "marine life"],
    isQuickAction: false
  },
  {
    id: "e2",
    title: "Tree Planting Event",
    description: "Help plant native trees in city parks. Combat climate change, create habitat, and beautify neighborhoods.",
    category: "environmental",
    subcategory: "Urban Forestry",
    timeCommitment: "short",
    impact: "local",
    location: {
      name: "McLaren Park",
      city: "San Francisco",
      state: "CA",
      zipCode: "94134",
      coordinates: { lat: 37.7176, lng: -122.4191 }
    },
    organization: "Friends of the Urban Forest",
    website: "https://www.fuf.net",
    hoursAvailable: "Seasonal events, typically Saturdays 9am-12pm",
    isRecurring: true,
    whatToExpect: "Physical outdoor work, training provided, community building",
    whatToBring: "Work gloves, sturdy shoes, water, sun protection",
    tags: ["trees", "climate", "parks", "outdoors", "community", "carbon"],
    isQuickAction: false
  },
  {
    id: "e3",
    title: "Community Garden Volunteer",
    description: "Help maintain urban garden that provides fresh produce to local food banks. Learn organic gardening!",
    category: "environmental",
    subcategory: "Urban Agriculture",
    timeCommitment: "medium",
    impact: "local",
    location: {
      name: "Alemany Farm",
      address: "700 Alemany Blvd",
      city: "San Francisco",
      state: "CA",
      zipCode: "94110",
      coordinates: { lat: 37.7347, lng: -122.4233 }
    },
    organization: "Alemany Farm",
    website: "https://www.alemanyfarm.org",
    hoursAvailable: "Tues/Thurs/Sat 10am-2pm",
    isRecurring: true,
    whatToExpect: "Weeding, planting, harvesting, composting, learning sustainable practices",
    whatToBring: "Sunhat, sunscreen, closed-toe shoes, water bottle",
    tags: ["gardening", "food security", "organic", "outdoors", "sustainable"],
    isQuickAction: false
  },

  // === COMMUNITY SUPPORT ===
  {
    id: "c1",
    title: "Join Mutual Aid Network",
    description: "Connect with neighbors to share resources, skills, and support. Help and be helped in times of need.",
    category: "community",
    subcategory: "Mutual Aid",
    timeCommitment: "ongoing",
    impact: "local",
    location: {
      city: "San Francisco",
      state: "CA",
      coordinates: { lat: 37.7749, lng: -122.4194 }
    },
    organization: "SF Mutual Aid Hub",
    website: "https://www.mutualaidhub.org",
    isRecurring: true,
    whatToExpect: "Flexible help - grocery runs, pet care, tech support, skill sharing",
    tags: ["community", "neighbors", "solidarity", "resource sharing", "flexible"],
    isQuickAction: true,
    actionUrl: "https://www.mutualaidhub.org/join"
  },
  {
    id: "c2",
    title: "Tool Library Membership",
    description: "Borrow tools instead of buying. Share resources with neighbors and reduce consumption.",
    category: "community",
    subcategory: "Resource Sharing",
    timeCommitment: "quick",
    impact: "local",
    location: {
      name: "SF Tool Lending Library",
      address: "1337 Potrero Ave",
      city: "San Francisco",
      state: "CA",
      zipCode: "94110",
      coordinates: { lat: 37.7506, lng: -122.4077 }
    },
    organization: "SF Public Library",
    website: "https://sfpl.org/services/tool-lending",
    phone: "(415) 355-2838",
    hoursAvailable: "Tues/Thurs/Sat 10am-5pm",
    isRecurring: true,
    whatToExpect: "Free library card required, borrow tools for 1 week",
    tags: ["sharing economy", "tools", "DIY", "sustainability", "free"],
    isQuickAction: false
  },
  {
    id: "c3",
    title: "Language Exchange Meetup",
    description: "Practice languages with other learners. Help immigrants practice English while learning their language!",
    category: "community",
    subcategory: "Cultural Exchange",
    timeCommitment: "short",
    impact: "individual",
    location: {
      name: "Mission Library",
      address: "300 Bartlett St",
      city: "San Francisco",
      state: "CA",
      zipCode: "94110",
      coordinates: { lat: 37.7579, lng: -122.4180 }
    },
    organization: "SF Language Exchange",
    hoursAvailable: "Wednesdays 6-8pm",
    isRecurring: true,
    whatToExpect: "Casual conversation practice, cultural exchange, new friendships",
    tags: ["language", "immigrants", "culture", "education", "social"],
    isQuickAction: false
  },

  // === POLITICAL ENGAGEMENT ===
  {
    id: "p1",
    title: "Register Voters",
    description: "Help register voters at community events. Ensure everyone's voice is heard in democracy.",
    category: "political",
    subcategory: "Voter Registration",
    timeCommitment: "short",
    impact: "local",
    location: {
      city: "San Francisco",
      state: "CA",
      coordinates: { lat: 37.7749, lng: -122.4194 }
    },
    organization: "League of Women Voters SF",
    website: "https://lwvsf.org",
    hoursAvailable: "Events throughout year, especially pre-election",
    isRecurring: true,
    whatToExpect: "Training provided, table at events, help people register to vote",
    requirements: ["Complete deputy registrar training"],
    tags: ["voting", "democracy", "elections", "civic engagement", "outreach"],
    isQuickAction: false
  },
  {
    id: "p2",
    title: "Phone Bank for Issue Campaign",
    description: "Call voters to discuss ballot measures and encourage turnout. Work from home, script provided.",
    category: "political",
    subcategory: "Phone Banking",
    timeCommitment: "short",
    impact: "regional",
    location: {
      city: "Remote",
      state: "CA"
    },
    organization: "Various campaigns",
    hoursAvailable: "Evenings and weekends, flexible",
    isRecurring: true,
    whatToExpect: "Virtual training, script provided, work from home, talk to voters",
    requirements: ["Reliable phone/internet", "Quiet space"],
    tags: ["remote", "phone calls", "campaigns", "elections", "from home"],
    isQuickAction: false
  },
  {
    id: "p3",
    title: "Attend City Council Meeting",
    description: "Show up to local government meetings. Public comment lets officials know what matters to you.",
    category: "political",
    subcategory: "Local Government",
    timeCommitment: "medium",
    impact: "local",
    location: {
      name: "City Hall",
      address: "1 Dr Carlton B Goodlett Pl",
      city: "San Francisco",
      state: "CA",
      zipCode: "94102",
      coordinates: { lat: 37.7790, lng: -122.4195 }
    },
    organization: "SF Board of Supervisors",
    website: "https://sfbos.org",
    hoursAvailable: "Tuesdays 2pm (check schedule)",
    isRecurring: true,
    whatToExpect: "Public meetings, 2-minute comment periods, learn local politics",
    tags: ["local government", "advocacy", "public comment", "policy", "civic"],
    isQuickAction: false
  },

  // === DIGITAL ACTIVISM ===
  {
    id: "dig1",
    title: "Sign Petitions for Change",
    description: "Add your name to petitions on issues you care about. Takes 30 seconds, shows collective power.",
    category: "digital",
    subcategory: "Petitions",
    timeCommitment: "quick",
    impact: "national",
    organization: "Change.org / MoveOn",
    website: "https://www.change.org",
    isRecurring: true,
    whatToExpect: "Browse petitions, sign with email, share on social media",
    tags: ["online", "petitions", "quick", "easy", "immediate"],
    isQuickAction: true,
    actionUrl: "https://www.change.org"
  },
  {
    id: "dig2",
    title: "Contact Your Representatives",
    description: "Call, email, or tweet at your elected officials. Make your voice heard on issues that matter.",
    category: "digital",
    subcategory: "Direct Advocacy",
    timeCommitment: "quick",
    impact: "national",
    organization: "5 Calls / ResistBot",
    website: "https://5calls.org",
    isRecurring: true,
    whatToExpect: "Get scripts, talking points, and contact info for your reps",
    tags: ["advocacy", "congress", "phone calls", "emails", "legislators"],
    isQuickAction: true,
    actionUrl: "https://5calls.org"
  },
  {
    id: "dig3",
    title: "Share Educational Content",
    description: "Amplify important information on social media. Educate your network on key issues.",
    category: "digital",
    subcategory: "Social Media",
    timeCommitment: "quick",
    impact: "individual",
    isRecurring: true,
    whatToExpect: "Share articles, infographics, calls to action with your followers",
    tags: ["social media", "education", "awareness", "online", "sharing"],
    isQuickAction: true
  },

  // === EDUCATIONAL ACTIVISM ===
  {
    id: "ed1",
    title: "Know Your Rights Workshop",
    description: "Attend or help organize workshops on legal rights - immigration, tenant, worker, or protest rights.",
    category: "educational",
    subcategory: "Legal Education",
    timeCommitment: "short",
    impact: "local",
    location: {
      name: "Community Legal Services",
      city: "San Francisco",
      state: "CA",
      coordinates: { lat: 37.7749, lng: -122.4194 }
    },
    organization: "National Lawyers Guild SF",
    website: "https://nlgsf.org",
    hoursAvailable: "Monthly workshops, check calendar",
    isRecurring: true,
    whatToExpect: "Learn legal rights, Q&A with lawyers, free legal info",
    tags: ["legal", "rights", "education", "workshop", "empowerment"],
    isQuickAction: false
  },
  {
    id: "ed2",
    title: "Youth Mentorship Program",
    description: "Mentor middle/high school students. Help with homework, college prep, or career guidance.",
    category: "educational",
    subcategory: "Mentorship",
    timeCommitment: "ongoing",
    impact: "individual",
    location: {
      city: "San Francisco",
      state: "CA",
      coordinates: { lat: 37.7749, lng: -122.4194 }
    },
    organization: "Big Brothers Big Sisters SF",
    website: "https://www.bbbssfbay.org",
    hoursAvailable: "4 hours per month minimum",
    isRecurring: true,
    whatToExpect: "Background check, training, matched with youth, build lasting relationship",
    requirements: ["18+ years old", "1 year commitment", "Pass background check"],
    tags: ["youth", "mentorship", "education", "long-term", "relationship"],
    isQuickAction: false
  },

  // === HEALTH & WELLNESS ===
  {
    id: "h1",
    title: "Join Bone Marrow Registry",
    description: "Simple cheek swab could save someone's life. Join the registry to be matched with patients needing transplants.",
    category: "health",
    subcategory: "Medical Registry",
    timeCommitment: "quick",
    impact: "national",
    organization: "Be The Match",
    website: "https://bethematch.org",
    isRecurring: false,
    whatToExpect: "Order free swab kit online, mail back, stay in registry",
    requirements: ["18-40 years old", "In good health"],
    tags: ["medical", "life-saving", "registry", "health", "cancer"],
    isQuickAction: true,
    actionUrl: "https://join.bethematch.org"
  },
  {
    id: "h2",
    title: "Support Group Facilitation",
    description: "Facilitate peer support groups for mental health, addiction recovery, or grief support.",
    category: "health",
    subcategory: "Mental Health",
    timeCommitment: "ongoing",
    impact: "individual",
    location: {
      city: "San Francisco",
      state: "CA",
      coordinates: { lat: 37.7749, lng: -122.4194 }
    },
    organization: "NAMI SF (National Alliance on Mental Illness)",
    website: "https://namisf.org",
    hoursAvailable: "Weekly meetings, evening hours",
    isRecurring: true,
    whatToExpect: "Training provided, facilitate peer support circles, ongoing support",
    requirements: ["Lived experience helpful", "Complete facilitator training"],
    tags: ["mental health", "support groups", "peer support", "wellness", "community"],
    isQuickAction: false
  },

  // === FINANCIAL SUPPORT ===
  {
    id: "f1",
    title: "Contribute to Bail Fund",
    description: "Help people get out of jail while awaiting trial. End cash bail inequality.",
    category: "financial",
    subcategory: "Criminal Justice",
    timeCommitment: "quick",
    impact: "local",
    organization: "SF Bay Area Bail Fund",
    website: "https://www.sfbailfund.org",
    isRecurring: true,
    whatToExpect: "One-time or recurring donation, direct impact on pretrial detention",
    tags: ["criminal justice", "bail", "inequality", "donation", "justice"],
    isQuickAction: true,
    actionUrl: "https://www.sfbailfund.org/donate"
  },
  {
    id: "f2",
    title: "Support Community Fridge",
    description: "Stock community fridges with fresh food for anyone who needs it. Reduce food waste and hunger.",
    category: "financial",
    subcategory: "Food Security",
    timeCommitment: "quick",
    impact: "local",
    location: {
      name: "Various locations",
      city: "San Francisco",
      state: "CA",
      coordinates: { lat: 37.7749, lng: -122.4194 }
    },
    organization: "SF Community Fridges Network",
    isRecurring: true,
    whatToExpect: "Drop off fresh food, prepared meals, or stock items at public fridges",
    whatToBring: "Fresh produce, prepared meals (labeled with date), non-perishables",
    tags: ["food", "mutual aid", "free", "community", "direct action"],
    isQuickAction: false
  },

  // === CREATIVE ACTIVISM ===
  {
    id: "cr1",
    title: "Community Mural Project",
    description: "Help paint community murals that tell neighborhood stories and beautify public spaces.",
    category: "creative",
    subcategory: "Public Art",
    timeCommitment: "medium",
    impact: "local",
    location: {
      name: "Mission District",
      city: "San Francisco",
      state: "CA",
      zipCode: "94110",
      coordinates: { lat: 37.7599, lng: -122.4183 }
    },
    organization: "Precita Eyes Muralists",
    website: "https://www.precitaeyes.org",
    hoursAvailable: "Weekend paint days, check schedule",
    isRecurring: true,
    whatToExpect: "Outdoor painting, artist-led, all skill levels welcome",
    whatToBring: "Old clothes, sun protection, water",
    tags: ["art", "murals", "community", "creative", "beautification"],
    isQuickAction: false
  },
  {
    id: "cr2",
    title: "Make Protest Signs/Art",
    description: "Create signs, posters, and graphics for upcoming protests and actions. Art builds movements!",
    category: "creative",
    subcategory: "Protest Art",
    timeCommitment: "short",
    impact: "local",
    location: {
      city: "San Francisco",
      state: "CA",
      coordinates: { lat: 37.7749, lng: -122.4194 }
    },
    organization: "Justseeds Artists Cooperative",
    website: "https://justseeds.org",
    isRecurring: true,
    whatToExpect: "Art-making sessions, create protest materials, share templates",
    tags: ["art", "protest", "creative", "design", "graphics"],
    isQuickAction: true
  },
  {
    id: "cr3",
    title: "Zine Making Workshop",
    description: "Create DIY magazines about social issues. Accessible publishing for everyone!",
    category: "creative",
    subcategory: "Independent Publishing",
    timeCommitment: "short",
    impact: "individual",
    location: {
      name: "SF Zine Fest",
      city: "San Francisco",
      state: "CA",
      coordinates: { lat: 37.7749, lng: -122.4194 }
    },
    organization: "SF Zine Fest",
    website: "https://www.sfzinefest.org",
    hoursAvailable: "Workshops throughout year",
    isRecurring: true,
    whatToExpect: "Learn zine-making, photocopying, distribution, DIY publishing",
    tags: ["zines", "publishing", "DIY", "writing", "art", "self-expression"],
    isQuickAction: false
  }
];

// Helper functions to filter actions
export const getActionsByCategory = (category: string) =>
  activismActions.filter(action => action.category === category);

export const getQuickActions = () =>
  activismActions.filter(action => action.isQuickAction);

export const getActionsByTimeCommitment = (time: string) =>
  activismActions.filter(action => action.timeCommitment === time);

export const getLocalActions = (city?: string) =>
  activismActions.filter(action =>
    action.location && (!city || action.location.city === city)
  );
