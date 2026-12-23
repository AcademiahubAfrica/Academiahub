import { Bell, ChevronDown, ChevronRight, Download, Heart, Menu, MessageCircle, Search, Bookmark } from "lucide-react";

// Static, decorative recreation of the mobile "Explore" screen shown in the
// mobile Platform card design. Can be swapped for an exported image later.

const cards = [
  { tag: "Research Paper", title: "Effects of cholera in young children and its impact on healthy growth", author: "Oluwatobi Ojo", uni: "Covenant University", bg: "from-[#3F8F3F] to-[#7CC46F]" },
  { tag: "Seminar Paper", title: "Knowledge and attitude towards HIV/AIDS in adolescents", author: "Edward Obinna", uni: "University of Lagos", bg: "from-[#2F5DA8] to-[#6E9AD8]" },
  { tag: "Final Year Project", title: "Sustainable business models in the digital age", author: "Chiamaka Nwosu", uni: "University of Nigeria", bg: "from-[#A83232] to-[#D96A6A]" },
  { tag: "Analysis", title: "Analysis of Renewable Energy Solutions in Nigeria", author: "Chiamaka Nwosu", uni: "University of Nigeria", bg: "from-[#5B3FA8] to-[#9A7AD8]" },
];

const MiniCard = ({ tag, title, author, uni, bg }: (typeof cards)[number]) => (
  <div className="rounded-md bg-white shadow-sm overflow-hidden">
    <div className={`bg-linear-to-br ${bg} p-1.5 h-14`}>
      <span className="inline-block rounded-sm bg-white px-1 text-[5px] text-black">{tag}</span>
      <p className="mt-1 text-[6px] font-semibold leading-tight text-white line-clamp-3">{title}</p>
    </div>
    <div className="p-1.5 space-y-1">
      <div className="flex items-center gap-1">
        <span className="size-3 rounded-full bg-gray-300 shrink-0" />
        <div className="leading-none">
          <p className="text-[5px] font-medium text-black">{author}</p>
          <p className="text-[4.5px] text-gray-500">{uni}</p>
        </div>
      </div>
      <div className="flex items-center justify-between text-[5px] text-gray-700">
        <span className="flex items-center gap-0.5"><Heart className="size-1.5" />100</span>
        <span className="flex items-center gap-0.5"><MessageCircle className="size-1.5" />20</span>
        <span className="flex items-center gap-0.5"><Download className="size-1.5" />50</span>
        <Bookmark className="size-1.5" />
      </div>
      <div className="rounded-[3px] bg-primary py-0.5 text-center text-[5px] text-white">View details</div>
    </div>
  </div>
);

const PlatformPhoneMockup = () => (
  <div aria-hidden="true" className="mx-auto w-full max-w-88.5 rounded-[24px] border-4 border-white bg-[#F6F6F6] overflow-hidden text-black select-none shadow-lg">
    {/* status bar */}
    <div className="flex items-center justify-between px-4 pt-2 pb-1 text-[9px] font-semibold">
      <span>9:41</span>
      <span className="flex items-center gap-1">
        <span className="flex items-end gap-px">
          {[2, 3, 4, 5].map((h) => (
            <span key={h} className="w-0.5 bg-black rounded-sm" style={{ height: h * 1.5 }} />
          ))}
        </span>
        <span className="w-4 h-2 rounded-xs border border-black p-px"><span className="block h-full w-3/4 bg-black rounded-[1px]" /></span>
      </span>
    </div>

    <div className="px-3 pb-3 space-y-2">
      {/* header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="size-5 rounded-full bg-primary-200" />
          <span className="text-[10px] font-medium">John Smith</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Bell className="size-3" />
          <Menu className="size-3" />
        </div>
      </div>
      <p className="text-sm font-semibold text-primary">Explore</p>

      {/* filters */}
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-1 rounded-sm border border-gray-300 bg-white px-1.5 py-0.5 text-[7px]">All <ChevronDown className="size-2" /></span>
        <span className="flex items-center gap-1 rounded-sm border border-gray-300 bg-white px-1.5 py-0.5 text-[7px]">Most recent <ChevronDown className="size-2" /></span>
      </div>

      {/* search */}
      <div className="flex items-center gap-1">
        <span className="flex flex-1 items-center gap-1 rounded-sm border border-gray-300 bg-white px-1.5 py-1 text-[7px] text-gray-500">
          <Search className="size-2" /> Search for downloads
        </span>
        <span className="rounded-sm bg-primary px-2 py-1 text-[7px] text-white">Search</span>
      </div>

      <p className="flex items-center justify-end text-[6px] text-gray-500">See all <ChevronRight className="size-2" /></p>

      <div className="grid grid-cols-2 gap-1.5">
        {cards.map((card) => (
          <MiniCard key={card.title} {...card} />
        ))}
      </div>

      {/* home indicator */}
      <div className="mx-auto mt-1 h-1 w-16 rounded-full bg-black" />
    </div>
  </div>
);

export default PlatformPhoneMockup;
