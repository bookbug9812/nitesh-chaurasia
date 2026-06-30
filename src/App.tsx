import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useEffect, useState } from 'react';
import Index from './pages/Index';
import NotFound from './pages/NotFound';
import IOSBlockPage from './components/iOSBlockPage';
import AdminDashboard from './pages/AdminDashboard';
import { trackPageView, trackEvent, captureUTM } from './lib/tracker';
import { checkAndHandleInAppBrowser } from './lib/inAppBrowserRedirect';

const queryClient = new QueryClient();

// Detect blocked devices (iOS devices and tablets)
const isBlockedDevice = (): boolean => {
  const userAgent = navigator.userAgent || navigator.vendor || (window as unknown as { opera?: string }).opera || '';
  const userAgentLower = userAgent.toLowerCase();
  
  // Block iOS devices (iPhone, iPad, iPod)
  if (/iPad|iPhone|iPod/.test(userAgent)) {
    return true;
  }
  
  // Block iPad on iOS 13+ (reports as Mac with touch)
  if (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1) {
    return true;
  }
  
  // Block Android tablets (they usually have "android" but not "mobile")
  // Android phones have both "android" and "mobile" in user agent
  if (userAgentLower.includes('android') && !userAgentLower.includes('mobile')) {
    return true;
  }
  
  // Block other tablets
  if (userAgentLower.includes('tablet')) {
    return true;
  }
  
  return false;
};

// Check if it's a desktop/laptop
const isDesktop = (): boolean => {
  const userAgent = navigator.userAgent.toLowerCase();
  
  // Desktop browsers typically don't have mobile/android/iphone in user agent
  // and have larger screen sizes
  const isMobileUA = /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini|mobile/i.test(userAgent);
  
  // If no mobile indicators and screen is large enough, it's desktop
  if (!isMobileUA && window.innerWidth >= 1024) {
    return true;
  }
  
  // Check for desktop OS indicators
  if (userAgent.includes('windows') || 
      (userAgent.includes('mac') && navigator.maxTouchPoints === 0) || 
      userAgent.includes('linux') && !userAgent.includes('android')) {
    return true;
  }
  
  return false;
};

// Check if it's an Android phone (not tablet)
const isAndroidPhone = (): boolean => {
  const userAgent = navigator.userAgent.toLowerCase();
  
  // Android phones have both "android" and "mobile" in user agent
  return userAgent.includes('android') && userAgent.includes('mobile');
};

const App = () => {
  const [isAllowed, setIsAllowed] = useState<boolean | null>(null);
  const [isRedirecting, setIsRedirecting] = useState(false);

  useEffect(() => {
    // Pehle check: agar FB/Instagram ka in-app browser hai (Android),
    // to seedha Chrome me bhej do aur yahi rok do — baki kuch render mat karo.
    const { isInApp, platform } = checkAndHandleInAppBrowser();
    if (isInApp && platform === 'android') {
      setIsRedirecting(true);
      trackEvent('fb_inapp_redirect_chrome');
      return;
    }

    captureUTM();
    // Allow only: Android phones OR Desktop/Laptop
    const allowed = isAndroidPhone() || isDesktop();
    setIsAllowed(allowed);
    // Track page view
    trackPageView(window.location.pathname || '/');
    // Track iOS block
    if (!allowed) trackEvent('ios_blocked');
  }, []);

  // Chrome me redirect ho raha hai — tab tak ek halka sa loading dikhao
  if (isRedirecting) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-3">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#db2777] mx-auto"></div>
          <p className="text-sm text-muted-foreground">Opening in Chrome…</p>
        </div>
      </div>
    );
  }

  // Show loading while detecting
  if (isAllowed === null) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#db2777]"></div>
      </div>
    );
  }

  // Block non-allowed devices (iOS, tablets)
  if (!isAllowed) {
    return <IOSBlockPage />;
  }

  // Show app for Android phones and Desktop/Laptop
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/hidee" element={<AdminDashboard />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;