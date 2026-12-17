"use client";

import { TeamLanyardRail, type LanyardMember } from "./LanyardRail";
import { useMediaQuery } from "@/lib/hooks";
import { isInternship, roles } from "./content";

/**
 * Experience as lanyard badges, built from /data/experiences.ts (exact
 * strings; VEX Robotics is left out by its hideOnWebsite flag). From 1440px
 * every badge hangs on one rail; from 1024px on two rails with one badge
 * size (the newer half on top, newest first); narrower screens get one
 * carousel of all of them. The badge text has floors (11.5px
 * names, 10.5px for the rest) so it never shrinks with the badges.
 */
const items: LanyardMember[] = roles.map((e, i) => ({
  id: e.id,
  name: e.org,
  role: e.role,
  team: e.dates,
  image: e.logo,
  bio: e.line,
  tags: isInternship(e.company) ? ["Internship"] : undefined,
  links: e.link ? [{ label: "View research paper", href: e.link.href }] : undefined,
  tone: ((i % 6) + 1) as 1 | 2 | 3 | 4 | 5 | 6,
}));
// two rails: the newer half on top (one more there when the count is odd)
const HALF = Math.ceil(items.length / 2);
const TOP = items.slice(0, HALF);
const BOTTOM = items.slice(HALF);

/** one rail of every badge from here (thirteen at about 95px wide, text at its floors; narrower and they no
 * longer fit the rail); two rails from TWO_RAILS; the carousel below that */
export const ONE_RAIL = "(min-width: 1440px)";
export const TWO_RAILS = "(min-width: 1024px)";

const LABELS = { flip: "Click or press Enter to flip the badge", back: "Click again or press Esc to turn it back", show: "Show" };

export function ExperienceRails() {
  const one = useMediaQuery(ONE_RAIL, true);
  const wide = useMediaQuery(TWO_RAILS, true);
  const touch = useMediaQuery("(pointer: coarse)");
  const caption = touch ? "tap a badge to flip it" : "hover a badge, pull it down, click to flip it";
  const labels = touch ? { ...LABELS, flip: "Tap to flip the badge", back: "Tap again to turn it back" } : LABELS;
  if (one) return <TeamLanyardRail items={items} sizeFor={items.length} mode="rail" caption={caption} labels={labels} aria-label="Experience badges, newest first" />;
  if (!wide)
    return <TeamLanyardRail items={items} mode="carousel" caption={caption} labels={labels} aria-label="Experience badges, newest first" />;
  return (
    <div className="ex-rails-pair">
      <TeamLanyardRail items={TOP} sizeFor={HALF} mode="rail" labels={labels} aria-label="Experience badges, newest first" />
      <TeamLanyardRail items={BOTTOM} sizeFor={HALF} mode="rail" caption={caption} labels={labels} aria-label="Experience badges, continued" />
    </div>
  );
}
