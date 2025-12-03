# Platera - AI Recipe & Meal Planner

> **A polished mobile app showcasing multimodal AI (photo → recipe, personalized meal plans, dietary constraints, grocery automation) with JNC glassmorphism theme and age-adaptive UX.**

---

## 🎯 Features

### Core Capabilities
- 📸 **Photo-to-Recipe**: Upload/take photo of ingredients → AI extracts ingredients + suggests recipes
- 🗓️ **Smart Meal Planner**: Generate weekly meal plans based on goals, preferences, budget, and schedule
- 🎨 **Adaptive Recipes**: Recipe steps with alt modes (quick, guided, voice, senior-friendly large text)
- 🛒 **Shopping List Generator**: Auto-consolidate ingredients from selected recipes and sync across devices
- 📊 **Nutrition Estimates & Filters**: Calories, macros, diet tags (vegan, keto, allergy-safe)
- 🥫 **Pantry Tracker**: Track pantry inventory; auto-suggest recipes using what you have
- 👨‍👩‍👧‍👦 **Family Mode**: Multiple profiles (kids/adult) with parental controls and kid-friendly recipes
- 🎤 **Voice / Conversational Assistant**: Ask for recipes or plan changes via Gemini chat
- 📴 **Offline Mode & Caching**: View saved recipes and shopping lists offline
- 📤 **Social / Share**: Export recipe PDF or share to social

### Age-Adaptive UX
- **Kids (6–12)**: Playful look, big buttons, minimal typing, guided interactions
- **Teens (13–18)**: Visual-first, social sharing, quick recipes, dark and colorful theme
- **Adults (19–54)**: Productivity-focused, rich data, meal scheduling, family support
- **Seniors (55+)**: Large fonts, high contrast, simplified flows, voice guidance

---

## 🎨 Design System - JNC Glassmorphism Theme

### Color Tokens
```css
--jnc-bg-1: #06060A
--jnc-bg-2: #0B0F14
--jnc-card: rgba(255,255,255,0.03)
--jnc-glass-border: rgba(255,255,255,0.06)
--jnc-glass-strong: rgba(255,255,255,0.08)
--jnc-primary: #5B21B6 (violet)
--jnc-accent: #00E5B4 (mint-cyan)
--jnc-accent-2: #C084FC (magenta)
--jnc-text: #E8EEF8
--jnc-muted: #9AA6C0
```

### Visual Rules
- **Geometry**: Large rounded rectangles (28–36px radius)
- **Glass surfaces**: `backdrop-filter: blur(12px)` with translucent fills
- **Typography**: Inter variable font family
- **Motion**: Gentle scale + fade on card focus; reduced-motion setting available

---

## 🏗️ Architecture

### Tech Stack
- **Frontend**: React Native (Expo)
- **Backend**: Firebase (Auth, Firestore, Storage, Cloud Functions)
- **AI**: Google Gemini API for multimodal AI tasks
- **State Management**: React Context + Firebase Realtime Sync
- **Navigation**: React Navigation (Bottom Tabs + Stack)

### Firebase Collections
```
users/{uid}
  ├── profiles/{profileId}
  ├── mealPlans/{planId}
  ├── pantryItems/{itemId}
  └── shoppingLists/{listId}

recipes/{recipeId}
  └── userCreated + curated
```

### Cloud Functions
- `parseImageIngredients`: Image → ingredient extraction via Gemini Vision
- `generateRecipe`: Ingredients/prompt → structured recipe JSON
- `planWeek`: User constraints → 7-day meal plan
- `estimateNutrition`: Recipe → calorie/macro estimates

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- Expo CLI
- Firebase CLI
- Google Cloud account (for Gemini API)

### Installation

1. **Clone the repository**
```bash
cd "d:\projects app\Platera"
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure Firebase**
```bash
# Login to Firebase
firebase login

# Initialize Firebase project
firebase init

