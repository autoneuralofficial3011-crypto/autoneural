import { Suspense, lazy } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import Home from '@/pages/Home';
import { FloatingWhatsApp } from '@/components/ui/FloatingWhatsApp';
import { ScrollToTop } from '@/components/layout/ScrollToTop';
import { Seo } from '@/components/seo/Seo';
import { Route, Switch, Router as WouterRouter } from 'wouter';

/**
 * Home ships in the main bundle because it is the most common entry point.
 * The rest are split so a visitor landing on, say, /contact does not download
 * the whole site — it keeps Largest Contentful Paint low on every route.
 */
const ServicesPage = lazy(() => import('@/pages/ServicesPage'));
const WebDevelopment = lazy(() => import('@/pages/WebDevelopment'));
const AiChatbots = lazy(() => import('@/pages/AiChatbots'));
const AivoraPage = lazy(() => import('@/pages/Aivora'));
const IndustriesPage = lazy(() => import('@/pages/IndustriesPage'));
const AboutPage = lazy(() => import('@/pages/AboutPage'));
const ContactPage = lazy(() => import('@/pages/ContactPage'));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
      refetchOnWindowFocus: false,
      // Site content changes rarely; avoid refetching on every mount.
      staleTime: 5 * 60 * 1000,
    },
  },
});

/** Matches the page background so a route swap never flashes white. */
function RouteFallback() {
  return <div className="min-h-screen bg-background" aria-busy="true" />;
}

function Router() {
  return (
    <Suspense fallback={<RouteFallback />}>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/services" component={ServicesPage} />
        <Route path="/website-development" component={WebDevelopment} />
        <Route path="/ai-chatbots" component={AiChatbots} />
        <Route path="/aivora" component={AivoraPage} />
        <Route path="/industries" component={IndustriesPage} />
        <Route path="/about" component={AboutPage} />
        <Route path="/contact" component={ContactPage} />
        <Route component={NotFound} />
      </Switch>
    </Suspense>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <ScrollToTop />
          <Seo />
          <Router />
        </WouterRouter>
        <FloatingWhatsApp />
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
