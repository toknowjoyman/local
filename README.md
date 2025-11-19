# Protest Finder

A web application that helps activists find nearby protests and discover alternative ways to channel their activism energy.

## Features

### 📍 Nearby Protests
- Location-based protest finder using browser geolocation
- Distance calculation to show how far protests are from your location
- Filter by ongoing vs. upcoming events
- Detailed information including date, time, location, organizer, and expected attendance
- Categorized by cause (climate, healthcare, labor rights, etc.)

### 📅 Calendar View
- Timeline of upcoming protests organized by week
- Easy planning for future activism opportunities
- Visual calendar cards with key event details

### 💡 Alternative Activism
Six categories of activism for when you can't attend protests:

1. **Digital Activism** - Online petitions, social media campaigns, email advocacy
2. **Community Organizing** - Mutual aid, volunteering, grassroots organizing
3. **Educational Activism** - Workshops, reading groups, skill-sharing
4. **Financial Activism** - Donations, boycotts, ethical consumption
5. **Creative Activism** - Art, writing, music, and cultural resistance
6. **Political Engagement** - Voter registration, lobbying, running for office

Each category includes:
- Specific action examples
- Time commitment indicators
- Impact level (individual, local, national, global)
- Resource links

## Tech Stack

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type safety and better developer experience
- **Tailwind CSS** - Responsive, mobile-first styling
- **Geolocation API** - Browser-based location detection

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd protest-finder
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

## Project Structure

```
├── app/
│   ├── globals.css          # Global styles and Tailwind directives
│   ├── layout.tsx           # Root layout with metadata
│   └── page.tsx             # Main page with tab navigation
├── components/
│   ├── ProtestCard.tsx      # Individual protest display card
│   ├── ProtestList.tsx      # Protest finder with filtering
│   ├── CalendarView.tsx     # Calendar view of upcoming events
│   └── ActivismSuggestions.tsx  # Alternative activism suggestions
├── lib/
│   ├── mockData.ts          # Sample protest and activism data
│   └── utils.ts             # Helper functions (distance calc, date formatting)
└── types/
    └── index.ts             # TypeScript type definitions
```

## Data Structure

### Protest Object
```typescript
interface Protest {
  id: string;
  title: string;
  description: string;
  date: Date;
  location: {
    address: string;
    city: string;
    state: string;
    zipCode: string;
    coordinates: { lat: number; lng: number };
  };
  organizer: string;
  cause: string[];
  estimatedAttendance?: number;
  isOngoing: boolean;
}
```

### Activism Suggestion Object
```typescript
interface ActivismSuggestion {
  id: string;
  title: string;
  description: string;
  category: 'digital' | 'community' | 'educational' | 'financial' | 'creative' | 'political';
  timeCommitment: 'low' | 'medium' | 'high';
  impact: 'individual' | 'local' | 'national' | 'global';
  examples: string[];
  resources?: string[];
}
```

## Customization

### Adding Real Data

Currently, the app uses mock data from `lib/mockData.ts`. To connect to real data sources:

1. **API Integration Options:**
   - Create API routes in `app/api/` to fetch from external protest/event databases
   - Use services like Mobilize, Action Network, or community-maintained databases
   - Integrate with social media APIs for real-time event discovery

2. **Replace Mock Data:**
   - Update `components/ProtestList.tsx` to fetch from your API
   - Modify `lib/mockData.ts` or create new data fetching utilities

### Styling

The app uses Tailwind CSS with dark mode support. Customize colors and styles in:
- `tailwind.config.ts` - Theme configuration
- `app/globals.css` - Global styles and CSS variables

## Future Enhancements

- **User Authentication**: Save favorite protests, RSVP to events
- **Map Integration**: Interactive maps showing protest locations
- **User Submissions**: Community-sourced protest submissions
- **Notifications**: Alerts for protests near you
- **Social Sharing**: Share protests on social media
- **Multilingual Support**: Internationalization for global use
- **Mobile App**: Native mobile applications (React Native/Flutter)
- **Search & Advanced Filtering**: Search by keyword, cause, location
- **Calendar Integration**: Export events to Google Calendar, iCal
- **Safety Resources**: Know-your-rights info, legal support contacts

## Contributing

This is a demo/template project. Feel free to fork and customize for your community's needs.

### Ideas for Contribution:
- Connect to real event data sources
- Add more activism categories and resources
- Improve accessibility features
- Add translations
- Create mobile-responsive improvements

## Safety & Legal

**Important Reminders:**
- Always protest peacefully and legally
- Know your rights before attending protests
- Bring necessary supplies (water, phone, ID)
- Stay aware of your surroundings
- Consider bringing a buddy
- Document what you witness safely

**Resources:**
- [ACLU - Know Your Rights](https://www.aclu.org/know-your-rights/protesters-rights/)
- [National Lawyers Guild - Legal Observer Program](https://www.nlg.org/)
- [Electronic Frontier Foundation - Digital Security](https://www.eff.org/issues/protests)

## License

MIT License - Feel free to use this project for your community organizing needs.

## Acknowledgments

Built to empower activists and help people find meaningful ways to engage in their communities and causes they care about.

---

**Note**: This is a demonstration app with sample data. For production use, integrate with real event databases and implement proper security, authentication, and moderation features.