# Select: Functions, Firestore, Storage, Hosting
```

4. **Set up environment variables**
Create `.env` file:
```env
FIREBASE_API_KEY=your_api_key
FIREBASE_PROJECT_ID=your_project_id
GEMINI_API_KEY=your_gemini_api_key
```

5. **Deploy Firebase Functions**
```bash
cd functions
npm install
cd ..
npm run deploy:functions
```

6. **Run the app**
```bash
npm start
```

---

## 📱 Screens & Navigation

### Bottom Navigation (Glass Pill)
- **Home**: Discover + today's meals
- **Planner**: Week view, calendar integration
- **Pantry**: Inventory + barcode scan
- **Shopping**: Lists, stores
- **Me**: Profile, settings

### Key Flows
1. **Photo → Recipe**: Camera → Extraction → Recipe Suggestions → Save/Plan
2. **Meal Planning**: Empty Week → AI Suggest → Drag & Drop → Generate Shopping List
3. **Pantry Management**: Add Item → Expiry Alert → Recipe Suggestions
4. **Voice Assistant**: Mic Button → Chat Modal → Recipe/Plan Request → AI Response

---

## 🔐 Security & Privacy

### Firebase Security Rules
- Users can only access their own data
- Shared shopping lists use explicit `sharedWith` arrays
- Recipe images stored with user-scoped paths

### Data Privacy
- Privacy Policy screen during onboarding
- Option to delete all data in Settings
- AI processing disclosure (image upload, Gemini API)

---

## ♿ Accessibility

- ✅ Large text support, dynamic type
- ✅ High-contrast theme option
- ✅ Touch targets >= 44x44 dp
- ✅ Screen reader labels for all actionable elements
- ✅ Reduce motion toggle
- ✅ Voice guidance for seniors and kids

---

## 📊 Data Models

### User Profile
```typescript
interface UserProfile {
  displayName: string;
  email: string;
  mode: 'kid' | 'teen' | 'adult' | 'senior';
  diet: string[];
  allergies: string[];
  preferences: {
    servingSizeDefault: number;
  };
  createdAt: Timestamp;
}
```

### Recipe
```typescript
interface Recipe {
  title: string;
  ingredients: Array<{
    name: string;
    qty: number;
    unit: string;
  }>;
  steps: string[];
  tags: string[];
  nutrition: {
    calories: number;
    protein?: number;
    carbs?: number;
    fat?: number;
  };
  imageUrl: string;
  createdBy: 'system' | string; // uid
  estimatedCostCents: number;
  prepTime: number; // minutes
  difficulty: 'easy' | 'medium' | 'hard';
}
```

### Meal Plan
```typescript
interface MealPlan {
  weekStart: Timestamp;
  dailySlots: {
    [day: string]: {
      breakfast?: string; // recipeId
      lunch?: string;
      dinner?: string;
      snack?: string;
    };
  };
  estimatedBudgetCents: number;
}
```

---

## 🎬 Portfolio Assets

### Exported Mockups
- **Home (Adult Mode)**: Glass cards, hero recipe, quick actions
- **Photo → Ingredient Result**: Parsed chips, confidence scores
- **Planner Week (Teen Mode)**: Drag & drop meal slots, neon accents
- **Recipe Guided Large-Text (Senior Mode)**: High-contrast, step timers

### Demo Video (20–30s)
- Glass transitions: tap to open recipe
- Add to shopping list with real-time sync
- Voice assistant interaction
- Export format: MP4 1080p

---

## 🧪 Testing

### Run Tests
```bash
npm test
```

### Test Coverage
- Unit tests: AI prompt templates, ingredient parsing logic
- Integration tests: Firebase CRUD operations
- E2E tests: Full user flows (onboarding → plan → shop)

---

## 📄 License

MIT License - See [LICENSE](LICENSE) file for details

---

## 🙏 Acknowledgments

- **Google Gemini API**: Multimodal AI capabilities
- **Firebase**: Backend infrastructure
- **Expo**: Cross-platform development framework
- **JNC Design System**: Glassmorphism theme inspiration

---

## 📧 Contact

For questions or portfolio inquiries, reach out via [your-email@example.com](mailto:your-email@example.com)

---

**Built with ❤️ using React Native, Firebase, and Google Gemini AI**
