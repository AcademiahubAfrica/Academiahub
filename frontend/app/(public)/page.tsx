import Explore from "../../components/landing/ExploreSection";
import HowItWorks from "@/components/landing/HowItWorks";
import LandingFaq from "@/components/landing/LandingFaq";
import Hero from "@/components/landing/Hero";
import CountUpSection from "@/components/landing/CountUpSection";
import WhyChooseUs from "@/components/landing/WhyChooseUs";
import Mission from "@/components/landing/Mission";
import MeetTheTeam from "@/components/landing/MeetTheTeam";
import JoinUs from "@/components/landing/JoinUs";
import Platform from "@/components/landing/Platform";
import CommunityBanner from "@/components/landing/CommunityBanner";

export const revalidate = 300;

export default function Home() {
  return (
    <main className="flex flex-col bg-[#F2F2F2]! font-sans">
      {/* new home page */}
      <Hero />
      <CountUpSection />
      <Explore limit={4} />
      <WhyChooseUs
        fancyStyle={true}
        mobileHeading="Why Choose Us"
        mobileSubheading="Find materials across multiple schools and topics"
      />
      {/* How It Works + Platform share one continuous cream → lavender background */}
      <div className="w-full bg-[#F2F2F2] bg-[radial-gradient(ellipse_at_0%_0%,#FBF1C7_0%,transparent_40%),radial-gradient(ellipse_at_100%_45%,#D9DDF0_0%,transparent_45%),radial-gradient(ellipse_at_0%_100%,#FBF1C7_0%,transparent_40%)]">
        <HowItWorks />
        <Platform />
      </div>
      <Mission />
      {/* Team + FAQ share a yellow glow on the right that straddles both sections */}
      <div className="w-full bg-[radial-gradient(ellipse_45%_35%_at_100%_55%,#FBF1C7_0%,transparent_100%)]">
        <MeetTheTeam />
        <LandingFaq />
      </div>
      <CommunityBanner />
      <JoinUs />
    </main>
  );
}
