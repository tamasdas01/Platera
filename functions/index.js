const functions = require('firebase-functions');
const admin = require('firebase-admin');
const { GoogleGenerativeAI } = require('@google/generative-ai');

// Initialize Firebase Admin
admin.initializeApp();

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

/**
 * Cloud Function: parseImageIngredients
 * 
 * Receives an image URL, processes it with Gemini Vision,
 * and returns extracted ingredients with confidence scores
 * 
 * @param {string} imageUrl - Firebase Storage URL or public URL
 * @return {object} { ingredients: Array<{name, qty, unit, confidence}> }
 */
exports.parseImageIngredients = functions.https.onCall(async (data, context) => {
  // Check authentication
  if (!context.auth) {
    throw new functions.https.HttpsError(
      'unauthenticated',
      'User must be authenticated to use this function.'
    );
  }

  const { imageUrl } = data;

  if (!imageUrl) {
    throw new functions.https.HttpsError(
      'invalid-argument',
      'imageUrl is required.'
    );
  }

  try {
    // Get the generative model
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    // Prepare the prompt
    const prompt = `Analyze this image and extract all visible food ingredients. 
    For each ingredient, provide:
    1. Name (normalized, e.g., "tomatoes" not "red things")
    2. Estimated quantity (if visible)
    3. Unit (pcs, cups, grams, etc.)
    4. Confidence score (0-1)
    
    Return ONLY a valid JSON array with this structure:
    [
      {"name": "eggs", "qty": 6, "unit": "pcs", "confidence": 0.95},
      {"name": "milk", "qty": 2, "unit": "cups", "confidence": 0.80}
    ]`;

    // Generate content with vision
    const result = await model.generateContent([
      prompt,
      {
        inlineData: {
          mimeType: 'image/jpeg',
          data: await fetchImageAsBase64(imageUrl),
        },
      },
    ]);

    const response = await result.response;
    const text = response.text();

    // Parse JSON response
    const ingredients = JSON.parse(text);

    // Validate response
    if (!Array.isArray(ingredients)) {
      throw new Error('Invalid response format from AI');
    }

    // Log analytics
    await admin.firestore().collection('analytics').add({
      userId: context.auth.uid,
      action: 'ingredient_extraction',
      timestamp: admin.firestore.FieldValue.serverTimestamp(),
      ingredientCount: ingredients.length,
    });

    return {
      success: true,
      ingredients,
      timestamp: new Date().toISOString(),
    };
  } catch (error) {
    console.error('Error in parseImageIngredients:', error);
    throw new functions.https.HttpsError(
      'internal',
      'Failed to process image: ' + error.message
    );
  }
});

/**
 * Cloud Function: generateRecipe
 * 
 * Generates a recipe based on ingredients or a text prompt
 * 
 * @param {array} ingredients - Array of ingredient names
 * @param {string} prompt - Optional text prompt
 * @param {object} constraints - { diet, time, difficulty }
 * @return {object} Full recipe object
 */
exports.generateRecipe = functions.https.onCall(async (data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError('unauthenticated', 'Authentication required');
  }

  const { ingredients = [], prompt = '', constraints = {} } = data;

  if (ingredients.length === 0 && !prompt) {
    throw new functions.https.HttpsError(
      'invalid-argument',
      'Either ingredients or prompt is required.'
    );
  }

  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    const aiPrompt = `Create a detailed recipe using these ingredients: ${ingredients.join(', ')}.
    ${prompt ? `Additional request: ${prompt}` : ''}
    ${constraints.diet ? `Diet: ${constraints.diet.join(', ')}` : ''}
    ${constraints.time ? `Max cooking time: ${constraints.time} minutes` : ''}
    ${constraints.difficulty ? `Difficulty: ${constraints.difficulty}` : ''}
    
    Return ONLY a valid JSON object with this structure:
    {
      "title": "Recipe Name",
      "description": "Brief description",
      "prepTime": 20,
      "cookTime": 30,
      "servings": 4,
      "difficulty": "easy|medium|hard",
      "ingredients": [
        {"name": "ingredient", "qty": 2, "unit": "cups"}
      ],
      "steps": [
        "Step 1 instructions",
        "Step 2 instructions"
      ],
      "tags": ["vegetarian", "dinner"],
      "nutrition": {
        "calories": 350,
        "protein": 20,
        "carbs": 45,
        "fat": 12
      },
      "tips": ["Cooking tip 1", "Cooking tip 2"]
    }`;

    const result = await model.generateContent(aiPrompt);
    const response = await result.response;
    const recipe = JSON.parse(response.text());

    // Save recipe to Firestore
    const recipeRef = await admin.firestore().collection('recipes').add({
      ...recipe,
      createdBy: context.auth.uid,
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
      estimatedCostCents: estimateCost(recipe.ingredients),
    });

    // Log analytics
    await admin.firestore().collection('analytics').add({
      userId: context.auth.uid,
      action: 'recipe_generation',
      timestamp: admin.firestore.FieldValue.serverTimestamp(),
      recipeId: recipeRef.id,
    });

    return {
      success: true,
      recipe: {
        id: recipeRef.id,
        ...recipe,
      },
    };
  } catch (error) {
    console.error('Error in generateRecipe:', error);
    throw new functions.https.HttpsError('internal', 'Failed to generate recipe: ' + error.message);
  }
});

