"use client";

import { ShowroomProvider } from "@/hooks/useRunway";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AutomotiveRunway } from "@/components/runway/AutomotiveRunway";
import { VehicleDetails } from "@/components/vehicle/VehicleDetails";
import { VehicleLookbook } from "@/components/vehicle/VehicleLookbook";
import { BrandIntroduction } from "@/components/sections/BrandIntroduction";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { CinematicReel } from "@/components/sections/CinematicReel";
import { ContactSection } from "@/components/sections/ContactSection";

export function Showroom() {
  return (
    <ShowroomProvider>
      <a
        href="#runway"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to the runway
      </a>
      <Header />
      <main>
        <AutomotiveRunway />
        <BrandIntroduction />
        <VehicleLookbook />
        <CinematicReel />
        <ExperienceSection />
        <ContactSection />
      </main>
      <Footer />
      <VehicleDetails />
    </ShowroomProvider>
  );
}
