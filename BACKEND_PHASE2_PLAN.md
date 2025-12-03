# Phase 2: Firebase Backend Integration - Detailed Implementation Plan

## Overview
This phase converts the current localStorage-based React web app into a fully functional cloud-backed application using Firebase services. All AI features will be implemented using Google's Gemini API through Firebase Cloud Functions.

---

## 📋 Prerequisites & Setup

### 1. Firebase Project Configuration
**Time Estimate**: 30 minutes

**Tasks**:
- [ ] Ensure Firebase project exists (check `firebase.json`)
- [ ] Enable required Firebase services in Console:
  - Authentication (Email/Password + Google OAuth)
  - Firestore Database
  - Cloud Storage
  - Cloud Functions (Node.js 18+)
  - Firebase Hosting (optional for deployment)
- [ ] Install Firebase CLI globally: `npm install -g firebase-tools`
- [ ] Login to Firebase: `firebase login`
- [ ] Initialize Firebase in project: `firebase init` (select Auth, Firestore, Functions, Storage)
- [ ] Get Gemini API key from Google AI Studio (https://makersuite.google.com/app/apikey)
- [ ] Store Gemini API key in Cloud Functions config: `firebase functions:config:set gemini.api_key="YOUR_KEY"`

**Files to Review**:
- `firebase.json` - Already exists, verify configuration
- `firestore.rules` - Already exists, review security rules
- `storage.rules` - Already exists, review file upload rules
- `functions/index.js` - Already exists, contains AI function stubs

---

## 🔐 Task 1: Firebase Authentication Integration
**Time Estimate**: 3-4 hours

### 1.1 Install Dependencies
```bash
npm install firebase
```

### 1.2 Create Firebase Configuration File
**File**: `src/services/firebase.js`

**Implementation**:
```javascript
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import { getFunctions } from 'firebase/functions';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const functions = getFunctions(app);
```

**Environment Variables**:
Create `.env` file in project root:
```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

**Security Note**: Add `.env` to `.gitignore`

### 1.3 Create AuthContext
**File**: `src/contexts/AuthContext.jsx`

**Implementation**:
```javascript
import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  onAuthStateChanged,
  signInAnonymously
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { auth, db } from '../services/firebase';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  // Sign up with email/password
  const signup = async (email, password, displayName) => {
    const result = await createUserWithEmailAndPassword(auth, email, password);
    await createUserProfile(result.user.uid, { email, displayName, authMethod: 'email' });
    return result;
  };

  // Sign in with email/password
  const login = async (email, password) => {
    return await signInWithEmailAndPassword(auth, email, password);
  };

  // Sign in with Google
  const loginWithGoogle = async () => {
    const provider = new GoogleAuthProvider();
    const result = await signInWithPopup(auth, provider);
    await createUserProfile(result.user.uid, {
      email: result.user.email,
      displayName: result.user.displayName,
      photoURL: result.user.photoURL,
      authMethod: 'google'
    });
    return result;
  };

  // Guest mode (anonymous auth)
  const loginAsGuest = async () => {
    const result = await signInAnonymously(auth);
    await createUserProfile(result.user.uid, {
      displayName: 'Guest User',
      authMethod: 'guest'
    });
    return result;
  };

  // Sign out
  const logout = async () => {
    await signOut(auth);
  };

  // Create/update user profile in Firestore
  const createUserProfile = async (uid, data) => {
    const userRef = doc(db, 'users', uid);
    const userSnap = await getDoc(userRef);

    if (!userSnap.exists()) {
      await setDoc(userRef, {
        ...data,
        createdAt: new Date().toISOString(),
        preferences: {
          ageMode: 'adult',
          dietaryRestrictions: [],
          allergies: [],
          accessibility: {
            highContrast: false,
            reducedMotion: false,
            voiceGuidance: false
          }
        }
      });
    }
  };

  // Fetch user profile from Firestore
  const fetchUserProfile = async (uid) => {
    const userRef = doc(db, 'users', uid);
    const userSnap = await getDoc(userRef);
    if (userSnap.exists()) {
      setUserProfile(userSnap.data());
    }
  };

  // Listen to auth state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      if (user) {
        await fetchUserProfile(user.uid);
      } else {
        setUserProfile(null);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const value = {
    currentUser,
    userProfile,
    signup,
    login,
    loginWithGoogle,
    loginAsGuest,
    logout,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
```

### 1.4 Update LoginScreen to Use Firebase Auth
**File**: `src/screens/LoginScreen.jsx`

**Changes Required**:
- Replace localStorage login with `useAuth()` hook
- Add error handling for Firebase auth errors
- Update email/password login to call `login(email, password)`
- Update Google OAuth to call `loginWithGoogle()`
- Update guest mode to call `loginAsGuest()`
- Navigate to `/` on successful login

**Error Handling Examples**:
```javascript
try {
  await login(email, password);
  navigate('/');
} catch (error) {
  if (error.code === 'auth/user-not-found') {
    setError('No account found with this email');
  } else if (error.code === 'auth/wrong-password') {
    setError('Incorrect password');
  } else {
    setError('Login failed. Please try again.');
  }
}
```

### 1.5 Protect Routes with Auth
**File**: `src/App.jsx`

**Add Protected Route Component**:
```javascript
import { useAuth } from './contexts/AuthContext';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
  const { currentUser } = useAuth();
  return currentUser ? children : <Navigate to="/auth/login" />;
};

// Wrap all routes except /auth/* and /onboarding
<Route path="/" element={<ProtectedRoute><MainLayout /></ProtectedRoute>}>
  {/* All existing routes */}
</Route>
```

---

## 📊 Task 2: Firestore Data Models & CRUD Operations
**Time Estimate**: 4-5 hours

### 2.1 Firestore Collection Structure

**Collections**:
```
users/{uid}
  - displayName: string
  - email: string
  - photoURL: string | null
  - authMethod: 'email' | 'google' | 'guest'
  - createdAt: timestamp
  - preferences: {
      ageMode: 'kid' | 'teen' | 'adult' | 'senior'
      dietaryRestrictions: string[]
      allergies: string[]
      accessibility: {
        highContrast: boolean
        reducedMotion: boolean
        voiceGuidance: boolean
      }
    }

recipes/{recipeId}
  - userId: string (owner)
  - title: string
  - description: string
  - imageUrl: string | null
  - cookTime: number (minutes)
  - servings: number
  - difficulty: 'Easy' | 'Medium' | 'Hard'
  - tags: string[]
  - ingredients: [{ name, quantity, unit }]
  - steps: string[]
  - nutrition: { calories, protein, carbs, fat, fiber }
  - createdAt: timestamp
  - isPublic: boolean
  - source: 'ai' | 'user' | 'import'

mealPlans/{userId}/weeks/{weekId}
  - startDate: timestamp (Monday of week)
  - meals: {
      monday: { breakfast, lunch, dinner, snack },
      tuesday: { ... },
      ...
    }
  - Each meal: { recipeId, recipeName, imageUrl, servings } | null

pantryItems/{userId}/items/{itemId}
  - name: string
  - category: string
  - quantity: number
  - unit: string
  - expiryDate: timestamp | null
  - addedAt: timestamp
  - barcode: string | null

shoppingLists/{userId}/lists/{listId}
  - name: string
  - createdAt: timestamp
  - items: [{
      name: string
      quantity: number
      unit: string
      category: string (aisle)
      checked: boolean
      recipeId: string | null
    }]
  - sharedWith: string[] (user IDs)

conversations/{userId}/chats/{chatId}
  - messages: [{
      role: 'user' | 'assistant'
      content: string
      imageUrl: string | null
      timestamp: timestamp
    }]
```

### 2.2 Create UserContext for Profile Management
**File**: `src/contexts/UserContext.jsx`

**Implementation**:
```javascript
import React, { createContext, useContext, useState, useEffect } from 'react';
import { doc, updateDoc, onSnapshot } from 'firebase/firestore';
import { db } from '../services/firebase';
import { useAuth } from './AuthContext';

const UserContext = createContext();

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) throw new Error('useUser must be used within UserProvider');
  return context;
};

