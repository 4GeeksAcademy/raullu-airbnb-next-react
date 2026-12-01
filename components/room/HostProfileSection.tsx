import Image from "next/image";
import type { Host } from "@/types/room";

interface HostProfileSectionProps {
  host: Host;
}

const HostProfileSection = ({ host }: HostProfileSectionProps) => (
  <section className="border-b border-zinc-200 py-7">
    <h2 className="text-lg font-semibold text-zinc-900">Conoce a tu anfitrión</h2>
    <div className="mt-5 grid grid-cols-1 gap-6 rounded-xl border border-zinc-200 p-5 sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] sm:p-6">
      <div className="flex items-center gap-4">
        <Image
          src={host.avatar}
          alt={`Avatar de ${host.name}`}
          width={80}
          height={80}
          className="h-20 w-20 shrink-0 rounded-full object-cover"
        />
        <div className="min-w-0">
          <h3 className="break-words text-base font-semibold text-zinc-900">{host.name}</h3>
          {host.isSuperhost && <p className="mt-1 text-sm text-zinc-600">Superanfitrión</p>}
          <p className="mt-1 text-sm text-zinc-600">
            {host.yearsExperience} {host.yearsExperience === 1 ? "año" : "años"} como anfitrión
          </p>
        </div>
      </div>
      <div className="sm:border-l sm:border-zinc-200 sm:pl-6">
        <h3 className="text-sm font-semibold text-zinc-900">Sobre el anfitrión</h3>
        <p className="mt-2 text-sm leading-6 text-zinc-700">{host.bio}</p>
      </div>
    </div>
  </section>
);

export default HostProfileSection;