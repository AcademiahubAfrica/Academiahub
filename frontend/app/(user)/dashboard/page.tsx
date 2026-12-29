import { Suspense } from "react";
import { userPagesMetadata } from "@/app/data/Exports";
import CommunityBanner from "@/components/user/dashboard/CommunityBanner";
import Header from "@/components/user/dashboard/Header";
import ResearchPageSkeleton from "@/components/user/dashboard/ResearchPageSkeleton";
import MainContent from "@/components/user/dashboard/MainContent";
export const metadata = userPagesMetadata.dashboard;

type DashboardSearchParams = {
  search?: string | string[];
  category?: string | string[];
  sort?: string | string[];
};

const first = (v: string | string[] | undefined) =>
  Array.isArray(v) ? v[0] : v;

const Page = async ({
  searchParams,
}: {
  searchParams: Promise<DashboardSearchParams>;
}) => {
  const params = await searchParams;
  const search = first(params.search) ?? "";
  const category = first(params.category) ?? "";
  const sort = first(params.sort) ?? "";

  const inviteUrl = process.env.WHATSAPP_COMMUNITY_URL?.trim();
  return (
    <div className="w-full lg:px-6.25">
      {Boolean(inviteUrl) ? <CommunityBanner /> : <Header />}

      <Suspense fallback={<ResearchPageSkeleton />}>
        <MainContent search={search} category={category} sort={sort} />
      </Suspense>
    </div>
  );
};

export default Page;
