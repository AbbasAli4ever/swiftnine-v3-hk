 import { StrictMode, lazy, Suspense } from "react";
import { createRoot } from "react-dom/client";

// Lazy-load the Desktop component
const Desktop = lazy(() => import("./screens/Desktop")); 
 
createRoot(document.getElementById("app") as HTMLElement).render( 
  <StrictMode>
    <Suspense fallback={<div>Loading...</div>}>
      <Desktop />
    </Suspense>
  </StrictMode>
);
