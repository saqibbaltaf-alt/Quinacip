import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  Expand,
  Heart,
  Pencil,
  Plus,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  CARE_REMINDERS,
  DEFAULT_PERSONALIZATION,
  INITIAL_PHOTO_STORIES,
  VIRTUAL_HUG_NOTES,
} from './data/stories';
import {
  PersonalizationConfig,
  PhotoStory,
  StoryCategory,
} from './types/story';
import { ResilientImage } from './components/ResilientImage';
import { PhotoLightboxModal } from './components/PhotoLightboxModal';
import { PersonalizeModal } from './components/PersonalizeModal';

const STORAGE_KEYS = {
  STORIES: 'frhn_untukmu_stories_v6',
  PERSONALIZATION: 'frhn_untukmu_names_v1',
  FAVORITES: 'frhn_untukmu_favorites_v1',
  REMINDERS: 'frhn_untukmu_reminders_v1',
  HUGS: 'frhn_untukmu_hugs_v1',
};

const BACKGROUND_SONG_SRC =
  '/assets/aistudio/vidssave.com_Dunia_Yang_Nanti_-_Raim_Laode__KARAOKE_VERSION__48KBPS_a7e3d3f5.mp3';

const FILTER_OPTIONS: { id: StoryCategory; label: string }[] = [
  { id: 'semua', label: 'Semua Foto' },
  { id: 'pelukan', label: 'Pelukan & Doa' },
  { id: 'perhatian', label: 'Perhatian Kecil' },
  { id: 'harapan', label: 'Harapan' },
];

