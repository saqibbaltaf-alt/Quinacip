import { ChangeEvent, FormEvent, useState } from 'react';
import { RotateCcw, Upload, X } from 'lucide-react';
import { PersonalizationConfig, PhotoStory } from '../types/story';

interface PersonalizeModalProps {
  isOpen: boolean;
  mode: 'names' | 'add' | 'edit';
  editingStory: PhotoStory | null;
  personalization: PersonalizationConfig;
  onSavePersonalization: (config: PersonalizationConfig) => void;
  onAddStory: (story: Omit<PhotoStory, 'id' | 'chapter'>) => void;
  onUpdateStory: (story: PhotoStory) => void;
  onResetDefaults: () => void;
  onClose: () => void;
}

const CATEGORY_MAP: Record<Exclude<PhotoStory['category'], never>, string> = {
  pelukan: 'Pelukan & Doa',
  perhatian: 'Perhatian Kecil',
  harapan: 'Harapan',
};

export function PersonalizeModal({
  isOpen,
  mode,
  editingStory,
  personalization,
  onSavePersonalization,
  onAddStory,
  onUpdateStory,
  onResetDefaults,
  onClose,
}: PersonalizeModalProps) {
  const [recipientName, setRecipientName] = useState(personalization.recipientName);
  const [senderName, setSenderName] = useState(personalization.senderName);

  const [title, setTitle] = useState(editingStory?.title ?? '');
  const [quoteShort, setQuoteShort] = useState(editingStory?.quoteShort ?? '');
  const [message, setMessage] = useState(editingStory?.message ?? '');
  const [category, setCategory] = useState<PhotoStory['category']>(
    editingStory?.category ?? 'pelukan'
  );
  const [dateNote, setDateNote] = useState(editingStory?.dateNote ?? 'Kenangan Kita');
  const [imageUrl, setImageUrl] = useState(
    editingStory?.imageUrl ?? '/src/assets/images/photo_floral_note_1796660480870.jpg'
  );
  const [fileError, setFileError] = useState('');

  if (!isOpen) return null;

  const handleImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 4 * 1024 * 1024) {
      setFileError('Ukuran foto maksimal 4 MB agar halaman tetap ringan.');
      return;
    }
    setFileError('');
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImageUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmitNames = (e: FormEvent) => {
    e.preventDefault();
    onSavePersonalization({
      recipientName: recipientName.trim() || 'Sayang',
      senderName: senderName.trim() || 'Orang yang selalu menunggumu pulih',
    });
    onClose();
  };

  const handleSubmitStory = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !quoteShort.trim() || !message.trim()) return;

    if (mode === 'edit' && editingStory) {
      onUpdateStory({
        ...editingStory,
        title: title.trim(),
        quoteShort: quoteShort.trim(),
        message: message.trim(),
        category,
        categoryLabel: CATEGORY_MAP[category],
        dateNote: dateNote.trim() || 'Catatan Hangat',
        imageUrl,
      });
    } else {
      onAddStory({
        title: title.trim(),
        quoteShort: quoteShort.trim(),
        message: message.trim(),
        category,
        categoryLabel: CATEGORY_MAP[category],
        dateNote: dateNote.trim() || 'Kenangan Kita',
        imageUrl,
        imageAlt: title.trim(),
        aspectClass: 'aspect-[4/3]',
      });
    }
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/75 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg max-h-[90vh] overflow-y-auto bg-[#FCFAF8] text-stone-900 rounded-2xl border border-stone-200 shadow-2xl p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-stone-200 pb-4 mb-6">
          <div>
            <p className="text-xs text-stone-500 mb-1">Personalisasi Halaman</p>
            <h2 className="font-serif text-2xl font-semibold text-stone-900">
              {mode === 'names' && 'Sesuaikan Nama Panggilan'}
              {mode === 'add' && 'Tambah Foto & Kata Baru'}
              {mode === 'edit' && 'Ubah Kata pada Foto'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-stone-200 bg-white text-stone-700 hover:bg-stone-100 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {mode === 'names' ? (
          <form onSubmit={handleSubmitNames} className="space-y-5">
            <div>
              <label htmlFor="recipient-name" className="block text-sm font-medium text-stone-800 mb-1.5">
                Panggilan untuk Pacarmu
              </label>
              <input
                id="recipient-name"
                type="text"
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
                placeholder="Contoh: Sayang, Cantik, atau namanya"
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-stone-300 rounded-lg focus:outline-none focus:border-rose-700"
              />
            </div>

            <div>
              <label htmlFor="sender-name" className="block text-sm font-medium text-stone-800 mb-1.5">
                Dari Siapa (Tanda Tangan)
              </label>
              <input
                id="sender-name"
                type="text"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="Contoh: Pacarmu yang bawel"
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-stone-300 rounded-lg focus:outline-none focus:border-rose-700"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-stone-200">
              <button
                type="button"
                onClick={() => {
                  onResetDefaults();
                  onClose();
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-stone-600 hover:text-stone-900 rounded-lg border border-stone-200 bg-white transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Awal</span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 text-sm font-medium text-stone-700 hover:text-stone-900"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 text-sm font-medium text-white bg-rose-700 hover:bg-rose-800 rounded-lg transition-colors"
                >
                  Simpan Nama
                </button>
              </div>
            </div>
          </form>
        ) : (
          <form onSubmit={handleSubmitStory} className="space-y-4">
            <div>
              <label htmlFor="story-title" className="block text-sm font-medium text-stone-800 mb-1.5">
                Judul Foto
              </label>
              <input
                id="story-title"
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Misalnya: Cepat Sembuh ya, Cantik"
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-stone-300 rounded-lg focus:outline-none focus:border-rose-700"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="story-category" className="block text-sm font-medium text-stone-800 mb-1.5">
                  Kategori Nuansa
                </label>
                <select
                  id="story-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as PhotoStory['category'])}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-stone-300 rounded-lg focus:outline-none focus:border-rose-700"
                >
                  <option value="pelukan">Pelukan &amp; Doa</option>
                  <option value="perhatian">Perhatian Kecil</option>
                  <option value="harapan">Harapan</option>
                </select>
              </div>

              <div>
                <label htmlFor="story-datenote" className="block text-sm font-medium text-stone-800 mb-1.5">
                  Catatan Singkat
                </label>
                <input
                  id="story-datenote"
                  type="text"
                  value={dateNote}
                  onChange={(e) => setDateNote(e.target.value)}
                  placeholder="Contoh: Sore Ini"
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-stone-300 rounded-lg focus:outline-none focus:border-rose-700"
                />
              </div>
            </div>

            <div>
              <label htmlFor="story-quote" className="block text-sm font-medium text-stone-800 mb-1.5">
                Kata Singkat di Foto
              </label>
              <textarea
                id="story-quote"
                required
                rows={2}
                value={quoteShort}
                onChange={(e) => setQuoteShort(e.target.value)}
                placeholder="Kalimat singkat menyentuh yang tampil langsung di bawah atau di atas foto..."
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-stone-300 rounded-lg focus:outline-none focus:border-rose-700"
              />
            </div>

            <div>
              <label htmlFor="story-message" className="block text-sm font-medium text-stone-800 mb-1.5">
                Surat / Kata Lengkap
              </label>
              <textarea
                id="story-message"
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tulis pesan lengkap penuh perhatian untuknya..."
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-stone-300 rounded-lg focus:outline-none focus:border-rose-700"
              />
            </div>

            <div>
              <span className="block text-sm font-medium text-stone-800 mb-1.5">
                Unggah Foto Sendiri (Opsional)
              </span>
              <label className="flex items-center justify-center gap-2 px-4 py-3 border border-dashed border-stone-300 rounded-lg bg-white hover:border-rose-700 cursor-pointer text-xs font-medium text-stone-700 transition-colors">
                <Upload className="w-4 h-4 text-rose-700" />
                <span>Pilih Foto dari Perangkat</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="sr-only"
                />
              </label>
              {fileError && <p className="text-xs text-rose-700 mt-1.5">{fileError}</p>}
            </div>

            <div className="flex items-center justify-end gap-2 pt-4 border-t border-stone-200">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-sm font-medium text-stone-700 hover:text-stone-900"
              >
                Batal
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 text-sm font-medium text-white bg-rose-700 hover:bg-rose-800 rounded-lg transition-colors"
              >
                {mode === 'edit' ? 'Simpan Perubahan' : 'Tambahkan ke Galeri'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
