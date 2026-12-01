import Link from "next/link";
import RoomGrid from "@/components/shared/RoomGrid";
import type { Room } from "@/types/room";

interface HomeSectionProps {
  title: string;
  href: string;
  rooms: Room[];
}

const HomeSection = ({ title, href, rooms }: HomeSectionProps) => (
  <section aria-label={title}>
    <h2 className="mb-5 text-xl font-semibold text-zinc-900">
      <Link
        href={href}
        className="inline-flex items-center gap-2 hover:underline"
      >
        {title}<span aria-hidden="true">&rarr;</span>
      </Link>
    </h2>
    <RoomGrid rooms={rooms} />
  </section>
);

export default HomeSection;