export const UserProvider = ({ children }) => {
  const { currentUser } = useAuth();
  const [profile, setProfile] = useState(null);

  // Real-time profile updates
  useEffect(() => {
    if (!currentUser) {
      setProfile(null);
      return;
    }

    const unsubscribe = onSnapshot(
      doc(db, 'users', currentUser.uid),
      (doc) => {
        if (doc.exists()) {
          setProfile({ id: doc.id, ...doc.data() });
        }
      }
    );

    return unsubscribe;
  }, [currentUser]);

  // Update age mode
  const updateAgeMode = async (mode) => {
    if (!currentUser) return;
    await updateDoc(doc(db, 'users', currentUser.uid), {
      'preferences.ageMode': mode
    });
  };

  // Update accessibility settings
  const updateAccessibility = async (settings) => {
    if (!currentUser) return;
    await updateDoc(doc(db, 'users', currentUser.uid), {
      'preferences.accessibility': {
        ...profile.preferences.accessibility,
        ...settings
      }
    });
  };

  // Update dietary preferences
  const updateDietaryPreferences = async (restrictions, allergies) => {
    if (!currentUser) return;
    await updateDoc(doc(db, 'users', currentUser.uid), {
      'preferences.dietaryRestrictions': restrictions,
      'preferences.allergies': allergies
    });
  };

  const value = {
    profile,
    updateAgeMode,
    updateAccessibility,
    updateDietaryPreferences
  };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};
