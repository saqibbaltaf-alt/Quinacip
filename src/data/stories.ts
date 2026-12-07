import { CareReminder, PersonalizationConfig, PhotoStory } from '../types/story';

export const DEFAULT_PERSONALIZATION: PersonalizationConfig = {
  recipientName: 'Sayang',
  senderName: 'Orang yang selalu menunggumu pulih',
};

export const INITIAL_PHOTO_STORIES: PhotoStory[] = [
  {
    id: 'story-01',
    chapter: '01',
    category: 'pelukan',
    categoryLabel: 'Pelukan & Doa',
    title: 'Istirahatlah Sebentar, Dunia Bisa Menunggu',
    quoteShort:
      'Hari ini kamu nggak perlu jadi kuat untuk siapa-siapa. Tugasmu cuma satu: istirahat, dan biarkan aku yang menjagamu lewat doa.',
    message:
      'Sayang, melihat foto kita berdua ini selalu bikin aku sadar betapa berharganya senyummu buatku. Kalau hari ini badanmu sedang terasa berat dan lemas, tolong jangan dipaksakan apa pun ya. Pekerjaan atau rencana lain bisa menunggu sampai kamu benar-benar pulih. Istirahatlah yang cukup di bawah selimutmu, biar aku titip doa di setiap waktu agar sakitmu lekas reda dan kita bisa berpelukan lagi dengan sehat.',
    imageUrl: '/assets/aistudio/file_000000008670821187fccbbbc1bae297_e3fbab0c.png',
    imageAlt: 'Foto berdua saling berpelukan hangat dengan senyum lembut',
    imagePosition: 'object-[50%_72%]',
    aspectClass: 'aspect-[4/3]',
    dateNote: 'Foto Kita · Pelukan Hangat',
  },
  {
    id: 'story-02',
    chapter: '02',
    category: 'pelukan',
    categoryLabel: 'Pelukan & Doa',
    title: 'Senyum Cerahmu Selalu Jadi Pemandangan Terindah',
    quoteShort:
      'Melihatmu di foto ini selalu bikin hatiku tenang. Cepat pulih ya, cantik, supaya kamu bisa menikmati udara segar lagi dengan senyum manismu.',
    message:
      'Sakit memang sering bikin hari terasa lambat dan melelahkan, apalagi saat kamu harus berdiam diri di kamar. Tapi lihatlah betapa cerahnya auramu di foto ini. Aku selalu mendoakan semoga rasa lemas dan tidak nyaman di badanmu segera hilang, diganti dengan energi baru supaya kita bisa jalan-jalan melihat pemandangan indah seperti ini lagi.',
    imageUrl: '/assets/aistudio/IMG-20261201-WA0005_4339001a.jpg',
    imageAlt: 'Foto pacar duduk santai di pagar kayu dengan latar pegunungan dan danau yang sejuk',
    imagePosition: 'object-[50%_42%]',
    aspectClass: 'aspect-[4/3]',
    dateNote: 'Udara Sejuk · Cepat Pulih',
  },
  {
    id: 'story-03',
    chapter: '03',
    category: 'perhatian',
    categoryLabel: 'Perhatian Kecil',
    title: 'Empat Ekspresi yang Selalu Aku Rindukan',
    quoteShort:
      'Mau lagi senyum tipis, manyun, atau kedip manis seperti ini—bagiku kamu tetap perempuan paling manis yang selalu aku doakan sehat.',
    message:
      'Kalau lagi sakit begini, mungkin wajahmu terasa pucat dan badanmu rasanya nggak bertenaga. Nggak apa-apa, sayang. Kamu tetap cantik dan berharga di mataku dalam kondisi apa pun. Istirahat yang cukup ya, minum air hangat dan jangan lupa obatnya—supaya ekspresi lucu dan menggemaskan di foto ini bisa segera kembali ceria tanpa rasa lemas.',
    imageUrl: '/assets/aistudio/IMG-20261127-WA0001_6b7b0636.jpg',
    imageAlt: 'Kolase empat foto selfie manis pacar mengenakan kaos putih dengan beragam ekspresi',
    imagePosition: 'object-center',
    imageFit: 'contain',
    aspectClass: 'aspect-[4/3]',
    dateNote: 'Kolase Manis · Cepat Sehat',
  },
  {
    id: 'story-04',
    chapter: '04',
    category: 'perhatian',
    categoryLabel: 'Perhatian Kecil',
    title: 'Tawa Kecilmu yang Selalu Jadi Obat Rindu',
    quoteShort:
      'Senyum dan ceria kamu di video ini selalu bikin hariku terasa hangat. Cepat pulih ya, cantik, supaya aku bisa lihat kamu seceria ini lagi.',
    message:
      'Melihat video kamu yang manis dan penuh senyum seperti ini bikin aku makin nggak sabar menunggu kamu sembuh total. Kalau hari ini badanmu masih terasa lemas atau kurang enak, pakai baju tidur yang paling nyaman, minum air hangat, jangan bandel soal obat, dan tidur yang nyenyak ya. Sebentar lagi kamu pasti sehat dan ceria lagi seperti biasanya.',
    imageUrl: '/assets/aistudio/VID-20261128-WA0003_9b084670.mp4',
    imageAlt: 'Video manis pacar tersenyum ceria mengenakan piyama nyaman',
    mediaType: 'video',
    imagePosition: 'object-[50%_28%]',
    imageFit: 'cover',
    aspectClass: 'aspect-[4/3]',
    dateNote: 'Video Kita · Cepat Sembuh',
  },
  {
    id: 'story-05',
    chapter: '05',
    category: 'harapan',
    categoryLabel: 'Harapan',
    title: 'Janji Jalan-Jalan Sore Setelah Kamu Sembuh',
    quoteShort:
      'Begitu kamu pulih nanti, semua makanan kesukaanmu dan senyum ceria seperti ini sudah kutunggu untuk kita rayakan bersama.',
    message:
      'Simpan semua energi baikmu untuk hari-hari cerah yang sebentar lagi datang, sayang. Nanti kalau badanmu sudah benar-benar enakan dan demamnya hilang total, kita rayakan kesembuhanmu dengan jalan santai menikmati udara sore, jajan makanan favoritmu, dan ketawa sepuasnya. Cepat sembuh ya, rumah paling hangatku selalu ada di senyummu.',
    imageUrl: '/assets/aistudio/VID-20261128-WA0003_9b084670.mp4',
    imageAlt: 'Video senyum manis pacar yang menjadi harapan kesembuhan',
    mediaType: 'video',
    imagePosition: 'object-[50%_28%]',
    imageFit: 'contain',
    aspectClass: 'aspect-[16/9]',
    dateNote: 'Video Penutup · Hari Cerah Nanti',
  },
];

