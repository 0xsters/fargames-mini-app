# Farcaster Mini Games App

A playful, interactive mini-game application built for Farcaster. Users can earn tokens by playing simple games directly within the Farcaster ecosystem.

## Overview

**Farcaster Mini Games** is a web3-native gaming platform designed to bring fun and earning opportunities to Farcaster users. The app features engaging mini-games with a modern, energetic interface that combines gaming UI conventions with crypto-native aesthetics.

## Features

**Click-to-Earn Game**: The flagship game where users click to earn tokens. The more you click, the higher your multiplier becomes, allowing for exponential token growth.

**Dynamic Multiplier System**: Every 50 clicks increases your multiplier, rewarding consistent engagement and making the game progressively more rewarding.

**Real-Time Feedback**: Floating token animations provide immediate visual feedback on earnings, creating a satisfying gaming experience.

**Responsive Design**: Works seamlessly across desktop, tablet, and mobile devices with a gaming-focused dark theme.

**Crypto-Native Aesthetics**: Vibrant cyan and neon purple accents on a deep navy background create an energetic, tech-forward atmosphere.

## Tech Stack

**Frontend**: React 19 with TypeScript, Tailwind CSS 4, and Framer Motion for smooth animations.

**UI Components**: shadcn/ui for consistent, accessible component library.

**Build Tool**: Vite for fast development and optimized production builds.

**State Management**: React hooks for lightweight, performant state handling.

## Getting Started

### Prerequisites

Node.js 18+ and pnpm package manager.

### Installation

```bash
# Clone the repository
git clone https://github.com/0xsters/fargames-mini-app.git
cd fargames-mini-app

# Install dependencies
pnpm install

# Start development server
pnpm dev
```

The app will be available at `http://localhost:3000` (or the next available port).

### Build for Production

```bash
pnpm build
pnpm start
```

## Project Structure

```
client/
  ├── public/          # Static assets
  ├── src/
  │   ├── components/  # Reusable UI components
  │   │   └── ClickGame.tsx  # Main game component
  │   ├── pages/       # Page-level components
  │   │   └── Home.tsx # Home page
  │   ├── contexts/    # React contexts
  │   ├── hooks/       # Custom React hooks
  │   ├── lib/         # Utility functions
  │   ├── App.tsx      # Main app component with routing
  │   ├── main.tsx     # React entry point
  │   └── index.css    # Global styles and theme
  └── index.html       # HTML entry point
server/               # Backend placeholder
shared/              # Shared types
```

## Design Philosophy

The app follows a **Playful Gamification with Crypto-Native Aesthetics** design approach. Key principles include:

**Energy & Motion**: Constant subtle animations convey action and reward.

**Clear Hierarchy**: Game state, rewards, and call-to-action buttons are immediately visible.

**Crypto-Native Language**: Familiar web3 terminology and visual cues throughout.

**Accessible Complexity**: Earning mechanics feel simple and rewarding.

## Color Palette

| Color | Usage | Value |
| --- | --- | --- |
| **Cyan** | Primary actions, energy | `oklch(0.65 0.22 200)` |
| **Neon Purple** | Secondary accents, premium feel | `oklch(0.65 0.25 280)` |
| **Lime Green** | Rewards, positive feedback | `oklch(0.8 0.3 90)` |
| **Deep Navy** | Background, reduces eye strain | `oklch(0.08 0.01 250)` |
| **Bright White** | Text, readability | `oklch(0.95 0.01 200)` |

## Typography

**Display Font**: Space Mono (monospace, tech-forward for headings)

**Body Font**: Inter (clean, readable for content)

## Animation Guidelines

**Entrance**: Fade-in with slight scale-up (200ms, ease-out)

**Hover**: Glow effect + 2px scale increase (150ms)

**Reward**: Bounce animation + particle effects (500ms)

**Loading**: Rotating gradient spinner with pulsing glow

**Token Earn**: Float upward with fade-out (1000ms)

## Future Enhancements

**Multi-Game Library**: Add more game types (spin-to-win, memory games, etc.)

**Leaderboard**: Track top earners and display global rankings

**Token Integration**: Connect to blockchain for real token rewards

**Social Features**: Share achievements on Farcaster

**Power-ups**: Temporary multiplier boosts and special abilities

**Achievements**: Unlock badges for reaching milestones

## Contributing

Contributions are welcome! Please feel free to submit pull requests or open issues for bugs and feature requests.

## License

MIT License - see LICENSE file for details

## Support

For questions or issues, please open an issue on GitHub or reach out to the maintainers.

---

**Built with ❤️ for Farcaster** | Earn tokens, have fun, and enjoy the game!
