import { StrictMode, lazy, Suspense } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { HelmetProvider } from "react-helmet-async";
// Lazy load the main App component
const AsyncApp = lazy(() => import("./App"));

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
    <Suspense fallback={<PageLoader />}>
      <AsyncApp />
    </Suspense>
    </HelmetProvider>
  </StrictMode>
);