// import { howItWorks } from "@/app/data/howItWorks";
import Link from "next/link";
import { buttonVariants } from "../ui/button";

const steps = [
  {
    heading: "Create your account",
    text: "Sign up for free with your university email and set up your academic profile in under two minutes.",
  },
  {
    heading: "Explore the library",
    text: "Browse thousands of publications by field, institution, or keyword. Save favourites to your personal shelf.",
  },
  {
    heading: "Connect & collaborate",
    text: "Connect with researchers by reaching out directly to authors of papers you love.",
  },
  {
    heading: "Publish your work",
    text: "Upload your own research and get instant visibility across the African academic community.",
  },
];
// Spacing measured from the Figma screenshots (mobile ≈402, tablet ≈1024, desktop 1440).
const HowItWorks = () => {
  return (
    <section className="landing-container pt-16.75 pb-19 md:pt-38 md:pb-22.5 xl:pt-17.25 xl:pb-36.5 flex flex-col xl:flex-row xl:justify-between">
      <div className="text-center xl:text-start xl:basis-[45%] mb-15.75 md:mb-16.75 xl:mb-0">
        <h4 className="uppercase font-medium text-base md:text-lg xl:text-sm text-black md:text-[#6B6B6B] mb-1.5 md:mb-8 xl:mb-15">
          How It Works
        </h4>
        <h3 className="text-xl leading-[1.2] font-semibold max-w-75 mx-auto md:max-w-170 md:text-[52px] xl:mx-0 xl:max-w-none xl:text-[56px] xl:leading-[1.1] mb-3 md:mb-8 xl:mb-9">
          Discover, <span className="text-primary p-0 font-galada">Connect</span>{" "}
          and grow with ease.
        </h3>
        <p className="text-sm leading-[1.35] text-[#6B6B6B] max-w-82.5 mx-auto md:max-w-160 md:text-lg md:leading-[1.5] xl:mx-0 xl:max-w-150 xl:mb-7">
          Get started in minutes and access thousands of academic resources
          from various institutions.
        </p>

        <Link
          className={`${buttonVariants({ variant: "default" })} max-xl:hidden w-61.75 h-12.25 duration-150 ease-in-out transition-all`}
          href={"/signup"}
        >
          Get Started
        </Link>
      </div>

      <div className="w-full md:max-w-198.75 md:mx-auto xl:mx-0 xl:max-w-none xl:basis-[48%] xl:pt-23">
        <ol className="space-y-14.5 md:space-y-15 xl:space-y-14.5">
          {steps.map(({ heading, text }, index) => (
            <li className="flex gap-7 md:gap-6 xl:gap-4" key={heading}>
              <div className="size-12.75 md:size-12.5 xl:size-8.5 shrink-0 rounded-full flex items-center justify-center bg-grey">
                <p className="text-lg md:text-xl xl:text-sm">{index + 1}</p>
              </div>
              <div className="md:max-w-120 xl:max-w-110">
                <h4 className="text-base md:text-xl xl:text-lg font-medium mb-1 md:mb-2 xl:mb-1.5">
                  {heading}
                </h4>
                <p className="text-sm leading-[1.35] text-[#555] md:text-base">{text}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-15.75 md:mt-15.5 flex justify-center xl:hidden">
          <Link
            className={`${buttonVariants({ variant: "default" })} w-full h-10.5 md:w-67.25 md:h-13.75 duration-150 ease-in-out transition-all`}
            href={"/signup"}
          >
            Get Started
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
