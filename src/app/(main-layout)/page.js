import CTA from "@/components/CTA";
import { TestimonialsSection, FeaturedSection, FAQsSection, HowItWorksSection, HomeHeroSection } from "../(components)";
import { HeroSection, Ticker } from "@/components";
import Marqueing from "@/components/Marqueing";


export default function Home() {

  
  return (
    <>

         
      <HomeHeroSection />
      <Marqueing />
      <HeroSection
        heading={"INTRODUCTION TO CALLIFY"}
        para1={"CALLIFY is a platform that helps you connect with top professionals, influencers, and experts via high-quality video calls. Learn from the best, ask questions, and get personalized advice."}
        para2={"Whether you're seeking career advice, mentorship, CALLIFY makes it simple and accessible."}
        imgPc={"/hero-video-call.png"}
        imgMob={"/hero_mob_img.png"}
      />
      <HowItWorksSection /> 
      <FeaturedSection />
      {/* <TestimonialsSection /> */}
      <FAQsSection />
      <CTA />
    </>
  );
}
