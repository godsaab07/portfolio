import { BrandPortfolioSection } from "@/components/BrandPortfolioSection";
import { ContactFooter } from "@/components/ContactFooter";
import { ExperienceSection } from "@/components/ExperienceSection";
import { HeroSection } from "@/components/HeroSection";
import { Navbar } from "@/components/Navbar";
import { StackSection } from "@/components/StackSection";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-[#0B0F19] text-[#F9FAFB]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <BrandPortfolioSection />
        <StackSection />
        <ExperienceSection />
      </main>
      <ContactFooter />
    </div>
  );
}
