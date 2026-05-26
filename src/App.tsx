import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useEffect } from 'react';
import { AuthProvider } from './context/AuthContext';
import { GardenProvider } from './context/GardenContext';
import { NavigationProvider } from './context/NavigationContext';
import { PlantNavigationProvider } from './context/PlantNavigationContext';
import { ChatProvider } from './context/ChatContext';
import { GardenToggleProvider } from './context/GardenToggleContext';
import { App as CapacitorApp } from '@capacitor/app';
import { configureSystemUI } from './utils/statusBar';

// Page imports
import Index from './pages/Index';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import Plants from './pages/plants/Plants';
import AddPlant from './pages/plants/AddPlant';
import EditPlant from './pages/plants/EditPlant';
import PlantDetail from './pages/plants/PlantDetail';
import PlantLibraryDetail from './pages/plants/PlantLibraryDetail';
import Spaces from './pages/spaces/Spaces';
import AddSpace from './pages/spaces/AddSpace';
import EditSpace from './pages/spaces/EditSpace';
import SpaceDetail from './pages/spaces/SpaceDetail';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import GardenAI from './pages/GardenAI';
import AICompanion from './pages/AICompanion';
import PlantExplorerPage from './pages/PlantExplorer';
import Wishlist from './pages/Wishlist';
import Garden from './pages/Garden';
import Onboarding from './pages/Onboarding';
import NotFound from './pages/NotFound';
import OptimizedBottomNavigation from './components/layout/OptimizedBottomNavigation';
import { Toaster } from "@/components/ui/toaster";

import './App.css';

const queryClient = new QueryClient();

// Componente separado para o listener de deep links
function DeepLinkHandler() {
  useEffect(() => {
    let handleAppUrlOpen: any;
    
    const setupListener = async () => {
      handleAppUrlOpen = await CapacitorApp.addListener('appUrlOpen', (event) => {
        console.log('Deep link recebido:', event.url);
        
        if (event.url.includes('auth-callback')) {
          console.log('Processing OAuth callback:', event.url);
          
          const urlParts = event.url.split('#');
          if (urlParts.length > 1) {
            const hashFragment = urlParts[1];
            const params = new URLSearchParams(hashFragment);
            const accessToken = params.get('access_token');
            const refreshToken = params.get('refresh_token');
            
            if (accessToken) {
              console.log('Access token found, setting session...');
              
              import('@/integrations/supabase/client').then(({ supabase }) => {
                supabase.auth.setSession({
                  access_token: accessToken,
                  refresh_token: refreshToken || '',
                }).then(async ({ data, error }) => {
                  if (error) {
                    console.error('Error setting session:', error);
                    window.location.href = '/auth';
                  } else {
                    console.log('Session set successfully, checking onboarding status');
                    
                    // Check if user needs onboarding
                    const { data: { user } } = await supabase.auth.getUser();
                    if (user) {
                      const { data: profile } = await supabase
                        .from('profiles')
                        .select('onboarding_completed')
                        .eq('id', user.id)
                        .single();
                      
                      if (profile && !profile.onboarding_completed) {
                        window.location.href = '/onboarding';
                      } else {
                        // Let auth context handle redirect to dashboard
                      }
                    }
                  }
                });
              });
            } else {
              console.error('No access token found in callback URL');
              window.location.href = '/auth';
            }
          } else {
            console.error('No hash fragment found in callback URL');
            window.location.href = '/auth';
          }
        }
      });
    };
    
    setupListener();

    return () => {
      if (handleAppUrlOpen) {
        handleAppUrlOpen.remove();
      }
    };
  }, []);

  return null;
}

// Component for app lifecycle events (background/foreground)
function AppLifecycleHandler() {
  useEffect(() => {
    let appStateListener: any;

    const setupListener = async () => {
      appStateListener = await CapacitorApp.addListener('appStateChange', ({ isActive }) => {
        console.log('📱 App state changed:', isActive ? 'resumed' : 'paused');
        
        if (isActive) {
          // Dispatch custom event for components to listen to
          window.dispatchEvent(new CustomEvent('app-resumed'));
        }
      });
    };

    setupListener();

    return () => {
      if (appStateListener) {
        appStateListener.remove();
      }
    };
  }, []);

  return null;
}

function App() {
  // Initialize system UI configuration
  useEffect(() => {
    configureSystemUI();
  }, []);

  // Listen for safe area updates from native code
  useEffect(() => {
    const handleSafeAreaUpdate = (event: CustomEvent) => {
      console.log('Safe area updated:', event.detail);
      // Force a re-render by updating DOM
      const root = document.getElementById('root');
      if (root) {
        root.style.paddingBottom = `calc(88px + ${event.detail.bottom}px)`;
      }
    };

    window.addEventListener('safe-area-updated', handleSafeAreaUpdate as EventListener);

    return () => {
      window.removeEventListener('safe-area-updated', handleSafeAreaUpdate as EventListener);
    };
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <GardenProvider>
          <NavigationProvider>
            <PlantNavigationProvider>
              <ChatProvider>
                <Router>
                  <GardenToggleProvider>
                    <DeepLinkHandler />
                    <AppLifecycleHandler />
                    <Routes>
                      <Route path="/" element={<Index />} />
                      <Route path="/auth" element={<Auth />} />
                      <Route path="/onboarding" element={<Onboarding />} />
                      <Route path="/dashboard" element={<Dashboard />} />
                      <Route path="/garden" element={<Garden />} />
                      
                      {/* Plant Routes */}
                      <Route path="/plants" element={<Navigate to="/garden" replace />} />
                      <Route path="/plants/add" element={<AddPlant />} />
                      <Route path="/plants/edit/:id" element={<EditPlant />} />
                      <Route path="/plants/library/:plantId" element={<PlantLibraryDetail />} />
                      <Route path="/plants/:id" element={<PlantDetail />} />
                      
                      {/* Space Routes */}
                      <Route path="/spaces" element={<Spaces />} />
                      <Route path="/spaces/add" element={<AddSpace />} />
                      <Route path="/spaces/edit/:id" element={<EditSpace />} />
                      <Route path="/spaces/:id" element={<SpaceDetail />} />
                      
                      {/* AI Routes */}
                      <Route path="/ai-companion" element={<AICompanion />} />
                      <Route path="/garden-ai" element={<GardenAI />} />
                      <Route path="/plant-explorer" element={<PlantExplorerPage />} />
                      
                      {/* Wishlist Route */}
                      <Route path="/wishlist" element={<Wishlist />} />
                      
                      {/* Other Routes */}
                      <Route path="/profile" element={<Profile />} />
                      <Route path="/settings" element={<Settings />} />
                      
                      {/* 404 Route */}
                      <Route path="*" element={<NotFound />} />
                    </Routes>
                    {/* Optimized BottomNavigation with persistent sage image */}
                    <OptimizedBottomNavigation />
                    <Toaster />
                  </GardenToggleProvider>
                </Router>
              </ChatProvider>
            </PlantNavigationProvider>
          </NavigationProvider>
        </GardenProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
