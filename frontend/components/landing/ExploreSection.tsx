import { Button } from "@/components/ui/button";
import Link from "next/link";
import prisma from "@/prisma/connection";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { DOCUMENT_CARD_SELECT } from "@/lib/documentSelect";
import ResearchCard from "@/components/user/dashboard/ResearchCard";
import { getDocumentUserState } from "@/lib/server/documentUserState";

interface ExploreSectionProps {
  limit?: number;
  showSearch?: boolean;
  showViewAllButton?: boolean;
}

const ExploreSection = async ({
  limit = 12,
  showViewAllButton = true,
}: ExploreSectionProps) => {
  const [session, documents] = await Promise.all([
    getServerSession(authOptions),
    prisma.document.findMany({
      select: DOCUMENT_CARD_SELECT,
      orderBy: { createdAt: "desc" },
      take: limit,
    }),
  ]);
  const userId = session?.user?.id;
  const { likedIds, savedIds } = await getDocumentUserState(
    userId,
    documents.map((document) => document.id),
  );

  return (
    <section className="relative isolate pt-17.5 pb-8 md:pt-21.75 md:pb-21.75 xl:pt-11.5 xl:pb-14.75">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-[98%] w-110 bg-[url('/assets/images/Aicon.png')] bg-cover bg-right bg-no-repeat opacity-10 brightness-0 hidden xl:block"
      />
      <div className="landing-container relative z-10">
        <header className="text-center xl:text-start mb-15 md:mb-7.5 xl:mb-16">
          <p className="hidden xl:block text-base font-medium text-[#6B6B6B] mb-4">
            Explore
          </p>
          <h2 className="text-xl font-medium leading-6 max-w-80 mx-auto md:max-w-none md:font-semibold md:text-4xl md:leading-10 xl:text-[46px] xl:leading-[1.2] mb-2 md:mb-3">
            Explore our library and find what you need
          </h2>
          <p className="text-sm leading-[1.35] max-w-85 mx-auto md:max-w-none md:font-medium md:text-lg xl:text-xl text-[#6B6B6B]">
            Search through thousands of publications by topic, university, or
            field of study
          </p>
        </header>

        <div className="flex flex-col items-center">
          {documents.length === 0 ? (
            <p className="text-center text-gray-500 py-8">
              No publications found
            </p>
          ) : (
            <div className="publication-list grid mx-auto grid-cols-[minmax(0,311px)] gap-y-20 justify-center w-full md:grid-cols-[repeat(2,minmax(0,374px))] md:gap-x-8.75 md:gap-y-8 xl:grid-cols-[repeat(3,350px)] xl:gap-x-20.5">
              {documents.map((doc, index) => (
                <div key={doc.id} className={index === 3 ? "hidden md:block xl:hidden" : ""}>
                  <ResearchCard
                    data={doc}
                    isLiked={likedIds.has(doc.id)}
                    isOwnDocument={doc.authorId === userId}
                    isSaved={savedIds.has(doc.id)}
                    showSaveButton={doc.authorId !== userId}
                    loginRequired={!userId}
                  />
                </div>
              ))}
            </div>
          )}
          {showViewAllButton && (
            <>
              <Button
                asChild
                size={"lg"}
                variant={"outline"}
                className="md:hidden w-69.75 max-w-full h-11 font-medium text-[16px] leading-[130%] mt-10 bg-white text-primary border-primary"
              >
                <Link href={"/explore"}>Explore full library</Link>
              </Button>
              <Button
                asChild
                size={"lg"}
                className="hidden md:inline-flex w-68.5 h-14.25 xl:w-61.75 xl:h-13.5 font-medium text-[16px] leading-[130%] mt-12.5 xl:mt-16"
              >
                <Link href={"/explore"}>Explore our library</Link>
              </Button>
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default ExploreSection;
