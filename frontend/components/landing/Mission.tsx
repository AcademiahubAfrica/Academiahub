import Link from "next/link";
import { buttonVariants } from "../ui/button";

// Spacing measured from the Figma screenshots (mobile ≈402, tablet ≈1024, desktop 1440).
const Mission = () => {
  return (
    <section className="w-full bg-[url('/assets/images/LandingPage/missionBg.png')] bg-cover bg-top relative">
      <div className="absolute pointer-events-none inset-0 bg-linear-to-b from-[rgba(0,0,0,0.6)] to-[rgba(0,0,0,0.5)]"></div>

      <div className="relative z-10 mx-auto w-full max-w-360 px-5 md:px-10 text-white text-center pt-37.5 pb-26 md:pt-21.75 md:pb-38.5 xl:pt-28.25 xl:pb-18">
        <h5 className="text-sm md:text-base xl:text-lg font-medium uppercase">
          OUR MISSION
        </h5>

        <h3 className="text-[22px] leading-tight font-semibold max-w-82.5 mx-auto mt-3 mb-3 md:max-w-none md:text-[40px] md:mt-5.5 md:mb-6.25 xl:text-[52px] xl:leading-[1.15] xl:mt-2.5 xl:mb-8.75">
          Building the future of Research platforms
        </h3>
        <p className="text-[13px] leading-[1.5] max-w-90 mx-auto md:max-w-195 md:text-xl xl:max-w-250 xl:text-xl xl:leading-[1.4]">
          Academiahub was created to help students, researchers, academics and
          professionals discover knowledge, share research, and collaborate
          across institutions and contribute to a stronger academic ecosystem
          across Africa.
        </p>

        <Link
          className={`${buttonVariants({ variant: "default" })} mt-10 md:mt-10.5 xl:mt-18.75 w-53 h-10 md:w-48 md:h-13 xl:w-61.75 xl:h-11.5 duration-150 ease-in-out transition-all`}
          href={"/about-us"}
        >
          Learn more
        </Link>
      </div>
    </section>
  );
};

export default Mission;
