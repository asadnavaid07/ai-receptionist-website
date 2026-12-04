import { StrictMode, lazy, Suspense } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { HelmetProvider } from "react-helmet-async";
import { ErrorBoundary, reloadForChunkError } from "./components/error-boundary";
import { initReferral } from "./lib/referral";

initReferral();
// Lazy load the main App component
const AsyncApp = lazy(() => import("./App"));

// Vite fires this when a dynamically-imported chunk fails to preload — typically
// a stale hashed file after a new deploy. Reload once to fetch the fresh build
// instead of letting the failure bubble up to a blank page.
window.addEventListener("vite:preloadError", (e) => {
  e.preventDefault();
  reloadForChunkError();
});

// A minimal fallback that won't trigger main thread shifts.
// Since your index.html already has the background gradients,
// this can just be a clean layout shell or completely empty.
const PageLoader = () => (
  <div style={{ 
    position: 'fixed', 
    inset: 0, 
    display: 'flex', 
    alignItems: 'center', 
    justifyContent: 'center',
    background: 'transparent',
    color: '#fff',
    fontFamily: 'system-ui, sans-serif'
  }}>
    {/* Optional simple spinner or text, or leave blank to show critical HTML background instantly */}
  </div>
);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <HelmetProvider>
    <ErrorBoundary>
    <Suspense fallback={<PageLoader />}>
      <AsyncApp />
    </Suspense>
    </ErrorBoundary>
    </HelmetProvider>
  </StrictMode>
);