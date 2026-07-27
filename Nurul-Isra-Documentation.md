# Nurul Isra: Comprehensive Documentation

## 1. Project Overview
**Nurul Isra** (also referred to as **Spiritual Companion**) is a premium, multi-functional Islamic application designed to be a daily spiritual guide. It combines essential religious tools (Prayer times, Qibla, Tasbeeh) with educational content (Stories, Hadith, Names of Allah) and a rich, interactive **Kids Zone** featuring educational games and activities.

The application is built as a high-performance Web App (PWA-ready) and is designed for seamless conversion into native mobile applications (Android/iOS) using Capacitor.

---

## 2. Architecture & Tech Stack

### Core Technologies
- **Framework**: [React 18](https://reactjs.org/) with [TypeScript](https://www.typescriptlang.org/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Component Library**: [shadcn/ui](https://ui.shadcn.com/) (based on [Radix UI](https://www.radix-ui.com/))
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **State Management**: React Hooks & Context API
- **Data Fetching**: [TanStack Query (React Query) v5](https://tanstack.com/query/latest)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Backend/Auth**: [Supabase](https://supabase.com/)
- **Mobile Bridge**: [Capacitor](https://capacitorjs.com/)

---

## 3. System Architecture & Flow

```mermaid
graph TD
    A[User Entry] --> B{Auth Status}
    B -- Logged In --> C[Home Dashboard]
    B -- Not Logged In --> D[Auth Page]
    
    C --> E[Prayer Times & Tracker]
    C --> F[Qibla Finder]
    C --> G[Tasbeeh Counter]
    C --> H[Kids Zone]
    C --> I[Educational Content]
    
    H --> J[Educational Games]
    H --> K[Sticker Album]
    
    E --> L[Adhan Notifications]
    F --> M[Device Orientation Sensor]
    
    subgraph Services
    N[Supabase Auth/DB]
    O[Aladhan API]
    P[Capacitor Native API]
    end
    
    E -.-> O
    B -.-> N
    L -.-> P
    M -.-> P
```

---

## 4. Design System & Aesthetics

### 4.1 Color Palette
Nurul Isra uses a curated, harmonious color palette designed to feel premium and spiritual:
- **Emerald Brand**: `hsl(var(--emerald))` - Primary Islamic theme color.
- **Gold**: `hsl(var(--gold))` - Used for highlights, achievements, and premium UI elements.
- **Cream & Sand**: `hsl(var(--cream))`, `hsl(var(--sand))` - Providing a warm, traditional desert aesthetic.

### 4.2 Typography
- **UI Text**: [Inter](https://rsms.me/inter/) - Clean, modern sans-serif.
- **Arabic Text**: [Amiri](https://fonts.google.com/specimen/Amiri) - A classical Arabic typeface.

---

## 5. Kids Zone & Games Deep Dive

The Kids Zone is a core pillar of Nurul Isra, designed to make Islamic learning fun and engaging.

### 5.1 Game Logic Structure
All games are located in `src/kids-playland/routes/`. They generally follow this pattern:
- **State Management**: Using `useState` for score, lives, and game status.
- **Interactions**: Drag-and-drop, tapping, or keyboard/motion controls.
- **Rewards**: Integration with the `sticker-album.tsx` to award stickers upon completion.

### 5.2 List of Available Games:
1.  **Arrange Word**: Drag letters into the correct sequence to spell Islamic terms.
2.  **Count**: Visual counting game using Islamic symbols.
3.  **Letter Match**: Matching Arabic letters with their English transliteration.
4.  **Missing Letter**: Identifying which letter is missing from a word.
5.  **Numbers**: Interactive learning of Arabic numbers (1-10).
6.  **Quiz**: Multiple-choice questions on Seerah, Quran, and Ibadah.
7.  **Shape Shifter**: Matching geometric shapes found in Islamic art.
8.  **Sound Match**: Listening to native Arabic pronunciation and choosing the letter.
9.  **Spot Difference**: Comparing two similar Islamic-themed images.
10. **Tracing**: Guiding children to draw letters/numbers with their finger.
11. **Wudu**: Step-by-step interactive simulator for ablution.

---

## 6. Detailed App Converting Process (Native Mobile)

### 6.1 Build & Sync Workflow
1.  **Build**: `npm run build`
2.  **Sync**: `npx cap sync`
3.  **Run**: `npx cap open android` or `npx cap open ios`

### 6.2 Splash Screens & Icons
Run:
```bash
npx @capacitor/assets generate --android --ios
```

---

## 7. Progressive Web App (PWA) Support

Nurul Isra is fully PWA-compatible, allowing users to install it on their home screen without an app store.

### 7.1 Manifest Configuration
The `public/manifest.webmanifest` defines the app's appearance when installed:
- **Icons**: Supports maskable icons from 48x48 up to 512x512.
- **Colors**: Set to black (`#000000`) for a premium launch feel.
- **Display**: Set to `standalone` to remove browser UI elements.

### 7.2 Service Workers
Vite PWA plugin (or custom worker) handles caching of:
- UI components and assets.
- Essential data for offline use.

---

## 8. Mobile Production Checklist

### 8.1 Versioning
Update version numbers in `package.json`, `android/app/build.gradle`, and `ios/App/App/Info.plist`.

### 8.2 App Signing
Generate signed bundle/APK in Android Studio. Ensure the keystore is backed up.

### 8.3 Permissions
Ensure `ACCESS_FINE_LOCATION`, `ACCESS_COARSE_LOCATION`, and `VIBRATE` are declared in `AndroidManifest.xml`.

---

## 9. Summary of Maintenance
To update content:
1. Update JSON files in `src/data/` for quizzes or wallpapers.
2. Update the Supabase database for dynamic content like stories or community posts.

---

## 10. Conclusion
Nurul Isra is a comprehensive, state-of-the-art Islamic application that bridges the gap between traditional spiritual tools and modern interactive learning. Its robust architecture and seamless mobile conversion process make it a powerful platform for users of all ages.

---

*Documentation generated by Nurul Isra Development Team - May 11, 2026*
