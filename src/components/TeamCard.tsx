"use client";

import Image from "next/image";
import { useId, useRef } from "react";
import type { TeamMember } from "@/lib/site";
import { Icon } from "./Icons";

/** Leadership card with a short intro; the full biography opens in a modal. */
export function TeamCard({ member }: { member: TeamMember }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  return (
    <article className="flex h-full flex-col items-center rounded-2xl border border-green-100 bg-white p-6 text-center transition-shadow hover:shadow-lg">
      <Avatar member={member} className="h-28 w-28 text-3xl" />
      <h3 className="mt-4 text-lg font-bold text-charcoal">{member.name}</h3>
      <p className="mt-1 text-sm font-medium text-orange-400">{member.role}</p>
      <p className="mt-3 line-clamp-4 text-sm leading-relaxed text-muted">
        {member.bio[0]}
      </p>
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        aria-haspopup="dialog"
        aria-label={`Read full bio of ${member.name}`}
        className="group mt-auto inline-flex cursor-pointer items-center gap-2 pt-5 text-sm font-semibold text-green-600 hover:text-green-400"
      >
        Read full bio
        <Icon.arrow className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </button>

      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        // The panel fills the dialog, so only backdrop clicks target it directly.
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
        className="m-auto max-h-[85dvh] w-[calc(100%-2rem)] max-w-2xl overflow-hidden rounded-3xl bg-white text-left shadow-2xl backdrop:bg-green-950/70 backdrop:backdrop-blur-sm"
      >
        <div className="flex max-h-[85dvh] flex-col">
          <header className="flex items-center gap-4 border-b border-green-100 p-5 sm:gap-5 sm:px-8 sm:py-6">
            <Avatar member={member} className="h-16 w-16 text-xl sm:h-20 sm:w-20 sm:text-2xl" />
            <div className="min-w-0 flex-1">
              <h2 id={titleId} className="text-xl font-extrabold text-charcoal sm:text-2xl">
                {member.name}
              </h2>
              <p className="mt-1 text-sm font-medium text-orange-400">{member.role}</p>
            </div>
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              aria-label="Close"
              className="grid h-10 w-10 shrink-0 cursor-pointer place-items-center self-start rounded-full bg-green-50 text-green-600 hover:bg-green-100"
            >
              <Icon.close className="h-5 w-5" />
            </button>
          </header>
          <div
            tabIndex={0}
            role="region"
            aria-label="Biography"
            className="space-y-4 overflow-y-auto overscroll-contain p-5 leading-relaxed text-muted sm:px-8 sm:py-6"
          >
            {member.bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </dialog>
    </article>
  );
}

/** Headshot, or the member's initials until a photo is added. */
function Avatar({ member, className }: { member: TeamMember; className: string }) {
  return (
    <div
      className={`relative grid shrink-0 place-items-center overflow-hidden rounded-full bg-gradient-to-br from-green-500 to-green-700 font-extrabold text-white ring-2 ring-green-100 ${className}`}
    >
      {member.photo ? (
        <Image src={member.photo} alt="" fill sizes="112px" className="object-cover" />
      ) : (
        <span aria-hidden>{member.initials}</span>
      )}
    </div>
  );
}
