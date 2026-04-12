# VisionX — Train Your Eyes. Unlock Your World.

A cinematic, scroll-driven storytelling website that takes users on a journey through eye science, then drops them into interactive eye training modules. The entire experience feels like a short film that becomes a gym — first you feel it, then you use it.

## 🎯 Features

- **Cinematic Landing Page**: Scroll-driven storytelling with GSAP animations
- **Interactive Dashboard**: Bento-grid layout with gamified progress tracking
- **Speed Reading Module**: RSVP (Rapid Serial Visual Presentation) technique for training reading speed
- **Gamification System**: XP, streaks, and visual ranks (Blurry Eye → Apex Vision)
- **Dark Theme**: Neon accents with glassmorphism design
- **Three.js Particle Fields**: Ambient 3D backgrounds
- **Responsive Design**: Works on desktop, tablet, and mobile

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser to `http://localhost:5174`

### Build for Production

```bash
npm run build
```

## 🎨 Tech Stack

- **Framework**: React 18 + Vite
- **Language**: TypeScript
- **Styling**: Tailwind CSS + Custom CSS
- **Animations**: GSAP (with ScrollTrigger)
- **3D**: Three.js
- **State Management**: Zustand
- **Routing**: React Router v6
- **Icons**: Lucide React
- **Audio**: Web Audio API

## 📁 Project Structure

```
visionx/
├── public/                 # Static assets
├── src/
│   ├── components/
│   │   ├── landing/       # Landing page components
│   │   ├── dashboard/     # Dashboard components
│   │   ├── modules/       # Training modules
│   │   │   └── SpeedReading/
│   │   └── shared/        # Reusable components
│   ├── hooks/             # Custom React hooks
│   ├── store/             # Zustand state management
│   ├── styles/            # Global styles
│   └── utils/             # Utility functions
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.ts
```

## 🎮 Keyboard Shortcuts (Speed Reading)

- **SPACE**: Pause/Resume session
- **ESC**: End session
- **Arrow Up**: Increase WPM by 10
- **Arrow Down**: Decrease WPM by 10

## 🏆 Gamification System

### XP & Ranks

- **Blurry Eye**: 0 - 500 XP
- **Waking Eye**: 500 - 1,500 XP
- **Sharp Eye**: 1,500 - 4,000 XP
- **Focused Eye**: 4,000 - 10,000 XP
- **Eagle Eye**: 10,000 - 25,000 XP
- **Hawk Vision**: 25,000 - 60,000 XP
- **Apex Vision**: 60,000+ XP

### Earning XP

- Complete a session: +50 XP
- New personal best: +100 XP
- Perfect session: +200 XP
- Daily streak bonus: +25 XP × streak days

## 📦 Modules

### ✅ Speed Reading (Complete)
- RSVP word flashing technique
- Configurable WPM (60-1000)
- Multiple content types
- Session tracking

### 🔒 Coming Soon
- Focus Lock
- Peripheral Expand
- Color Sharp
- Visual Memory
- Eye Flex

## 🎨 Design System

### Colors

- **Background**: #06060a (void black)
- **Neon Cyan**: #00f5ff
- **Neon Lime**: #b4ff00
- **Neon Violet**: #9b00ff
- **Neon Pink**: #ff006e
- **Neon Amber**: #ffb800

### Typography

- **Display**: Syne (hero titles)
- **UI/Labels**: DM Mono (technical elements)
- **Body/Reading**: Instrument Serif (readable content)

## 📝 Development Notes

### TypeScript Errors
You may see TypeScript errors in the IDE until you run `npm install`. This is expected as the dependencies haven't been installed yet.

### Performance
- GSAP animations use `will-change: transform` for GPU acceleration
- Three.js scenes are cleaned up on component unmount
- Particle count reduces on mobile devices

## 🚧 Future Enhancements

- [ ] Focus Lock module
- [ ] Peripheral Expand module
- [ ] Color Sharp module
- [ ] Visual Memory module
- [ ] Eye Flex module
- [ ] Eye tracking via webcam
- [ ] Multiplayer WPM races
- [ ] Custom content upload
- [ ] PWA support
- [ ] Share card generation

## 📄 License

MIT

---

Built with ❤️ using React, Vite, and GSAP.
"# letvler-eye" 
