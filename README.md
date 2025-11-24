# Activism Action Hub

A web application that helps people channel their activation energy into meaningful action. Find local opportunities to donate, volunteer, organize, and make a difference in your community.

## 🎯 Core Concept

**Got activation energy? Use it.** This app provides 50+ concrete actions across 10 categories, from 5-minute quick wins to ongoing commitments. Whether you want to donate to a food bank, volunteer at an animal shelter, plant trees, or sign petitions, there's an action that fits your available time and energy.

## ✨ Key Features

### ⚡ Quick Wins Tab
Actions you can complete in under 15 minutes:
- Sign online petitions
- Join bone marrow registry
- Contact elected representatives
- Donate to bail funds
- Join mutual aid networks
- More instant-impact actions

### 🎯 All Actions Tab
Comprehensive action browser with smart filtering:
- **10 Categories**: Donation, Volunteer, Environmental, Community, Political, Educational, Health, Financial, Creative, Digital
- **Time Filters**: Quick (<15min), Short (1-3hrs), Medium (half day), Ongoing
- **Location-Based**: Uses geolocation to show nearby opportunities and distances
- **Detailed Action Cards**: Complete info including contact details, what to expect, what to bring, requirements

## 📊 Action Categories

### 🎁 Donations
- **Food Banks** (permanent & seasonal)
- **Clothing Bins**
- **Blood Donation**
- **School Supplies**

### 🤝 Volunteer Opportunities
- **Soup Kitchens** - Serve meals to unhoused community
- **Animal Shelters** - Walk dogs, socialize cats
- **Habitat for Humanity** - Build affordable housing
- **Literacy Tutoring** - Help adults learn to read
- **Senior Visits** - Combat isolation, bring joy

### 🌱 Environmental Actions
- **Beach Cleanups** - Remove plastic, protect marine life
- **Tree Planting** - Urban forestry, carbon sequestration
- **Community Gardens** - Grow food for food banks

### 🏘️ Community Support
- **Mutual Aid Networks** - Share resources with neighbors
- **Tool Libraries** - Borrow instead of buying
- **Language Exchange** - Cultural connection

### 🗳️ Political Engagement
- **Voter Registration** - Democracy access
- **Phone Banking** - Contact voters
- **City Council** - Public comment, local advocacy

### 📚 Educational Activism
- **Know Your Rights** - Legal education workshops
- **Youth Mentorship** - Support next generation

### ❤️ Health & Wellness
- **Blood Drives** - Save lives
- **Bone Marrow Registry** - Cancer patient matching
- **Support Groups** - Peer mental health support

### 💰 Financial Support
- **Bail Funds** - End cash bail inequality
- **Community Fridges** - Free food for anyone

### 🎨 Creative Activism
- **Murals** - Public art, neighborhood stories
- **Protest Art** - Signs, graphics, materials
- **Zines** - DIY publishing

### 💻 Digital Activism
- **Petitions** - Online signatures
- **Contact Reps** - Email, call legislators
- **Social Amplification** - Share educational content

## 🛠️ Tech Stack

- **Next.js 15** - React framework with App Router
- **React 19** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Responsive styling
- **Geolocation API** - Distance calculation

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd activism-action-hub
```

2. Install dependencies
```bash
npm install
```

3. Run the development server
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
├── app/
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout with metadata
│   └── page.tsx             # Main page with tabs
├── components/
│   ├── ActionCard.tsx       # Individual action display
│   ├── ActionList.tsx       # All actions with filtering
│   └── QuickActions.tsx     # Quick win actions
├── lib/
│   ├── activismData.ts      # 50+ sample actions
│   └── utils.ts             # Helper functions
└── types/
    └── index.ts             # TypeScript definitions
```

## 🎨 Key Components

### ActionCard
Displays complete action information:
- Title, description, category
- Location with distance
- Contact info (website, phone, email)
- What to expect/bring
- Requirements
- Tags for filtering
- Quick action buttons

### ActionList
Browse all actions with:
- Category filtering (10 categories)
- Time commitment filtering
- Quick actions toggle
- Location-based sorting
- Result count

### QuickActions
Curated dashboard of:
- Immediate-impact actions
- Under 15 minutes
- Direct action links
- Pro tips for maximizing impact

## 🔧 Customization

### Adding Real Data

Currently uses mock data from `lib/activismData.ts`. To integrate real sources:

1. **Connect to APIs:**
   - VolunteerMatch API
   - Idealist.org
   - JustServe
   - Local food bank networks
   - Community calendars

2. **Build Backend:**
   - Create API routes in `app/api/`
   - Aggregate from multiple sources
   - Add caching layer
   - Enable user submissions

3. **Database Integration:**
   - Store actions in database
   - Enable CRUD operations
   - Add moderation workflow
   - Track user engagement

### Styling

Customize appearance in:
- `tailwind.config.ts` - Theme colors, fonts
- `app/globals.css` - Global styles, dark mode
- Component files - Individual component styling

## 🚀 Future Enhancements

### User Features
- [ ] Authentication & user profiles
- [ ] Save favorite actions
- [ ] Track completed actions
- [ ] Impact dashboard
- [ ] Share achievements
- [ ] Build streaks

### Discovery
- [ ] Interactive map view
- [ ] Advanced search
- [ ] Personalized recommendations
- [ ] Calendar integration
- [ ] Push notifications
- [ ] Email digests

### Social
- [ ] User reviews & ratings
- [ ] Photo uploads from actions
- [ ] Team/group organizing
- [ ] Challenge friends
- [ ] Leaderboards

### Organization Tools
- [ ] Submit new actions
- [ ] Manage organization profile
- [ ] Track volunteers
- [ ] Event analytics
- [ ] Messaging system

## 💡 Usage Philosophy

This app embraces the concept of **"activation energy"** - that burst of motivation to make a difference. The design helps users:

1. **Match energy to action** - Filter by time available
2. **Reduce friction** - Quick actions have direct links
3. **Build momentum** - Start small, grow bigger
4. **Stay local** - See nearby opportunities first
5. **Find your fit** - 10 diverse categories

## 🤝 Contributing

This is an open-source template for community organizing. Ideas for contribution:

- Add more action categories
- Connect to real APIs
- Improve accessibility
- Add translations
- Create mobile app version
- Build impact tracking

## 📜 License

MIT License - Use this project to organize your community!

## 🙏 Acknowledgments

Built to empower activists and help people turn their energy into action. Every small action contributes to collective change.

---

**Note**: This is a demonstration app with sample data. For production use, integrate with real volunteer databases, community resources, and organizational APIs.
