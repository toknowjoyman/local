import { Protest, ActivismSuggestion } from "@/types";

// Mock protest data - in production, this would come from an API
export const mockProtests: Protest[] = [
  {
    id: "1",
    title: "Climate Action March",
    description: "Join us in demanding immediate action on climate change. Meet at City Hall and march to the capitol building.",
    date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days from now
    location: {
      address: "123 Main St",
      city: "San Francisco",
      state: "CA",
      zipCode: "94102",
      coordinates: { lat: 37.7749, lng: -122.4194 }
    },
    organizer: "Climate Justice Now",
    cause: ["environment", "climate"],
    estimatedAttendance: 5000,
    isOngoing: false
  },
  {
    id: "2",
    title: "Healthcare for All Rally",
    description: "Stand with us to demand universal healthcare access for all residents.",
    date: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // 5 days from now
    location: {
      address: "456 Capitol Ave",
      city: "Sacramento",
      state: "CA",
      zipCode: "95814",
      coordinates: { lat: 38.5816, lng: -121.4944 }
    },
    organizer: "Healthcare United",
    cause: ["healthcare", "social justice"],
    estimatedAttendance: 2000,
    isOngoing: false
  },
  {
    id: "3",
    title: "Workers' Rights Demonstration",
    description: "Support fair wages and working conditions for all workers. Ongoing demonstration at the labor building.",
    date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // Started yesterday
    location: {
      address: "789 Union Square",
      city: "New York",
      state: "NY",
      zipCode: "10003",
      coordinates: { lat: 40.7359, lng: -73.9911 }
    },
    organizer: "Workers Coalition",
    cause: ["labor rights", "economic justice"],
    estimatedAttendance: 1000,
    isOngoing: true
  },
  {
    id: "4",
    title: "Housing Justice Protest",
    description: "Demand affordable housing and tenant protections. Join us outside the housing authority.",
    date: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000), // Tomorrow
    location: {
      address: "321 Housing Rd",
      city: "Los Angeles",
      state: "CA",
      zipCode: "90012",
      coordinates: { lat: 34.0522, lng: -118.2437 }
    },
    organizer: "Homes for All",
    cause: ["housing", "social justice"],
    estimatedAttendance: 3000,
    isOngoing: false
  },
  {
    id: "5",
    title: "Education Funding Rally",
    description: "Stand up for public education and teacher rights. Rally at the state capitol steps.",
    date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 1 week from now
    location: {
      address: "100 Capitol Mall",
      city: "Austin",
      state: "TX",
      zipCode: "78701",
      coordinates: { lat: 30.2747, lng: -97.7404 }
    },
    organizer: "Teachers United",
    cause: ["education", "labor rights"],
    estimatedAttendance: 4000,
    isOngoing: false
  }
];

export const activismSuggestions: ActivismSuggestion[] = [
  {
    id: "1",
    title: "Digital Activism",
    description: "Make your voice heard online through social media, petitions, and email campaigns",
    category: "digital",
    timeCommitment: "low",
    impact: "global",
    examples: [
      "Sign and share online petitions",
      "Contact representatives via email or social media",
      "Share educational content on social platforms",
      "Participate in online advocacy campaigns",
      "Join virtual town halls and webinars"
    ],
    resources: ["Change.org", "ResistBot", "5 Calls"]
  },
  {
    id: "2",
    title: "Community Organizing",
    description: "Build power locally through mutual aid, volunteering, and grassroots organizing",
    category: "community",
    timeCommitment: "medium",
    impact: "local",
    examples: [
      "Join or start a mutual aid network",
      "Volunteer at local nonprofits",
      "Organize community meetings",
      "Start a neighborhood association",
      "Participate in local government meetings"
    ],
    resources: ["Mutual Aid Hub", "VolunteerMatch", "Nextdoor"]
  },
  {
    id: "3",
    title: "Educational Activism",
    description: "Spread awareness and build knowledge through workshops, reading groups, and skill-sharing",
    category: "educational",
    timeCommitment: "medium",
    impact: "local",
    examples: [
      "Host community education workshops",
      "Start a political reading group",
      "Organize film screenings and discussions",
      "Teach skills like know-your-rights trainings",
      "Create educational content (blogs, videos, zines)"
    ],
    resources: ["Zinn Education Project", "Teaching Tolerance"]
  },
  {
    id: "4",
    title: "Financial Activism",
    description: "Use your purchasing power and resources to support causes and create change",
    category: "financial",
    timeCommitment: "low",
    impact: "individual",
    examples: [
      "Donate to grassroots organizations",
      "Support worker-owned cooperatives",
      "Boycott companies with harmful practices",
      "Buy from ethical and local businesses",
      "Divest from problematic industries"
    ],
    resources: ["GuideStar", "Charity Navigator", "Ethical Consumer"]
  },
  {
    id: "5",
    title: "Creative Activism",
    description: "Express resistance and build culture through art, music, writing, and performance",
    category: "creative",
    timeCommitment: "medium",
    impact: "local",
    examples: [
      "Create protest art, posters, and graphics",
      "Write op-eds, poetry, or fiction about social issues",
      "Organize cultural events and performances",
      "Use street art and guerrilla marketing",
      "Document protests through photography or video"
    ],
    resources: ["Center for Artistic Activism", "Beautiful Trouble"]
  },
  {
    id: "6",
    title: "Political Engagement",
    description: "Participate directly in the political process through voting, campaigning, and advocacy",
    category: "political",
    timeCommitment: "high",
    impact: "national",
    examples: [
      "Register voters and get out the vote",
      "Canvass for candidates or ballot measures",
      "Lobby elected officials on key issues",
      "Run for local office or join a board",
      "Support ballot initiative campaigns"
    ],
    resources: ["Vote.gov", "Ballotpedia", "Run for Something"]
  }
];
