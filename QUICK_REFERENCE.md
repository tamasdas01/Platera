# Platera - Quick Reference

## 🚀 One-Minute Setup

```powershell
# 1. Install dependencies
npm install

# 2. Set up environment
copy .env.example .env
# Edit .env with your Firebase & Gemini keys

# 3. Start development
npm start
```

---

## 📂 File Quick Links

### Core Files
- **Entry Point**: `App.js`
- **Firebase Config**: `src/services/firebase.js`
- **Theme Tokens**: `src/theme/tokens.js`
- **Cloud Functions**: `functions/index.js`

### Key Screens
- Onboarding: `src/screens/OnboardingScreen.js`
- Home: `src/screens/HomeScreen.js`
- Photo Capture: `src/screens/PhotoCaptureScreen.js`
- Settings: `src/screens/SettingsScreen.js`

### Components
- Glass Card: `src/components/GlassCard.js`
- Hero Recipe Card: `src/components/HeroRecipeCard.js`
- Bottom Nav: `src/components/BottomNavGlass.js`

---

## 🎨 Design Tokens Quick Access

```javascript
// Import tokens
import { colors, spacing, typography, borderRadius } from './src/theme/tokens';

// Use in styles
backgroundColor: colors['jnc-bg-1'],
padding: spacing.lg,
fontSize: typography.fontSize.xl,
borderRadius: borderRadius.md,
```

### Color Palette
- Background: `#06060A` (`jnc-bg-1`)
- Primary: `#5B21B6` (`jnc-primary`)
- Accent: `#00E5B4` (`jnc-accent`)
- Text: `#E8EEF8` (`jnc-text`)
- Muted: `#9AA6C0` (`jnc-muted`)

### Spacing Scale
- xs: 4px
- sm: 8px
- md: 16px
- lg: 24px
- xl: 32px
- xxl: 48px

---

## 🔥 Firebase Commands

```powershell
# Deploy all
firebase deploy

# Deploy specific services
firebase deploy --only functions
firebase deploy --only firestore:rules
firebase deploy --only storage:rules

# View logs
firebase functions:log

# Start emulators
firebase emulators:start
```

---

## 🤖 AI Features

### Cloud Functions
1. **parseImageIngredients**: Image → Ingredients JSON
2. **generateRecipe**: Ingredients → Recipe JSON
3. **planWeek**: Constraints → 7-Day Meal Plan

### Usage Example
```javascript
import { httpsCallable } from 'firebase/functions';
import { functions } from '../services/firebase';

const parseImage = httpsCallable(functions, 'parseImageIngredients');
const result = await parseImage({ imageUrl: 'https://...' });
console.log(result.data.ingredients);
```

---

## 🎯 Age Modes

| Mode | Accent Color | Font Size | Special Features |
|------|-------------|-----------|------------------|
| Kid | #FF6B6B | 18px | Stickers, big buttons |
| Teen | #00E5B4 | 16px | Dark mode, social |
| Adult | #5B21B6 | 16px | Productivity tools |
| Senior | #0B5394 | 22px | High contrast, voice |

Switch mode:
```javascript
import { useAgeMode } from './src/contexts/AgeModeContext';

const { mode, updateMode } = useAgeMode();
updateMode('senior');
```

---

## ♿ Accessibility

```javascript
import { useAgeMode } from './src/contexts/AgeModeContext';

const { accessibility, updateAccessibility } = useAgeMode();

// Enable high contrast
updateAccessibility({ highContrast: true });

// Enable voice guidance
updateAccessibility({ voiceGuidance: true });

// Set large font
updateAccessibility({ fontSize: 'large' });
```

---

## 🧪 Testing

```powershell
# Run tests
npm test

# Run linter
npm run lint

# Test with emulators
firebase emulators:exec "npm test"
```

---

## 📦 Build & Deploy

```powershell
# Build for iOS
eas build --platform ios

# Build for Android
eas build --platform android

# Build for both
eas build --platform all
```

---

## 🔍 Debugging

### Metro Bundler Issues
```powershell
# Clear cache
npx expo start --clear

# Reset completely
rm -rf node_modules
npm install
npx expo start --clear
```

### Firebase Connection Issues
```powershell
# Check Firebase status
firebase projects:list

# Re-login
firebase logout
firebase login
```

---

## 📊 Key Metrics to Track

### Firebase Analytics Events
- `onboarding_complete`
- `recipe_generated`
- `meal_plan_created`
- `shopping_item_marked`
- `photo_captured`

### View Analytics
Firebase Console → Analytics → Events

---

## 🎓 Learning Resources

- [React Native Docs](https://reactnative.dev/docs/getting-started)
- [Expo Docs](https://docs.expo.dev/)
- [Firebase Docs](https://firebase.google.com/docs)
- [Gemini API](https://ai.google.dev/docs)
- [React Navigation](https://reactnavigation.org/)

---

## 📞 Common Tasks

### Add a New Screen
1. Create `src/screens/NewScreen.js`
2. Export in `src/screens/index.js`
3. Add to navigator in `App.js`

### Create a Component
1. Create `src/components/ComponentName.js`
2. Follow GlassCard pattern for styling
3. Export in `src/components/index.js`

### Add a Cloud Function
1. Edit `functions/index.js`
2. Deploy: `firebase deploy --only functions:functionName`
3. Call from client via `httpsCallable`

---

## 🐛 Known Issues

1. **Blur effect not working on Android**: Use solid background fallback
2. **Voice service crashes on some devices**: Check TTS availability first
3. **Camera permission denied**: Implement graceful degradation

---

## ✅ Checklist Before Launch

- [ ] Test all user flows end-to-end
- [ ] Update Firebase rules to production mode
- [ ] Set up budget alerts
- [ ] Enable App Check
- [ ] Test on real devices (iOS + Android)
- [ ] Review accessibility with screen reader
- [ ] Optimize images (compress, resize)
- [ ] Set up crash reporting (Crashlytics)
- [ ] Prepare App Store screenshots
- [ ] Write privacy policy
- [ ] Test offline mode
- [ ] Set up CI/CD pipeline

---

**Need help? Check `SETUP.md` for detailed instructions or `docs/ARCHITECTURE.md` for technical details.**
