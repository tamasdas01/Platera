# Platera Architecture & Implementation Guide

## 📐 System Architecture

### Overview
Platera is a multimodal AI-powered recipe and meal planning application built with React Native (Expo), Firebase backend, and Google Gemini AI for intelligent content generation.

```
┌─────────────────────────────────────────────────────────────┐
│                    Client Layer (React Native)              │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │  Camera  │  │  Photo   │  │   Home   │  │  Planner │   │
│  │  Module  │  │  Capture │  │  Screen  │  │  Screen  │   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │
│         │              │              │              │       │
│         └──────────────┴──────────────┴──────────────┘       │
│                           │                                   │
└───────────────────────────┼───────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                  Firebase Services Layer                    │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │   Auth   │  │Firestore │  │ Storage  │  │Analytics │   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │
│         │              │              │              │       │
└─────────┼──────────────┼──────────────┼──────────────┼───────┘
          │              │              │              │
          └──────────────┴──────────────┴──────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│              Cloud Functions (Node.js 18)                   │
│  ┌────────────────────────────────────────────────────┐    │
│  │  parseImageIngredients                             │    │
│  │  - Gemini Vision API                               │    │
│  │  - Image → Ingredients JSON                        │    │
│  └────────────────────────────────────────────────────┘    │
│  ┌────────────────────────────────────────────────────┐    │
│  │  generateRecipe                                    │    │
│  │  - Gemini LLM                                      │    │
│  │  - Ingredients/Prompt → Recipe JSON                │    │
│  └────────────────────────────────────────────────────┘    │
│  ┌────────────────────────────────────────────────────┐    │
│  │  planWeek                                          │    │
│  │  - Gemini LLM                                      │    │
│  │  - Constraints → 7-Day Meal Plan                   │    │
│  └────────────────────────────────────────────────────┘    │
└───────────────────────────┼─────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│              Google Gemini API (External)                   │
│  ┌──────────┐           ┌──────────┐                        │
│  │ Vision   │           │   LLM    │                        │
│  │  Model   │           │  Model   │                        │
│  └──────────┘           └──────────┘                        │
└─────────────────────────────────────────────────────────────┘
```

---

## 🗄️ Data Models

### User Profile
```typescript
interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  photoURL?: string;
  mode: 'kid' | 'teen' | 'adult' | 'senior';
  diet: string[]; // ['vegetarian', 'gluten-free']
  allergies: string[]; // ['peanuts', 'shellfish']
  preferences: {
    servingSizeDefault: number;
    budget: number; // weekly budget in cents
    caloriesTarget: number;
    accessibility: {
      highContrast: boolean;
      reducedMotion: boolean;
      voiceGuidance: boolean;
      fontSize: 'default' | 'large' | 'xlarge';
    };
  };
  createdAt: Timestamp;
  updatedAt: Timestamp;
}
```

### Recipe
```typescript
interface Recipe {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  prepTime: number; // minutes
  cookTime: number; // minutes
  servings: number;
  difficulty: 'easy' | 'medium' | 'hard';
  ingredients: Array<{
    name: string;
    qty: number;
    unit: string;
  }>;
  steps: string[];
  tags: string[]; // ['vegetarian', 'breakfast', 'quick']
  nutrition: {
    calories: number;
    protein?: number;
    carbs?: number;
    fat?: number;
  };
  tips?: string[];
  createdBy: 'system' | string; // uid
  estimatedCostCents: number;
  createdAt: Timestamp;
  rating?: number;
  ratingCount?: number;
}
```

### Meal Plan
```typescript
interface MealPlan {
  id: string;
  userId: string;
  weekStart: Timestamp;
  dailyPlans: Array<{
    day: string; // 'Monday'
    date: string; // '2024-01-01'
    meals: {
      breakfast?: {
        recipeId?: string;
        title: string;
        calories: number;
      };
      lunch?: {
        recipeId?: string;
        title: string;
        calories: number;
      };
      dinner?: {
        recipeId?: string;
        title: string;
        calories: number;
      };
      snack?: {
        recipeId?: string;
        title: string;
        calories: number;
      };
    };
  }>;
  estimatedBudgetCents: number;
  totalCalories: number;
  shoppingListGenerated: boolean;
  createdAt: Timestamp;
}
```

### Pantry Item
```typescript
interface PantryItem {
  id: string;
  userId: string;
  name: string;
  quantity: number;
  unit: string;
  category: string; // 'dairy', 'produce', 'meat', etc.
  expiryDate?: Timestamp;
  imageUrl?: string;
  addedAt: Timestamp;
  updatedAt: Timestamp;
}
```

