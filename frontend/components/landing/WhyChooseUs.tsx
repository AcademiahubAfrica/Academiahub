const reasons = [
  {
    id: "01",
    heading: "Community",
    text: "Connect with fellow students, share experiences, and collaborate on academic research projects.",
  },
  {
    id: "02",
    heading: "Top Rated Content",
    text: "Browse the highest-rated publications and papers recommended by students and academic supervisors.",
  },
  {
    id: "03",
    heading: "Quality Assured",
    text: "All materials are verified for academic integrity and come from approved university submissions.",
  },
  {
    id: "04",
    heading: "Easy Upload",
    text: "Share your completed projects and seminar papers to help other students in their academic journey.",
  },
  {
    id: "05",
    heading: "Smart Search",
    text: "Find exactly what you need with our advanced search filters by subject, university, year, and topic.",
  },
  {
    id: "06",
    heading: "Instant Access",
    text: "Download high-quality academic materials instantly after creating your free student account.",
  },
];

interface WhyChooseUsProps {
  fancyStyle?: boolean;
  /** Optional mobile-only heading/subheading (the landing page uses shorter copy below md). */
  mobileHeading?: string;
  mobileSubheading?: string;
}

const HEADING = "Why Choose AcademehubAfrica";
const SUBHEADING =
  "Search through thousands of publications by topic, university, or field of study";

const WhyChooseUs = ({
  fancyStyle = false,
  mobileHeading,
  mobileSubheading,
}: WhyChooseUsProps) => {
  return (
    <section className="bg-primary-darker text-white pt-12 pb-9 md:pt-22.5 md:pb-30 xl:pt-20 xl:pb-32.5">
      <div className="mx-auto w-full max-w-360 px-8.75 md:px-17.5 xl:px-19.25">
        <div className="flex flex-col mx-auto items-center text-center mb-7 md:mb-18.75 xl:mb-22.5">
          <h5 className="font-medium text-lg md:text-xl hidden md:block mb-3">Features</h5>
          <h3 className="text-lg font-medium mb-2 md:font-semibold md:text-[46px] md:leading-[1.1] md:max-w-110 xl:max-w-none xl:text-[46px] xl:leading-[1.2] md:mb-3">
            {mobileHeading ? (
              <>
                <span className="md:hidden">{mobileHeading}</span>
                <span className="hidden md:inline">{HEADING}</span>
              </>
            ) : (
              HEADING
            )}
          </h3>
          <p className="text-sm max-w-75 md:max-w-140 md:text-xl xl:max-w-127.5 xl:text-lg font-medium leading-[1.35]">
            {mobileSubheading ? (
              <>
                <span className="md:hidden">{mobileSubheading}</span>
                <span className="hidden md:inline">{SUBHEADING}</span>
              </>
            ) : (
              SUBHEADING
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-y-12.5 md:grid-cols-2 md:gap-x-16 md:gap-y-16 xl:grid-cols-3 xl:gap-x-15 xl:gap-y-8">
          {reasons.map(({ id, heading, text }) => (
            <div className="flex md:flex-col" key={id}>
              <h4
                className={`w-17.5 shrink-0 text-[40px] leading-none md:w-auto md:text-[64px] md:mb-12.5 xl:text-[72px] xl:mb-13.5 ${fancyStyle ? "font-playfair italic font-bold" : ""}`}
              >
                {id}
              </h4>
              <div>
                <h5 className="text-xl font-medium leading-[1.2] mb-2 md:font-semibold md:text-[34px] md:mb-3.5 xl:mb-4">
                  {heading}
                </h5>
                <p className="text-sm leading-[1.35] md:text-base md:leading-[1.5] md:max-w-90 xl:text-lg xl:max-w-none">
                  {text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
