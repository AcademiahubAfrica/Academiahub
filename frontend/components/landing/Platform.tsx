import Image from "next/image";
import { CircleCheck } from "lucide-react";
import DashboardImg from "@/public/assets/images/LandingPage/platform-dashboard.png";
import PlatformPhoneMockup from "./PlatformPhoneMockup";

const platformBenefits = [
  "Peer-reviewed content",
  "Global academic network",
  "Secure and reliable platform",
  "Free access to resources",
];

// Spacing measured from the Figma screenshots (mobile ≈402, tablet ≈1024, desktop 1440).
const Platform = () => {
  return (
    <section className="mx-auto w-full max-w-360 md:px-14.25 xl:px-13 pb-0 md:pb-9.25 xl:pb-20">
      {/* label: hidden on mobile, centred on tablet, left-aligned on desktop */}
      <h4 className="hidden md:block uppercase font-medium text-lg xl:text-sm text-[#6B6B6B] mb-11.25 xl:mb-9.75 text-center xl:text-start">
        PLATFORM
      </h4>

      <div className="flex flex-col xl:flex-row items-center xl:items-start xl:justify-between text-center xl:text-start px-5 md:px-0 mb-3.75 md:mb-20 xl:mb-10">
        <h3 className="text-xl leading-tight font-semibold max-w-80 md:max-w-175 md:text-[40px] md:leading-[1.2] xl:basis-[45%] xl:max-w-none xl:text-[44px] md:mb-5.5 xl:mb-0">
          Everything you need, all in one workspace
        </h3>
        <p className="hidden md:block max-w-175 text-lg leading-[1.45] font-medium text-[#6B6B6B] xl:basis-[40%] xl:max-w-138.75 xl:text-xl">
          Track your publications, monitor engagement manage collaborations
          and stay updated with academic activity through a clean and intuitive
          dashboard experience.
        </p>
      </div>

      <div className="bg-primary text-white md:rounded-2xl pt-7.25 px-6 pb-7.25 md:pt-19.25 md:pb-12.5 md:px-12.5 xl:pt-11 xl:pb-9.75 xl:pl-12.25 xl:pr-11.5 flex flex-col md:flex-row md:items-center justify-between gap-7.75 md:gap-8">
        <div className="md:basis-[38%] xl:basis-auto">
          <h4 className="mb-8.25 text-xl leading-[1.3] font-semibold max-w-80 md:mb-10 md:text-[28px] md:leading-[1.2] md:max-w-72.5 xl:text-[32px] xl:max-w-80 xl:mb-15.5">
            Join our growing community and get started now
          </h4>

          <ul className="space-y-4.5 md:space-y-3 xl:space-y-4.25">
            {platformBenefits.map((item) => (
              <li className="flex items-center gap-2" key={item}>
                <CircleCheck className="size-4 md:size-3.5 shrink-0" aria-hidden />
                <p className="font-normal text-base md:text-sm leading-[130%]">
                  {item}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:basis-[62%] xl:basis-178.75 xl:shrink-0">
          <Image
            src={DashboardImg}
            alt="AcademiaHub dashboard showing the Explore page with publication cards"
            className="hidden md:block w-full h-auto rounded-xl bg-white"
            sizes="(min-width: 1280px) 715px, (min-width: 768px) 50vw, 100vw"
          />
          <div className="md:hidden">
            <PlatformPhoneMockup />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Platform;
