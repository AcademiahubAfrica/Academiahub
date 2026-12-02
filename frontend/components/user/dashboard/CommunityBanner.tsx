import Image from "next/image";
import { Bell, MessageCircle, UserRound, X } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import communityAvatars from "@/public/assets/images/user/community-avatars.png";
import whatsappIcon from "@/public/assets/images/user/whatsapp.svg";

const communityBenefits = [
  {
    icon: UserRound,
    title: "Connect with the Community",
    description: "Meet and interact with people across the academic ecosystem",
  },
  {
    icon: MessageCircle,
    title: "Share Knowledge and Experiences",
    description:
      "Participate in conversations and exchange useful academic insights",
  },
  {
    icon: Bell,
    title: "Stay Connected",
    description:
      "Receive relevant community updates, discussions and information about AcademiaHub Africa Activities",
  },
];

const CommunityBanner = () => {
  const inviteUrl = process.env.WHATSAPP_COMMUNITY_URL?.trim();
  const continueLabel = (
    <>
      <Image
        src={whatsappIcon}
        alt=""
        width={16}
        height={16}
        className="hidden sm:block"
      />
      Continue to WhatsApp
    </>
  );

  return (
    <AlertDialog>
      <section className="mb-4 w-full rounded-xl bg-[#f2f2f2] font-primary text-black">
        <div className="flex flex-col justify-between gap-5 p-3 md:flex-row lg:px-6.5 lg:py-5.25 md:items-center">
          <div className="max-w-110.5 space-y-2.5 xl:max-w-150">
            <p className="text-xs leading-4 text-primary-500">
              ACADEMIAHUB COMMUNITY
            </p>
            <h2 className="text-xl leading-7 font-semibold">
              Your Academic Community Awaits
            </h2>
            <p className="text-[11px] leading-4 lg:text-sm lg:leading-5 lg:font-medium">
              Connect with other students, graduates, lecturers, and
              researchers. Join the conversation, share experiences and stay
              updated with the AcademiaHub Africa community
            </p>
          </div>
          <AlertDialogTrigger asChild>
            <Button className="h-8 w-fit gap-1.5 rounded-xl bg-primary-500 px-2.5 text-xs font-normal leading-4 text-[#fafafa] hover:bg-primary-600 lg:mt-[26px] lg:h-[46px] lg:w-[262px] lg:gap-2.5 lg:self-start lg:text-base lg:leading-5 xl:mt-0 xl:self-center">
              <Image src={whatsappIcon} alt="" width={16} height={16} />
              Join Whatsapp Community
            </Button>
          </AlertDialogTrigger>
        </div>
      </section>

      <AlertDialogContent className="z-60 block max-h-[calc(100dvh-2rem)] w-[calc(100%-1.5rem)] overflow-y-auto rounded-xl bg-white p-0 font-primary text-black ring-0 data-[size=default]:max-w-[300px] data-[size=default]:sm:max-w-[541px] data-[size=default]:lg:max-w-[620px]">
        <div className="relative min-h-48 bg-primary-500 px-4.75 pt-4.75 pb-3 text-[#fafafa] sm:min-h-[215px] sm:pt-[23px] sm:pb-10">
          <div className="mb-3 flex items-center gap-2.5 sm:mb-3.5">
            <span className="flex size-[42px] items-center justify-center rounded-full bg-[#35b535]">
              <Image src={whatsappIcon} alt="" width={16} height={16} />
            </span>
            <Image src={communityAvatars} alt="" width={102} height={42} />
          </div>
          <AlertDialogCancel
            variant="ghost"
            size="icon"
            aria-label="Close community dialog"
            className="absolute top-3 right-3 size-9 rounded-full! bg-[#f2f2f2] text-black hover:bg-[#e6e6e6] hover:text-black sm:size-11 lg:top-[23px] lg:right-4"
          >
            <X
              aria-hidden="true"
              className="size-7 sm:size-8"
              strokeWidth={1.5}
            />
          </AlertDialogCancel>
          <AlertDialogTitle className="font-primary text-lg leading-6 font-semibold sm:text-2xl sm:leading-8">
            Join the AcademiaHub Africa Community
          </AlertDialogTitle>
          <AlertDialogDescription className="mt-1 max-w-[485px] text-xs leading-4 text-wrap text-[#fafafa] sm:text-sm sm:leading-5 sm:font-medium md:text-wrap">
            AcademiaHub Africa is more than a platform discovering academic
            resources. It is a growing community of students, graduates,
            lecturers and researchers.
          </AlertDialogDescription>
        </div>

        <ul className="flex flex-col gap-3 px-[11px] pt-3 sm:gap-[30px] sm:px-4.75 sm:pt-12">
          {communityBenefits.map(({ icon: Icon, title, description }) => (
            <li
              key={title}
              className="flex items-start gap-[13px] sm:items-center"
            >
              <span className="mt-1 flex size-11 shrink-0 items-center justify-center rounded-full bg-[#f2f2f2] text-primary-500 sm:mt-0">
                <Icon
                  aria-hidden="true"
                  className="size-[22px]"
                  strokeWidth={1.5}
                />
              </span>
              <div>
                <h3 className="text-base leading-6 font-semibold sm:text-xl sm:leading-7">
                  {title}
                </h3>
                <p className="mt-1.5 text-[11px] leading-[14px] sm:mt-2.5 sm:max-w-[480px] sm:text-sm sm:leading-5 sm:font-medium">
                  {description}
                </p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex gap-2 px-1.5 pb-[27px] sm:mt-[30px] sm:justify-end sm:gap-4.75 sm:px-[22px] sm:pb-[22px] lg:mt-[22px] lg:px-4 lg:pb-[30px]">
          <AlertDialogCancel
            size="sm"
            className="flex-[1] rounded-lg! border-primary-500 bg-[#fcfcfc] px-2 text-sm font-medium text-primary-500 shadow-none hover:bg-[#f2f2f2] hover:text-primary-500 focus-visible:border-primary-500 focus-visible:ring-primary-500/30 sm:h-[46px] sm:w-[99px] sm:flex-none sm:rounded-xl! sm:text-base sm:font-normal"
          >
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            size="sm"
            asChild={Boolean(inviteUrl)}
            disabled={!inviteUrl}
            className="flex-[2] gap-2.5 rounded-lg! bg-primary-500 px-2 text-sm font-medium text-[#fafafa] hover:bg-primary-600 sm:h-[46px] sm:w-[262px] sm:flex-none sm:rounded-xl! sm:text-base sm:font-normal"
          >
            {inviteUrl ? (
              <a href={inviteUrl} target="_blank" rel="noopener noreferrer">
                {continueLabel}
              </a>
            ) : (
              continueLabel
            )}
          </AlertDialogAction>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default CommunityBanner;
