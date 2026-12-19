import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const THUMBS = ["paris", "bonn", "pakistan-mountains"];

/** Prominent hero entry point to the personal journey page. */
export function JourneyButton() {
  return (
    <Link
      href="/life"
      className="group inline-flex rounded-full bg-gradient-to-r from-orange-500 via-amber-300 to-blue-500 p-[2px] shadow-[0_0_28px_rgba(249,115,22,0.45)] transition-transform hover:scale-105"
    >
      <span className="inline-flex items-center gap-3 rounded-full bg-[#0B101D] py-1.5 pl-2 pr-4">
        <span className="flex -space-x-2.5">
          {THUMBS.map((t) => (
            <span key={t} className="relative h-8 w-8 overflow-hidden rounded-full border-2 border-[#0B101D]">
              <Image src={`/life/${t}.webp`} alt="" fill sizes="32px" className="object-cover" />
            </span>
          ))}
        </span>
        <span className="text-left leading-tight">
          <span className="block text-sm font-bold text-white">My Journey</span>
          <span className="block text-[10px] text-orange-200">Pakistan to Europe</span>
        </span>
        <ArrowUpRight className="h-4 w-4 text-orange-300 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </Link>
  );
}
