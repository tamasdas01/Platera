# Platera - Portfolio Showcase

## 🎯 Project Overview

**Platera** is a production-ready AI-powered recipe and meal planning mobile application that demonstrates expertise in:
- **Modern Mobile Development** (React Native/Expo)
- **Cloud Architecture** (Firebase, Cloud Functions)
- **AI/ML Integration** (Google Gemini multimodal AI)
- **Advanced UI/UX** (JNC Glassmorphism theme, age-adaptive UX)
- **Accessibility** (WCAG 2.1 compliant, voice guidance)

---

## 🌟 Key Features Showcase

### 1. Multimodal AI Integration
- **Photo-to-Recipe**: Upload ingredients photo → AI extracts items → Suggests recipes
- **Smart Meal Planning**: Constraints-based AI meal plan generation
- **Conversational AI**: Voice/chat assistant for recipe discovery

**Tech Stack:**
- Google Gemini Vision API for image analysis
- Google Gemini LLM for recipe & plan generation
- Custom prompt engineering for structured JSON outputs

### 2. Age-Adaptive UX (4 Modes)
Each mode adapts typography, colors, interactions, and complexity:

| Mode | Age Range | Key Adaptations |
|------|-----------|----------------|
| **Kids** | 6-12 | Playful colors, big buttons, minimal typing, parental controls |
| **Teen** | 13-18 | Dark theme, social sharing, quick recipes, visual-first |
| **Adult** | 19-54 | Productivity tools, rich data, family scheduling |
| **Senior** | 55+ | Large fonts, high contrast, voice guidance, simplified flows |

### 3. JNC Glassmorphism Design System
- Translucent glass cards with backdrop blur
- Floating bottom navigation pill
- Consistent 28-36px rounded geometry
- Violet/mint-cyan accent palette
- Responsive to dark/light themes

### 4. Firebase Backend Integration
- **Authentication**: Email, Google, Apple Sign-In
- **Firestore**: Real-time recipe/meal/pantry sync
- **Storage**: Secure image uploads with user-scoped paths
- **Cloud Functions**: AI orchestration, cost estimation, analytics
- **Security Rules**: Role-based access, shared shopping lists

### 5. Accessibility Excellence
- ✅ WCAG 2.1 Level AA compliant
- ✅ Dynamic type support (3 font sizes)
- ✅ High-contrast theme option
- ✅ Voice guidance (text-to-speech for recipes)
- ✅ Screen reader optimized
- ✅ Reduced motion mode
- ✅ 48x48 dp minimum touch targets

---

## 📸 Portfolio Screenshots

### Onboarding Flow
![Onboarding](docs/screenshots/onboarding.png)
- Age mode selection with emoji-rich cards
- Diet preferences multi-select
- Permission requests with clear value props

### Home Screen (Adult Mode)
![Home Adult](docs/screenshots/home-adult.png)
- Glass card quick actions
- Today's meals widget
- AI recipe recommendations carousel
- Seasonal picks promo

### Photo Capture → Ingredient Extraction
![Photo Capture](docs/screenshots/photo-capture.png)
- Camera overlay with ingredient guide
- AI processing with confidence scores
- Editable ingredient chips
- One-tap recipe suggestions

### Meal Planner (Week View)
![Meal Planner](docs/screenshots/planner.png)
- 7-day grid with drag & drop
- AI "Suggest for empty slot" buttons
- Budget tracker
- Generate shopping list

### Settings (High Contrast Mode)
![Settings](docs/screenshots/settings.png)
- Age mode switcher
- Accessibility toggles
- Font size presets
- Voice guidance controls

---

## 🏗️ Architecture Highlights

### Component Structure
```
src/
├── components/          # Reusable UI components
│   ├── GlassCard.js
│   ├── GlassBadge.js
│   ├── GlassModal.js
│   ├── HeroRecipeCard.js
│   └── BottomNavGlass.js
├── screens/            # Main app screens
├── contexts/           # React Context providers
├── services/           # Firebase, Voice, AI services
├── theme/              # Design tokens & styles
└── utils/              # Helpers & validators
```

### Cloud Functions Flow
```
Client (React Native)
    ↓ [Image Upload]
Firebase Storage
    ↓ [Trigger]
Cloud Function: parseImageIngredients
    ↓ [API Call]
Gemini Vision API
    ↓ [JSON Response]
Firestore (save analytics)
    ↓ [Return]
Client (display ingredients)
```

---

