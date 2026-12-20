import {
  BookOpenText,
  Bookmark,
  ExternalLink,
  MapPin,
  Star,
  TramFront,
  Umbrella,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

import { useFavourites } from "@/hooks/use-favourites";
import type { GuideItem } from "@/lib/guide-content";
import type { GuideMapPlace } from "@/lib/locations";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

import { GuideStoryDialog, type StoryCopy } from "./GuideStoryDialog";

function InstagramIcon({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function PlaceCard({
  item,
  linkLabel,
  mapPlace,
  showOnMapLabel,
  onShowOnMap,
  storyCopy,
  index,
  favouriteCopy,
  badgeCopy,
}: {
  item: GuideItem;
  linkLabel: string;
  mapPlace?: GuideMapPlace;
  showOnMapLabel: string;
  onShowOnMap: (id: string) => void;
  storyCopy: StoryCopy;
  index: number;
  favouriteCopy: { add: string; remove: string };
  badgeCopy: { mustSee: string; indoor: string };
}) {
  const [storyOpen, setStoryOpen] = useState(false);
  const { isFavourite, toggle } = useFavourites();
  const saved = isFavourite(item.id);
  const hasStory = Boolean(item.story || item.storyItems?.length);
  const showTextLink = Boolean(item.url && item.linkText && !hasStory);
  const showIconLink = Boolean(item.url && !hasStory && !item.linkText);
  const hasActions = Boolean(item.travel || hasStory || showTextLink || showIconLink || mapPlace);
  const hasMarks = Boolean(item.mustSee || item.indoor);

  const actionPill =
    "inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full bg-harbour/10 px-3 text-xs font-extrabold text-harbour transition-colors hover:bg-sun hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

  return (
    <>
      <motion.article
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-48px" }}
        transition={{ duration: 0.36, delay: Math.min(index * 0.035, 0.18) }}
        whileTap={{ scale: 0.995 }}
        className={cn(
          "group relative flex min-w-0 flex-col overflow-hidden rounded-xl border-2 border-ink/12 bg-card/95 px-3.5 pb-3.5 transition-colors hover:border-harbour/35 hover:bg-cream sm:rounded-2xl sm:px-4 sm:pb-4",
          "pt-7",
          hasMarks && (item.mustSee ? "guide-card--edge-must-see" : "guide-card--edge-indoor"),
        )}
      >
        {hasMarks ? (
          <div className="guide-card__tabs">
            {item.mustSee ? (
              <span className="guide-card__tag guide-card__tag--must-see" title={badgeCopy.mustSee}>
                <Bookmark
                  size={10}
                  strokeWidth={2.75}
                  className="fill-current"
                  aria-hidden="true"
                />
                {badgeCopy.mustSee}
              </span>
            ) : null}
            {item.indoor ? (
              <span className="guide-card__tag guide-card__tag--indoor" title={badgeCopy.indoor}>
                <Umbrella size={10} strokeWidth={2.75} aria-hidden="true" />
                {badgeCopy.indoor}
              </span>
            ) : null}
          </div>
        ) : null}
        {mapPlace ? (
          <Button
            variant="ghost"
            type="button"
            onClick={() => toggle(item.id)}
            aria-pressed={saved}
            aria-label={saved ? favouriteCopy.remove : favouriteCopy.add}
            title={saved ? favouriteCopy.remove : favouriteCopy.add}
            className="absolute right-1 top-1 grid min-h-11 min-w-11 place-items-center rounded-full transition-colors hover:bg-sun focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <Star
              aria-hidden="true"
              size={19}
              strokeWidth={2.25}
              className={saved ? "fill-sun text-ink" : "text-ink/35"}
            />
          </Button>
        ) : null}

        <div className="min-w-0 flex-1">
          {item.kicker ? (
            <p className="mb-1.5 pr-9 text-[0.65rem] font-extrabold uppercase tracking-[0.13em] text-harbour/85">
              {item.kicker}
            </p>
          ) : null}
          {mapPlace ? (
            <h4 className="pr-9 font-display text-[1.05rem] font-bold leading-snug text-ink [overflow-wrap:anywhere] sm:text-lg">
              <button
                type="button"
                onClick={() => onShowOnMap(mapPlace.id)}
                aria-label={`${showOnMapLabel}: ${item.name}`}
                title={`${showOnMapLabel}: ${item.name}`}
                className="text-left decoration-harbour/40 decoration-dotted underline-offset-4 transition-colors hover:text-harbour hover:underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                {item.name}
              </button>
            </h4>
          ) : (
            <h4 className="font-display text-[1.05rem] font-bold leading-snug text-ink [overflow-wrap:anywhere] sm:text-lg">
              {item.name}
            </h4>
          )}
          {item.note ? (
            <p className="mt-2 text-[0.95rem] leading-[1.55] text-ink/70">{item.note}</p>
          ) : null}
        </div>

        {hasActions ? (
          <div className="mt-3.5 flex flex-wrap items-center gap-2 border-t border-ink/10 pt-3">
            {item.travel ? (
              <span className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-full bg-sun/45 px-3 text-xs font-extrabold text-ink">
                <TramFront size={13} strokeWidth={2.5} aria-hidden="true" />
                {item.travel}
              </span>
            ) : null}
            {hasStory ? (
              <Button
                variant="ghost"
                type="button"
                onClick={() => setStoryOpen(true)}
                className={actionPill}
              >
                <BookOpenText size={14} strokeWidth={2.5} aria-hidden="true" />
                {storyCopy.label}
              </Button>
            ) : null}
            {showTextLink ? (
              <a href={item.url} target="_blank" rel="noreferrer" className={actionPill}>
                {item.url?.includes("instagram.com") ? (
                  <InstagramIcon size={14} />
                ) : (
                  <ExternalLink size={14} strokeWidth={2.5} aria-hidden="true" />
                )}
                {item.linkText}
              </a>
            ) : null}
            {showIconLink ? (
              <a
                href={item.url}
                target="_blank"
                rel="noreferrer"
                aria-label={`${linkLabel}: ${item.name}`}
                title={`${linkLabel}: ${item.name}`}
                className={actionPill}
              >
                <ExternalLink size={14} strokeWidth={2.5} aria-hidden="true" />
                {linkLabel}
              </a>
            ) : null}
            {mapPlace ? (
              <Button
                variant="ghost"
                type="button"
                onClick={() => onShowOnMap(mapPlace.id)}
                className={actionPill}
                aria-label={`${showOnMapLabel}: ${item.name}`}
              >
                <MapPin size={14} strokeWidth={2.5} aria-hidden="true" />
                {showOnMapLabel}
              </Button>
            ) : null}
          </div>
        ) : null}
      </motion.article>
      <GuideStoryDialog
        item={item}
        {...(mapPlace ? { mapPlace } : {})}
        copy={storyCopy}
        open={storyOpen}
        onOpenChange={setStoryOpen}
        onShowOnMap={onShowOnMap}
      />
    </>
  );
}
