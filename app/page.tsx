// app/page.tsx
import { Modal } from "@/components/ui/Modal";
import AlertBar from "../src/components/AlertBar";
import { HeroBannerSection } from "../src/screens/Desktop/sections/HeroBannerSection";
import { TestimonialsSection } from "../src/screens/Desktop/sections/TestimonialsSection";
import HomeClient from "./homeClient";
import Nav from "@/components/nav";

export const dynamic = "force-static";
export default function Page() {
 
  return (
    <div className="relative w-full overflow-hidden bg-black">
      {/* Fixed Header */}
      <div className="fixed top-0 left-0 z-50 flex flex-col items-start w-full">
        <AlertBar />
       <Nav/>
      </div>

      {/* Critical above-the-fold (SSR for fast LCP) */}
      <div className="relative w-full pt-[79px]">
        <HeroBannerSection />
        <TestimonialsSection />
      </div>

        
     
      {/* Everything below the fold */}
      <HomeClient />
    </div>
  );
}