export default function App() {
  const [stories, setStories] = useState<PhotoStory[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.STORIES);
      return saved ? JSON.parse(saved) : INITIAL_PHOTO_STORIES;
    } catch {
      return INITIAL_PHOTO_STORIES;
    }
  });

  const [personalization, setPersonalization] = useState<PersonalizationConfig>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.PERSONALIZATION);
      return saved ? JSON.parse(saved) : DEFAULT_PERSONALIZATION;
    } catch {
      return DEFAULT_PERSONALIZATION;
    }
  });

  const [favoriteIds, setFavoriteIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.FAVORITES);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [checkedReminders, setCheckedReminders] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.REMINDERS);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [hugCount, setHugCount] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.HUGS);
      return saved ? Number(saved) : 12;
    } catch {
      return 12;
    }
  });

  const [activeFilter, setActiveFilter] = useState<StoryCategory>('semua');
  const [lightboxId, setLightboxId] = useState<string | null>(null);
  const [modalState, setModalState] = useState<{
    isOpen: boolean;
    mode: 'names' | 'add' | 'edit';
    editingStory: PhotoStory | null;
  }>({
    isOpen: false,
    mode: 'names',
    editingStory: null,
  });

  const [activeHugNote, setActiveHugNote] = useState<string | null>(null);
  const [isMusicOn, setIsMusicOn] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.STORIES, JSON.stringify(stories));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [stories]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.PERSONALIZATION, JSON.stringify(personalization));
    } catch {
      // Ignore storage quota errors
    }
  }, [personalization]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(favoriteIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [favoriteIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.REMINDERS, JSON.stringify(checkedReminders));
    } catch {
      // Ignore storage quota errors
    }
  }, [checkedReminders]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.HUGS, String(hugCount));
    } catch {
      // Ignore storage quota errors
    }
  }, [hugCount]);

  const filteredStories = useMemo(() => {
    if (activeFilter === 'semua') return stories;
    return stories.filter((item) => item.category === activeFilter);
  }, [stories, activeFilter]);

  const featuredHeroStory = stories[0] ?? INITIAL_PHOTO_STORIES[0];

  const lightboxIndex = useMemo(
    () => filteredStories.findIndex((item) => item.id === lightboxId),
    [filteredStories, lightboxId]
  );

  const activeLightboxStory =
    lightboxIndex >= 0 ? filteredStories[lightboxIndex] : null;

  const isVideoLightboxOpen = activeLightboxStory?.mediaType === 'video';

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.55;

    if (isMusicOn && !isVideoLightboxOpen) {
      audio.play().catch(() => {
        setIsMusicOn(false);
      });
    } else {
      audio.pause();
    }
  }, [isMusicOn, isVideoLightboxOpen]);

  const handleToggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isMusicOn) {
      audio.pause();
      setIsMusicOn(false);
    } else {
      audio.volume = 0.55;
      audio
        .play()
        .then(() => {
          setIsMusicOn(true);
        })
        .catch(() => {
          setIsMusicOn(false);
        });
    }
  };

  const handleToggleFavorite = (id: string) => {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleToggleReminder = (id: string) => {
    setCheckedReminders((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSendHug = () => {
    const nextCount = hugCount + 1;
    setHugCount(nextCount);
    const noteIndex = nextCount % VIRTUAL_HUG_NOTES.length;
    setActiveHugNote(VIRTUAL_HUG_NOTES[noteIndex]);
  };

  const handleAddStory = (newStory: Omit<PhotoStory, 'id' | 'chapter'>) => {
    const nextNumber = stories.length + 1;
    const chapter = nextNumber < 10 ? `0${nextNumber}` : String(nextNumber);
    const created: PhotoStory = {
      ...newStory,
      id: `story-${Date.now()}`,
      chapter,
    };
    setStories((prev) => [...prev, created]);
    setActiveFilter('semua');
  };

  const handleUpdateStory = (updated: PhotoStory) => {
    setStories((prev) =>
      prev.map((item) => (item.id === updated.id ? updated : item))
    );
  };

  const handleResetDefaults = () => {
    setStories(INITIAL_PHOTO_STORIES);
    setPersonalization(DEFAULT_PERSONALIZATION);
    setFavoriteIds([]);
    setCheckedReminders([]);
    setHugCount(12);
    setActiveHugNote(null);
  };

  const handlePrevLightbox = () => {
    if (filteredStories.length === 0) return;
    const prevIdx =
      (lightboxIndex - 1 + filteredStories.length) % filteredStories.length;
    setLightboxId(filteredStories[prevIdx].id);
  };

  const handleNextLightbox = () => {
    if (filteredStories.length === 0) return;
    const nextIdx = (lightboxIndex + 1) % filteredStories.length;
    setLightboxId(filteredStories[nextIdx].id);
  };

  return (
    <div className="min-h-screen bg-[#FCFAF8] text-[#1C1917] flex flex-col">
      {/* Top Bar: Clean 3-zone contract */}
      <header className="border-b border-stone-200/80 bg-[#FCFAF8]/95">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-8">
          <a
            href="#pembuka"
            className="font-serif text-xl font-semibold tracking-tight text-stone-900 whitespace-nowrap shrink-0"
          >
            Untukmu
          </a>

          <nav
            aria-label="Navigasi utama"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-stone-600"
          >
            <a
              href="#pembuka"
              className="hover:text-stone-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Surat Pembuka
            </a>
            <a
              href="#galeri"
              className="hover:text-stone-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Galeri Doa
            </a>
            <a
              href="#pengingat"
              className="hover:text-stone-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Pengingat
            </a>
            <a
              href="#janji"
              className="hover:text-stone-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Janji Kita
            </a>
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={handleSendHug}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-rose-700 hover:bg-rose-800 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-rose-700"
            >
              <Heart className="w-3.5 h-3.5" />
              <span>Kirim Peluk</span>
            </button>
          </div>
        </div>
      </header>

      {/* Instant Comfort Hug Feedback Banner when user taps Kirim Peluk */}
      {activeHugNote && (
        <div
          role="status"
          aria-live="polite"
          className="bg-rose-50/90 border-b border-rose-200/70 text-rose-950 px-6 py-3"
        >
          <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3 text-sm">
            <p className="font-medium">
              {activeHugNote}{' '}
              <span className="text-rose-700 tabular-nums font-normal">
                (Peluk ke-{hugCount} untuk {personalization.recipientName})
              </span>
            </p>
            <button
              type="button"
              onClick={() => setActiveHugNote(null)}
              className="text-xs font-medium text-rose-800 hover:underline whitespace-nowrap"
            >
              Tutup
            </button>
          </div>
        </div>
      )}

      <main className="flex-1">
        {/* Section 1: Split-Screen Editorial Hero */}
        <section id="pembuka" className="max-w-6xl mx-auto px-6 pt-10 pb-14 lg:pt-14 lg:pb-18">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Left Typographic Column */}
            <div className="lg:col-span-6 flex flex-col justify-between py-2">
              <div>
                <p className="text-xs tracking-wide text-stone-500 mb-4">
                  Catatan Hangat <span aria-hidden="true">·</span> Edisi Kesembuhan{' '}
                  <span aria-hidden="true">·</span> Untuk {personalization.recipientName}
                </p>

                <h1 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-stone-900 leading-[1.12] [text-wrap:balance] mb-6">
                  Istirahatlah dulu, {personalization.recipientName}. Dunia bisa menunggu sampai kamu pulih.
                </h1>

                <p className="text-base text-stone-600 leading-relaxed max-w-xl mb-8">
                  Halaman kecil ini aku siapkan khusus untuk menemanimu beristirahat. Setiap foto menyimpan doa, pengingat lembut, dan janji-janji manis yang menunggumu sembuh sepenuhnya.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#galeri"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-rose-700 hover:bg-rose-800 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-rose-700"
                >
                  <span>Baca Foto &amp; Kata</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <button
                  type="button"
                  onClick={() =>
                    setModalState({
                      isOpen: true,
                      mode: 'names',
                      editingStory: null,
                    })
                  }
                  className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-stone-700 bg-white border border-stone-200 hover:border-stone-300 hover:text-stone-900 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-rose-700"
                >
                  <Pencil className="w-4 h-4 text-stone-500" />
                  <span>Ubah Nama Panggilan</span>
                </button>

                <button
                  type="button"
                  onClick={handleToggleMusic}
                  aria-pressed={isMusicOn}
                  className={`inline-flex items-center gap-2 px-4 py-3 text-sm font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-rose-700 ${
                    isMusicOn
                      ? 'bg-rose-50 text-rose-800 border-rose-200 hover:bg-rose-100'
                      : 'bg-white text-stone-700 border-stone-200 hover:border-stone-300 hover:text-stone-900'
                  }`}
                >
                  {isMusicOn ? (
                    <Volume2 className="w-4 h-4 text-rose-700" />
                  ) : (
                    <VolumeX className="w-4 h-4 text-stone-500" />
                  )}
                  <span>{isMusicOn ? 'Lagu: Nyala' : 'Putar Lagu'}</span>
                </button>
              </div>
            </div>

            {/* Right Featured Hero Photo with Quote Scrim */}
            <div className="lg:col-span-6">
              <button
                type="button"
                onClick={() => setLightboxId(featuredHeroStory.id)}
                className="group relative block w-full h-full min-h-[340px] lg:min-h-[460px] rounded-2xl overflow-hidden border border-stone-200 text-left focus-visible:outline-2 focus-visible:outline-rose-700"
              >
                <ResilientImage
                  src={featuredHeroStory.imageUrl}
                  alt={featuredHeroStory.imageAlt}
                  title={featuredHeroStory.title}
                  className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02] ${featuredHeroStory.imagePosition ?? 'object-center'}`}
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-6 sm:p-7 text-white">
                  <div className="flex items-center justify-between gap-4 mb-2">
                    <span className="text-xs text-stone-200">
                      Foto {featuredHeroStory.chapter} · {featuredHeroStory.dateNote}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-stone-200">
                      <Expand className="w-3.5 h-3.5" />
                      <span>Perbesar</span>
                    </span>
                  </div>
                  <p className="font-serif italic text-lg sm:text-xl leading-snug text-white">
                    &ldquo;{featuredHeroStory.quoteShort}&rdquo;
                  </p>
                </div>
              </button>
            </div>
          </div>

          {/* Full-width 4-column Summary Strip beneath Hero Split */}
          <div className="mt-10 pt-8 border-t border-stone-200 grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <p className="text-2xl font-serif font-semibold text-stone-900 tabular-nums">
                {stories.length < 10 ? `0${stories.length}` : stories.length}
              </p>
              <p className="text-xs text-stone-500 mt-1">Foto &amp; Kata Khusus</p>
            </div>
            <div>
              <p className="text-2xl font-serif font-semibold text-stone-900 tabular-nums">
                100%
              </p>
              <p className="text-xs text-stone-500 mt-1">Doa Terbaik Untukmu</p>
            </div>
            <div>
              <p className="text-2xl font-serif font-semibold text-stone-900 tabular-nums">
                {checkedReminders.length}/{CARE_REMINDERS.length}
              </p>
              <p className="text-xs text-stone-500 mt-1">Pengingat Sudah Dijalankan</p>
            </div>
            <div>
              <p className="text-2xl font-serif font-semibold text-rose-700 tabular-nums">
                {hugCount}
              </p>
              <p className="text-xs text-stone-500 mt-1">Peluk Virtual Terkirim</p>
            </div>
          </div>
        </section>

        {/* Section 2: Galeri Foto & Kata-Kata */}
        <section id="galeri" className="border-t border-stone-200 bg-white">
          <div className="max-w-6xl mx-auto px-6 py-16 lg:py-20">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <p className="text-xs tracking-wide text-stone-500 mb-2">
                  Galeri Foto &amp; Pesan <span aria-hidden="true">·</span> Disetiap Foto Ada Kata
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-stone-900 [text-wrap:balance]">
                  Lima Bingkai Doa untuk {personalization.recipientName}
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {/* Functional interactive filter tabs */}
                <div
                  role="tablist"
                  aria-label="Filter kategori foto"
                  className="flex items-center gap-1 p-1 bg-stone-100 rounded-lg overflow-x-auto"
                >
                  {FILTER_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      role="tab"
                      aria-selected={activeFilter === opt.id}
                      onClick={() => setActiveFilter(opt.id)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                        activeFilter === opt.id
                          ? 'bg-white text-stone-900 shadow-sm'
                          : 'text-stone-600 hover:text-stone-900'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setModalState({
                      isOpen: true,
                      mode: 'add',
                      editingStory: null,
                    })
                  }
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-stone-700 bg-[#FCFAF8] border border-stone-200 hover:border-stone-300 hover:text-stone-900 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Tambah Foto</span>
                </button>
              </div>
            </div>

            {filteredStories.length === 0 ? (
              <div className="py-16 text-center border border-stone-200 rounded-2xl bg-[#FCFAF8]">
                <p className="font-serif text-xl text-stone-800 mb-2">
                  Belum ada foto di kategori ini.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveFilter('semua')}
                  className="text-sm font-medium text-rose-700 hover:underline"
                >
                  Tampilkan semua foto
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {filteredStories.map((story, idx) => {
                  const isLastPanoramic =
                    filteredStories.length % 2 === 1 &&
                    idx === filteredStories.length - 1;
                  const isFav = favoriteIds.includes(story.id);

                  return (
                    <article
                      key={story.id}
                      className={`flex flex-col bg-[#FCFAF8] border border-stone-200 rounded-2xl overflow-hidden transition-shadow hover:shadow-md ${
                        isLastPanoramic ? 'lg:col-span-2 lg:grid lg:grid-cols-12' : ''
                      }`}
                    >
                      {/* Photo Container with Overlay Short Quote */}
                      <div
                        className={`relative overflow-hidden ${
                          story.imageFit === 'contain' ? 'bg-stone-900' : 'bg-stone-100'
                        } ${
                          isLastPanoramic
                            ? 'lg:col-span-7 min-h-[280px] lg:min-h-[380px]'
                            : 'aspect-[4/3]'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => setLightboxId(story.id)}
                          aria-label={`Buka foto ${story.title}`}
                          className="group block w-full h-full text-left focus-visible:outline-2 focus-visible:outline-rose-700"
                        >
                          {story.mediaType === 'video' ? (
                            <video
                              src={story.imageUrl}
                              autoPlay
                              muted
                              loop
                              playsInline
                              aria-label={story.imageAlt}
                              className={`w-full h-full transition-transform duration-500 group-hover:scale-[1.03] ${
                                story.imageFit === 'contain' ? 'object-contain' : 'object-cover'
                              } ${story.imagePosition ?? 'object-center'}`}
                            />
                          ) : (
                            <ResilientImage
                              src={story.imageUrl}
                              alt={story.imageAlt}
                              title={story.title}
                              className={`w-full h-full transition-transform duration-500 group-hover:scale-[1.03] ${
                                story.imageFit === 'contain' ? 'object-contain' : 'object-cover'
                              } ${story.imagePosition ?? 'object-center'}`}
                            />
                          )}
                          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-5 sm:p-6 text-white">
                            <p className="text-[11px] tracking-wide text-stone-200 mb-1">
                              {story.mediaType === 'video' ? 'Video' : 'Foto'} {story.chapter} ·{' '}
                              {story.dateNote}
                            </p>
                            <p className="font-serif italic text-base sm:text-lg leading-snug text-white">
                              &ldquo;{story.quoteShort}&rdquo;
                            </p>
                          </div>
                        </button>
                      </div>

                      {/* Editorial Words Body */}
                      <div
                        className={`p-6 sm:p-7 flex flex-col justify-between gap-5 ${
                          isLastPanoramic ? 'lg:col-span-5' : 'flex-1'
                        }`}
                      >
                        <div>
                          <div className="flex items-center gap-2 text-xs text-stone-500 mb-2.5">
                            <span>Bab {story.chapter}</span>
                            <span aria-hidden="true">·</span>
                            <span>{story.categoryLabel}</span>
                          </div>

                          <h3 className="font-serif text-xl sm:text-2xl font-semibold text-stone-900 leading-snug mb-3">
                            {story.title}
                          </h3>

                          <p className="text-sm sm:text-[15px] text-stone-600 leading-relaxed">
                            {story.message}
                          </p>
                        </div>

                        <div className="pt-4 border-t border-stone-200/80 flex flex-wrap items-center justify-between gap-3">
                          <button
                            type="button"
                            onClick={() => setLightboxId(story.id)}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-700 hover:text-rose-800 transition-colors whitespace-nowrap"
                          >
                            <span>Baca Layar Penuh</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>

                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => handleToggleFavorite(story.id)}
                              aria-label={
                                isFav ? 'Hapus dari favorit' : 'Simpan kata ini'
                              }
                              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
                                isFav
                                  ? 'bg-rose-700 text-white border-rose-700'
                                  : 'bg-white text-stone-600 border-stone-200 hover:text-stone-900'
                              }`}
                            >
                              <Heart
                                className={`w-3.5 h-3.5 ${isFav ? 'fill-current' : ''}`}
                              />
                              <span>{isFav ? 'Disukai' : 'Suka'}</span>
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                setModalState({
                                  isOpen: true,
                                  mode: 'edit',
                                  editingStory: story,
                                })
                              }
                              aria-label={`Ubah kata pada ${story.title}`}
                              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-lg border border-stone-200 bg-white text-stone-600 hover:text-stone-900 transition-colors whitespace-nowrap"
                            >
                              <Pencil className="w-3.5 h-3.5" />
                              <span>Ubah</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* Section 3: Pengingat Kecil Hari Ini */}
        <section id="pengingat" className="border-t border-stone-200 bg-[#FCFAF8]">
          <div className="max-w-6xl mx-auto px-6 py-16 lg:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5">
                <p className="text-xs tracking-wide text-stone-500 mb-2">
                  Checklist Pemulihan <span aria-hidden="true">·</span> Pelan-pelan Saja
                </p>
                <h2 className="font-serif text-3xl font-semibold tracking-tight text-stone-900 [text-wrap:balance] mb-4">
                  Hal Kecil yang Aku Ingatkan Hari Ini
                </h2>
                <p className="text-[15px] text-stone-600 leading-relaxed mb-6">
                  Nggak perlu buru-buru sembuh dalam satu jam. Cukup lakukan hal-hal sederhana ini satu per satu agar badanmu terasa lebih nyaman, {personalization.recipientName}.
                </p>

                <div className="p-5 bg-white border border-stone-200 rounded-xl">
                  <p className="text-xs text-stone-500 mb-1">Progres Hari Ini</p>
                  <p className="font-serif text-2xl font-semibold text-stone-900 tabular-nums">
                    {checkedReminders.length} dari {CARE_REMINDERS.length} selesai
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-3">
                {CARE_REMINDERS.map((reminder) => {
                  const checked = checkedReminders.includes(reminder.id);
                  return (
                    <button
                      key={reminder.id}
                      type="button"
                      onClick={() => handleToggleReminder(reminder.id)}
                      className={`w-full text-left p-5 rounded-xl border transition-colors flex items-start gap-4 focus-visible:outline-2 focus-visible:outline-rose-700 ${
                        checked
                          ? 'bg-white border-rose-200'
                          : 'bg-white border-stone-200 hover:border-stone-300'
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex items-center justify-center w-6 h-6 rounded-md border shrink-0 transition-colors ${
                          checked
                            ? 'bg-rose-700 border-rose-700 text-white'
                            : 'bg-stone-50 border-stone-300 text-transparent'
                        }`}
                      >
                        <Check className="w-3.5 h-3.5" />
                      </span>

                      <div className="flex-1">
                        <p
                          className={`text-[15px] font-medium transition-colors ${
                            checked ? 'text-stone-400 line-through' : 'text-stone-900'
                          }`}
                        >
                          {reminder.text}
                        </p>
                        {checked && (
                          <p className="text-xs text-rose-700 mt-1.5 font-medium">
                            {reminder.replyWhenChecked}
                          </p>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: Janji Kita & Peluk Virtual */}
        <section id="janji" className="border-t border-stone-200 bg-white">
          <div className="max-w-4xl mx-auto px-6 py-16 lg:py-24 text-center">
            <p className="text-xs tracking-wide text-stone-500 mb-6">
              Surat Penutup <span aria-hidden="true">·</span> Untuk {personalization.recipientName}
            </p>

            <blockquote className="py-8 border-y border-stone-200">
              <p className="font-serif italic text-2xl sm:text-3xl text-stone-900 leading-relaxed [text-wrap:balance]">
                &ldquo;Kamu tidak pernah merepotkan saat sedang sakit. Justru di hari-hari kamu lemah seperti ini, aku ingin jadi tempat paling nyaman untukmu bersandar sampai sembuh.&rdquo;
              </p>
              <footer className="mt-4 text-sm text-stone-500">
                — {personalization.senderName}
              </footer>
            </blockquote>

            <div className="mt-10 flex flex-col items-center gap-4">
              <button
                type="button"
                onClick={handleSendHug}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-medium text-white bg-rose-700 hover:bg-rose-800 rounded-lg transition-transform active:scale-[0.98] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-rose-700"
              >
                <Heart className="w-4 h-4 fill-current" />
                <span>Kirim Peluk &amp; Doa ({hugCount})</span>
              </button>

              <p className="text-xs text-stone-500">
                Tekan tombol di atas setiap kali kamu kangen atau butuh semangat tambahan.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Editorial Footer with requested Copyright */}
      <footer className="border-t border-stone-200 bg-[#FCFAF8]">
        <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <div className="flex items-center gap-2">
            <span className="font-serif text-sm font-semibold text-stone-800">
              Untukmu
            </span>
            <span aria-hidden="true">·</span>
            <span>Untuk {personalization.recipientName}, cepat sembuh ya.</span>
          </div>

          <p className="font-medium text-stone-600">
            &copy; 2026 FRHNPRODUCTION. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Fullscreen Lightbox Modal */}
      <PhotoLightboxModal
        story={activeLightboxStory}
        recipientName={personalization.recipientName}
        senderName={personalization.senderName}
        isFavorite={
          activeLightboxStory ? favoriteIds.includes(activeLightboxStory.id) : false
        }
        onToggleFavorite={handleToggleFavorite}
        onEditStory={(story) => {
          setLightboxId(null);
          setModalState({
            isOpen: true,
            mode: 'edit',
            editingStory: story,
          });
        }}
        onClose={() => setLightboxId(null)}
        onPrev={handlePrevLightbox}
        onNext={handleNextLightbox}
        currentIndex={lightboxIndex}
        totalCount={filteredStories.length}
      />

      {/* Personalize / Add / Edit Modal */}
      <PersonalizeModal
        key={`${modalState.mode}-${modalState.editingStory?.id ?? 'none'}-${modalState.isOpen}`}
        isOpen={modalState.isOpen}
        mode={modalState.mode}
        editingStory={modalState.editingStory}
        personalization={personalization}
        onSavePersonalization={setPersonalization}
        onAddStory={handleAddStory}
        onUpdateStory={handleUpdateStory}
        onResetDefaults={handleResetDefaults}
        onClose={() =>
          setModalState((prev) => ({ ...prev, isOpen: false, editingStory: null }))
        }
      />
      {/* Background Audio Element */}
      <audio ref={audioRef} src={BACKGROUND_SONG_SRC} loop preload="metadata" />

      {/* Compact Floating Music On/Off Toggle */}
      <div className="fixed bottom-5 right-5 z-40">
        <button
          type="button"
          onClick={handleToggleMusic}
          aria-pressed={isMusicOn}
          aria-label={isMusicOn ? 'Matikan lagu latar' : 'Putar lagu latar'}
          className={`inline-flex items-center gap-2.5 px-4 py-2.5 text-xs font-medium rounded-full shadow-lg border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-rose-700 ${
            isMusicOn
              ? 'bg-rose-700 text-white border-rose-700 hover:bg-rose-800'
              : 'bg-white/95 text-stone-800 border-stone-200 hover:border-stone-300 backdrop-blur-sm'
          }`}
        >
          {isMusicOn ? (
            <Volume2 className="w-4 h-4 shrink-0" />
          ) : (
            <VolumeX className="w-4 h-4 shrink-0 text-stone-500" />
          )}
          <span>
            {isMusicOn
              ? isVideoLightboxOpen
                ? 'Lagu Dijeda (Video)'
                : 'Lagu: ON · Dunia Yang Nanti'
              : 'Lagu: OFF'}
          </span>
        </button>
      </div>
    </div>
  );
}
