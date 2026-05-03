import HeroSection from "@/components/home/Hero";
import ServicesCarousel from "@/components/home/Services";
import WhoWeAreSection from "@/components/home/Who";
export default function Home() {
  return (
    <main>
      <HeroSection />
      <WhoWeAreSection />
      <ServicesCarousel />
    </main> 
  )
}