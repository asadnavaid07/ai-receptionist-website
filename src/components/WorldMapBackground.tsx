import React, { lazy, Suspense } from 'react';

const WorldMapSVGContent = lazy(() => import('./WorldMapSVGContent'));

// Skip the heavy animated SVG on mobile — it doesn't render visibly and costs ~1.9s JS eval
const IS_DESKTOP = typeof window !== 'undefined' && window.matchMedia('(min-width: 768px)').matches;

export default function WorldMapBackground({ children }: { children: React.ReactNode }) {
  return (
    <div style={styles.wrapper}>
      {IS_DESKTOP && (
        <Suspense fallback={null}>
          <WorldMapSVGContent />
        </Suspense>
      )}
      <div style={styles.content}>{children}</div>
    </div>
  );
}

const styles: {
  wrapper: React.CSSProperties;
  content: React.CSSProperties;
} = {
  wrapper: {
    position: "relative",
    width: "100%",
    minHeight: "auto",
    overflow: "hidden",
    background:
      "radial-gradient(ellipse 60% 90% at 80% 50%, #ffa8b6 0%, #ffbac5 25%, #ffd0d8 50%, #ffe6ea 75%, #ffffff 100%), #ffffff",
  },
  content: {
    
    position: "relative",
    zIndex: 1,
  },
};