export const CARE_REMINDERS: CareReminder[] = [
  {
    id: 'rem-1',
    text: 'Minum segelas air putih hangat pelan-pelan',
    replyWhenChecked: 'Pintar banget, biar tenggorokanmu lebih lega ya.',
  },
  {
    id: 'rem-2',
    text: 'Makan sup atau bubur hangat minimal beberapa suap',
    replyWhenChecked: 'Terima kasih sudah mau berusaha makan hari ini, sayang.',
  },
  {
    id: 'rem-3',
    text: 'Minum obat atau vitamin sesuai jadwalnya',
    replyWhenChecked: 'Satu langkah lebih dekat buat sembuh total.',
  },
  {
    id: 'rem-4',
    text: 'Istirahatkan mata dan tidur tanpa memikirkan hal berat',
    replyWhenChecked: 'Selamat beristirahat, aku jaga kamu lewat doa.',
  },
];

export const VIRTUAL_HUG_NOTES: string[] = [
  'Peluk paling hangat terkirim tepat ke kamarmu. Cepat sembuh ya, sayang.',
  'Satu pelukan lagi biar dingin dan pusingmu pelan-pelan reda.',
  'Andai aku di sebelahmu sekarang, aku bakal nemenin kamu sampai ketiduran.',
  'Jangan lupa senyum sedikit ya, kamu tetap yang paling manis bahkan saat lagi sakit.',
  'Semua doaku hari ini cuma satu: semoga besok pagi kamu bangun dengan badan yang jauh lebih segar.',
];
