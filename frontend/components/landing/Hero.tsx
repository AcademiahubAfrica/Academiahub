import Image from "next/image";
import HeroImg from "@/public/assets/images/LandingPage/heroImage.png";
import Link from "next/link";
import { buttonVariants } from "../ui/button";
import { Book, Search, Users } from "lucide-react";

const attributeMap = [
  {
    icon: <Book size={16} />,
    heading: "Publish",
    text: "Share your research",
  },
  {
    icon: <Search size={16} />,
    heading: "Discover",
    text: "Find quality content",
  },
  {
    icon: <Users size={16} />,
    heading: "Connect",
    text: "Build collaborations",
  },
];

// Spacing measured from the Figma screenshots:
// mobile ≈402px frame, tablet (md–xl) ≈1024px frame, desktop (xl+) 1440px frame.
const Hero = () => {
  return (
    <section className="bg-[#F2F2F2]">
      <div className="landing-container pt-12.5 pb-7 md:pt-28.75 md:pb-29.75 xl:pt-10 xl:pb-25.75">
        <div className="flex flex-col md:flex-row md:items-start justify-between md:gap-8">
          {/* text */}
          <div className="md:basis-[52%] md:min-w-0 md:pt-5.5 xl:pt-28.5">
            <h1 className="font-bold text-4xl leading-[1.1] mb-6 md:text-[48px] md:mb-6 xl:text-[72px] xl:mb-12">
              Access and Share{" "}
              <span className="block text-primary font-galada">
                free publications
              </span>
            </h1>
            <p className="text-base leading-6 font-medium mb-6 md:leading-[1.35] md:mb-8 xl:text-xl xl:leading-[1.4] xl:mb-9 max-w-140">
              Discover a vast library of quality academic publications and share
              your work with the community.
            </p>
            <div className="flex flex-col md:flex-row items-center gap-2.75 md:gap-3 lg:gap-5 xl:gap-4 mb-6 md:mb-7.5 xl:mb-9">
              {/* mobile: blue "Join now" first, black "Start Exploring" second; md+: black "Join Now" */}
              <Link
                className={`${buttonVariants({ variant: "default" })} w-full h-11.5 md:w-auto md:flex-1 md:max-w-49.75 md:h-13.75 xl:flex-none xl:w-46 xl:h-12 md:bg-black! md:hover:bg-primary! duration-150 ease-in-out transition-all`}
                href={"/signup"}
              >
                <span className="md:hidden">Join now</span>
                <span className="hidden md:inline">Join Now</span>
              </Link>
              <Link
                className={`${buttonVariants({ variant: "default" })} w-full h-11.5 md:w-auto md:flex-1 md:max-w-49.75 md:h-13.75 xl:flex-none xl:w-46 xl:h-12 max-md:bg-black! max-md:hover:bg-primary! duration-150 ease-in-out transition-all`}
                href={"/explore"}
              >
                Start Exploring
              </Link>
            </div>
            <div className="flex items-center justify-between md:justify-start md:gap-10 xl:gap-16 mb-5 md:mb-8.75 xl:mb-9">
              {attributeMap.map(({ icon, heading, text }) => (
                <div className="flex gap-2 items-center" key={heading}>
                  <span className="rounded-full size-7.5 xl:size-8 shrink-0 flex items-center justify-center bg-primary-light">
                    {icon}
                  </span>
                  <div>
                    <p className="text-sm md:font-semibold">{heading}</p>
                    <small className="text-xs text-gray-600 hidden md:block whitespace-nowrap">
                      {text}
                    </small>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-sm xl:text-base text-primary font-medium">
              Be part of a Growing Academic Network
            </p>
          </div>

          {/* image */}
          <div className="mt-10.75 w-78.75 max-w-full mx-auto md:mx-0 md:mt-0 md:w-auto md:basis-[41%] xl:basis-[40%] shrink-0">
            <Image
              className="w-full h-auto"
              src={HeroImg}
              alt="academiahub africa's hero image"
              width={603}
              height={632}
              sizes="(min-width: 1280px) 40vw, (min-width: 768px) 41vw, 315px"
              preload
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