/**
 * Cloud Function: planWeek
 * 
 * Generates a 7-day meal plan based on user preferences and constraints
 * 
 * @param {object} preferences - User diet, allergies, servings
 * @param {object} constraints - { budget, calories, excludeIngredients }
 * @return {object} Weekly meal plan
 */
exports.planWeek = functions.https.onCall(async (data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError('unauthenticated', 'Authentication required');
  }

  const { preferences = {}, constraints = {} } = data;

  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    const aiPrompt = `Generate a 7-day meal plan with breakfast, lunch, dinner, and snack for each day.
    
    User preferences:
    - Diet: ${preferences.diet?.join(', ') || 'none'}
    - Allergies: ${preferences.allergies?.join(', ') || 'none'}
    - Servings per meal: ${preferences.servings || 2}
    
    Constraints:
    - Weekly budget: $${constraints.budget || 100}
    - Daily calories target: ${constraints.calories || 2000}
    - Exclude: ${constraints.excludeIngredients?.join(', ') || 'none'}
    
    Return ONLY a valid JSON object with this structure:
    {
      "weekStart": "2024-01-01",
      "dailyPlans": [
        {
          "day": "Monday",
          "date": "2024-01-01",
          "meals": {
            "breakfast": {"recipeId": null, "title": "Oatmeal with Berries", "calories": 350},
            "lunch": {"recipeId": null, "title": "Grilled Chicken Salad", "calories": 450},
            "dinner": {"recipeId": null, "title": "Salmon with Vegetables", "calories": 600},
            "snack": {"recipeId": null, "title": "Greek Yogurt", "calories": 150}
          }
        }
      ],
      "estimatedBudgetCents": 8500,
      "totalCalories": 14000,
      "shoppingList": [
        {"name": "oats", "qty": 2, "unit": "cups"},
        {"name": "berries", "qty": 1, "unit": "lb"}
      ]
    }`;

    const result = await model.generateContent(aiPrompt);
    const response = await result.response;
    const mealPlan = JSON.parse(response.text());

    // Save meal plan to user's subcollection
    const planRef = await admin
      .firestore()
      .collection('users')
      .doc(context.auth.uid)
      .collection('mealPlans')
      .add({
        ...mealPlan,
        createdAt: admin.firestore.FieldValue.serverTimestamp(),
      });

    // Log analytics
    await admin.firestore().collection('analytics').add({
      userId: context.auth.uid,
      action: 'meal_plan_generation',
      timestamp: admin.firestore.FieldValue.serverTimestamp(),
      planId: planRef.id,
    });

    return {
      success: true,
      mealPlan: {
        id: planRef.id,
        ...mealPlan,
      },
    };
  } catch (error) {
    console.error('Error in planWeek:', error);
    throw new functions.https.HttpsError('internal', 'Failed to generate meal plan: ' + error.message);
  }
});

/**
 * Helper: Fetch image as base64
 */
async function fetchImageAsBase64(url) {
  const axios = require('axios');
  const response = await axios.get(url, { responseType: 'arraybuffer' });
  return Buffer.from(response.data, 'binary').toString('base64');
}

/**
 * Helper: Estimate recipe cost
 */
function estimateCost(ingredients) {
  // Simple cost estimation (in cents)
  // In production, use a pricing database
  const avgCostPerIngredient = 150; // $1.50
  return ingredients.length * avgCostPerIngredient;
}