```

### 2.3 Create Recipe Service
**File**: `src/services/recipeService.js`

**Implementation**:
```javascript
import { collection, addDoc, getDoc, getDocs, doc, query, where, orderBy, limit, updateDoc, deleteDoc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage } from './firebase';

export const recipeService = {
  // Create new recipe
  async createRecipe(userId, recipeData, imageFile = null) {
    let imageUrl = null;

    // Upload image if provided
    if (imageFile) {
      const storageRef = ref(storage, `recipes/${userId}/${Date.now()}_${imageFile.name}`);
      await uploadBytes(storageRef, imageFile);
      imageUrl = await getDownloadURL(storageRef);
    }

    const recipeRef = await addDoc(collection(db, 'recipes'), {
      ...recipeData,
      userId,
      imageUrl,
      createdAt: new Date().toISOString(),
      isPublic: false
    });

    return recipeRef.id;
  },

  // Get recipe by ID
  async getRecipe(recipeId) {
    const recipeDoc = await getDoc(doc(db, 'recipes', recipeId));
    if (!recipeDoc.exists()) throw new Error('Recipe not found');
    return { id: recipeDoc.id, ...recipeDoc.data() };
  },

  // Get user's recipes
  async getUserRecipes(userId) {
    const q = query(
      collection(db, 'recipes'),
      where('userId', '==', userId),
      orderBy('createdAt', 'desc')
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  },

  // Get public recipes (for discovery feed)
  async getPublicRecipes(limitCount = 20) {
    const q = query(
      collection(db, 'recipes'),
      where('isPublic', '==', true),
      orderBy('createdAt', 'desc'),
      limit(limitCount)
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  },

  // Update recipe
  async updateRecipe(recipeId, updates) {
    await updateDoc(doc(db, 'recipes', recipeId), updates);
  },

  // Delete recipe
  async deleteRecipe(recipeId) {
    await deleteDoc(doc(db, 'recipes', recipeId));
  }
};
```

### 2.4 Create Pantry Service
**File**: `src/services/pantryService.js`

**Similar structure to recipeService for pantry CRUD operations**

### 2.5 Create Shopping List Service
**File**: `src/services/shoppingService.js`

**Similar structure with real-time sync support**

### 2.6 Create Meal Planner Service
**File**: `src/services/plannerService.js`

**Handle weekly meal plan CRUD operations**

---

## 🤖 Task 3: Cloud Functions for AI Features
**Time Estimate**: 5-6 hours

### 3.1 Update Cloud Functions Dependencies
**File**: `functions/package.json`

```bash
cd functions
npm install @google/generative-ai firebase-admin firebase-functions@latest
```

### 3.2 Implement Image Analysis Function
**File**: `functions/index.js`

**Function**: `analyzeIngredients`

**Implementation**:
```javascript
const { onCall, HttpsError } = require('firebase-functions/v2/https');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const admin = require('firebase-admin');

admin.initializeApp();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

exports.analyzeIngredients = onCall(async (request) => {
  const { imageUrl } = request.data;
  if (!imageUrl) throw new HttpsError('invalid-argument', 'Image URL required');

  const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

  const prompt = `Analyze this image and extract all visible food ingredients.
Return a JSON array of objects with:
- name: ingredient name
- quantity: estimated amount (number or "to taste")
- unit: measurement unit

Example: [{"name": "tomatoes", "quantity": 3, "unit": "whole"}]

Return only valid JSON, no markdown.`;

  const result = await model.generateContent([
    prompt,
    {
      inlineData: {
        data: await fetchImageAsBase64(imageUrl),
        mimeType: 'image/jpeg'
      }
    }
  ]);

  const text = result.response.text();
  const ingredients = JSON.parse(text.replace(/```json|```/g, '').trim());

  return { ingredients };
});

async function fetchImageAsBase64(url) {
  const response = await fetch(url);
  const buffer = await response.arrayBuffer();
  return Buffer.from(buffer).toString('base64');
}
```

### 3.3 Implement Recipe Generation Function
**Function**: `generateRecipe`

```javascript
exports.generateRecipe = onCall(async (request) => {
  const { ingredients, dietaryRestrictions, allergies, servings, ageMode } = request.data;

  const model = genAI.getGenerativeModel({ model: 'gemini-1.5-pro' });

  const prompt = `Create a recipe using these ingredients: ${ingredients.join(', ')}

Constraints:
- Dietary: ${dietaryRestrictions.join(', ') || 'None'}
- Allergies: ${allergies.join(', ') || 'None'}
- Servings: ${servings}
- Age Mode: ${ageMode} (adjust complexity accordingly)

Return JSON with:
{
  "title": "Recipe Name",
  "description": "Brief description",
  "cookTime": 30,
  "difficulty": "Easy/Medium/Hard",
  "ingredients": [{"name": "...", "quantity": 1, "unit": "cup"}],
  "steps": ["Step 1...", "Step 2..."],
  "nutrition": {"calories": 350, "protein": 20, "carbs": 40, "fat": 10, "fiber": 5},
  "tags": ["quick", "healthy"]
}`;

  const result = await model.generateContent(prompt);
  const recipe = JSON.parse(result.response.text().replace(/```json|```/g, '').trim());

  return { recipe };
});
```

### 3.4 Implement Meal Plan Generation Function
**Function**: `generateMealPlan`

```javascript
exports.generateMealPlan = onCall(async (request) => {
  const { userId, weekStartDate, preferences, pantryItems } = request.data;

  const model = genAI.getGenerativeModel({ model: 'gemini-1.5-pro' });

  const prompt = `Generate a 7-day meal plan with breakfast, lunch, and dinner.

User Preferences:
- Age Mode: ${preferences.ageMode}
- Dietary: ${preferences.dietaryRestrictions.join(', ')}
- Allergies: ${preferences.allergies.join(', ')}
- Pantry: ${pantryItems.map(i => i.name).join(', ')}

Return JSON with:
{
  "monday": {
    "breakfast": {"title": "...", "cookTime": 15, "ingredients": [...]},
    "lunch": {...},
    "dinner": {...}
  },
  ... (repeat for all 7 days)
}

Prioritize using pantry items. Balance nutrition across the week.`;

  const result = await model.generateContent(prompt);
  const mealPlan = JSON.parse(result.response.text().replace(/```json|```/g, '').trim());

  // Save to Firestore
  const weekId = weekStartDate.replace(/\//g, '-');
  await admin.firestore()
    .collection('mealPlans')
    .doc(userId)
    .collection('weeks')
    .doc(weekId)
    .set({
      startDate: weekStartDate,
      meals: mealPlan,
      createdAt: admin.firestore.FieldValue.serverTimestamp()
    });

  return { mealPlan };
});
```

### 3.5 Implement Chat Assistant Function
**Function**: `chatWithAssistant`

```javascript
exports.chatWithAssistant = onCall(async (request) => {
  const { userId, message, conversationHistory = [], imageUrl = null } = request.data;

  const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

  const systemPrompt = `You are Platera, an AI cooking assistant. Help users with:
- Recipe suggestions
- Cooking tips
- Ingredient substitutions
- Meal planning advice
- Nutritional information

Be friendly, concise, and age-appropriate based on user's age mode.`;

  const history = conversationHistory.map(msg => ({
    role: msg.role,
    parts: [{ text: msg.content }]
  }));

  const chat = model.startChat({ history });

  const parts = [{ text: message }];
  if (imageUrl) {
    parts.push({
      inlineData: {
        data: await fetchImageAsBase64(imageUrl),
        mimeType: 'image/jpeg'
      }
    });
  }

  const result = await chat.sendMessage(parts);
  const response = result.response.text();

  return { response };
});
```

### 3.6 Deploy Cloud Functions
```bash
cd functions
firebase deploy --only functions
```

---

## 🖼️ Task 4: Cloud Storage for Images
**Time Estimate**: 2-3 hours

### 4.1 Create Image Upload Service
**File**: `src/services/imageService.js`

```javascript
import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';
import { storage } from './firebase';

export const imageService = {
  // Upload image to Storage
  async uploadImage(file, folder = 'images') {
    const filename = `${Date.now()}_${file.name}`;
    const storageRef = ref(storage, `${folder}/${filename}`);
    
    await uploadBytes(storageRef, file);
    const downloadURL = await getDownloadURL(storageRef);
    
    return downloadURL;
  },

  // Delete image from Storage
  async deleteImage(imageUrl) {
    const imageRef = ref(storage, imageUrl);
    await deleteObject(imageRef);
  },

  // Compress image before upload (optional)
  async compressImage(file, maxWidth = 1200) {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const ratio = maxWidth / img.width;
          canvas.width = maxWidth;
          canvas.height = img.height * ratio;
          
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          
          canvas.toBlob((blob) => {
            resolve(new File([blob], file.name, { type: 'image/jpeg' }));
          }, 'image/jpeg', 0.8);
        };
        img.src = e.target.result;
      };
      reader.readAsDataURL(file);
    });
  }
};
```

### 4.2 Update CameraScreen to Upload Images
**File**: `src/screens/CameraScreen.jsx`

**Changes**:
- Capture image from camera/file input
- Compress image using `imageService.compressImage()`
- Upload to Firebase Storage using `imageService.uploadImage()`
- Call Cloud Function `analyzeIngredients` with image URL
- Display extracted ingredients
- Allow user to confirm and navigate to recipe generation

---

## 🔄 Task 5: Real-time Sync & Offline Support
**Time Estimate**: 3-4 hours

### 5.1 Create Real-time Hooks
**File**: `src/hooks/useRealtimeDoc.js`

```javascript
import { useEffect, useState } from 'react';
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from '../services/firebase';

