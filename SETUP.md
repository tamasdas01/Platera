# Platera - Complete Setup Guide

## 🚀 Quick Start (5 minutes)

### Prerequisites
- **Node.js** 18+ ([Download](https://nodejs.org/))
- **npm** or **yarn**
- **Expo CLI**: `npm install -g expo-cli`
- **Firebase CLI**: `npm install -g firebase-tools`
- **Git**

### Optional (for full development)
- **Xcode** (iOS development on macOS)
- **Android Studio** (Android development)
- **VS Code** with React Native extensions

---

## 📦 Installation

### 1. Clone or Navigate to Project
```powershell
cd "d:\projects app\Platera"
```

### 2. Install Dependencies
```powershell
npm install
```

This installs:
- React Native core libraries
- Firebase SDK
- Expo modules (Camera, Image Picker, Speech)
- Navigation libraries
- UI libraries (Linear Gradient, Blur)

### 3. Install Firebase Functions Dependencies
```powershell
cd functions
npm install
cd ..
```

---

## 🔥 Firebase Setup

### 1. Create Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click **Add Project**
3. Name: `platera-app` (or your choice)
4. Enable Google Analytics (recommended)
5. Create project

### 2. Enable Firebase Services

#### Authentication
1. Go to **Authentication** → **Sign-in method**
2. Enable:
   - Email/Password
   - Google
   - Apple (for iOS)

#### Firestore Database
1. Go to **Firestore Database** → **Create database**
2. Start in **test mode** (we'll deploy rules later)
3. Choose location closest to your users

#### Storage
1. Go to **Storage** → **Get started**
2. Start in **test mode**

#### Cloud Functions
Already enabled by default

### 3. Get Firebase Config
1. Go to **Project Settings** (gear icon)
2. Scroll to **Your apps** → **Web app** (</> icon)
3. Register app: `platera-web`
4. Copy the config object

### 4. Configure Environment Variables
Create `.env` file in project root:

```env
FIREBASE_API_KEY=AIza...
FIREBASE_PROJECT_ID=platera-app
FIREBASE_MESSAGING_SENDER_ID=123456789
FIREBASE_APP_ID=1:123456789:web:abc123
FIREBASE_MEASUREMENT_ID=G-ABCDEF1234
```

### 5. Initialize Firebase in Project
```powershell
firebase login
firebase init
```

Select:
- ☑ Functions (Node.js)
- ☑ Firestore
- ☑ Storage
- ☑ Hosting (optional)

Options:
- Use existing project: `platera-app`
- JavaScript (not TypeScript) for Functions
- Install dependencies: Yes

### 6. Deploy Security Rules
```powershell
firebase deploy --only firestore:rules
firebase deploy --only storage:rules
```

---

## 🤖 Google Gemini API Setup

### 1. Get Gemini API Key
1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Click **Get API Key**
3. Create new key for `platera-app`
4. Copy the key

### 2. Set Cloud Functions Secret
```powershell
firebase functions:secrets:set GEMINI_API_KEY
```
Paste your API key when prompted.

### 3. Update Functions Code
In `functions/index.js`, confirm this line:
```javascript
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
```

---

## 📱 Running the App

### Development Mode (Expo Go)

#### Start Metro Bundler
```powershell
npm start
```

This opens Expo DevTools in your browser.

#### Run on iOS Simulator (macOS only)
```powershell
npm run ios
```

#### Run on Android Emulator
```powershell
npm run android
```

#### Run on Physical Device
1. Install **Expo Go** app ([iOS](https://apps.apple.com/app/expo-go/id982107779) | [Android](https://play.google.com/store/apps/details?id=host.exp.exponent))
2. Scan QR code from terminal with device camera
3. App opens in Expo Go

### Test Cloud Functions Locally

#### Start Firebase Emulators
```powershell
firebase emulators:start
```

This runs:
- Firestore emulator: `localhost:8080`
- Functions emulator: `localhost:5001`
- Auth emulator: `localhost:9099`
- Emulator UI: `localhost:4000`

#### Point App to Emulators
In `src/services/firebase.js`, add:
```javascript
import { connectFirestoreEmulator } from 'firebase/firestore';
import { connectFunctionsEmulator } from 'firebase/functions';
import { connectAuthEmulator } from 'firebase/auth';

// Only in development
if (__DEV__) {
  connectAuthEmulator(auth, 'http://localhost:9099');
  connectFirestoreEmulator(db, 'localhost', 8080);
  connectFunctionsEmulator(functions, 'localhost', 5001);
}
```

---

## 🚢 Deploying to Production

### Deploy Cloud Functions
```powershell
cd functions
npm run deploy
```

Or deploy specific functions:
```powershell
firebase deploy --only functions:parseImageIngredients
firebase deploy --only functions:generateRecipe
firebase deploy --only functions:planWeek
```

### Build Native Apps

#### iOS (requires macOS + Apple Developer Account)
```powershell
eas build --platform ios --profile production
```

#### Android
```powershell
eas build --platform android --profile production
```

#### Both Platforms
```powershell
eas build --platform all --profile production
```

Builds are uploaded to Expo servers. Download via email or EAS CLI.

---

## 🧪 Testing

### Run Unit Tests
```powershell
npm test
```

### Run Linter
```powershell
npm run lint
```

### Test Firebase Rules
```powershell
firebase emulators:exec --only firestore "npm test"
```

---

## 🐛 Troubleshooting

### Common Issues

#### 1. "Module not found" errors
```powershell
# Clear cache and reinstall
rm -rf node_modules
npm install
npx expo start --clear
```

#### 2. Firebase initialization fails
- Check `.env` file has correct values
- Ensure no extra spaces in env variables
- Restart Metro bundler after changing `.env`

#### 3. Camera permissions not working
- iOS: Check `Info.plist` has camera usage description
- Android: Check `app.json` has camera permission
- Uninstall and reinstall app to reset permissions

#### 4. Cloud Functions timeout
- Increase timeout in `functions/index.js`:
```javascript
exports.parseImageIngredients = functions
  .runWith({ timeoutSeconds: 120, memory: '512MB' })
  .https.onCall(async (data, context) => { ... });
```

#### 5. Gemini API rate limits
- Free tier: 60 requests/minute
- Implement client-side throttling:
```javascript
// Add delay between requests
await new Promise(resolve => setTimeout(resolve, 1000));
```

---

## 📁 Project Structure

```
Platera/
├── App.js                    # Root component
├── app.json                  # Expo config
├── package.json              # Dependencies
├── firebase.json             # Firebase config
├── .env                      # Environment variables (gitignored)
│
├── src/
│   ├── components/           # Reusable UI components
│   │   ├── GlassCard.js
│   │   ├── GlassBadge.js
│   │   ├── GlassModal.js
│   │   ├── HeroRecipeCard.js
│   │   └── BottomNavGlass.js
│   │
│   ├── screens/              # App screens
│   │   ├── OnboardingScreen.js
│   │   ├── HomeScreen.js
│   │   ├── PhotoCaptureScreen.js
│   │   └── SettingsScreen.js
│   │
│   ├── contexts/             # React contexts
│   │   └── AgeModeContext.js
│   │
│   ├── services/             # External services
│   │   ├── firebase.js
│   │   └── voiceService.js
│   │
│   ├── theme/                # Design system
│   │   ├── tokens.js
│   │   └── globalStyles.js
│   │
│   └── utils/                # Helper functions
│
├── functions/                # Firebase Cloud Functions
│   ├── index.js              # AI functions (Gemini)
│   └── package.json
│
├── docs/                     # Documentation
│   ├── ARCHITECTURE.md
│   └── PORTFOLIO.md
│
└── assets/                   # Images, icons, fonts
    ├── icon.png
    ├── splash.png
    └── adaptive-icon.png
```

---

## 🔐 Security Checklist

Before going live:

- [ ] Update Firestore rules to production mode
- [ ] Update Storage rules to production mode
- [ ] Enable Firebase App Check
- [ ] Set up budget alerts in Firebase Console
- [ ] Review Cloud Functions timeout & memory limits
- [ ] Enable HTTPS only for all endpoints
- [ ] Add rate limiting to Cloud Functions
- [ ] Review and minimize Firestore indexes
- [ ] Set up monitoring & alerts (Crashlytics)
- [ ] Create backup strategy for Firestore data

---

## 📊 Monitoring & Analytics

### View Logs
```powershell
# Cloud Functions logs
firebase functions:log

# Specific function
firebase functions:log --only parseImageIngredients
```

### Analytics Dashboard
- Go to Firebase Console → Analytics
- View events: `onboarding_complete`, `recipe_generated`, etc.

### Performance Monitoring
- Enable in Firebase Console → Performance
- Track app startup time, network requests

---

## 🆘 Getting Help

### Documentation
- [Expo Docs](https://docs.expo.dev/)
- [Firebase Docs](https://firebase.google.com/docs)
- [React Navigation](https://reactnavigation.org/docs/getting-started)
- [Gemini API Docs](https://ai.google.dev/docs)

### Common Commands Cheat Sheet
```powershell
# Start development server
npm start

# Run on iOS
npm run ios

# Run on Android
npm run android

# Deploy Firebase
firebase deploy

# View logs
firebase functions:log

# Open emulators
firebase emulators:start

# Build for production
eas build --platform all
```

---

## 🎯 Next Steps

After setup:
1. ✅ Test onboarding flow
2. ✅ Upload a test ingredient photo
3. ✅ Generate a recipe with AI
4. ✅ Create a meal plan
5. ✅ Test accessibility features
6. ✅ Customize theme colors in `src/theme/tokens.js`
7. ✅ Add your own curated recipes to Firestore
8. ✅ Deploy to Expo for beta testing

---

## 📧 Support

For questions or issues:
- Open an issue on GitHub
- Email: [your.email@example.com]
- Discord: [Platera Community]

---

**Happy Cooking! 🍳**