### Shopping List
```typescript
interface ShoppingList {
  id: string;
  userId: string;
  name: string; // 'Week of Jan 1-7'
  items: Array<{
    name: string;
    qty: number;
    unit: string;
    aisle?: string;
    picked: boolean;
  }>;
  sharedWith: string[]; // array of uids
  mealPlanId?: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}
```

---

## 🔥 Firestore Structure

```
/users/{uid}
  ├── profile data (UserProfile)
  ├── /profiles/{profileId} (family mode - kids/adults)
  ├── /mealPlans/{planId}
  ├── /pantryItems/{itemId}
  └── /shoppingLists/{listId}

/recipes/{recipeId}
  └── recipe data (public + user-created)

/analytics/{eventId}
  └── event logs (write-only)
```

---

## 🔐 Security Model

### Authentication
- Firebase Auth (Email/Password, Google Sign-In, Apple Sign-In)
- Guest mode: local-only storage until sign-up
- Session management: persistent auth state

### Firestore Rules
```javascript
// Users can only access their own data
match /users/{userId} {
  allow read, write: if request.auth.uid == userId;
}

// Shopping lists can be shared
match /users/{userId}/shoppingLists/{listId} {
  allow read: if request.auth.uid == userId || 
                 request.auth.uid in resource.data.sharedWith;
  allow write: if request.auth.uid == userId;
}

// All recipes are readable
match /recipes/{recipeId} {
  allow read: if true;
  allow write: if request.auth != null && 
                  (resource.data.createdBy == request.auth.uid || 
                   resource.data.createdBy == 'system');
}
```

### API Keys Management
- Gemini API key stored in Cloud Functions environment
- Firebase API keys in `.env` (gitignored)
- Use Firebase Secrets Manager for production

---

## 🤖 AI Integration

### Gemini API Workflows

#### 1. Image → Ingredients Extraction
```javascript
// Client uploads image to Storage
const imageUrl = await uploadToStorage(imageFile);

// Call Cloud Function
const result = await parseImageIngredients({ imageUrl });

// Returns:
{
  ingredients: [
    { name: 'eggs', qty: 6, unit: 'pcs', confidence: 0.95 },
    { name: 'milk', qty: 2, unit: 'cups', confidence: 0.80 }
  ]
}
```

#### 2. Recipe Generation
```javascript
// User provides ingredients
const ingredients = ['chicken', 'broccoli', 'rice'];

// Call Cloud Function
const result = await generateRecipe({ 
  ingredients,
  constraints: { diet: ['keto'], time: 30 }
});

// Returns full Recipe object
```

#### 3. Meal Plan Generation
```javascript
// User preferences
const preferences = {
  diet: ['vegetarian'],
  allergies: ['peanuts'],
  servings: 2
};

const constraints = {
  budget: 100, // dollars
  calories: 2000 // daily
};

// Call Cloud Function
const result = await planWeek({ preferences, constraints });

// Returns 7-day meal plan with shopping list
```

### Prompt Engineering Examples

**Ingredient Extraction Prompt:**
```
Analyze this image and extract all visible food ingredients.
For each ingredient, provide:
1. Name (normalized, e.g., "tomatoes" not "red things")
2. Estimated quantity (if visible)
3. Unit (pcs, cups, grams, etc.)
4. Confidence score (0-1)

Return ONLY a valid JSON array with this structure:
[{"name": "eggs", "qty": 6, "unit": "pcs", "confidence": 0.95}]
```

**Recipe Generation Prompt:**
```
Create a detailed recipe using these ingredients: {ingredients}.
Additional request: {userPrompt}
Diet: {dietConstraints}
Max cooking time: {timeConstraint} minutes

Return ONLY a valid JSON object with this structure:
{
  "title": "Recipe Name",
  "ingredients": [...],
  "steps": [...],
  "nutrition": {...}
}
```

---

## 📱 Screen Flow & Navigation

### Main Navigation Stack
```
AppNavigator
├── OnboardingStack (first-time users)
│   ├── Welcome
│   ├── ModeSelection
│   ├── DietPreferences
│   └── Permissions
├── MainTabs (authenticated users)
│   ├── Home
│   ├── Planner
│   ├── Pantry
│   ├── Shopping
│   └── Profile
└── ModalStack (overlays)
    ├── PhotoCapture
    ├── RecipeDetail
    ├── VoiceAssistant
    └── Settings
```

### User Flows

**Flow 1: Photo → Recipe**
```
Home Screen
  → Tap "Snap Ingredients"
    → PhotoCaptureScreen
      → Take photo
        → AI Processing (parseImageIngredients)
          → Ingredient chips displayed
            → Tap "Suggest Recipes"
              → RecipeSuggestionsScreen
                → Select recipe
                  → RecipeDetailScreen
                    → Add to Planner or Shopping List
```

