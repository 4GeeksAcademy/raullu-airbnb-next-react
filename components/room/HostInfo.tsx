import Image from "next/image";
import type { Host } from "@/types/room";

interface HostInfoProps {
  host: Pick<Host, "name" | "avatar" | "yearsExperience">;
}

const HostInfo = ({ host }: HostInfoProps) => (
  <section className="flex items-center gap-4 border-b border-zinc-200 py-6">
    <Image
      src={host.avatar}
      alt={`Avatar de ${host.name}`}
      width={56}
      height={56}
      className="h-14 w-14 shrink-0 rounded-full object-cover"
    />
    <div className="min-w-0">
      <h2 className="text-base font-semibold text-zinc-900">
        Anfitrión: {host.name}
      </h2>
      <p className="mt-1 text-sm text-zinc-600">
        {host.yearsExperience} {host.yearsExperience === 1 ? "año" : "años"} como anfitrión
      </p>
    </div>
  </section>
);

export default HostInfo;