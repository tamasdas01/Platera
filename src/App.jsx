import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { AgeModeProvider } from './contexts/AgeModeContext';
import { BottomNavGlass } from './components';

// Screens
import OnboardingScreen from './screens/OnboardingScreen';
import HomeScreen from './screens/HomeScreen';
import LoginScreen from './screens/LoginScreen';
import CameraScreen from './screens/CameraScreen';
import RecipeDetailScreen from './screens/RecipeDetailScreen';
import RecipeNewScreen from './screens/RecipeNewScreen';
import PlannerScreen from './screens/PlannerScreen';
import ShoppingScreen from './screens/ShoppingScreen';
import ShoppingDetailScreen from './screens/ShoppingDetailScreen';
import PantryScreen from './screens/PantryScreen';
import PantryItemNewScreen from './screens/PantryItemNewScreen';
import AssistantScreen from './screens/AssistantScreen';
import ProfileScreen from './screens/ProfileScreen';
import './App.css';

const MainLayout = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Home');

  // Determine active tab based on route
  useEffect(() => {
    const path = location.pathname;
    if (path === '/' || path === '/home') setActiveTab('Home');
    else if (path === '/profile') setActiveTab('Profile');
    else if (path.startsWith('/planner')) setActiveTab('Planner');
    else if (path.startsWith('/pantry')) setActiveTab('Pantry');
    else if (path.startsWith('/shopping')) setActiveTab('Shopping');
  }, [location]);

  // Don't show navigation on certain pages
  const showNav = !['/onboarding', '/auth/login', '/camera'].includes(location.pathname);

  const tabs = [
    { id: 'Home', label: 'Home', icon: '🏠', isActive: activeTab === 'Home' },
    { id: 'Planner', label: 'Planner', icon: '🗓️', isActive: activeTab === 'Planner' },
    { id: 'Pantry', label: 'Pantry', icon: '🥫', isActive: activeTab === 'Pantry' },
    { id: 'Shopping', label: 'Shopping', icon: '🛒', isActive: activeTab === 'Shopping' },
    { id: 'Profile', label: 'Profile', icon: '⚙️', isActive: activeTab === 'Profile' },
  ];

  const handleTabPress = (tabId) => {
    const routes = {
      'Home': '/',
      'Profile': '/profile',
      'Planner': '/planner',
      'Pantry': '/pantry',
      'Shopping': '/shopping',
    };
    navigate(routes[tabId]);
  };

  return (
    <>
      {children}
      {showNav && <BottomNavGlass tabs={tabs} onTabPress={handleTabPress} />}
    </>
  );
};

const App = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isOnboarded, setIsOnboarded] = useState(false);

  useEffect(() => {
    checkOnboarding();
  }, []);

  const checkOnboarding = () => {
    try {
      const onboarded = localStorage.getItem('onboarded');
      setIsOnboarded(onboarded === 'true');
    } catch (error) {
      console.error('Failed to check onboarding:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="loading-screen">
        <div className="loading-text">Loading...</div>
      </div>
    );
  }

  return (
    <AgeModeProvider>
      <BrowserRouter>
        <MainLayout>
          <Routes>
            <Route path="/auth/login" element={<LoginScreen />} />
            <Route path="/onboarding" element={<OnboardingScreen onComplete={() => setIsOnboarded(true)} />} />
            <Route path="/" element={isOnboarded ? <HomeScreen /> : <Navigate to="/onboarding" />} />
            <Route path="/home" element={isOnboarded ? <HomeScreen /> : <Navigate to="/onboarding" />} />
            <Route path="/camera" element={isOnboarded ? <CameraScreen /> : <Navigate to="/onboarding" />} />
            <Route path="/recipe/:id" element={isOnboarded ? <RecipeDetailScreen /> : <Navigate to="/onboarding" />} />
            <Route path="/recipe/new" element={isOnboarded ? <RecipeNewScreen /> : <Navigate to="/onboarding" />} />
            <Route path="/planner" element={isOnboarded ? <PlannerScreen /> : <Navigate to="/onboarding" />} />
            <Route path="/shopping" element={isOnboarded ? <ShoppingScreen /> : <Navigate to="/onboarding" />} />
            <Route path="/shopping/:id" element={isOnboarded ? <ShoppingDetailScreen /> : <Navigate to="/onboarding" />} />
            <Route path="/pantry" element={isOnboarded ? <PantryScreen /> : <Navigate to="/onboarding" />} />
            <Route path="/pantry/item/new" element={isOnboarded ? <PantryItemNewScreen /> : <Navigate to="/onboarding" />} />
            <Route path="/assistant" element={isOnboarded ? <AssistantScreen /> : <Navigate to="/onboarding" />} />
            <Route path="/profile" element={isOnboarded ? <ProfileScreen /> : <Navigate to="/onboarding" />} />
          </Routes>
        </MainLayout>
      </BrowserRouter>
    </AgeModeProvider>
  );
};

export default App;