export const useRealtimeDoc = (collectionName, docId) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!docId) {
      setLoading(false);
      return;
    }

    const unsubscribe = onSnapshot(
      doc(db, collectionName, docId),
      (doc) => {
        if (doc.exists()) {
          setData({ id: doc.id, ...doc.data() });
        } else {
          setData(null);
        }
        setLoading(false);
      },
      (err) => {
        setError(err);
        setLoading(false);
      }
    );

    return unsubscribe;
  }, [collectionName, docId]);

  return { data, loading, error };
};
```

**File**: `src/hooks/useRealtimeCollection.js`

```javascript
import { useEffect, useState } from 'react';
import { collection, query, onSnapshot } from 'firebase/firestore';
import { db } from '../services/firebase';

export const useRealtimeCollection = (collectionName, queryConstraints = []) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const q = query(collection(db, collectionName), ...queryConstraints);

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const docs = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setData(docs);
        setLoading(false);
      },
      (err) => {
        setError(err);
        setLoading(false);
      }
    );

    return unsubscribe;
  }, [collectionName, queryConstraints]);

  return { data, loading, error };
};
```

### 5.2 Enable Firestore Offline Persistence
**File**: `src/services/firebase.js`

```javascript
import { enableIndexedDbPersistence } from 'firebase/firestore';

