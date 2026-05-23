import React, { lazy, Suspense, useState, useEffect } from 'react';

const WorldMapSVGContent = lazy(() => import('./WorldMapSVGContent'));

export default function WorldMapBackground({ children }: { children: React.ReactNode }) {
  const [showMap, setShowMap] = useState(false);

  useEffect(() => {
    if (window.innerWidth >= 1024) setShowMap(true);
  }, []);

  return (
    <div style={styles.wrapper}>
      {showMap && (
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
