import React, { lazy, Suspense } from 'react';

const WorldMapSVGContent = lazy(() => import('./WorldMapSVGContent'));

export default function WorldMapBackground({ children }: { children: React.ReactNode }) {
  return (
    <div style={styles.wrapper}>
      <Suspense fallback={null}>
        <WorldMapSVGContent />
      </Suspense>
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
  },
  content: {
    
    position: "relative",
    zIndex: 1,
  },
};