// Add after initializing Firestore
enableIndexedDbPersistence(db)
  .catch((err) => {
    if (err.code === 'failed-precondition') {
      console.warn('Offline persistence failed: Multiple tabs open');
    } else if (err.code === 'unimplemented') {
      console.warn('Offline persistence not supported');
    }
  });
```

### 5.3 Create Offline Indicator Component
**File**: `src/components/OfflineIndicator.jsx`

```javascript
import React, { useState, useEffect } from 'react';
import './OfflineIndicator.css';

const OfflineIndicator = () => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (isOnline) return null;

  return (
    <div className="offline-indicator">
      <span className="offline-icon">📡</span>
      <span>Offline - Changes will sync when connected</span>
    </div>
  );
};

export default OfflineIndicator;
```

---

## 🧪 Task 6: Testing & Security
**Time Estimate**: 2-3 hours

### 6.1 Review Firestore Security Rules
**File**: `firestore.rules`

**Verify rules include**:
- Users can only read/write their own data
- Recipes can be public or private
- Meal plans are user-scoped
- Shopping lists can be shared

### 6.2 Review Storage Security Rules
**File**: `storage.rules`

**Verify rules include**:
- Only authenticated users can upload
- Users can only access their own images
- File size limits enforced

### 6.3 Test Authentication Flows
- [ ] Email/password signup
- [ ] Email/password login
- [ ] Google OAuth
- [ ] Guest mode
- [ ] Logout
- [ ] Protected routes redirect

### 6.4 Test CRUD Operations
- [ ] Create recipe
- [ ] Read recipe
- [ ] Update recipe
- [ ] Delete recipe
- [ ] Real-time updates
- [ ] Offline sync

### 6.5 Test Cloud Functions
- [ ] analyzeIngredients with test image
- [ ] generateRecipe with sample ingredients
- [ ] generateMealPlan
- [ ] chatWithAssistant

---

## 📱 Task 7: Update All Screens to Use Firebase
**Time Estimate**: 6-8 hours

### 7.1 HomeScreen
- Replace mock data with `useRealtimeCollection` for public recipes
- Fetch user's saved recipes
- Implement real-time feed updates

### 7.2 RecipeDetailScreen
- Fetch recipe from Firestore using `useRealtimeDoc`
- Implement save to favorites (update user's savedRecipes array)
- Implement add to meal planner (call plannerService)
- Implement add to shopping list (call shoppingService)

### 7.3 RecipeNewScreen
- Implement form submission to create recipe
- Upload image to Storage
- Save recipe to Firestore
- Navigate to recipe detail on success

### 7.4 PlannerScreen
- Fetch user's current week meal plan
- Implement drag-drop to assign recipes
- Call `generateMealPlan` Cloud Function
- Generate shopping list from week's meals

### 7.5 ShoppingScreen
- Fetch user's shopping lists
- Implement real-time sync for shared lists
- Add/remove items with Firestore updates
- Export list functionality

### 7.6 PantryScreen
- Fetch user's pantry items
- Add/edit/delete items
- Show expiry alerts
- Suggest recipes using expiring items (call AI function)

### 7.7 AssistantScreen
- Load conversation history from Firestore
- Call `chatWithAssistant` Cloud Function
- Save messages to conversation history
- Support image attachments

### 7.8 ProfileScreen
- Display user profile from UserContext
- Update age mode using `updateAgeMode()`
- Update accessibility settings
- Update dietary preferences
- Implement sign out

### 7.9 OnboardingScreen
- Save onboarding choices to user profile in Firestore
- Update age mode, dietary restrictions, allergies

---

## 🚀 Task 8: Deployment
**Time Estimate**: 1-2 hours

### 8.1 Build for Production
```bash
npm run build
```

### 8.2 Deploy to Firebase Hosting (Optional)
```bash
firebase deploy --only hosting
```

### 8.3 Environment Variables for Production
- Set production Firebase config in hosting environment
- Verify Gemini API key is set in Cloud Functions config

### 8.4 Performance Optimization
- Enable Firestore bundle/cache
- Implement lazy loading for images
- Code splitting for routes
- Service worker for offline PWA support

---

## 📋 Summary Checklist

### Authentication ✅
- [ ] Firebase Auth setup
- [ ] AuthContext implementation
- [ ] Email/password login
- [ ] Google OAuth
- [ ] Guest mode
- [ ] Protected routes
- [ ] Profile creation

### Database ✅
- [ ] Firestore collections designed
- [ ] UserContext for profile management
- [ ] Recipe service (CRUD)
- [ ] Pantry service (CRUD)
- [ ] Shopping list service (CRUD)
- [ ] Meal planner service (CRUD)
- [ ] Real-time sync hooks

### AI Features ✅
- [ ] analyzeIngredients Cloud Function
- [ ] generateRecipe Cloud Function
- [ ] generateMealPlan Cloud Function
- [ ] chatWithAssistant Cloud Function
- [ ] Gemini API integration

### Storage ✅
- [ ] Image upload service
- [ ] Image compression
- [ ] Storage security rules

### Screens Updated ✅
- [ ] LoginScreen (Firebase Auth)
- [ ] HomeScreen (Firestore recipes)
- [ ] RecipeDetailScreen (Firestore + actions)
- [ ] RecipeNewScreen (create recipe)
- [ ] PlannerScreen (meal plans)
- [ ] ShoppingScreen (shopping lists)
- [ ] PantryScreen (pantry items)
- [ ] AssistantScreen (chat)
- [ ] ProfileScreen (user settings)
- [ ] OnboardingScreen (save preferences)

### Testing ✅
- [ ] Auth flows tested
- [ ] CRUD operations verified
- [ ] Cloud Functions tested
- [ ] Security rules validated
- [ ] Offline sync tested

### Deployment ✅
- [ ] Production build successful
- [ ] Firebase Hosting deployed
- [ ] Environment variables set
- [ ] Performance optimized

---

## 🎯 Estimated Total Time: 30-40 hours

**Recommended Implementation Order**:
1. Task 1: Authentication (3-4 hours)
2. Task 2: Firestore setup (4-5 hours)
3. Task 3: Cloud Functions (5-6 hours)
4. Task 4: Image uploads (2-3 hours)
5. Task 7: Update screens (6-8 hours)
6. Task 5: Real-time sync (3-4 hours)
7. Task 6: Testing (2-3 hours)
8. Task 8: Deployment (1-2 hours)

**Priority**: Complete Tasks 1-4 first to get core backend working, then update screens gradually.
