import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, Heart, Pencil, X } from 'lucide-react';
import { PhotoStory } from '../types/story';
import { ResilientImage } from './ResilientImage';

interface PhotoLightboxModalProps {
  story: PhotoStory | null;
  recipientName: string;
  senderName: string;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onEditStory: (story: PhotoStory) => void;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  currentIndex: number;
  totalCount: number;
}

export function PhotoLightboxModal({
  story,
  recipientName,
  senderName,
  isFavorite,
  onToggleFavorite,
  onEditStory,
  onClose,
  onPrev,
  onNext,
  currentIndex,
  totalCount,
}: PhotoLightboxModalProps) {
  useEffect(() => {
    if (!story) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [story, onClose, onPrev, onNext]);

  if (!story) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/85 backdrop-blur-sm p-4 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto bg-[#FCFAF8] text-stone-900 rounded-2xl shadow-2xl border border-stone-200 grid grid-cols-1 lg:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top-right close button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup tampilan foto"
          className="absolute top-4 right-4 z-10 inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/95 text-stone-800 border border-stone-200 hover:bg-stone-100 transition-colors focus-visible:outline-2 focus-visible:outline-rose-700"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left / Top Photo or Video Frame */}
        <div
          className={`lg:col-span-7 relative flex items-center justify-center min-h-[280px] lg:min-h-[540px] ${
            story.imageFit === 'contain' || story.mediaType === 'video'
              ? 'bg-stone-900'
              : 'bg-stone-100'
          }`}
        >
          {story.mediaType === 'video' ? (
            <video
              key={story.imageUrl}
              src={story.imageUrl}
              controls
              autoPlay
              loop
              playsInline
              className="w-full h-full max-h-[65vh] lg:max-h-[82vh] object-contain"
            />
          ) : (
            <>
              <ResilientImage
                src={story.imageUrl}
                alt={story.imageAlt}
                title={story.title}
                className={`w-full h-full max-h-[65vh] lg:max-h-[82vh] ${
                  story.imageFit === 'contain' ? 'object-contain' : 'object-cover'
                } ${story.imagePosition ?? 'object-center'}`}
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6 text-white">
                <p className="text-xs tracking-wide text-stone-200">
                  Foto {story.chapter} · {story.dateNote}
                </p>
                <p className="font-serif italic text-base md:text-lg text-white/95 mt-1 leading-relaxed">
                  &ldquo;{story.quoteShort}&rdquo;
                </p>
              </div>
            </>
          )}
        </div>

        {/* Right / Bottom Editorial Letter Column */}
        <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs text-stone-500 mb-3">
              <span>Bab {story.chapter}</span>
              <span aria-hidden="true">·</span>
              <span>{story.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                {currentIndex + 1} / {totalCount}
              </span>
            </div>

            <h2
              id="lightbox-title"
              className="font-serif text-2xl sm:text-3xl font-semibold text-stone-900 leading-tight mb-5"
            >
              {story.title}
            </h2>

            {story.mediaType === 'video' && (
              <p className="font-serif italic text-base text-stone-700 leading-relaxed mb-5 pb-4 border-b border-stone-200">
                &ldquo;{story.quoteShort}&rdquo;
              </p>
            )}

            <div className={story.mediaType === 'video' ? 'space-y-4' : 'border-t border-stone-200 pt-5 space-y-4'}>
              <p className="text-sm font-medium text-rose-800">Untuk {recipientName},</p>
              <p className="text-[15px] leading-relaxed text-stone-700 whitespace-pre-line">
                {story.message}
              </p>
              <p className="text-xs text-stone-500 pt-2 italic font-serif">
                — {senderName}
              </p>
            </div>
          </div>

          {/* Actions & Prev/Next Bar */}
          <div className="border-t border-stone-200 pt-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onToggleFavorite(story.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-rose-700 ${
                  isFavorite
                    ? 'bg-rose-700 text-white border-rose-700 hover:bg-rose-800'
                    : 'bg-white text-stone-700 border-stone-200 hover:border-stone-300 hover:text-stone-900'
                }`}
              >
                <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
                <span>{isFavorite ? 'Disimpan' : 'Suka Kata Ini'}</span>
              </button>

              <button
                type="button"
                onClick={() => onEditStory(story)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-medium rounded-lg border border-stone-200 bg-white text-stone-700 hover:border-stone-300 hover:text-stone-900 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-rose-700"
              >
                <Pencil className="w-3.5 h-3.5" />
                <span>Ubah Kata</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onPrev}
                aria-label="Foto sebelumnya"
                className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-stone-200 bg-white text-stone-700 hover:bg-stone-50 transition-colors focus-visible:outline-2 focus-visible:outline-rose-700"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={onNext}
                aria-label="Foto berikutnya"
                className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-stone-200 bg-white text-stone-700 hover:bg-stone-50 transition-colors focus-visible:outline-2 focus-visible:outline-rose-700"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
