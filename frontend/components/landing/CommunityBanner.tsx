import Image from "next/image";
import { FaWhatsapp } from "react-icons/fa";
import HandImg from "@/public/assets/images/LandingPage/hand.png";

// TODO(backend): replace with the real AcademiaHub Africa WhatsApp community invite link.
const WHATSAPP_COMMUNITY_URL = "#";

// Spacing measured from the Figma screenshots (mobile ≈402, tablet ≈1024, desktop 1440).
const CommunityBanner = () => {
  return (
    <section className="w-full bg-primary text-white overflow-hidden">
      <div className="mx-auto w-full max-w-360 flex flex-col md:flex-row items-center md:items-end justify-between px-5.25 pt-19.75 md:pl-11.75 md:pr-15.75 md:pt-0 xl:pl-27.5 xl:pr-42">
        {/* text: centred on mobile, left-aligned from tablet up */}
        <div className="text-center md:text-start md:self-stretch md:flex md:flex-col md:justify-center md:pt-25.5 md:pb-13 xl:pt-18 xl:pb-15.5 w-full md:w-auto">
          <h2 className="text-xl font-semibold leading-[1.3] max-w-75 mx-auto md:mx-0 md:max-w-165 md:text-[40px] md:leading-tight xl:max-w-175 xl:text-[40px] xl:leading-tight mb-2 md:mb-13 xl:mb-13.5">
            Be Part of the AcademiaHub Africa Community
          </h2>
          <p className="text-sm leading-[1.35] max-w-82.5 mx-auto md:mx-0 md:max-w-150 md:text-xl md:font-medium xl:max-w-172.5 xl:text-xl mb-17 md:mb-10 xl:mb-14.25">
            Join the large community of researchers who trust AcademiaHub with
            their academic research needs.
          </p>
          <a
            href={WHATSAPP_COMMUNITY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full md:w-67.75 xl:w-62.25 h-11 md:h-11.75 xl:h-11 items-center justify-center gap-2 rounded-md bg-white px-4 text-sm font-medium text-black transition-colors hover:bg-primary-light"
          >
            <FaWhatsapp className="text-[#25D366]" size={18} aria-hidden />
            Join Whatsapp Community
          </a>
        </div>

        {/* image sits flush with the bottom edge of the banner */}
        <div className="mt-13.5 w-37.5 md:mt-0 md:w-72.5 xl:w-79 shrink-0">
          <Image
            src={HandImg}
            alt="Hand holding a phone showing the AcademiaHub Africa WhatsApp community"
            className="w-full h-auto block"
            sizes="(min-width: 1280px) 316px, (min-width: 768px) 290px, 150px"
          />
        </div>
      </div>
    </section>
  );
};

export default CommunityBanner;
