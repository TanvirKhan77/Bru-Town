"use client";

import { useEffect, useState } from "react";

type FeaturedTile = {
  title: string;
  text: string;
  image: string;
  images?: string[];
  icon: string;
};

type FeaturedBoardGalleryProps = {
  tiles: FeaturedTile[];
};

export function FeaturedBoardGallery({ tiles }: FeaturedBoardGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const activeTile = activeIndex === null ? null : tiles[activeIndex];
  const activeBoardNumber = activeIndex === null ? 0 : activeIndex + 1;
  const previewImages = activeTile?.images?.length ? activeTile.images : activeTile ? [activeTile.image] : [];
  const activePreviewImage = previewImages[activeImageIndex] ?? previewImages[0];

  useEffect(() => {
    if (activeTile === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveIndex(null);
        return;
      }

      if (previewImages.length < 2) return;

      if (event.key === "ArrowRight") {
        setActiveImageIndex((current) => (current + 1) % previewImages.length);
      }

      if (event.key === "ArrowLeft") {
        setActiveImageIndex((current) => (current - 1 + previewImages.length) % previewImages.length);
      }
    };

    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeTile, previewImages.length]);

  useEffect(() => {
    setActiveImageIndex(0);
  }, [activeIndex]);

  function showNextImage() {
    setActiveImageIndex((current) => (current + 1) % previewImages.length);
  }

  function showPreviousImage() {
    setActiveImageIndex((current) => (current - 1 + previewImages.length) % previewImages.length);
  }

  function showNextBoard() {
    setActiveIndex((current) => {
      if (current === null) return current;
      return (current + 1) % tiles.length;
    });
  }

  function showPreviousBoard() {
    setActiveIndex((current) => {
      if (current === null) return current;
      return (current - 1 + tiles.length) % tiles.length;
    });
  }

  return (
    <>
      <div className="grid gap-md md:grid-cols-3">
        {tiles.map((tile, index) => (
          <button
            aria-haspopup="dialog"
            className="group overflow-hidden rounded-xl border border-outline-variant/50 bg-cafe-paper text-left transition-all duration-300 hover:-translate-y-1 hover:border-cafe-teal/40 hover:shadow-[0_24px_60px_-38px_rgba(31,23,17,0.65)]"
            key={tile.title}
            onClick={() => setActiveIndex(index)}
            type="button"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <img alt={tile.title} className="h-full w-full object-cover object-left-top transition-transform duration-500 group-hover:scale-105" src={tile.image} />
              <div className="absolute left-sm top-sm flex h-10 w-10 items-center justify-center rounded-full bg-cafe-cream text-primary shadow-[0_12px_24px_-18px_rgba(31,23,17,0.8)]">
                <span className="material-symbols-outlined text-[22px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                  {tile.icon}
                </span>
              </div>
            </div>
            <div className="p-md">
              <h3 className="font-headline-md text-headline-md text-cafe-ink">{tile.title}</h3>
              <p className="mt-xs font-menu-item-description text-menu-item-description leading-6 text-on-surface-variant">{tile.text}</p>
              <span className="mt-md inline-flex items-center gap-1 font-label-caps text-label-caps uppercase text-primary">
                Preview board
                <span className="material-symbols-outlined text-[16px]">open_in_full</span>
              </span>
            </div>
          </button>
        ))}
      </div>

      {activeTile ? (
        <div
          aria-modal="true"
          className="fixed inset-0 z-[80] flex items-center justify-center bg-cafe-ink/80 p-gutter backdrop-blur-md"
          onClick={() => setActiveIndex(null)}
          role="dialog"
        >
          <div className="relative flex w-full max-w-6xl items-center justify-center" onClick={(event) => event.stopPropagation()}>
            {tiles.length > 1 ? (
              <>
                <button
                  aria-label="Show previous board"
                  className="absolute left-0 top-1/2 z-10 inline-flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-cafe-ink/85 text-cafe-cream shadow-[0_18px_36px_-18px_rgba(0,0,0,0.8)] transition-colors hover:bg-cafe-ink md:h-14 md:w-14"
                  onClick={showPreviousBoard}
                  type="button"
                >
                  <span className="material-symbols-outlined text-[26px]">chevron_left</span>
                </button>
                <button
                  aria-label="Show next board"
                  className="absolute right-0 top-1/2 z-10 inline-flex h-12 w-12 translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-cafe-ink/85 text-cafe-cream shadow-[0_18px_36px_-18px_rgba(0,0,0,0.8)] transition-colors hover:bg-cafe-ink md:h-14 md:w-14"
                  onClick={showNextBoard}
                  type="button"
                >
                  <span className="material-symbols-outlined text-[26px]">chevron_right</span>
                </button>
              </>
            ) : null}

            <div className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-[28px] border border-white/15 bg-cafe-paper shadow-[0_32px_90px_-28px_rgba(0,0,0,0.72)]">
              <button
                aria-label="Close preview"
                className="absolute right-sm top-sm z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-cafe-ink/10 bg-cafe-cream/90 text-cafe-ink shadow-[0_12px_26px_-18px_rgba(31,23,17,0.7)] transition-colors hover:bg-white"
                onClick={() => setActiveIndex(null)}
                type="button"
              >
                <span className="material-symbols-outlined text-[22px]">close</span>
              </button>

              <div className="grid gap-sm p-sm md:grid-cols-[minmax(0,1fr)_280px] md:p-md">
                <div className="relative overflow-hidden rounded-[22px] bg-cafe-cream">
                  {previewImages.length > 1 ? (
                    <>
                      <button
                        aria-label="Show previous preview"
                        className="absolute left-sm top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/50 bg-cafe-ink/75 text-cafe-cream shadow-[0_12px_26px_-18px_rgba(31,23,17,0.7)] transition-colors hover:bg-cafe-ink"
                        onClick={showPreviousImage}
                        type="button"
                      >
                        <span className="material-symbols-outlined text-[22px]">chevron_left</span>
                      </button>
                      <button
                        aria-label="Show next preview"
                        className="absolute right-sm top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/50 bg-cafe-ink/75 text-cafe-cream shadow-[0_12px_26px_-18px_rgba(31,23,17,0.7)] transition-colors hover:bg-cafe-ink"
                        onClick={showNextImage}
                        type="button"
                      >
                        <span className="material-symbols-outlined text-[22px]">chevron_right</span>
                      </button>
                    </>
                  ) : null}

                  <img alt={`${activeTile.title} preview ${activeImageIndex + 1}`} className="max-h-[78vh] w-full object-contain" src={activePreviewImage} />

                  {previewImages.length > 1 ? (
                    <div className="absolute bottom-sm left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-cafe-ink/75 px-sm py-2 text-cafe-cream shadow-[0_12px_26px_-18px_rgba(31,23,17,0.7)]">
                      {previewImages.map((image, imageIndex) => (
                        <button
                          aria-label={`Show preview ${imageIndex + 1}`}
                          className={`h-2.5 w-2.5 rounded-full transition-all ${
                            imageIndex === activeImageIndex ? "bg-cafe-gold" : "bg-cafe-cream/45 hover:bg-cafe-cream/75"
                          }`}
                          key={image}
                          onClick={() => setActiveImageIndex(imageIndex)}
                          type="button"
                        />
                      ))}
                    </div>
                  ) : null}
                </div>

                <div className="flex flex-col justify-between gap-md rounded-[22px] bg-cafe-cream p-md md:min-h-full">
                  <div>
                    <div className="inline-flex items-center gap-2 rounded-full border border-cafe-ink/10 bg-white px-sm py-2">
                      <span className="material-symbols-outlined text-[18px] text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>
                        {activeTile.icon}
                      </span>
                      <span className="font-label-caps text-label-caps uppercase text-secondary">Board Preview</span>
                    </div>
                    <h3 className="mt-sm font-display-lg text-headline-lg-mobile text-cafe-ink">{activeTile.title}</h3>
                    <p className="mt-sm font-menu-item-description text-menu-item-description leading-6 text-on-surface-variant">
                      {activeTile.text}
                    </p>
                    {tiles.length > 1 ? (
                      <p className="mt-sm font-label-caps text-[11px] uppercase tracking-[0.24em] text-secondary">
                        Board {activeBoardNumber} of {tiles.length}
                      </p>
                    ) : null}
                  </div>

                  <button
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-cafe-ink px-md py-sm font-label-caps text-label-caps uppercase text-cafe-cream transition-colors hover:bg-cafe-olive"
                    onClick={() => setActiveIndex(null)}
                    type="button"
                  >
                    Close Preview
                    <span className="material-symbols-outlined text-[18px]">close</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