## 🚀 Technical Achievements

### Performance
- **Optimized Image Processing**: Client-side compression before upload
- **Lazy Loading**: Recipe images loaded on-demand
- **Firestore Indexing**: Optimized queries for meal plans and pantry
- **Cloud Function Caching**: Repeated prompt results cached for 1hr

### Security
- **API Key Protection**: Gemini keys stored in Cloud Functions secrets
- **User Data Isolation**: Firestore rules enforce owner-only access
- **Shared Lists**: Explicit `sharedWith` arrays for shopping lists
- **Image Validation**: Size limits and MIME type checks

### Scalability
- **Cloud Functions**: Auto-scaling for AI workloads
- **Firestore**: NoSQL structure scales horizontally
- **CDN Delivery**: Firebase Hosting + Storage CDN for global reach

---

## 📊 Metrics & Analytics

Tracked events for product insights:
- User onboarding completion rate
- AI feature usage (photo parsing, recipe gen, meal planning)
- Recipe saves and favorites
- Shopping list item completion rate
- Age mode distribution
- Accessibility feature adoption

---

## 🧪 Testing Strategy

### Unit Tests
- AI prompt template validation
- Ingredient normalization logic
- Cost estimation accuracy
- Nutrition calculation

### Integration Tests
- Firebase CRUD operations
- Cloud Function invocations
- Authentication flows

### E2E Tests (Detox)
- Complete onboarding flow
- Photo → Recipe → Add to Planner
- Meal plan generation
- Shopping list real-time sync

---

## 💼 Business Value

### Target Market
- **Health-conscious families**: Meal planning saves time and reduces food waste
- **Busy professionals**: AI-generated plans eliminate decision fatigue
- **Seniors**: Accessibility features enable independent meal management
- **Dietary restrictions**: AI adapts to vegan, keto, allergy constraints

### Monetization Opportunities
1. **Freemium**: Free basic features, premium AI plans ($4.99/mo)
2. **Meal Kit Integration**: Partner with HelloFresh, Blue Apron
3. **Grocery Delivery**: Instacart/Amazon Fresh API integration
4. **Recipe Creator Tools**: Pro tier for food bloggers

---

## 🛠️ Development Process

### Tools & Workflow
- **Version Control**: Git with feature branching
- **CI/CD**: GitHub Actions (Lint → Test → Deploy)
- **Design**: Figma for UI mockups, Miro for flows
- **Project Management**: Linear for sprint planning

### Code Quality
- ESLint + Prettier for consistent formatting
- TypeScript (optional) for type safety
- Pre-commit hooks (Husky) for linting
- SonarQube for code coverage analysis

---

## 📝 Lessons Learned

### Challenges
1. **Gemini API Rate Limits**: Implemented client-side throttling
2. **Firestore Real-time Sync**: Optimized listener scopes to reduce costs
3. **Camera Permissions**: Graceful degradation for denied permissions
4. **Voice Guidance UX**: Finding balance between helpful and intrusive

### Solutions
1. **Retry Logic**: Exponential backoff for API failures
2. **Offline Mode**: AsyncStorage cache for recipes and plans
3. **Error Boundaries**: React error boundaries prevent full crashes
4. **User Feedback**: Beta testing with 50+ users across age groups

---

## 🎓 Skills Demonstrated

### Frontend
- React Native (Hooks, Context API, Navigation)
- Complex UI animations (Reanimated)
- Camera/Image APIs (Expo modules)
- Accessibility (a11y best practices)

### Backend
- Firebase suite (Auth, Firestore, Functions, Storage)
- Node.js Cloud Functions
- RESTful API design
- Security rules & validation

### AI/ML
- Google Gemini API integration
- Prompt engineering for structured outputs
- Image processing pipelines
- Cost optimization for AI calls

### Design
- Design systems & component libraries
- Responsive layouts
- Color theory & contrast ratios
- User research & personas

---

## 🔗 Links

- **Live Demo**: [Expo Publish URL]
- **Code Repository**: [GitHub Link]
- **API Documentation**: [Swagger/Postman Collection]
- **Design System**: [Figma Link]
- **Demo Video**: [YouTube/Loom]

---

## 📧 Contact

**Developer**: [Your Name]  
**Email**: [your.email@example.com]  
**LinkedIn**: [linkedin.com/in/yourprofile]  
**Portfolio**: [yourwebsite.com]

---

**Built with ❤️ to showcase modern full-stack mobile development**