**Flow 2: Meal Planning**
```
Planner Screen (empty week)
  → Tap "Plan my Week"
    → MealPlannerModal (constraints form)
      → Submit preferences
        → AI Processing (planWeek)
          → Week view with meals populated
            → Drag & drop to adjust
              → Tap "Generate Shopping List"
                → Shopping List created & synced
```

---

## 🎨 Age Mode Theming

### Mode Switching Implementation
```javascript
// Context provider
const AgeModeContext = React.createContext();

const AgeModeProvider = ({ children }) => {
  const [mode, setMode] = useState('adult');
  
  const theme = getThemeForMode(mode);
  
  return (
    <AgeModeContext.Provider value={{ mode, setMode, theme }}>
      {children}
    </AgeModeContext.Provider>
  );
};

// Theme selector
const getThemeForMode = (mode) => {
  switch (mode) {
    case 'kid':
      return { ...baseTheme, accent: '#FF6B6B', fontSize: 18 };
    case 'teen':
      return { ...baseTheme, accent: '#00E5B4', darkMode: true };
    case 'adult':
      return { ...baseTheme, accent: '#5B21B6' };
    case 'senior':
      return {
        ...baseTheme,
        fontSize: 22,
        highContrast: true,
        disableBlur: true,
        minTouchTarget: 48,
      };
  }
};
```

---

## ♿ Accessibility Implementation

### Features
- **Dynamic Type**: Font sizes scale with system settings
- **High Contrast**: Alternative color palette for seniors
- **Screen Reader**: All interactive elements labeled
- **Voice Guidance**: Text-to-speech for recipe steps
- **Reduced Motion**: Disable animations when requested

### Code Example
```javascript
import { AccessibilityInfo } from 'react-native';

const RecipeStep = ({ step, index }) => {
  const { accessibility } = useUserPreferences();
  
  return (
    <View
      accessible
      accessibilityLabel={`Step ${index + 1}: ${step}`}
      accessibilityRole="text"
    >
      <Text style={[
        styles.stepText,
        accessibility.fontSize === 'large' && styles.largeText,
      ]}>
        {step}
      </Text>
      
      {accessibility.voiceGuidance && (
        <TouchableOpacity onPress={() => speakText(step)}>
          <Text>🔊 Read aloud</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};
```

---

## 🚀 Deployment Checklist

### Pre-deployment
- [ ] Update `.env` with production Firebase config
- [ ] Set Gemini API key in Cloud Functions secrets
- [ ] Test all Cloud Functions locally with emulator
- [ ] Run security rules simulator
- [ ] Enable Firebase App Check
- [ ] Configure budget alerts
- [ ] Set up Crashlytics

### Firebase Deploy
```bash
# Deploy Firestore rules
firebase deploy --only firestore:rules

# Deploy Storage rules
firebase deploy --only storage:rules

# Deploy Cloud Functions
firebase deploy --only functions

# Deploy all
firebase deploy
```

### App Build
```bash
# iOS
eas build --platform ios --profile production

# Android
eas build --platform android --profile production
```

---

## 📊 Analytics Events

### Tracked Events
```javascript
// User onboarding
logEvent(analytics, 'onboarding_complete', {
  mode: 'adult',
  diet: ['vegetarian']
});

// Recipe generation
logEvent(analytics, 'recipe_generated', {
  ingredientCount: 5,
  difficulty: 'easy',
  source: 'ai'
});

// Meal plan creation
logEvent(analytics, 'meal_plan_created', {
  weekStart: '2024-01-01',
  budget: 100,
  totalCalories: 14000
});

// Shopping list usage
logEvent(analytics, 'shopping_item_marked', {
  listId: 'xyz',
  itemsPicked: 5,
  totalItems: 20
});
```

---

## 🧪 Testing Strategy

### Unit Tests
- AI prompt templates
- Ingredient parsing validation
- Cost estimation logic
- Nutrition calculation

### Integration Tests
- Firebase CRUD operations
- Cloud Function invocations
- Auth flows (sign-up, sign-in)

### E2E Tests (Detox)
- Full user onboarding
- Photo → Recipe flow
- Meal plan generation
- Shopping list sync

---

## 📄 License & Credits

**License:** MIT

**Credits:**
- Google Gemini API for AI capabilities
- Firebase for backend infrastructure
- Expo for cross-platform framework
- Unsplash for sample recipe images

---

**Last Updated:** December 2024
