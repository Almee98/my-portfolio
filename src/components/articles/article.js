import Image from "next/image";
import { Arrow } from "../../widgets/arrow";

/**
 * @param {{
 *   title: string,
 *   link?: string,
 *   imageName: string,
 *   publishedAt: string,
 * }} props
 */

function getDateString(dateString) {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(dateString));
}

export default function Article({
    title,
    link,
    imageName,
    publishedAt,
}) {
  return (
    <div className="relative group grid sm:grid-cols-8 sm:gap-8 md:gap-4 mb-12 px-4 py-4 transition-all duration-300 group-hover/prj:opacity-40 hover:opacity-100! hover:[&_h3]:text-[#5CEAD4] hover:[&_p]:text-white w-full">
        {link ? (
            <a
            href={link}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={`${title} (opens in a new tab)`}
            className="absolute w-full h-full rounded-md border border-white/10 shadow-[0_4px_10px_rgba(255,255,255,0.05),inset_0_1px_0_rgba(255,255,255,0.1)] bg-[white]/2 group-hover:bottom-0 opacity-0 group-hover:opacity-100 duration-300 z-10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5CEAD4]"
            />
        ) : (
            <div aria-hidden="true" className="absolute w-full h-full rounded-md border border-white/10 shadow-[0_4px_10px_rgba(255,255,255,0.05),inset_0_1px_0_rgba(255,255,255,0.1)] bg-[white]/2 group-hover:bottom-0 opacity-0 group-hover:opacity-100 duration-300 z-10 pointer-events-auto cursor-default select-none"></div>
        )}  
        {/* Article Image */}
        <div className="order-2 sm:order-1 sm:col-span-2 w-full mb-4 sm:mb-0">
        <Image
            src={imageName}
            alt={title}
            width={150}
            height={48}
            sizes="100vw"
            className="object-cover rounded border-2 border-slate-200/10 transition group-hover:border-slate-200/30"
        />
        </div>

        {/* Article Details */}
        <div className="order-1 sm:order-2 sm:col-span-6 mb-4 min-w-0 sm:mb-0 sm:flex sm:flex-col sm:justify-center">
            <div className="mb-1 text-sm font-semibold text-slate-400">
                <time dateTime={publishedAt}>
                    {getDateString(publishedAt)}
                </time>
            </div>
            <h3 className="flex w-fit max-w-full min-w-0 items-center text-md font-semibold text-[#E2E8F0] transition-colors duration-300">
                <span className={`min-w-0 flex-1 truncate ${link ? "cursor-pointer" : ""}`}>
                    {title}
                </span>
                <span className="ml-2 flex shrink-0">
                    <Arrow className={link ? "inline-block pl-2 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:filter-none transition-transform duration-300" : "inline-block pl-2 transition-transform duration-300"} />
                </span>
            </h3>
        </div>
    </div>
  );
}
