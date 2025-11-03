import { StrictMode, lazy, Suspense } from "react";
import { createRoot } from "react-dom/client";
import { Desktop } from "./screens/Desktop";


createRoot(document.getElementById("app") as HTMLElement).render(
  <StrictMode>
    <Suspense fallback={<div>Loading...</div>}>
      <Desktop />
    </Suspense>
  </StrictMode>
);
