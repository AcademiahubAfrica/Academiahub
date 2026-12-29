import { UserRoundGroup } from "lucide-react";
import { teamMembers } from "../team-members/MeetTheTeam";
import TeamCard from "../team-members/TeamCard";
import Link from "next/link";
import { buttonVariants } from "../ui/button";

// Spacing measured from the Figma screenshots (mobile ≈402, tablet ≈1024, desktop 1440).
const MeetTheTeam = () => {
  return (
    <section className="w-full bg-linear-120 from-primary/15 from-5% to-20% to-transparent">
      <div className="mx-auto w-full max-w-360 px-6 md:px-10 xl:px-13.5 pt-7 md:pt-18.75 xl:pt-18">
        <div className="max-w-300 text-center mx-auto mb-8.75 md:mb-10 xl:mb-9">
          <div className="flex items-center justify-center mb-3 md:mb-4 xl:mb-7 gap-1 text-primary">
            <UserRoundGroup size={14} />
            <h5 className="text-sm">The people behind AcademiaHub</h5>
          </div>
          <h3 className="text-xl leading-tight font-medium max-w-82.5 mx-auto mb-3 md:max-w-155 md:text-[32px] md:font-semibold xl:max-w-none xl:text-[34px] xl:mb-5">
            Meet the team building the future of African academia
          </h3>
          <p className="text-[#999999] max-w-90 mx-auto text-sm leading-[1.35] md:max-w-155 md:text-lg">
            Something short about the people working to make learning, teaching,
            and academic resources more accessible.
          </p>
        </div>

        <ul className="grid grid-cols-2 gap-0.5 mx-auto max-w-88.75 md:max-w-147.5 md:gap-8 xl:max-w-none xl:grid-cols-4 xl:gap-6.5 mb-9.5 md:mb-10.5 xl:mb-9">
          {[...teamMembers].splice(0, 4).map((member) => (
            <li key={member.id}>
              <TeamCard member={member} />
            </li>
          ))}
        </ul>

        <div className="flex items-center justify-center">
          <Link
            className={`${buttonVariants({ variant: "default" })} w-full h-10.5 md:w-67.75 md:h-13 xl:w-61.75 xl:h-12.25 duration-150 ease-in-out transition-all`}
            href={"/team"}
          >
            <span className="md:hidden">See all team members</span>
            <span className="hidden md:inline">See all team member</span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default MeetTheTeam;
